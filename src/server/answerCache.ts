import { createHash } from 'node:crypto';
import type { AnalyzeData } from './geminiAnalysis';

/** Lưu câu trả lời AI cho câu hỏi giống hệt (Gói 1, Trung duyệt 15/12/2026): cùng hãng,
 *  cùng mô tả (bỏ qua hoa/thường, khoảng trắng), không ảnh, lượt hỏi đầu. Lần sau trả ngay —
 *  không gọi AI nên không lỗi, không tốn tiền. Lưu 7 ngày.
 *  Khóa có kèm dấu vân tay của quy tắc gửi AI: đổi quy tắc (T&C, biên bản…) → khóa đổi theo,
 *  không trả lại câu trả lời cũ viết theo quy tắc cũ. */
export const ANSWER_CACHE_TTL_MS = 7 * 24 * 3600_000;

export interface AnswerCache {
  get(key: string): Promise<AnalyzeData | null>;
  set(key: string, data: AnalyzeData): Promise<void>;
}

let rulesFingerprint = '';
/** geminiAnalysis.ts gọi 1 lần với toàn bộ quy tắc cố định gửi cho AI. */
export function setRulesFingerprint(rules: string): void {
  rulesFingerprint = createHash('sha256').update(rules).digest('hex').slice(0, 12);
}

export function answerCacheKey(brandId: string, description: string): string {
  const text = description.toLowerCase().replace(/\s+/g, ' ').trim();
  return createHash('sha256').update(`v1|${rulesFingerprint}|${brandId}|${text}`).digest('hex');
}

export function memoryAnswerCache(now: () => number = Date.now): AnswerCache {
  const items = new Map<string, { at: number; data: AnalyzeData }>();
  return {
    async get(key) {
      const hit = items.get(key);
      if (!hit) return null;
      if (now() - hit.at > ANSWER_CACHE_TTL_MS) {
        items.delete(key);
        return null;
      }
      return hit.data;
    },
    async set(key, data) {
      if (items.size >= 2000) items.delete(items.keys().next().value!);
      items.set(key, { at: now(), data });
    },
  };
}

/** Netlify: mọi instance dùng chung qua Netlify Blobs. */
export function netlifyBlobsAnswerCache(now: () => number = Date.now): AnswerCache {
  const store = async () => {
    const { getStore } = await import('@netlify/blobs');
    return getStore({ name: 'ai-answers' });
  };
  return {
    async get(key) {
      const hit = (await (await store()).get(key, { type: 'json' })) as { at: number; data: AnalyzeData } | null;
      if (!hit || now() - hit.at > ANSWER_CACHE_TTL_MS) return null;
      return hit.data;
    },
    async set(key, data) {
      await (await store()).setJSON(key, { at: now(), data });
    },
  };
}

let current: AnswerCache = memoryAnswerCache();
export function setAnswerCache(cache: AnswerCache): void {
  current = cache;
}
export function getAnswerCache(): AnswerCache {
  return current;
}
