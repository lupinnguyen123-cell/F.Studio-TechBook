import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FALLBACK_TIMEOUT_MS,
  GEMINI_FALLBACK_MODEL,
  GEMINI_MODEL,
  HEDGE_DELAY_MS,
  PRIMARY_TIMEOUT_MS,
  generateWithFallback,
  isOverloadError,
  type GenerateFn,
} from '../src/server/geminiClient';
import { BudgetExceededError, memoryBudgetStore, monthKey } from '../src/server/aiBudget';
import { mapGeminiError } from '../src/server/geminiAnalysis';

const overloaded = Object.assign(new Error('Retryable HTTP Error: Service Unavailable'), { status: 503 });
const busy429 = Object.assign(new Error('RESOURCE_EXHAUSTED'), { status: 429 });
const badKey = Object.assign(new Error('API_KEY_INVALID'), { status: 400 });
const NOW = new Date('2026-12-15T05:00:00Z');
const usage = { promptTokenCount: 1000, candidatesTokenCount: 100 };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Model giả: trả lời sau `ms`, hoặc ném lỗi; ghi lại tín hiệu hủy của từng lượt. */
type Step = { ms: number; error?: unknown };
/** plan[model]: 1 kết quả cho mọi lượt, hoặc mảng kết quả theo từng lượt gọi model đó. */
function fake(plan: Record<string, Step | Step[]>) {
  const calls: { model: string; timeoutMs: number; signal?: AbortSignal }[] = [];
  const generate: GenerateFn = async (model, request, timeoutMs) => {
    const nth = calls.filter((c) => c.model === model).length;
    calls.push({ model, timeoutMs, signal: request.config?.abortSignal });
    const entry = plan[model];
    const p = Array.isArray(entry) ? entry[Math.min(nth, entry.length - 1)] : entry;
    await sleep(p.ms);
    if (p.error) throw p.error;
    return { text: model, usageMetadata: usage } as any;
  };
  return { calls, generate };
}
const opts = (extra: object = {}) => ({ store: memoryBudgetStore(), now: NOW, hedgeDelayMs: 30, retryDelayMs: 10, ...extra });

test('nhận diện lỗi quá tải: 503, 429, hết giờ; không tính lỗi khóa API', () => {
  assert.equal(isOverloadError(overloaded), true);
  assert.equal(isOverloadError(new Error('{"error":{"code":503,"status":"UNAVAILABLE"}}')), true);
  assert.equal(isOverloadError(busy429), true);
  assert.equal(isOverloadError(Object.assign(new Error('The operation was aborted due to timeout'), { name: 'TimeoutError' })), true);
  assert.equal(isOverloadError(badKey), false);
});

test('thời gian: mỗi lượt gọi ≥ 10 giây; máy chủ dừng trước app ≥ 5 giây; app ngắt trước Netlify (60 giây)', async () => {
  const { DEADLINE_MS, NETLIFY_DEADLINE_MS } = await import('../src/server/geminiClient');
  const { AI_REQUEST_TIMEOUT_MS } = await import('../src/api/client');
  assert.ok(PRIMARY_TIMEOUT_MS >= 10_000 && FALLBACK_TIMEOUT_MS >= 10_000);
  assert.ok(DEADLINE_MS + 5_000 <= AI_REQUEST_TIMEOUT_MS);
  assert.ok(NETLIFY_DEADLINE_MS + 5_000 <= AI_REQUEST_TIMEOUT_MS);
  assert.ok(AI_REQUEST_TIMEOUT_MS < 60_000);
  // Thử tải 15/12/2026: model chính thường mất 5–9 giây → gọi chồng ở giây 4 gần như lượt nào
  // cũng tốn gấp đôi mà model chính vẫn về trước. Dời sang giây 8.
  assert.equal(HEDGE_DELAY_MS, 8_000);
});

test('model chính trả lời nhanh → không gọi dự phòng, ghi tiền vào tháng', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 5 }, [GEMINI_FALLBACK_MODEL]: { ms: 5 } });
  const o = opts();
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, o);
  assert.equal(r.model, GEMINI_MODEL);
  assert.deepEqual(f.calls.map((c) => c.model), [GEMINI_MODEL]);
  assert.ok(r.costUsd > 0);
  assert.equal(await o.store.get(monthKey(NOW)), r.costUsd);
});

test('gọi chồng: model chính chậm quá mốc chờ → gọi thêm dự phòng, lấy bên xong trước, hủy bên kia', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 200 }, [GEMINI_FALLBACK_MODEL]: { ms: 10 } });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts());
  assert.equal(r.model, GEMINI_FALLBACK_MODEL);
  assert.deepEqual(f.calls.map((c) => c.model), [GEMINI_MODEL, GEMINI_FALLBACK_MODEL]);
  assert.equal(f.calls[0].signal?.aborted, true);
});

