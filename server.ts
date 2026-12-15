import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import compression from "compression";
import { analyzeWithGemini } from "./src/server/geminiAnalysis";
import { IMAGE_TOO_LARGE_MESSAGE } from "./src/server/imageInput";
import { describeImageWithGemini } from "./src/server/geminiImage";
import { matchWithGemini } from "./src/server/geminiMatch";
import { ACCESS_CODE_HEADER, guardApiRequest, refundRateLimit, type ApiRoute } from "./src/server/apiGuard";
import { fileBudgetStore, setBudgetStore } from "./src/server/aiBudget";
import { fileStateStore, runMaintenance, setStateStore } from "./src/server/maintenance";
import { buildStatusReport, runMaintenanceIfDue } from "./src/server/statusReport";

// Chạy máy: số tiền AI đã tiêu trong tháng lưu ở file (không commit) để khởi động lại không mất.
// Để trong .data/ (vite.config.ts bỏ qua thư mục này): file đổi ở thư mục gốc làm Vite tải
// lại cả trang mỗi lượt AI, mất kết quả vừa tra.
setBudgetStore(fileBudgetStore(".data/ai-budget.json"));
setStateStore(fileStateStore(".data/maintenance.json"));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const geminiApiKey = process.env.GEMINI_API_KEY || "";

