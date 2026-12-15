import { promises as fs } from 'node:fs';
import { dirname } from 'node:path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { MONTHLY_BUDGET_USD, type BudgetStore, estimateCostUsd, getBudgetStore, monthKey } from './aiBudget';
import { CANDIDATE_MODELS } from './models';

/** Tự bảo trì (Trung duyệt 15/12/2026). Chạy ngầm mỗi giờ:
 *  1. Gọi thử từng model rẻ. Model chính hỏng FAILS_TO_DEMOTE lần liền mà dự phòng khỏe
 *     → đưa dự phòng lên làm chính; model chính khỏe lại → đổi về.
 *  2. Ghi cảnh báo khi chi tiêu tháng chạm 50/80/100% trần.
 *  Kết quả xem ở trang /tinh-trang. Thư viện được rà ngay khi mở trang (libraryCheck.ts). */
export { CANDIDATE_MODELS };
export const FAILS_TO_DEMOTE = 2;
export const MAX_EVENTS = 30;
export const BUDGET_ALERT_LEVELS = [50, 80, 100] as const;
/** AI đọc thứ tự model tối đa 5 phút/lần, không đọc kho mỗi lượt gọi. */
export const MODEL_ORDER_CACHE_MS = 5 * 60_000;
/** Nút "Kiểm tra ngay" trên trang tình trạng: tối đa 1 lần / 5 phút (chống bấm liên tục tốn tiền). */
export const MANUAL_RUN_COOLDOWN_MS = 5 * 60_000;
// Gemini trả 400 nếu hạn chót dưới 10 giây.
const PING_TIMEOUT_MS = 15_000;

export interface ModelHealth {
  ok: boolean;
  ms: number;
  consecutiveFails: number;
  lastCheck: string;
  lastError?: string;
}

export interface MaintenanceEvent {
  at: string;
  level: 'info' | 'warn' | 'error';
  message: string;
}

export interface MaintenanceState {
  order: string[];
  models: Record<string, ModelHealth>;
  events: MaintenanceEvent[];
  /** Tháng → các mốc % đã cảnh báo (mỗi mốc 1 lần/tháng). */
  budgetAlerts: Record<string, number[]>;
  lastRun?: string;
  /** Lúc có người giành lượt "Kiểm tra ngay" — chặn nhiều lượt chạy cùng lúc. */
  claimedAt?: string;
}

export interface StateStore {
  get(): Promise<MaintenanceState | null>;
  set(state: MaintenanceState): Promise<void>;
  /** Giành lượt chạy thủ công: true nếu chưa ai giành/chạy trong `cooldownMs`. Phải nguyên tử. */
  claimRun(nowIso: string, cooldownMs: number): Promise<boolean>;
}

/** Lần gần nhất có lượt chạy hoặc có người giành lượt. */
export function lastActivity(state: MaintenanceState | null | undefined): number {
  return Math.max(Date.parse(state?.lastRun ?? '') || 0, Date.parse(state?.claimedAt ?? '') || 0);
}

function claimOn(state: MaintenanceState | null, nowIso: string, cooldownMs: number): MaintenanceState | null {
  if (Date.parse(nowIso) - lastActivity(state) <= cooldownMs) return null;
  return { ...(state ?? emptyState()), claimedAt: nowIso };
}

export type PingFn = (model: string) => Promise<{ ms: number; costUsd: number }>;

export function memoryStateStore(): StateStore {
  let value: MaintenanceState | null = null;
  return {
    async get() {
      return value ? structuredClone(value) : null;
    },
    async set(state) {
      value = structuredClone(state);
    },
    async claimRun(nowIso, cooldownMs) {
      // Không có await trước khi ghi → nguyên tử trong 1 tiến trình.
      const next = claimOn(value, nowIso, cooldownMs);
      if (next) value = structuredClone(next);
      return !!next;
    },
  };
}

