import { useCallback, useEffect, useState } from 'react';
import { Activity, ArrowLeft, BookOpen, Cpu, RefreshCw, Wallet } from 'lucide-react';

/** Trang /tinh-trang: kết quả tự bảo trì chạy ngầm (không có nút trên menu). */
interface ModelHealth {
  ok: boolean;
  ms: number;
  consecutiveFails: number;
  lastCheck: string;
  lastError?: string;
}
interface StatusReport {
  generatedAt: string;
  order: string[];
  models: Record<string, ModelHealth>;
  events: { at: string; level: 'info' | 'warn' | 'error'; message: string }[];
  budget: { month: string; spentUsd: number; capUsd: number };
  library: { total: number; issues: { kind: string; ids: string[]; message: string }[] };
  lastRun: string | null;
  canRunNow: boolean;
}

const time = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '—';
const usd = (n: number) => `$${n < 1 ? n.toFixed(3) : n.toFixed(2)}`;

const card = 'rounded-xl border border-gray-300 dark:border-slate-800 bg-white dark:bg-ink p-4 space-y-3';
const dot = (tone: 'ok' | 'warn' | 'bad' | 'idle') =>
  `size-2 rounded-full shrink-0 ${tone === 'ok' ? 'bg-emerald-500' : tone === 'warn' ? 'bg-amber-500' : tone === 'bad' ? 'bg-red-500' : 'bg-gray-400'}`;

function overall(r: StatusReport): { tone: 'ok' | 'warn' | 'bad' | 'idle'; text: string } {
  const pct = (r.budget.spentUsd / r.budget.capUsd) * 100;
  const models = Object.values(r.models);
  if (pct >= 100) return { tone: 'bad', text: 'Đã hết hạn mức AI tháng này — AI tạm tắt, thư viện vẫn dùng bình thường.' };
  if (!r.lastRun) return { tone: 'idle', text: 'Chưa có lượt kiểm tra nào. Bấm "Kiểm tra ngay" để chạy lần đầu.' };
  if (models.length && models.every((m) => !m.ok)) return { tone: 'bad', text: 'Cả hai model AI đang không phản hồi — nhân viên vẫn tra được thư viện.' };
  if (models.some((m) => !m.ok)) return { tone: 'warn', text: 'Một model AI đang lỗi — app đã tự dùng model còn lại.' };
  if (pct >= 80) return { tone: 'warn', text: `Chi tiêu AI đã chạm ${Math.floor(pct)}% hạn mức tháng.` };
  return { tone: 'ok', text: 'Mọi thứ hoạt động bình thường.' };
}

