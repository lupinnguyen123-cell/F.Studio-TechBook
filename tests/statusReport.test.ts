import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStatusReport, runMaintenanceIfDue } from '../src/server/statusReport';
import { MANUAL_RUN_COOLDOWN_MS, memoryStateStore } from '../src/server/maintenance';
import { MONTHLY_BUDGET_USD, memoryBudgetStore, monthKey } from '../src/server/aiBudget';
import { GEMINI_FALLBACK_MODEL, GEMINI_MODEL } from '../src/server/geminiClient';

const NOW = new Date('2026-12-15T05:00:00Z');
const okPing = async () => ({ ms: 50, costUsd: 0 });

test('báo cáo: chưa chạy lần nào → thứ tự mặc định, có tiền tháng, có kết quả rà thư viện', async () => {
  const budget = memoryBudgetStore();
  await budget.add(monthKey(NOW), 1.25);
  const r = await buildStatusReport({ store: memoryStateStore(), budget, now: NOW });
  assert.deepEqual(r.order, [GEMINI_MODEL, GEMINI_FALLBACK_MODEL]);
  assert.deepEqual(r.budget, { month: '2026-12', spentUsd: 1.25, capUsd: MONTHLY_BUDGET_USD });
  assert.equal(r.lastRun, null);
  assert.ok(r.library.total > 200);
  assert.ok(Array.isArray(r.library.issues));
  assert.equal(r.canRunNow, true);
});

test('nút Kiểm tra ngay: chạy được 1 lần / 5 phút, bấm lại sớm thì chỉ trả báo cáo cũ', async () => {
  const store = memoryStateStore();
  const budget = memoryBudgetStore();
  let calls = 0;
  const ping = async () => { calls++; return { ms: 50, costUsd: 0 }; };

  const first = await runMaintenanceIfDue({ store, budget, ping, now: NOW });
  assert.equal(first.ranNow, true);
  assert.equal(calls, 2);
  assert.equal(first.report.canRunNow, false);

  const early = await runMaintenanceIfDue({ store, budget, ping, now: new Date(NOW.getTime() + 60_000) });
  assert.equal(early.ranNow, false);
  assert.equal(calls, 2);

  const later = await runMaintenanceIfDue({ store, budget, ping: okPing, now: new Date(NOW.getTime() + MANUAL_RUN_COOLDOWN_MS + 1) });
  assert.equal(later.ranNow, true);
});

test('báo cáo không chứa khóa hay mã bí mật', async () => {
  process.env.GEMINI_API_KEY = 'KHOA-BI-MAT-123';
  const r = await buildStatusReport({ store: memoryStateStore(), budget: memoryBudgetStore(), now: NOW });
  assert.ok(!JSON.stringify(r).includes('KHOA-BI-MAT-123'));
});

test('review #2: bấm "Kiểm tra ngay" dồn dập cùng lúc → chỉ 1 lượt gọi thử chạy', async () => {
  const store = memoryStateStore();
  const budget = memoryBudgetStore();
  let calls = 0;
  const ping = async () => { calls++; await new Promise((r) => setTimeout(r, 50)); return { ms: 50, costUsd: 0 }; };
  const results = await Promise.all(Array.from({ length: 20 }, () => runMaintenanceIfDue({ store, budget, ping, now: NOW })));
  assert.equal(results.filter((r) => r.ranNow).length, 1);
  assert.equal(calls, 2); // 2 model, đúng 1 lượt
});