/** Chạy máy (npm run dev): lưu ở file JSON (không commit). */
export function fileStateStore(path: string): StateStore {
  const read = async (): Promise<MaintenanceState | null> => {
    try {
      return JSON.parse(await fs.readFile(path, 'utf8'));
    } catch {
      return null;
    }
  };
  let lock: Promise<unknown> = Promise.resolve();
  return {
    get: read,
    async set(state) {
      await fs.mkdir(dirname(path), { recursive: true });
      await fs.writeFile(path, JSON.stringify(state, null, 2));
    },
    claimRun(nowIso, cooldownMs) {
      // Xếp hàng: đọc–xét–ghi của lượt sau chỉ bắt đầu khi lượt trước xong.
      const result = lock.then(async () => {
        const next = claimOn(await read(), nowIso, cooldownMs);
        if (next) {
          await fs.mkdir(dirname(path), { recursive: true });
          await fs.writeFile(path, JSON.stringify(next, null, 2));
        }
        return !!next;
      });
      lock = result.catch(() => {});
      return result;
    },
  };
}

/** Netlify: dùng chung giữa hàm chạy theo lịch, API tình trạng và các hàm AI. */
export function netlifyBlobsStateStore(): StateStore {
  const store = async () => {
    const { getStore } = await import('@netlify/blobs');
    return getStore({ name: 'maintenance', consistency: 'strong' });
  };
  return {
    async get() {
      return ((await (await store()).get('state', { type: 'json' })) as MaintenanceState | null) ?? null;
    },
    async set(state) {
      await (await store()).setJSON('state', state);
    },
    async claimRun(nowIso, cooldownMs) {
      // Ghi có điều kiện theo ETag: nhiều instance bấm cùng lúc thì chỉ 1 bên ghi được.
      const s = await store();
      const current = await s.getWithMetadata('state', { type: 'json' });
      const next = claimOn((current?.data as MaintenanceState | undefined) ?? null, nowIso, cooldownMs);
      if (!next) return false;
      const result = current
        ? await s.setJSON('state', next, { onlyIfMatch: current.etag! })
        : await s.setJSON('state', next, { onlyIfNew: true });
      return result.modified;
    },
  };
}

let defaultStateStore: StateStore = memoryStateStore();
export function setStateStore(store: StateStore): void {
  defaultStateStore = store;
}
export function getStateStore(): StateStore {
  return defaultStateStore;
}

const emptyState = (): MaintenanceState => ({ order: [...CANDIDATE_MODELS], models: {}, events: [], budgetAlerts: {} });

/** Thứ tự model nên dùng. Chỉ đảo khi model chính hỏng liền FAILS_TO_DEMOTE lần VÀ dự phòng
 *  đang khỏe; cả hai cùng ốm thì giữ mặc định (gọi chồng vẫn lo phần còn lại). */
export function decideOrder(models: Record<string, ModelHealth>): string[] {
  const [primary, backup] = CANDIDATE_MODELS;
  const p = models[primary];
  const b = models[backup];
  if (p && b && p.consecutiveFails >= FAILS_TO_DEMOTE && b.consecutiveFails === 0) return [backup, primary];
  return [primary, backup];
}

function defaultPing(apiKey: string): PingFn {
  return async (model) => {
    const started = Date.now();
    const response = await new GoogleGenAI({
      apiKey,
      httpOptions: { timeout: PING_TIMEOUT_MS, retryOptions: { attempts: 1 } },
    }).models.generateContent({
      model,
      contents: { role: 'user', parts: [{ text: 'Trả lời đúng một chữ: ok' }] },
      config: { maxOutputTokens: 16, thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL } },
    });
    if (!(response.text || '').trim()) throw new Error('Model trả về rỗng');
    return { ms: Date.now() - started, costUsd: estimateCostUsd(model, response.usageMetadata) };
  };
}

