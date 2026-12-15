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
// Nới 15/12/2026 (10/12 → 30/30 giây, Trung chốt "chờ tối đa"): lúc Gemini chậm, model trả lời
// sau 15–20 giây vẫn kịp. Cả lượt vẫn bị chặn bởi hạn chót DEADLINE_MS bên dưới.
export const PRIMARY_TIMEOUT_MS = 30_000;
export const FALLBACK_TIMEOUT_MS = 30_000;
// Gọi chồng (Trung chọn 15/12/2026): model chính chưa xong sau HEDGE_DELAY_MS thì gọi thêm
// model dự phòng song song, lấy bên xong trước, hủy bên kia. Đổi lại, lượt chậm có thể bị tính
// tiền cả 2 model. Mốc 4 → 8 giây sau thử tải 15/12/2026: model chính thường mất 5–9 giây nên
// ở mốc 4 giây gần như lượt nào cũng gọi cả 2 (tốn gấp đôi, thêm tải lên Google) mà model
// chính vẫn về trước.
export const HEDGE_DELAY_MS = 8_000;
// Cả 2 model báo quá tải (Google trả 503 chập chờn) → thử lại tối đa RETRY_MODELS.length lần,
// lần 1 bằng model đứng đầu (ít lỗi hơn), lần 2 bằng model còn lại; đợi RETRY_DELAY_MS × số
// lần. Chỉ khi còn ≥ MIN_RETRY_WINDOW_MS trước hạn chót.
export const RETRY_DELAY_MS = 1_000;
const MAX_RETRIES = 2;
const MIN_RETRY_WINDOW_MS = 3_000;
// Hạn chót cả lượt: hết giờ thì hủy mọi lượt gọi và báo quá tải (503 tiếng Việt).
// 50 giây (Trung chốt 15/12/2026 "chờ tối đa"): Netlify gói Personal cắt mỗi lượt ở 60 giây
// (docs.netlify.com/build/functions/configuration, không đổi được), app tự ngắt ở giây 55
// (AI_REQUEST_TIMEOUT_MS) → máy chủ dừng ở giây 50 để kịp trả lỗi gọn. Nếu sau này về gói có
// giới hạn thấp hơn, đặt NETLIFY_DEADLINE_MS thấp hơn giới hạn đó (useNetlifyStores() áp dụng).
export const DEADLINE_MS = 50_000;
export const NETLIFY_DEADLINE_MS = 50_000;
let aiDeadlineMs = DEADLINE_MS;
export function setAiDeadlineMs(ms: number): void {
  aiDeadlineMs = ms;
}
export function getAiDeadlineMs(): number {
  return aiDeadlineMs;
}
// Gemini trả 400 nếu hạn gửi kèm dưới 10 giây → luôn gửi ≥ 10 giây; hạn thật do máy chủ
// tự hủy theo hạn chót.
const MIN_CALL_MS = 10_000;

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
  retryDelayMs?: number;
  deadlineMs?: number;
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

  const startedAt = Date.now();
  const retryDelay = options.retryDelayMs ?? RETRY_DELAY_MS;
  const deadline = options.deadlineMs ?? aiDeadlineMs;
  const left = () => deadline - (Date.now() - startedAt);

  return new Promise((resolve, reject) => {
    let settled = false;
    let fallbackStarted = false;
    let retries = 0;
    let pending = 0;
    const controllers = new Map<string, AbortController>();

    const finish = (fn: () => void, keep?: string) => {
      settled = true;
      clearTimeout(timer);
      clearTimeout(deadlineTimer);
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
      // Promise.resolve().then: hàm gọi model có ném lỗi ngay (không qua Promise) cũng đi vào
      // nhánh lỗi bên dưới, không treo và không thành lỗi không ai bắt.
      Promise.resolve()
        .then(() =>
          generate(
            model,
            { ...request, config: { ...request.config, abortSignal: ac.signal } },
            Math.max(MIN_CALL_MS, Math.min(timeoutMs, left()))
          )
        )
        .then(
        async (response) => {
          pending--;
          const costUsd = estimateCostUsd(model, response.usageMetadata);
          // Chốt bên thắng NGAY (dừng hẹn giờ gọi chồng, hủy bên kia) rồi mới ghi tiền: ghi tiền
          // trên Netlify Blobs mất 2 vòng gọi, trong lúc đó không được gọi thêm model hay báo lỗi.
          const won = !settled;
          if (won) {
            settled = true;
            clearTimeout(timer);
            clearTimeout(deadlineTimer);
            for (const [other, otherAc] of controllers) if (other !== model) otherAc.abort();
          }
          try {
            await store.add(month, costUsd);
          } catch (error) {
            console.error('[ai-budget] không ghi được số tiền', { message: (error as any)?.message });
          }
          if (won) resolve({ response, model, costUsd });
        },
        (error) => {
          pending--;
          if (settled) return;
          if (model === firstModel && !fallbackStarted) {
            if (!isOverloadError(error)) return finish(() => reject(error));
            console.warn('[gemini] model chính lỗi, chuyển ngay sang dự phòng', { status: error?.status ?? error?.code });
            return startFallback();
          }
          if (pending > 0) return;
          const wait = retryDelay * (retries + 1);
          const remaining = left() - wait;
          if (retries < MAX_RETRIES && isOverloadError(error) && remaining >= MIN_RETRY_WINDOW_MS) {
            const retryModel = retries === 0 ? firstModel : backupModel;
            retries++;
            console.warn('[gemini] cả 2 model quá tải, thử lại', { lan: retries, model: retryModel, status: error?.status ?? error?.code });
            setTimeout(() => {
              if (!settled) run(retryModel, Math.min(PRIMARY_TIMEOUT_MS, remaining));
            }, wait);
            return;
          }
          finish(() => reject(error));
        }
      );
    };

    const timer = setTimeout(() => {
      if (!settled) console.warn('[gemini] model chính chậm, gọi chồng model dự phòng');
      startFallback();
    }, options.hedgeDelayMs ?? HEDGE_DELAY_MS);
    const deadlineTimer = setTimeout(() => {
      if (settled) return;
      console.warn('[gemini] hết hạn chót cả lượt, dừng', { deadlineMs: deadline });
      finish(() => reject(Object.assign(new Error('DEADLINE_EXCEEDED: AI trả lời quá lâu'), { status: 504 })));
    }, deadline);
    run(firstModel, PRIMARY_TIMEOUT_MS);
  });
}
