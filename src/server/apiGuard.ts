import { createHash, timingSafeEqual } from 'node:crypto';

/** Lớp chặn dùng CHUNG cho /api/match, /api/analyze, /api/describe-image ở cả 2 đường chạy:
 *  server.ts (local) và netlify/functions/*.mts (production) — để hành vi giống hệt.
 *
 *  Rate limit: cửa sổ trượt 60 giây, đếm theo IP, lưu trong BỘ NHỚ của tiến trình.
 *  Giới hạn thật của cơ chế này trên Netlify Functions:
 *  - Mỗi instance function có bộ đếm riêng; Netlify có thể chạy nhiều instance song
 *    song, nên 1 IP gọi dồn dập có thể vượt mức đặt ra (tối đa mức × số instance).
 *  - Instance bị thu hồi (cold start) thì bộ đếm về 0.
 *  - match và analyze là 2 function riêng → 2 bộ đếm riêng.
 *  Tức là đây là lớp chặn "giảm gọi ké / spam", KHÔNG phải hạn mức tuyệt đối. Trần
 *  chi tiêu thật phải đặt ở Google Cloud.
 *
 *  KHÓA API (12/2026): mọi endpoint AI bắt buộc header X-Shop-Code khớp 1 mã trong biến
 *  môi trường SHOP_ACCESS_CODES (nhiều mã cách nhau dấu phẩy — mỗi shop 1 mã để thu hồi
 *  riêng). Chưa cấu hình biến này thì KHÓA HẲN (503), không mở công khai. Nhập sai liên
 *  tục bị chặn theo IP để chống dò mã. Thư viện tra cứu chạy trên máy, không cần mã. */

export type ApiRoute = 'match' | 'analyze' | 'describe';

const WINDOW_MS = 60_000;

// Một shop thường đi chung 1 IP (nhiều nhân viên sau cùng router) — đặt đủ rộng cho
// giờ cao điểm 1 shop nhưng chặn được vòng lặp gọi liên tục. Nâng 15/12/2026 (5 → 15 hỏi AI,
// 5 → 10 đọc ảnh): mỗi lần AI hỏi lại cũng tính 1 lượt, 5/phút cả shop bị chặn giờ đông khách.
// Trần chi tiêu $20/tháng (aiBudget.ts) vẫn giữ.
export const RATE_LIMIT_PER_MINUTE: Record<ApiRoute, number> = {
  match: 10,
  analyze: 15,
  describe: 10,
};

const MAX_TRACKED_KEYS = 5000;
const hits = new Map<string, number[]>();

export type GuardError = { status: number; error: string; retryAfterSec?: number; code?: 'ACCESS_CODE' };

export const ACCESS_CODE_HEADER = 'x-shop-code';
const MIN_CODE_LENGTH = 6;

// Theo mã: 1 mã có thể dùng chung nhiều máy/nhiều IP — chặn 1 mã bị lộ gọi dồn dập.
export const RATE_LIMIT_PER_CODE_PER_MINUTE: Record<ApiRoute, number> = {
  match: 30,
  analyze: 15,
  describe: 15,
};

// Chống dò mã: quá 10 lần sai trong 10 phút từ 1 IP → chặn tới hết cửa sổ.
const FAIL_WINDOW_MS = 10 * 60_000;
const MAX_FAILS = 10;
const fails = new Map<string, number[]>();

const digest = (v: string) => createHash('sha256').update(v).digest();

export function parseAccessCodes(raw: string | null | undefined): string[] {
  return (raw || '')
    .split(',')
    .map((c) => c.trim())
    .filter((c) => c.length >= MIN_CODE_LENGTH);
}

/** So mã theo thời gian hằng (so băm cùng độ dài), không lộ mã đúng qua thời gian phản hồi. */
function codeMatches(given: string, allowed: string[]): boolean {
  const g = digest(given);
  let ok = false;
  for (const code of allowed) ok = timingSafeEqual(g, digest(code)) || ok;
  return ok;
}