/** Một lượt bảo trì. Không bao giờ ném lỗi ra ngoài vì model hỏng — chỉ ghi vào trạng thái. */
export async function runMaintenance(opts: {
  apiKey?: string;
  store?: StateStore;
  budget?: BudgetStore;
  ping?: PingFn;
  now?: Date;
}): Promise<MaintenanceState> {
  const store = opts.store ?? getStateStore();
  const budget = opts.budget ?? getBudgetStore();
  const now = opts.now ?? new Date();
  const iso = now.toISOString();
  const ping = opts.ping ?? defaultPing(opts.apiKey ?? '');
  const state = (await store.get()) ?? emptyState();
  const log = (level: MaintenanceEvent['level'], message: string) => state.events.push({ at: iso, level, message });

  const month = monthKey(now);
  let spent = await budget.get(month);

  if (spent >= MONTHLY_BUDGET_USD) {
    // Hết trần thì không gọi thử nữa — không tiêu thêm đồng nào.
  } else {
    // Gọi thử song song: cả lượt tối đa ~PING_TIMEOUT_MS thay vì cộng dồn từng model.
    const results = await Promise.allSettled(CANDIDATE_MODELS.map((model) => ping(model)));
    for (const [i, model] of CANDIDATE_MODELS.entries()) {
      const prev = state.models[model];
      const r = results[i];
      if (r.status === 'fulfilled') {
        const { ms, costUsd } = r.value;
        if (costUsd > 0) {
          try {
            spent = await budget.add(month, costUsd);
          } catch (error: any) {
            // Ghi tiền lỗi không được làm hỏng cả lượt bảo trì (vẫn lưu tình trạng model).
            console.error('[maintenance] không ghi được tiền gọi thử', { message: error?.message });
          }
        }
        if (prev && !prev.ok) log('info', `${model} đã hoạt động lại (${ms} ms).`);
        state.models[model] = { ok: true, ms, consecutiveFails: 0, lastCheck: iso };
      } else {
        const lastError = String(r.reason?.message || r.reason).slice(0, 200);
        const consecutiveFails = (prev?.consecutiveFails ?? 0) + 1;
        if (consecutiveFails === 1) log('warn', `${model} không phản hồi: ${lastError}`);
        state.models[model] = { ok: false, ms: 0, consecutiveFails, lastCheck: iso, lastError };
      }
    }

    const order = decideOrder(state.models);
    if (order[0] !== state.order[0]) {
      if (order[0] === CANDIDATE_MODELS[0]) log('info', `Đã đổi về model chính ${order[0]}.`);
      else log('warn', `Model chính hỏng ${FAILS_TO_DEMOTE} lần liền — tạm dùng ${order[0]} làm model chính.`);
    }
    state.order = order;
  }

  const pct = (spent / MONTHLY_BUDGET_USD) * 100;
  const alerted = new Set(state.budgetAlerts[month] ?? []);
  for (const level of BUDGET_ALERT_LEVELS) {
    if (pct >= level && !alerted.has(level)) {
      alerted.add(level);
      log(
        level >= 100 ? 'error' : 'warn',
        level >= 100
          ? `Đã hết hạn mức AI tháng ${month} ($${spent.toFixed(2)} / $${MONTHLY_BUDGET_USD}) — AI tạm tắt tới ngày 1 tháng sau.`
          : `Chi tiêu AI tháng ${month} đã chạm ${level}% hạn mức ($${spent.toFixed(2)} / $${MONTHLY_BUDGET_USD}).`
      );
    }
  }
  state.budgetAlerts = { [month]: [...alerted].sort((a, b) => a - b) }; // chỉ giữ tháng hiện tại

  state.events = state.events.slice(-MAX_EVENTS);
  state.lastRun = iso;
  await store.set(state);
  return state;
}

/** Thứ tự model cho AI. Đọc kho tối đa MODEL_ORDER_CACHE_MS/lần; kho lỗi hoặc dữ liệu
 *  lạ (model không nằm trong CANDIDATE_MODELS) → thứ tự mặc định. */
export async function readModelOrder(
  store: StateStore,
  nowMs: number,
  cache: { value: null | { order: string[]; at: number } }
): Promise<string[]> {
  if (cache.value && nowMs - cache.value.at < MODEL_ORDER_CACHE_MS) return cache.value.order;
  let order = [...CANDIDATE_MODELS];
  try {
    const saved = (await store.get())?.order;
    if (
      Array.isArray(saved) &&
      saved.length === CANDIDATE_MODELS.length &&
      saved.every((m) => CANDIDATE_MODELS.includes(m)) &&
      new Set(saved).size === saved.length
    ) {
      order = saved;
    }
  } catch (error: any) {
    console.error('[maintenance] không đọc được thứ tự model', { message: error?.message });
  }
  cache.value = { order, at: nowMs };
  return order;
}

const sharedOrderCache: { value: null | { order: string[]; at: number } } = { value: null };
export function getModelOrder(): Promise<string[]> {
  return readModelOrder(getStateStore(), Date.now(), sharedOrderCache);
}
