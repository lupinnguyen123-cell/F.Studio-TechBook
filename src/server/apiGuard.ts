/** Lớp chặn dùng CHUNG cho /api/match và /api/analyze ở cả 2 đường chạy:
 *  server.ts (local) và netlify/functions/*.mts (production) — để hành vi giống hệt.
 *
 *  Rate limit: cửa sổ trượt 60 giây, đếm theo IP, lưu trong BỘ NHỚ của tiến trình.
 *  Giới hạn thật của cơ chế này trên Netlify Functions:
 *  - Mỗi instance function có bộ đếm riêng; Netlify có thể chạy nhiều instance song
 *    song, nên 1 IP gọi dồn dập có thể vượt mức đặt ra (tối đa mức × số instance).
 *  - Instance bị thu hồi (cold start) thì bộ đếm về 0.
 *  - match và analyze là 2 function riêng → 2 bộ đếm riêng.
 *  Tức là đây là lớp chặn "giảm gọi ké / spam", KHÔNG phải hạn mức tuyệt đối. Trần
 *  chi tiêu thật phải đặt ở Google Cloud. */

export type ApiRoute = 'match' | 'analyze' | 'describe';

const WINDOW_MS = 60_000;

// Một shop thường đi chung 1 IP (nhiều nhân viên sau cùng router) — đặt đủ rộng cho
// giờ cao điểm 1 shop nhưng chặn được vòng lặp gọi liên tục.
export const RATE_LIMIT_PER_MINUTE: Record<ApiRoute, number> = {
  match: 10,
  analyze: 5,
  describe: 5,
};

const MAX_TRACKED_KEYS = 5000;
const hits = new Map<string, number[]>();

export type GuardError = { status: number; error: string; retryAfterSec?: number };

function checkRateLimit(route: ApiRoute, ip: string, now: number): GuardError | null {
  const key = `${route}|${ip || 'unknown'}`;
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= RATE_LIMIT_PER_MINUTE[route]) {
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
  now?: number;
}): GuardError | null {
  if (opts.method !== 'POST') {
    return { status: 405, error: 'Phương thức không được hỗ trợ.' };
  }
  if (!(opts.contentType || '').toLowerCase().includes('application/json')) {
    return { status: 415, error: 'Dữ liệu gửi lên phải ở dạng JSON.' };
  }
  return checkRateLimit(opts.route, opts.ip || '', opts.now ?? Date.now());
}

/** Chỉ dùng cho kiểm thử: xóa bộ đếm. */
export function resetRateLimitForTests(): void {
  hits.clear();
}
