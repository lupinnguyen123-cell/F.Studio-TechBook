import { GoogleGenAI, type GenerateContentParameters, type GenerateContentResponse } from '@google/genai';

// Ưu tiên model RẺ (Trung chốt 15/12/2026). Giá trả phí /1 triệu token vào–ra, đọc tại
// aistudio.google.com/docs/pricing ngày 15/12/2026:
//   gemini-3.1-flash-lite  $0.25 / $1.50   ← model chính
//   gemini-3.5-flash-lite  $0.30 / $2.50   ← dự phòng khi model chính quá tải
//   gemini-3.6-flash       $0.75 / $3.75   (gấp đôi từ 01/01/2027) — đắt, lại hay quá tải
//   gemini-2.5-flash-lite  $0.10 / $0.40   — rẻ nhất nhưng trả 404 "no longer available
//                                           to new users" với khóa API này.
// Đo thật 15/12/2026 (6 lượt: tra lỗi, hỏi lại, trả lời SOP): 3.1-lite đạt 5/6, 1–5 giây;
// 3.5-lite đạt 3/6 (hay trả thiếu phần SOP bắt buộc). Đổi model: sửa 2 hằng dưới đây.
export const GEMINI_MODEL = 'gemini-3.1-flash-lite';
export const GEMINI_FALLBACK_MODEL = 'gemini-3.5-flash-lite';

// Mỗi model chỉ gọi 1 lần (tắt thử lại của SDK), tổng < 25 giây — app tự ngắt ở giây 25.
// Không đặt dưới 10 giây: Gemini trả 400 Bad Request ngay khi hạn chót dưới 10 giây.
const PRIMARY_TIMEOUT_MS = 10_000;
const FALLBACK_TIMEOUT_MS = 12_000;

export type GenerateRequest = Omit<GenerateContentParameters, 'model'>;
export type GenerateFn = (model: string, request: GenerateRequest, timeoutMs: number) => Promise<GenerateContentResponse>;

/** Lỗi do Gemini quá tải / hết lượt / phản hồi chậm — đáng để thử model khác. */
export function isOverloadError(error: any): boolean {
  const status = Number(error?.status ?? error?.code);
  if (status === 503 || status === 429 || status === 504) return true;
  const text = `${error?.name || ''} ${error?.message || ''}`;
  return /UNAVAILABLE|Service Unavailable|RESOURCE_EXHAUSTED|DEADLINE_EXCEEDED|\b50[34]\b|\b429\b|timeout|timed out|abort/i.test(text);
}

function defaultGenerate(apiKey: string): GenerateFn {
  return (model, request, timeoutMs) =>
    new GoogleGenAI({ apiKey, httpOptions: { timeout: timeoutMs, retryOptions: { attempts: 1 } } }).models.generateContent({
      ...request,
      model,
    });
}

/** Gọi model chính 1 lần; nếu quá tải thì gọi ngay model dự phòng 1 lần.
 *  Lỗi khác (khóa API sai, nội dung bị chặn…) ném ra luôn, không thử lại. */
export async function generateWithFallback(
  apiKey: string,
  request: GenerateRequest,
  generate: GenerateFn = defaultGenerate(apiKey)
): Promise<{ response: GenerateContentResponse; model: string }> {
  try {
    return { response: await generate(GEMINI_MODEL, request, PRIMARY_TIMEOUT_MS), model: GEMINI_MODEL };
  } catch (error) {
    if (!isOverloadError(error)) throw error;
    console.warn('[gemini] model chính quá tải, chuyển sang model dự phòng', {
      status: (error as any)?.status ?? (error as any)?.code,
    });
  }
  return { response: await generate(GEMINI_FALLBACK_MODEL, request, FALLBACK_TIMEOUT_MS), model: GEMINI_FALLBACK_MODEL };
}
