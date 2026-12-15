import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  guardApiRequest,
  resetRateLimitForTests,
  RATE_LIMIT_PER_MINUTE,
  RATE_LIMIT_PER_CODE_PER_MINUTE,
  parseAccessCodes,
} from '../src/server/apiGuard';

const CODES = 'shop-q1-abc123, shop-hn-xyz789';
const req = (ip: string, now: number, accessCode: string | null = 'shop-q1-abc123', allowedCodes: string | undefined = CODES) =>
  guardApiRequest({ route: 'describe', method: 'POST', contentType: 'application/json', ip, now, accessCode, allowedCodes });

// Nâng 15/12/2026 (Trung duyệt Gói 1): cả shop đi chung 1 IP, mỗi lần AI hỏi lại cũng tính 1 lượt.
test('giới hạn mỗi IP: hỏi AI 15/phút, đọc ảnh 10/phút', () => {
  assert.equal(RATE_LIMIT_PER_MINUTE.analyze, 15);
  assert.equal(RATE_LIMIT_PER_MINUTE.describe, 10);
});

test('describe limit is 10/min per IP', () => {
  resetRateLimitForTests();
  const now = 1_000_000;
  for (let i = 0; i < 10; i++) assert.equal(req('1.1.1.1', now + i), null);
  const blocked = req('1.1.1.1', now + 10);
  assert.equal(blocked?.status, 429);
  assert.ok(typeof blocked?.retryAfterSec === 'number' && blocked.retryAfterSec > 0);
  assert.equal(req('2.2.2.2', now + 10), null);
});

test('thí điểm: chưa đặt SHOP_ACCESS_CODES → AI mở, không cần mã (vẫn có giới hạn lượt và trần $20)', () => {
  // Trung chốt 15/12/2026: giai đoạn thí điểm để AI tự do.
  resetRateLimitForTests();
  assert.equal(req('1.1.1.1', 0, null, ''), null);
  assert.equal(req('1.1.1.2', 0, null, '\n'), null); // (undefined thì hàm req tự dùng mã mặc định)
  assert.equal(req('1.1.1.3', 0, 'ma-bat-ky', '  '), null);
});

test('khóa: có đặt SHOP_ACCESS_CODES nhưng không mã nào hợp lệ → chặn (503), không lỡ tay mở công khai', () => {
  resetRateLimitForTests();
  assert.equal(req('1.1.1.1', 0, 'shop-q1-abc123', 'ngan')?.status, 503); // mã dưới 6 ký tự bị bỏ
});

test('vẫn giới hạn số lượt mỗi phút khi AI mở', () => {
  resetRateLimitForTests();
  for (let i = 0; i < RATE_LIMIT_PER_MINUTE.describe; i++) assert.equal(req('9.9.9.9', i, null, ''), null);
  assert.equal(req("9.9.9.9", 20, null, '')?.status, 429);
});

test('khóa: thiếu mã / sai mã → 401 kèm code ACCESS_CODE; đúng mã (bất kỳ shop) → qua', () => {
  resetRateLimitForTests();
  const missing = req('1.1.1.1', 0, null);
  assert.equal(missing?.status, 401);
  assert.equal(missing?.code, 'ACCESS_CODE');
  assert.equal(req('1.1.1.1', 1, 'sai-ma-123')?.status, 401);
  assert.equal(req('1.1.1.1', 2, 'shop-hn-xyz789'), null);
  assert.equal(req('1.1.1.1', 3, ' shop-q1-abc123 '), null);
});

test('khóa: sai quá 10 lần trong 10 phút → chặn cả mã đúng từ IP đó', () => {
  resetRateLimitForTests();
  for (let i = 0; i < 10; i++) assert.equal(req('9.9.9.9', i, 'doan-ma-' + i)?.status, 401);
  assert.equal(req('9.9.9.9', 20, 'shop-q1-abc123')?.status, 429);
  assert.equal(req('8.8.8.8', 20, 'shop-q1-abc123'), null);
  assert.equal(req('9.9.9.9', 10 * 60_000 + 1000, 'shop-q1-abc123'), null);
});

test('giới hạn theo mã: 1 mã dùng từ nhiều IP vẫn bị chặn khi vượt mức', () => {
  resetRateLimitForTests();
  const limit = RATE_LIMIT_PER_CODE_PER_MINUTE.describe;
  for (let i = 0; i < limit; i++) assert.equal(req(`10.0.0.${i}`, i), null);
  assert.equal(req('10.0.1.1', limit + 1)?.status, 429);
});

test('parseAccessCodes tách dấu phẩy, bỏ mã quá ngắn', () => {
  assert.deepEqual(parseAccessCodes(' abcdef ,x, 1234567 '), ['abcdef', '1234567']);
});

// Thử tải 15/12/2026: câu trả lời lấy từ bộ nhớ (không gọi AI, không tốn tiền) không được
// ăn vào giới hạn lượt của cả shop.
test('trả lại lượt: lượt trả từ bộ nhớ không tính vào giới hạn', async () => {
  const { refundRateLimit } = await import('../src/server/apiGuard');
  resetRateLimitForTests();
  const call = (now: number) =>
    guardApiRequest({ route: 'analyze', method: 'POST', contentType: 'application/json', ip: '7.7.7.7', now, accessCode: null, allowedCodes: '' });
  for (let i = 0; i < RATE_LIMIT_PER_MINUTE.analyze; i++) assert.equal(call(i), null);
  assert.equal(call(100)?.status, 429);
  refundRateLimit({ route: 'analyze', ip: '7.7.7.7', accessCode: null });
  assert.equal(call(200), null);
  assert.equal(call(300)?.status, 429);
});
