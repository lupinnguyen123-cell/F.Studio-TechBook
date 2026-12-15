import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GEMINI_FALLBACK_MODEL,
  GEMINI_MODEL,
  generateWithFallback,
  isOverloadError,
} from '../src/server/geminiClient';
import { mapGeminiError } from '../src/server/geminiAnalysis';

const overloaded = Object.assign(new Error('Retryable HTTP Error: Service Unavailable'), { status: 503 });
const busy429 = Object.assign(new Error('RESOURCE_EXHAUSTED'), { status: 429 });
const badKey = Object.assign(new Error('API_KEY_INVALID'), { status: 400 });

test('nhận diện lỗi quá tải: 503, 429, hết giờ; không tính lỗi khóa API', () => {
  assert.equal(isOverloadError(overloaded), true);
  assert.equal(isOverloadError(new Error('{"error":{"code":503,"status":"UNAVAILABLE"}}')), true);
  assert.equal(isOverloadError(busy429), true);
  assert.equal(isOverloadError(Object.assign(new Error('The operation was aborted due to timeout'), { name: 'TimeoutError' })), true);
  assert.equal(isOverloadError(badKey), false);
});

test('model chính trả lời được → không gọi model dự phòng', async () => {
  const calls: string[] = [];
  const r = await generateWithFallback('k', { contents: 'x' }, async (model) => {
    calls.push(model);
    return { text: 'ok' } as any;
  });
  assert.deepEqual(calls, [GEMINI_MODEL]);
  assert.equal(r.model, GEMINI_MODEL);
});

test('model chính quá tải → chuyển ngay sang model dự phòng, mỗi model chỉ gọi 1 lần', async () => {
  const calls: { model: string; timeoutMs: number }[] = [];
  const r = await generateWithFallback('k', { contents: 'x' }, async (model, _req, timeoutMs) => {
    calls.push({ model, timeoutMs });
    if (model === GEMINI_MODEL) throw overloaded;
    return { text: 'ok' } as any;
  });
  assert.deepEqual(calls.map((c) => c.model), [GEMINI_MODEL, GEMINI_FALLBACK_MODEL]);
  assert.equal(r.model, GEMINI_FALLBACK_MODEL);
  // Tổng thời gian chờ tối đa phải dưới 25 giây (app tự ngắt ở giây 25).
  assert.ok(calls.reduce((s, c) => s + c.timeoutMs, 0) < 25_000);
  // Gemini trả 400 Bad Request ngay nếu giới hạn thời gian dưới 10 giây (đo 15/12/2026).
  for (const c of calls) assert.ok(c.timeoutMs >= 10_000, `${c.model}: ${c.timeoutMs}ms < 10s`);
});

test('lỗi không phải quá tải (khóa API sai) → không thử model dự phòng, ném lỗi gốc', async () => {
  const calls: string[] = [];
  await assert.rejects(
    generateWithFallback('k', { contents: 'x' }, async (model) => {
      calls.push(model);
      throw badKey;
    }),
    badKey
  );
  assert.deepEqual(calls, [GEMINI_MODEL]);
});

test('cả 2 model quá tải → ném lỗi, báo người dùng là Gemini quá tải', async () => {
  await assert.rejects(
    generateWithFallback('k', { contents: 'x' }, async () => {
      throw overloaded;
    }),
    (e: any) => mapGeminiError(e).status === 503
  );
});
