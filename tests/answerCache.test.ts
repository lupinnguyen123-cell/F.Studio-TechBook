import test from 'node:test';
import assert from 'node:assert/strict';
import { answerCacheKey, memoryAnswerCache, setAnswerCache, ANSWER_CACHE_TTL_MS } from '../src/server/answerCache';
import { analyzeWithGemini } from '../src/server/geminiAnalysis';

// Gói 1 (Trung duyệt 15/12/2026): câu hỏi giống hệt (cùng hãng, không ảnh, lượt đầu) trả lời
// ngay từ bộ nhớ — không gọi AI nên không thể lỗi, không tốn tiền.
const cached = { kind: 'answer' as const, result: 'ĐÃ LƯU', source: 'ai' as const };

test('khóa bỏ qua hoa/thường và khoảng trắng thừa, khác hãng thì khác khóa', () => {
  assert.equal(answerCacheKey('Apple', '  iPhone   báo SOS '), answerCacheKey('Apple', 'iphone báo sos'));
  assert.notEqual(answerCacheKey('Apple', 'iphone báo sos'), answerCacheKey('Garmin', 'iphone báo sos'));
  assert.notEqual(answerCacheKey('Apple', 'iphone báo sos'), answerCacheKey('Apple', 'iphone báo sos mất sóng'));
});

test('bộ nhớ hết hạn sau 7 ngày', async () => {
  let now = 0;
  const c = memoryAnswerCache(() => now);
  await c.set('k', cached);
  assert.deepEqual(await c.get('k'), cached);
  now = ANSWER_CACHE_TTL_MS + 1;
  assert.equal(await c.get('k'), null);
  assert.equal(ANSWER_CACHE_TTL_MS, 7 * 24 * 3600_000);
});

test('câu hỏi đã lưu → trả ngay, không cần gọi AI (khóa API rỗng vẫn trả)', async () => {
  const c = memoryAnswerCache();
  setAnswerCache(c);
  await c.set(answerCacheKey('Apple', 'iphone 15 báo sos mất sóng'), cached);
  const r = await analyzeWithGemini('', { brandId: 'Apple', errorDescription: 'iPhone 15 báo SOS mất sóng' });
  assert.ok(r.ok && r.data.kind === 'answer' && r.data.result === 'ĐÃ LƯU');
  assert.ok(r.ok && r.fromCache === true);
});

test('kèm ảnh hoặc đang trả lời câu hỏi bổ sung → không dùng bộ nhớ', async () => {
  const c = memoryAnswerCache();
  setAnswerCache(c);
  await c.set(answerCacheKey('Apple', 'iphone 15 báo sos mất sóng'), cached);
  const withQa = await analyzeWithGemini('', {
    brandId: 'Apple',
    errorDescription: 'iphone 15 báo sos mất sóng',
    clarifications: [{ question: 'iOS bao nhiêu?', answer: '18' }],
    round: 1,
  });
  assert.ok(!withQa.ok && withQa.status === 503);
  const png = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d4944415478da63f8ffff3f0005fe02fea7d6a5ed0000000049454e44ae426082', 'hex').toString('base64');
  const withImage = await analyzeWithGemini('', { brandId: 'Apple', errorDescription: 'iphone 15 báo sos mất sóng', images: [`data:image/png;base64,${png}`] });
  assert.ok(!withImage.ok);
});
