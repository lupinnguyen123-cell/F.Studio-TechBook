import test from 'node:test';
import assert from 'node:assert/strict';
import { MONTHLY_BUDGET_USD, estimateCostUsd, memoryBudgetStore, monthKey } from '../src/server/aiBudget';

test('trần mỗi tháng là 20 đô', () => {
  assert.equal(MONTHLY_BUDGET_USD, 20);
});

test('tháng tính theo giờ Việt Nam (UTC+7)', () => {
  assert.equal(monthKey(new Date('2026-11-30T16:59:00Z')), '2026-11'); // 23:59 30/11 giờ VN
  assert.equal(monthKey(new Date('2026-11-30T17:00:00Z')), '2026-12'); // 00:00 01/12 giờ VN
});

test('tính tiền theo bảng giá: token suy nghĩ tính như token ra', () => {
  // gemini-3.1-flash-lite: $0.25 / 1M vào, $1.50 / 1M ra
  assert.equal(estimateCostUsd('gemini-3.1-flash-lite', { promptTokenCount: 1_000_000 }), 0.25);
  assert.equal(
    estimateCostUsd('gemini-3.1-flash-lite', { candidatesTokenCount: 600_000, thoughtsTokenCount: 400_000 }),
    1.5
  );
  // gemini-3.5-flash-lite: $0.30 / $2.50
  assert.equal(estimateCostUsd('gemini-3.5-flash-lite', { promptTokenCount: 1_000_000, candidatesTokenCount: 1_000_000 }), 2.8);
});

test('model không có trong bảng giá → tính theo giá đắt nhất trong bảng (thà chặn sớm)', () => {
  assert.ok(estimateCostUsd('model-la', { promptTokenCount: 1_000_000 }) >= 0.3);
});

test('bộ đếm cộng dồn theo từng tháng', async () => {
  const store = memoryBudgetStore();
  await store.add('2026-12', 0.5);
  await store.add('2026-12', 0.25);
  assert.equal(await store.get('2026-12'), 0.75);
  assert.equal(await store.get('2027-01'), 0);
});
