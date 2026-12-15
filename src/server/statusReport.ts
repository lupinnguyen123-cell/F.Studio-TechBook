import { VISIBLE_BRANDS } from '../constants';
import { checkLibrary, type LibraryIssue } from '../lib/libraryCheck';
import { MONTHLY_BUDGET_USD, type BudgetStore, getBudgetStore, monthKey } from './aiBudget';
import {
  CANDIDATE_MODELS,
  MANUAL_RUN_COOLDOWN_MS,
  type MaintenanceEvent,
  type ModelHealth,
  type PingFn,
  type StateStore,
  getStateStore,
  lastActivity,
  runMaintenance,
} from './maintenance';

/** Dữ liệu cho trang /tinh-trang. KHÔNG chứa khóa API hay mã shop. */
export interface StatusReport {
  generatedAt: string;
  order: string[];
  models: Record<string, ModelHealth>;
  events: MaintenanceEvent[];
  budget: { month: string; spentUsd: number; capUsd: number };
  library: { total: number; issues: LibraryIssue[] };
  lastRun: string | null;
  canRunNow: boolean;
}

interface Deps {
  store?: StateStore;
  budget?: BudgetStore;
  now?: Date;
}

export async function buildStatusReport({ store = getStateStore(), budget = getBudgetStore(), now = new Date() }: Deps = {}): Promise<StatusReport> {
  const state = await store.get();
  const month = monthKey(now);
  const lastRun = state?.lastRun ?? null;
  return {
    generatedAt: now.toISOString(),
    order: state?.order ?? [...CANDIDATE_MODELS],
    models: state?.models ?? {},
    events: [...(state?.events ?? [])].reverse(), // mới nhất trước
    budget: { month, spentUsd: await budget.get(month), capUsd: MONTHLY_BUDGET_USD },
    library: checkLibrary(VISIBLE_BRANDS.flatMap((b) => b.library ?? [])),
    lastRun,
    canRunNow: now.getTime() - lastActivity(state) > MANUAL_RUN_COOLDOWN_MS,
  };
}

/** Nút "Kiểm tra ngay": chạy bảo trì nếu lần trước đã quá 5 phút, rồi trả báo cáo. */
export async function runMaintenanceIfDue(deps: Deps & { apiKey?: string; ping?: PingFn } = {}): Promise<{ ranNow: boolean; report: StatusReport }> {
  const now = deps.now ?? new Date();
  const store = deps.store ?? getStateStore();
  // Giành lượt TRƯỚC khi gọi thử model: bấm dồn dập / nhiều máy cùng lúc thì chỉ 1 lượt chạy.
  if (!(await store.claimRun(now.toISOString(), MANUAL_RUN_COOLDOWN_MS))) {
    return { ranNow: false, report: await buildStatusReport({ ...deps, store, now }) };
  }
  await runMaintenance({ ...deps, store, now });
  return { ranNow: true, report: await buildStatusReport({ ...deps, store, now }) };
}