function checkAccess(code: string, allowedRaw: string | null | undefined, ip: string, now: number): GuardError | null {
  // Thí điểm (Trung chốt 15/12/2026): chưa đặt SHOP_ACCESS_CODES → AI mở cho mọi người.
  // Vẫn còn giới hạn lượt/phút theo IP và trần chi tiêu $20/tháng (aiBudget.ts).
  // Muốn khóa lại: đặt SHOP_ACCESS_CODES trên Netlify, app tự hiện hộp nhập mã.
  if (!(allowedRaw || '').trim()) return null;
  const allowed = parseAccessCodes(allowedRaw);
  if (!allowed.length) {
    return { status: 503, error: 'Máy chủ chưa cấu hình mã truy cập AI. Báo quản trị viên. Thư viện vẫn tra cứu được bình thường.' };
  }
  const key = ip || 'unknown';
  const recentFails = (fails.get(key) || []).filter((t) => now - t < FAIL_WINDOW_MS);
  if (recentFails.length >= MAX_FAILS) {
    const retryAfterSec = Math.max(1, Math.ceil((recentFails[0] + FAIL_WINDOW_MS - now) / 1000));
    return { status: 429, error: `Nhập sai mã truy cập quá nhiều lần. Vui lòng đợi khoảng ${Math.ceil(retryAfterSec / 60)} phút.`, retryAfterSec };
  }
  if (code && codeMatches(code, allowed)) return null;
  recentFails.push(now);
  fails.set(key, recentFails);
  if (fails.size > MAX_TRACKED_KEYS) {
    for (const [k, ts] of fails) if (!ts.length || now - ts[ts.length - 1] >= FAIL_WINDOW_MS) fails.delete(k);
  }
  return {
    status: 401,
    code: 'ACCESS_CODE',
    error: code ? 'Mã truy cập AI không đúng. Vui lòng nhập lại mã của shop.' : 'Cần nhập mã truy cập AI của shop.',
  };
}

function checkRateLimit(key: string, limit: number, now: number): GuardError | null {
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= limit) {
    hits.set(key, recent);
    const retryAfterSec = Math.max(1, Math.ceil((recent[0] + WINDOW_MS - now) / 1000));
    return {
      status: 429,
      error: `Bạn đang tra cứu AI hơi nhanh. Vui lòng đợi khoảng ${retryAfterSec} giây rồi thử lại — trong lúc chờ, kết quả tìm trong thư viện vẫn dùng được.`,
      retryAfterSec,
    };
  }

  recent.push(now);
  hits.set(key, recent);

  // Dọn bộ nhớ: bỏ các IP không còn lượt nào trong cửa sổ.
  if (hits.size > MAX_TRACKED_KEYS) {
    for (const [k, ts] of hits) {
      if (!ts.length || now - ts[ts.length - 1] >= WINDOW_MS) hits.delete(k);
    }
  }
  return null;
}

/** Kiểm tra phương thức, Content-Type và rate limit TRƯỚC khi đọc body/gọi Gemini.
 *  Trả null nếu cho qua. Body rỗng/JSON hỏng và mô tả trống/quá 4000 ký tự được
 *  chặn ở bước sau (đọc JSON, rồi trong matchWithGemini/analyzeWithGemini). */
export function guardApiRequest(opts: {
  route: ApiRoute;
  method: string;
  contentType: string | null | undefined;
  ip: string | null | undefined;
  accessCode: string | null | undefined;
  allowedCodes: string | null | undefined;
  now?: number;
}): GuardError | null {
  if (opts.method !== 'POST') {
    return { status: 405, error: 'Phương thức không được hỗ trợ.' };
  }
  if (!(opts.contentType || '').toLowerCase().includes('application/json')) {
    return { status: 415, error: 'Dữ liệu gửi lên phải ở dạng JSON.' };
  }
  const now = opts.now ?? Date.now();
  const ip = opts.ip || 'unknown';
  const code = (opts.accessCode || '').trim().slice(0, 200);
  const denied = checkAccess(code, opts.allowedCodes, ip, now);
  if (denied) return denied;
  return (
    checkRateLimit(`${opts.route}|${ip}`, RATE_LIMIT_PER_MINUTE[opts.route], now) ||
    checkRateLimit(`${opts.route}|code|${digest(code).toString('hex')}`, RATE_LIMIT_PER_CODE_PER_MINUTE[opts.route], now)
  );
}

/** Trả lại 1 lượt vừa tính (theo IP và theo mã) — dùng khi câu trả lời lấy từ bộ nhớ, không
 *  gọi AI: cả shop chung 1 IP, lượt miễn phí không được làm nhân viên khác bị chặn. */
export function refundRateLimit(opts: { route: ApiRoute; ip: string | null | undefined; accessCode: string | null | undefined }): void {
  const ip = opts.ip || 'unknown';
  const code = (opts.accessCode || '').trim().slice(0, 200);
  for (const key of [`${opts.route}|${ip}`, `${opts.route}|code|${digest(code).toString('hex')}`]) {
    const ts = hits.get(key);
    if (ts?.length) ts.pop();
  }
}

/** Chỉ dùng cho kiểm thử: xóa bộ đếm. */
export function resetRateLimitForTests(): void {
  hits.clear();
  fails.clear();
}