export function StatusView() {
  const [report, setReport] = useState<StatusReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      document.documentElement.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
    } catch {}
    document.title = 'Tình trạng hệ thống · Sổ tay kỹ thuật';
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/status', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Không đọc được tình trạng.');
      setReport(data);
      setError(null);
    } catch (e: any) {
      setError(e?.message || 'Không đọc được tình trạng.');
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, 60_000);
    return () => clearInterval(id);
  }, [load]);

  const runNow = async () => {
    setRunning(true);
    setNote(null);
    try {
      const res = await fetch('/api/status', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Không chạy được kiểm tra.');
      setReport(data.report);
      setNote(data.ranNow ? 'Đã kiểm tra xong.' : 'Vừa kiểm tra cách đây chưa tới 5 phút — đây là kết quả mới nhất.');
    } catch (e: any) {
      setNote(e?.message || 'Không chạy được kiểm tra.');
    } finally {
      setRunning(false);
    }
  };

  const o = report ? overall(report) : null;
  const pct = report ? Math.min(100, (report.budget.spentUsd / report.budget.capUsd) * 100) : 0;
  const [mm, yyyy] = report ? [report.budget.month.slice(5), report.budget.month.slice(0, 4)] : ['', ''];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-black text-gray-900 dark:text-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <a href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-500 dark:text-cobalt-400">
            <ArrowLeft size={16} /> Về trang chính
          </a>
          <img src="/brand/fstudio-logo.png" alt="F.Studio by FPT" className="h-5 w-auto dark:hidden" />
          <img src="/brand/fstudio-logo-dark.png" alt="F.Studio by FPT" className="h-5 w-auto hidden dark:block" />
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold">Tình trạng hệ thống<span className="tt-star" aria-hidden="true">*</span></h1>
            <p className="text-sm text-gray-700 dark:text-slate-400">
              Tự kiểm tra mỗi giờ, lần gần nhất {time(report?.lastRun)}
            </p>
          </div>
          <button
            onClick={runNow}
            disabled={running || !report || !report.canRunNow}
            className="inline-flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-lg text-sm font-semibold bg-cobalt-500 hover:bg-cobalt-600 text-white disabled:opacity-50"
          >
            <RefreshCw size={15} className={running ? 'animate-spin' : ''} />
            {running ? 'Đang kiểm tra…' : 'Kiểm tra ngay'}
          </button>
        </div>
        {note && <p className="text-xs text-gray-700 dark:text-slate-400">{note}</p>}
        {report && !report.canRunNow && !running && (
          <p className="text-xs text-gray-700 dark:text-slate-400">Nút mở lại sau 5 phút kể từ lần kiểm tra trước.</p>
        )}

        {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">{error}</div>}
        {!report && !error && <p className="text-sm text-[#6e6e73]">Đang tải…</p>}

        {report && o && (
          <>
            <div
              role="status"
              className={`flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-semibold border ${
                o.tone === 'ok'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                  : o.tone === 'warn'
                    ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400'
                    : o.tone === 'bad'
                      ? 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                      : 'border-gray-300 dark:border-slate-700 bg-white dark:bg-ink text-gray-700 dark:text-slate-400'
              }`}
            >
              <span className={dot(o.tone)} />
              {o.text}
            </div>

            <section className={card}>
              <h2 className="flex items-center gap-2 font-bold"><Cpu size={17} /> Model AI</h2>
              <ul className="divide-y divide-gray-200 dark:divide-slate-800">
                {report.order.map((model, i) => {
                  const h = report.models[model];
                  return (
                    <li key={model} className="py-2.5 flex items-start gap-3">
                      <span className={`${dot(!h ? 'idle' : h.ok ? 'ok' : 'bad')} mt-1.5`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-semibold text-sm">{model}</span>
                          <span className="text-xs text-gray-700 dark:text-slate-400">{i === 0 ? 'đang dùng chính' : 'dự phòng'}</span>
                        </div>
                        <p className="text-xs text-gray-700 dark:text-slate-400">
                          {!h ? 'Chưa kiểm tra' : h.ok ? `Phản hồi ${(h.ms / 1000).toFixed(1)} giây` : `Lỗi ${h.consecutiveFails} lần liền: ${h.lastError ?? ''}`}
                          {h && `, lúc ${time(h.lastCheck)}`}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className={card}>
              <h2 className="flex items-center gap-2 font-bold"><Wallet size={17} /> Chi tiêu AI tháng {mm}/{yyyy}</h2>
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-2xl font-bold">{usd(report.budget.spentUsd)}</span>
                <span className="text-gray-700 dark:text-slate-400">trần {usd(report.budget.capUsd)}, đã dùng {pct.toFixed(pct < 1 ? 2 : 0)}%</span>
              </div>
              <div className="h-2 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
                <div className={`h-full rounded-full ${pct >= 100 ? 'bg-red-500' : pct >= 80 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${Math.max(pct, 0.5)}%` }} />
              </div>
              <p className="text-xs text-gray-700 dark:text-slate-400">Chạm trần thì AI tự tắt tới ngày 1 tháng sau. Số do app tự đếm, có thể lệch vài cent so với hóa đơn Google.</p>
            </section>

            <section className={card}>
              <h2 className="flex items-center gap-2 font-bold"><BookOpen size={17} /> Thư viện lỗi</h2>
              <p className="text-sm">
                {report.library.total} mục ·{' '}
                {report.library.issues.length ? (
                  <span className="text-amber-700 dark:text-amber-400 font-semibold">{report.library.issues.length} điểm cần xem</span>
                ) : (
                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">không có vấn đề</span>
                )}
              </p>
              {report.library.issues.length > 0 && (
                <ul className="space-y-1 text-xs text-gray-700 dark:text-slate-400 list-disc pl-4">
                  {report.library.issues.slice(0, 20).map((i) => <li key={i.kind + i.ids.join()}>{i.message}</li>)}
                </ul>
              )}
            </section>

            <section className={card}>
              <h2 className="flex items-center gap-2 font-bold"><Activity size={17} /> Nhật ký gần đây</h2>
              {report.events.length ? (
                <ul className="space-y-2">
                  {report.events.map((e, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <span className={`${dot(e.level === 'info' ? 'ok' : e.level === 'warn' ? 'warn' : 'bad')} mt-1.5`} />
                      <div>
                        <p>{e.message}</p>
                        <p className="text-xs text-gray-700 dark:text-slate-400">{time(e.at)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-700 dark:text-slate-400">Chưa có sự cố nào được ghi nhận.</p>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
