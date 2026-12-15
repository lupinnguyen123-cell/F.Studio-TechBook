import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUDGET_ALERT_LEVELS,
  CANDIDATE_MODELS,
  FAILS_TO_DEMOTE,
  MAX_EVENTS,
  MODEL_ORDER_CACHE_MS,
  decideOrder,
  memoryStateStore,
  readModelOrder,
  runMaintenance,
} from '../src/server/maintenance';
import { MONTHLY_BUDGET_USD, memoryBudgetStore, monthKey } from '../src/server/aiBudget';
import { GEMINI_FALLBACK_MODEL, GEMINI_MODEL } from '../src/server/geminiClient';

const NOW = new Date('2026-12-15T05:00:00Z');
const at = (minutes: number) => new Date(NOW.getTime() + minutes * 60_000);
const [PRIMARY, BACKUP] = [GEMINI_MODEL, GEMINI_FALLBACK_MODEL];

/** ping giả: model nằm trong `down` thì ném lỗi. */
const pinger = (down: Set<string>) => async (model: string) => {
  if (down.has(model)) throw Object.assign(new Error('Service Unavailable'), { status: 503 });
  return { ms: 100, costUsd: 0.00001 };
};
const deps = (extra: object = {}) => ({ store: memoryStateStore(), budget: memoryBudgetStore(), ...extra });

test('chỉ xoay giữa 2 model rẻ đã chốt, model chính đứng đầu', () => {
  assert.deepEqual(CANDIDATE_MODELS, [PRIMARY, BACKUP]);
  assert.equal(FAILS_TO_DEMOTE, 2);
  assert.deepEqual(BUDGET_ALERT_LEVELS, [50, 80, 100]);
});

test('decideOrder: model chính hỏng ≥ 2 lần liền và dự phòng khỏe → đảo; còn lại giữ mặc định', () => {
  const h = (fails: number) => ({ ok: fails === 0, ms: 1, consecutiveFails: fails, lastCheck: '' });
  assert.deepEqual(decideOrder({ [PRIMARY]: h(1), [BACKUP]: h(0) }), [PRIMARY, BACKUP]);
  assert.deepEqual(decideOrder({ [PRIMARY]: h(2), [BACKUP]: h(0) }), [BACKUP, PRIMARY]);
  assert.deepEqual(decideOrder({ [PRIMARY]: h(3), [BACKUP]: h(1) }), [PRIMARY, BACKUP]); // cả 2 ốm → giữ mặc định
  assert.deepEqual(decideOrder({}), [PRIMARY, BACKUP]);
});

test('runMaintenance: model chính hỏng 2 lần liền → dự phòng lên làm chính, ghi sự cố; khỏe lại → đổi về', async () => {
  const d = deps();
  let s = await runMaintenance({ ...d, ping: pinger(new Set([PRIMARY])), now: at(0) });
  assert.deepEqual(s.order, [PRIMARY, BACKUP]);
  assert.equal(s.models[PRIMARY].consecutiveFails, 1);
  assert.equal(s.models[PRIMARY].ok, false);
  assert.match(s.models[PRIMARY].lastError ?? '', /Service Unavailable/);

  s = await runMaintenance({ ...d, ping: pinger(new Set([PRIMARY])), now: at(60) });
  assert.deepEqual(s.order, [BACKUP, PRIMARY]);
  assert.ok(s.events.some((e) => e.level === 'warn' && e.message.includes(BACKUP)));

  s = await runMaintenance({ ...d, ping: pinger(new Set()), now: at(120) });
  assert.deepEqual(s.order, [PRIMARY, BACKUP]);
  assert.equal(s.models[PRIMARY].consecutiveFails, 0);
  assert.ok(s.events.some((e) => e.level === 'info' && e.message.includes(PRIMARY)));
  assert.equal(s.lastRun, at(120).toISOString());
});

test('runMaintenance: tiền gọi thử cộng vào trần tháng', async () => {
  const d = deps();
  await runMaintenance({ ...d, ping: pinger(new Set()), now: NOW });
  assert.ok((await d.budget.get(monthKey(NOW))) > 0);
});