test('gọi chồng: model chính vẫn về trước dù dự phòng đã chạy → dùng model chính', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 50 }, [GEMINI_FALLBACK_MODEL]: { ms: 300 } });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts());
  assert.equal(r.model, GEMINI_MODEL);
  assert.equal(f.calls[1].signal?.aborted, true);
});

test('model chính báo quá tải ngay → gọi dự phòng liền, không chờ mốc gọi chồng', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 1, error: overloaded }, [GEMINI_FALLBACK_MODEL]: { ms: 5 } });
  const t = Date.now();
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts({ hedgeDelayMs: 5_000 }));
  assert.equal(r.model, GEMINI_FALLBACK_MODEL);
  assert.ok(Date.now() - t < 1_000);
});

test('lỗi không phải quá tải (khóa API sai) → ném lỗi gốc, không gọi dự phòng', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 1, error: badKey }, [GEMINI_FALLBACK_MODEL]: { ms: 5 } });
  await assert.rejects(generateWithFallback('k', { contents: 'x' }, f.generate, opts()), badKey);
  assert.deepEqual(f.calls.map((c) => c.model), [GEMINI_MODEL]);
});

test('cả 2 model quá tải → báo Gemini quá tải (503)', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 1, error: overloaded }, [GEMINI_FALLBACK_MODEL]: { ms: 1, error: overloaded } });
  await assert.rejects(generateWithFallback('k', { contents: 'x' }, f.generate, opts()), (e: any) => mapGeminiError(e).status === 503);
});

test('hết 20 đô trong tháng → không gọi Gemini, báo hết hạn mức', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 1 }, [GEMINI_FALLBACK_MODEL]: { ms: 1 } });
  const o = opts();
  await o.store.add(monthKey(NOW), 20);
  await assert.rejects(generateWithFallback('k', { contents: 'x' }, f.generate, o), BudgetExceededError);
  assert.equal(f.calls.length, 0);
  const mapped = mapGeminiError(new BudgetExceededError(20));
  assert.equal(mapped.code, 'AI_BUDGET');
  assert.match(mapped.error, /hạn mức AI/);
});

test('sang tháng mới → AI mở lại', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 1 }, [GEMINI_FALLBACK_MODEL]: { ms: 1 } });
  const o = opts();
  await o.store.add('2026-11', 25);
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, o);
  assert.equal(r.model, GEMINI_MODEL);
});

test('bộ bảo trì đã đảo thứ tự → model dự phòng được gọi trước, model chính thành dự phòng', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 5 }, [GEMINI_FALLBACK_MODEL]: { ms: 5 } });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts({ models: [GEMINI_FALLBACK_MODEL, GEMINI_MODEL] }));
  assert.equal(r.model, GEMINI_FALLBACK_MODEL);
  assert.deepEqual(f.calls.map((c) => c.model), [GEMINI_FALLBACK_MODEL]);
  assert.equal(f.calls[0].timeoutMs, PRIMARY_TIMEOUT_MS);
});

test('thứ tự đảo + model đứng đầu quá tải → chuyển sang model chính gốc', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 5 }, [GEMINI_FALLBACK_MODEL]: { ms: 1, error: overloaded } });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts({ models: [GEMINI_FALLBACK_MODEL, GEMINI_MODEL] }));
  assert.equal(r.model, GEMINI_MODEL);
});

/** Kho tiền chậm (giống Netlify Blobs mất 2 vòng gọi) để lộ khe hở giữa "trả lời xong" và "ghi tiền". */
function slowBudget(ms: number) {
  const inner = memoryBudgetStore();
  return { get: inner.get, add: async (m: string, usd: number) => { await sleep(ms); return inner.add(m, usd); } };
}

test('review #1: model chính xong ngay trước mốc gọi chồng, ghi tiền chậm → KHÔNG gọi thêm dự phòng', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 5 }, [GEMINI_FALLBACK_MODEL]: { ms: 5 } });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts({ store: slowBudget(120), hedgeDelayMs: 30 }));
  assert.equal(r.model, GEMINI_MODEL);
  assert.deepEqual(f.calls.map((c) => c.model), [GEMINI_MODEL]);
});

test('review #1: dự phòng lỗi trong lúc đang ghi tiền của model chính → vẫn trả lời của model chính', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 60 }, [GEMINI_FALLBACK_MODEL]: { ms: 80, error: overloaded } });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts({ store: slowBudget(100), hedgeDelayMs: 20 }));
  assert.equal(r.model, GEMINI_MODEL);
});

test('review #3: hàm gọi model ném lỗi ngay (không qua Promise) → vẫn chuyển dự phòng / vẫn báo lỗi, không treo', async () => {
  const syncThrow = (err: unknown): GenerateFn => (model, request, timeoutMs) => {
    if (model === GEMINI_MODEL) throw err;
    return Promise.resolve({ text: model, usageMetadata: usage } as any);
  };
  const r = await generateWithFallback('k', { contents: 'x' }, syncThrow(overloaded), opts({ hedgeDelayMs: 5_000 }));
  assert.equal(r.model, GEMINI_FALLBACK_MODEL);
  await assert.rejects(generateWithFallback('k', { contents: 'x' }, syncThrow(badKey), opts({ hedgeDelayMs: 5_000 })), badKey);
});

