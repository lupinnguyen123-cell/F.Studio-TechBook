import { GoogleGenAI, type GenerateContentParameters, type GenerateContentResponse } from '@google/genai';
import {
  BudgetExceededError,
  MONTHLY_BUDGET_USD,
  type BudgetStore,
  estimateCostUsd,
  getBudgetStore,
  monthKey,
} from './aiBudget';

import { CANDIDATE_MODELS, GEMINI_FALLBACK_MODEL, GEMINI_MODEL } from './models';
export { CANDIDATE_MODELS, GEMINI_FALLBACK_MODEL, GEMINI_MODEL };
import { getModelOrder } from './maintenance';

// Mỗi model chỉ gọi 1 lần (tắt thử lại của SDK). Không đặt hạn dưới 10 giây: Gemini trả
// 400 Bad Request ngay khi hạn chót dưới 10 giây (đo 15/12/2026).
export const PRIMARY_TIMEOUT_MS = 10_000;
export const FALLBACK_TIMEOUT_MS = 12_000;
// Gọi chồng (Trung chọn 15/12/2026): model chính chưa xong sau 4 giây thì gọi thêm model
// dự phòng song song, lấy bên xong trước, hủy bên kia. Chờ tối đa 4 + 12 = 16 giây
// (app tự ngắt ở giây 25). Đổi lại, lượt chậm có thể bị tính tiền cả 2 model.
export const HEDGE_DELAY_MS = 4_000;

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

export interface GenerateOptions {
  store?: BudgetStore;
  now?: Date;
  hedgeDelayMs?: number;
  /** [đầu, dự phòng]. Mặc định: thứ tự bộ tự bảo trì quyết định (maintenance.ts). */
  models?: readonly string[];
}

/** Gọi Gemini có trần tiền tháng và gọi chồng:
 *  - Đã tiêu ≥ MONTHLY_BUDGET_USD trong tháng → ném BudgetExceededError, không gọi.
 *  - Gọi model chính; quá tải ngay hoặc chưa xong sau HEDGE_DELAY_MS → gọi thêm dự phòng.
 *    Bên trả lời trước thắng, bên kia bị hủy (abortSignal).
 *  - Lỗi không phải quá tải (khóa sai, nội dung bị chặn…) của model chính → ném luôn.
 *  - Mọi lượt trả lời xong (kể cả bên thua nếu kịp xong) đều được cộng tiền vào tháng. */
export async function generateWithFallback(
  apiKey: string,
  request: GenerateRequest,
  generate: GenerateFn = defaultGenerate(apiKey),
  options: GenerateOptions = {}
): Promise<{ response: GenerateContentResponse; model: string; costUsd: number }> {
  const store = options.store ?? getBudgetStore();
  const month = monthKey(options.now ?? new Date());
  const spent = await store.get(month);
  if (spent >= MONTHLY_BUDGET_USD) throw new BudgetExceededError(spent);
  const [firstModel, backupModel] = options.models ?? (await getModelOrder());

  return new Promise((resolve, reject) => {
    let settled = false;
    let fallbackStarted = false;
    let pending = 0;
    const controllers = new Map<string, AbortController>();

    const finish = (fn: () => void, keep?: string) => {
      settled = true;
      clearTimeout(timer);
      for (const [model, ac] of controllers) if (model !== keep) ac.abort();
      fn();
    };

    const startFallback = () => {
      if (fallbackStarted || settled) return;
      fallbackStarted = true;
      run(backupModel, FALLBACK_TIMEOUT_MS);
    };

    const run = (model: string, timeoutMs: number) => {
      const ac = new AbortController();
      controllers.set(model, ac);
      pending++;
      generate(model, { ...request, config: { ...request.config, abortSignal: ac.signal } }, timeoutMs).then(
        async (response) => {
          pending--;
          const costUsd = estimateCostUsd(model, response.usageMetadata);
          try {
            await store.add(month, costUsd);
          } catch (error) {
            console.error('[ai-budget] không ghi được số tiền', { message: (error as any)?.message });
          }
          if (!settled) finish(() => resolve({ response, model, costUsd }), model);
        },
        (error) => {
          pending--;
          if (settled) return;
          if (model === firstModel && !fallbackStarted) {
            if (!isOverloadError(error)) return finish(() => reject(error));
            console.warn('[gemini] model chính lỗi, chuyển ngay sang dự phòng', { status: error?.status ?? error?.code });
            return startFallback();
          }
          if (pending === 0) finish(() => reject(error));
        }
      );
    };

    const timer = setTimeout(() => {
      if (!settled) console.warn('[gemini] model chính chậm, gọi chồng model dự phòng');
      startFallback();
    }, options.hedgeDelayMs ?? HEDGE_DELAY_MS);
    run(firstModel, PRIMARY_TIMEOUT_MS);
  });
}
