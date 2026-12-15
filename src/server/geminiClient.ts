import { GoogleGenAI, type GenerateContentParameters, type GenerateContentResponse } from '@google/genai';

// Model chính. Kiểm tra lại tại ai.google.dev/gemini-api/docs/models nếu gặp lỗi model
// không tồn tại. "gemini-3.7-flash" từng bị Google báo quá tải (503) nên dùng bản liền trước.
export const GEMINI_MODEL = 'gemini-3.6-flash';

// Model dự phòng khi model chính quá tải. Đo 15/12/2026: gemini-3.6-flash trả 503 liên
// tục, SDK tự thử lại 5 lần nên 1 lượt mất 32–56 giây (app ngắt ở giây 25) — còn
// gemini-3.5-flash-lite trả lời trong ~1 giây. Bản lite có thể kém chính xác hơn chút.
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
