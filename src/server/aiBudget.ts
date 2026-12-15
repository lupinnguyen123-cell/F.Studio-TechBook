import { promises as fs } from 'node:fs';
import { dirname } from 'node:path';

/** Trần chi tiêu AI mỗi tháng (USD) — Trung chốt 15/12/2026, tiền túi Trung trả.
 *  Đây là trần app TỰ ĐẾM từ số token Gemini báo về × bảng giá: có thể lệch vài cent so
 *  với hóa đơn Google (ví dụ lượt bị hủy giữa chừng khi gọi chồng không được tính).
 *  Lớp bảo vệ thứ hai: đặt cảnh báo ngân sách trong Google AI Studio / Cloud Billing. */
export const MONTHLY_BUDGET_USD = 20;

/** Giá trả phí USD / 1 triệu token (aistudio.google.com/docs/pricing, đọc 15/12/2026).
 *  Đổi model trong geminiClient.ts thì phải thêm giá ở đây. */
export const MODEL_PRICES_PER_MILLION: Record<string, { input: number; output: number }> = {
  'gemini-3.1-flash-lite': { input: 0.25, output: 1.5 },
  'gemini-3.5-flash-lite': { input: 0.3, output: 2.5 },
  // Giá tới 31/12/2026; từ 01/01/2027 gấp đôi ($1.50 / $7.50).
  'gemini-3.6-flash': { input: 0.75, output: 3.75 },
};

// Model không có trong bảng → tính theo giá đắt nhất trong bảng: thà chặn sớm còn hơn vượt trần.
const UNKNOWN_PRICE = Object.values(MODEL_PRICES_PER_MILLION).reduce(
  (max, p) => ({ input: Math.max(max.input, p.input), output: Math.max(max.output, p.output) }),
  { input: 0, output: 0 }
);

export interface TokenUsage {
  promptTokenCount?: number;
  candidatesTokenCount?: number;
  thoughtsTokenCount?: number;
}

/** Tiền 1 lượt gọi. Token suy nghĩ (thinking) Google tính như token ra. */
export function estimateCostUsd(model: string, usage: TokenUsage | undefined): number {
  const price = MODEL_PRICES_PER_MILLION[model] ?? UNKNOWN_PRICE;
  const input = usage?.promptTokenCount ?? 0;
  const output = (usage?.candidatesTokenCount ?? 0) + (usage?.thoughtsTokenCount ?? 0);
  return (input * price.input + output * price.output) / 1_000_000;
}

/** Tháng theo giờ Việt Nam (UTC+7, không có giờ mùa hè): "YYYY-MM". */
export function monthKey(now: Date): string {
  return new Date(now.getTime() + 7 * 3_600_000).toISOString().slice(0, 7);
}

export class BudgetExceededError extends Error {
  constructor(public spentUsd: number) {
    super(`AI_BUDGET_EXCEEDED: đã dùng $${spentUsd.toFixed(2)} / $${MONTHLY_BUDGET_USD}`);
    this.name = 'BudgetExceededError';
  }
}

export interface BudgetStore {
  get(month: string): Promise<number>;
  add(month: string, usd: number): Promise<number>;
}

export function memoryBudgetStore(): BudgetStore {
  const totals = new Map<string, number>();
  return {
    async get(month) {
      return totals.get(month) ?? 0;
    },
    async add(month, usd) {
      const next = (totals.get(month) ?? 0) + usd;
      totals.set(month, next);
      return next;
    },
  };
}

/** Chạy máy (npm run dev): lưu vào file JSON để khởi động lại không mất số đã tiêu. */
export function fileBudgetStore(path: string): BudgetStore {
  const read = async (): Promise<Record<string, number>> => {
    try {
      return JSON.parse(await fs.readFile(path, 'utf8'));
    } catch {
      return {};
    }
  };
  return {
    async get(month) {
      return (await read())[month] ?? 0;
    },
    async add(month, usd) {
      const all = await read();
      all[month] = (all[month] ?? 0) + usd;
      await fs.mkdir(dirname(path), { recursive: true });
      await fs.writeFile(path, JSON.stringify(all, null, 2));
      return all[month];
    },
  };
}

/** Netlify (production): mọi instance function dùng chung 1 con số qua Netlify Blobs.
 *  Cộng dồn bằng ghi có điều kiện (ETag) + thử lại, để 2 lượt cùng lúc không đè mất nhau. */
export function netlifyBlobsBudgetStore(): BudgetStore {
  const store = async () => {
    const { getStore } = await import('@netlify/blobs');
    return getStore({ name: 'ai-budget', consistency: 'strong' });
  };
  return {
    async get(month) {
      const value = await (await store()).get(month, { type: 'json' });
      return Number(value?.usd) || 0;
    },
    async add(month, usd) {
      const s = await store();
      for (let attempt = 0; attempt < 5; attempt++) {
        const current = await s.getWithMetadata(month, { type: 'json' });
        const next = (Number(current?.data?.usd) || 0) + usd;
        const result = current
          ? await s.setJSON(month, { usd: next }, { onlyIfMatch: current.etag! })
          : await s.setJSON(month, { usd: next }, { onlyIfNew: true });
        if (result.modified) return next;
      }
      throw new Error('ai-budget: không ghi được số tiền sau 5 lần thử');
    },
  };
}

let defaultStore: BudgetStore = memoryBudgetStore();

/** server.ts và Netlify Functions gọi 1 lần lúc khởi động để chọn nơi lưu. */
export function setBudgetStore(store: BudgetStore): void {
  defaultStore = store;
}

export function getBudgetStore(): BudgetStore {
  return defaultStore;
}