async function startServer() {
  const app = express();

  // High-performance optimizations
  app.use(compression()); // Compress all responses for mobile performance

  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = Number(process.env.PORT) || 3000;

  // Presence state: brandId -> count
  const brandPresence: Record<string, number> = {
    Apple: 0,
    Garmin: 0,
    Android: 0,
    Home: 0,
  };

  let globalOnline = 0;

  io.on("connection", (socket) => {
    globalOnline++;
    let currentRoom = "Home";
    brandPresence[currentRoom]++;
    socket.join(currentRoom);
    io.emit("presence_update", { brandPresence, globalOnline });

    socket.on("join_brand", (brandId: string) => {
      socket.leave(currentRoom);
      brandPresence[currentRoom] = Math.max(0, brandPresence[currentRoom] - 1);
      
      currentRoom = brandId;
      if (!brandPresence[currentRoom]) brandPresence[currentRoom] = 0;
      brandPresence[currentRoom]++;
      socket.join(currentRoom);
      
      io.emit("presence_update", { brandPresence, globalOnline });
    });

    socket.on("disconnect", () => {
      globalOnline = Math.max(0, globalOnline - 1);
      brandPresence[currentRoom] = Math.max(0, brandPresence[currentRoom] - 1);
      io.emit("presence_update", { brandPresence, globalOnline });
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString(), aiConfigured: !!geminiApiKey });
    // Không trả thông tin nào về mã truy cập ở đây — /api/health để công khai.
  });

  // Trang /tinh-trang — giống netlify/functions/status.mts.
  // Express 4 không tự bắt lỗi của hàm async — thiếu try/catch thì lỗi ghi file làm sập máy chủ.
  app.get("/api/status", async (req, res) => {
    try {
      res.set("Cache-Control", "no-store").json(await buildStatusReport());
    } catch (error: any) {
      console.error("[status]", error?.message);
      res.status(500).json({ error: "Không đọc được tình trạng lúc này." });
    }
  });
  app.post("/api/status", async (req, res) => {
    if (!geminiApiKey) return res.status(503).json({ error: "Máy chủ chưa cấu hình GEMINI_API_KEY." });
    try {
      res.json(await runMaintenanceIfDue({ apiKey: geminiApiKey }));
    } catch (error: any) {
      console.error("[status]", error?.message);
      res.status(500).json({ error: "Không chạy được kiểm tra lúc này." });
    }
  });

  // Tự bảo trì chạy ngầm mỗi giờ (Netlify dùng hàm chạy theo lịch netlify/functions/maintenance.mts).
  if (geminiApiKey) {
    const tick = () =>
      runMaintenance({ apiKey: geminiApiKey }).catch((error) => console.error("[maintenance]", error?.message));
    setInterval(tick, 60 * 60_000).unref();
  }

  // Cùng lớp chặn với Netlify Functions (production) — xem src/server/apiGuard.ts.
  // Thứ tự giống production: chặn (method/Content-Type/rate limit) → đọc JSON → gọi AI.
  const apiGuard = (route: ApiRoute): express.RequestHandler => (req, res, next) => {
    const blocked = guardApiRequest({
      route,
      method: req.method,
      contentType: req.headers["content-type"],
      ip: req.ip || req.socket.remoteAddress,
      accessCode: req.get(ACCESS_CODE_HEADER),
      allowedCodes: process.env.SHOP_ACCESS_CODES,
    });
    if (!blocked) return next();
    if (blocked.retryAfterSec) res.set("Retry-After", String(blocked.retryAfterSec));
    res.status(blocked.status).json({ error: blocked.error, ...(blocked.code ? { code: blocked.code } : {}) });
  };

  // Đọc body như req.json() của Netlify: body rỗng hoặc JSON hỏng → 400 cùng câu báo
  // lỗi (express.json mặc định coi body rỗng là {} và trả trang lỗi HTML khi hỏng).
  // Body quá giới hạn → 413 JSON (giống Netlify), không để Express trả trang HTML/in stack.
  const readJson = (limit: string, tooLarge: string): (express.RequestHandler | express.ErrorRequestHandler)[] => [
    express.text({ type: () => true, limit }),
    ((err, _req, res, next) => {
      if (!err) return next();
      if (err.type === "entity.too.large") return res.status(413).json({ error: tooLarge });
      res.status(400).json({ error: "Dữ liệu không hợp lệ." });
    }) as express.ErrorRequestHandler,
    (req, res, next) => {
      try {
        req.body = JSON.parse(typeof req.body === "string" ? req.body : "");
        next();
      } catch {
        res.status(400).json({ error: "Dữ liệu không hợp lệ." });
      }
    },
  ];

  app.all("/api/analyze", apiGuard("analyze"), ...readJson("6mb", IMAGE_TOO_LARGE_MESSAGE), async (req, res) => {
    const result = await analyzeWithGemini(geminiApiKey, req.body ?? {});

    if (!result.ok) {
      return res.status(result.status).json({ error: result.error, ...(result.code ? { code: result.code } : {}) });
    }
    // Trả từ bộ nhớ (không gọi AI) → không tính vào giới hạn lượt của shop.
    if (result.fromCache) refundRateLimit({ route: "analyze", ip: req.ip || req.socket.remoteAddress, accessCode: req.get(ACCESS_CODE_HEADER) });
    res.json(result.data);
  });

  app.all("/api/describe-image", apiGuard("describe"), ...readJson("6mb", IMAGE_TOO_LARGE_MESSAGE), async (req, res) => {
    const { brandId, images, image, note } = req.body ?? {};
    const result = await describeImageWithGemini(geminiApiKey, brandId, images, note, image);

    if (!result.ok) {
      return res.status(result.status).json({ error: result.error, ...(result.code ? { code: result.code } : {}) });
    }
    res.json({ description: result.description });
  });

  app.all("/api/match", apiGuard("match"), ...readJson("50kb", "Mô tả lỗi quá dài."), async (req, res) => {
    const { brandId, errorDescription } = req.body ?? {};
    const result = await matchWithGemini(geminiApiKey, brandId, errorDescription);

    if (!result.ok) {
      return res.status(result.status).json({ error: result.error, ...(result.code ? { code: result.code } : {}) });
    }
    res.json(result.data);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    
    // Serve static files with optimized caching
    app.use(express.static(distPath, {
      maxAge: '1y', // Cache assets for 1 year (Vite versioned files)
      index: false
    }));
    
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"), {
        maxAge: '0' // Don't cache index.html to ensure users get latest code
      });
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