// 15/12/2026: Google trả 503 chập chờn (đo 1/4 lượt), lượt sau thường được ngay.
// Thử tải 15/12/2026: model dự phòng (3.5-lite) hay báo 503 hơn → lần thử lại đầu dùng model chính.
test('cả 2 model quá tải → thử lại bằng model CHÍNH trước, được thì trả lời', async () => {
  const f = fake({
    [GEMINI_MODEL]: [{ ms: 5, error: overloaded }, { ms: 5 }],
    [GEMINI_FALLBACK_MODEL]: { ms: 5, error: overloaded },
  });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts());
  assert.equal(r.model, GEMINI_MODEL);
  assert.deepEqual(f.calls.map((c) => c.model), [GEMINI_MODEL, GEMINI_FALLBACK_MODEL, GEMINI_MODEL]);
  assert.ok(f.calls[2].timeoutMs >= 10_000);
});

test('thử lại lần 1 vẫn lỗi → lần 2 bằng model dự phòng', async () => {
  const f = fake({
    [GEMINI_MODEL]: { ms: 5, error: overloaded },
    [GEMINI_FALLBACK_MODEL]: [{ ms: 5, error: overloaded }, { ms: 5 }],
  });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts());
  assert.equal(r.model, GEMINI_FALLBACK_MODEL);
  assert.deepEqual(f.calls.map((c) => c.model), [GEMINI_MODEL, GEMINI_FALLBACK_MODEL, GEMINI_MODEL, GEMINI_FALLBACK_MODEL]);
});

test('thử lại vẫn quá tải → báo lỗi, thử lại tối đa 2 lần', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 5, error: overloaded }, [GEMINI_FALLBACK_MODEL]: { ms: 5, error: overloaded } });
  await assert.rejects(generateWithFallback('k', { contents: 'x' }, f.generate, opts()), (e: any) => e.status === 503);
  assert.equal(f.calls.length, 4);
});

test('không còn đủ thời gian trước hạn chót → không thử lại', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 5, error: overloaded }, [GEMINI_FALLBACK_MODEL]: { ms: 5, error: overloaded } });
  await assert.rejects(generateWithFallback('k', { contents: 'x' }, f.generate, opts({ deadlineMs: 2_000 })));
  assert.equal(f.calls.length, 2);
});

// Netlify gói miễn phí cắt mỗi lượt ở 10 giây (15/12/2026): máy chủ tự dừng trước hạn chót,
// trả lỗi quá tải gọn gàng (503 tiếng Việt) thay vì bị Netlify cắt ngang.
test('quá hạn chót → hủy mọi lượt gọi, báo quá tải', async () => {
  const f = fake({ [GEMINI_MODEL]: { ms: 5_000 }, [GEMINI_FALLBACK_MODEL]: { ms: 5_000 } });
  const t0 = Date.now();
  await assert.rejects(
    generateWithFallback('k', { contents: 'x' }, f.generate, opts({ deadlineMs: 150 })),
    (e: any) => isOverloadError(e) && mapGeminiError(e).status === 503
  );
  assert.ok(Date.now() - t0 < 1_000);
  assert.ok(f.calls.every((c) => c.signal?.aborted));
});

test('hạn chót ngắn vẫn thử lại nhanh khi 2 model báo quá tải ngay', async () => {
  const f = fake({
    [GEMINI_MODEL]: [{ ms: 5, error: overloaded }, { ms: 5 }],
    [GEMINI_FALLBACK_MODEL]: { ms: 5, error: overloaded },
  });
  const r = await generateWithFallback('k', { contents: 'x' }, f.generate, opts({ deadlineMs: 9_500 }));
  assert.equal(r.model, GEMINI_MODEL);
  // Gemini báo 400 nếu hạn dưới 10 giây → luôn gửi ≥ 10 giây, máy chủ tự hủy theo hạn chót.
  assert.ok(f.calls.every((c) => c.timeoutMs >= 10_000));
});

test('hạn chót mặc định 50 giây, đặt lại được theo gói Netlify', async () => {
  const { getAiDeadlineMs, setAiDeadlineMs, NETLIFY_DEADLINE_MS } = await import('../src/server/geminiClient');
  assert.equal(getAiDeadlineMs(), 50_000);
  setAiDeadlineMs(NETLIFY_DEADLINE_MS);
  // Netlify gói Personal: 60 giây/lượt; app tự ngắt ở giây 55.
  assert.ok(getAiDeadlineMs() <= 50_000);
  setAiDeadlineMs(9_500);
  assert.equal(getAiDeadlineMs(), 9_500);
  setAiDeadlineMs(50_000);
});