test('cảnh báo chi tiêu: mỗi mốc 50/80/100% chỉ ghi 1 lần mỗi tháng', async () => {
  const d = deps();
  await d.budget.add(monthKey(NOW), MONTHLY_BUDGET_USD * 0.85);
  let s = await runMaintenance({ ...d, ping: pinger(new Set()), now: NOW });
  const budgetEvents = () => s.events.filter((e) => e.message.includes('hạn mức'));
  assert.equal(budgetEvents().length, 2); // 50% và 80%
  s = await runMaintenance({ ...d, ping: pinger(new Set()), now: at(60) });
  assert.equal(budgetEvents().length, 2); // không ghi lại
  await d.budget.add(monthKey(NOW), MONTHLY_BUDGET_USD);
  s = await runMaintenance({ ...d, ping: pinger(new Set()), now: at(120) });
  assert.equal(budgetEvents().length, 3);
  assert.ok(budgetEvents().some((e) => e.level === 'error'));
});

test('hết trần $20 → không gọi thử model (không tiêu thêm), vẫn ghi lượt chạy', async () => {
  const d = deps();
  await d.budget.add(monthKey(NOW), MONTHLY_BUDGET_USD);
  let calls = 0;
  const s = await runMaintenance({ ...d, ping: async () => { calls++; return { ms: 1, costUsd: 0 }; }, now: NOW });
  assert.equal(calls, 0);
  assert.equal(s.lastRun, NOW.toISOString());
});

test('nhật ký giữ tối đa MAX_EVENTS sự kiện mới nhất', async () => {
  const d = deps();
  for (let i = 0; i < MAX_EVENTS + 10; i++) {
    await runMaintenance({ ...d, ping: pinger(i % 2 ? new Set() : new Set([PRIMARY, BACKUP])), now: at(i * 60) });
  }
  const s = (await d.store.get())!;
  assert.ok(s.events.length <= MAX_EVENTS);
});

test('readModelOrder: đọc thứ tự đã lưu, có bộ nhớ đệm; lỗi kho hoặc dữ liệu lạ → mặc định', async () => {
  const store = memoryStateStore();
  const cache = { value: null as null | { order: string[]; at: number } };
  assert.deepEqual(await readModelOrder(store, NOW.getTime(), cache), [PRIMARY, BACKUP]);
  await store.set({ order: [BACKUP, PRIMARY], models: {}, events: [], budgetAlerts: {} });
  assert.deepEqual(await readModelOrder(store, NOW.getTime() + 1000, cache), [PRIMARY, BACKUP]); // còn trong bộ nhớ đệm
  assert.deepEqual(await readModelOrder(store, NOW.getTime() + MODEL_ORDER_CACHE_MS + 1, cache), [BACKUP, PRIMARY]);

  await store.set({ order: ['gemini-dat-tien', PRIMARY], models: {}, events: [], budgetAlerts: {} });
  assert.deepEqual(await readModelOrder(store, NOW.getTime() + 10 * MODEL_ORDER_CACHE_MS, cache), [PRIMARY, BACKUP]);

  const broken = { get: async () => { throw new Error('blobs down'); }, set: async () => {}, claimRun: async () => false };
  assert.deepEqual(await readModelOrder(broken, NOW.getTime(), { value: null }), [PRIMARY, BACKUP]);
});

test('review #5: ghi tiền lỗi (Blobs trục trặc) → vẫn lưu tình trạng model, không làm hỏng cả lượt', async () => {
  const store = memoryStateStore();
  const budget = { get: async () => 0, add: async () => { throw new Error('blobs down'); } };
  const s = await runMaintenance({ store, budget, ping: async () => ({ ms: 10, costUsd: 0.001 }), now: NOW });
  assert.equal(s.models[PRIMARY].ok, true);
  assert.ok((await store.get())?.lastRun);
});

test('claimRun: chỉ 1 người giành được lượt trong 5 phút', async () => {
  const store = memoryStateStore();
  const iso = NOW.toISOString();
  const got = await Promise.all(Array.from({ length: 10 }, () => store.claimRun(iso, 5 * 60_000)));
  assert.equal(got.filter(Boolean).length, 1);
  assert.equal(await store.claimRun(at(6).toISOString(), 5 * 60_000), true);
});
