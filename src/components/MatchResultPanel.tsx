import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Library, AlertTriangle, Sparkles } from 'lucide-react';
import { KnowledgeItem, MatchConfidence, MatchPanelState } from '../types';
import { ReviewBadge } from './ResultTrust';

const CONFIDENCE_CHIP: Record<MatchConfidence, { label: string; cls: string }> = {
  high: { label: 'Khớp cao', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 border-emerald-500/30' },
  medium: { label: 'Khớp khá', cls: 'bg-amber-500/10 text-amber-600 dark:text-amber-500 border-amber-500/30' },
  low: { label: 'Cần đối chiếu', cls: 'bg-slate-500/10 text-[#6e6e73] dark:text-slate-400 border-[#d2d2d7] dark:border-slate-700' },
};

/** Nhánh 2: hỏi AI (/api/analyze) khi thư viện không có mục khớp cao. */
function AskAiButton({ onAnalyze, isAnalyzing }: { onAnalyze: () => void; isAnalyzing: boolean }) {
  return (
    <div className="pt-1">
      <button
        onClick={onAnalyze}
        disabled={isAnalyzing}
        className="w-full min-h-[44px] flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#d2d2d7] dark:border-slate-600 text-[11px] font-bold uppercase tracking-widest text-[#6e6e73] dark:text-slate-400 hover:bg-[#f5f5f7] dark:hover:bg-slate-800 disabled:opacity-50 transition-colors"
      >
        <Sparkles size={14} className="shrink-0" />
        Không đúng lỗi này — hỏi AI
      </button>
    </div>
  );
}

function ResultCard({
  rank,
  item,
  chip,
  reason,
  onOpen,
}: {
  rank: number;
  item: KnowledgeItem;
  chip?: MatchConfidence;
  reason?: string;
  onOpen: () => void;
}) {
  return (
    <button
      onClick={onOpen}
      className="w-full min-h-[44px] text-left p-3 rounded-lg border border-[#d2d2d7] dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 hover:bg-[#f5f5f7] dark:hover:bg-slate-800/60 transition-all group"
    >
      <div className="flex items-start gap-2.5">
        <span className="size-5 rounded-full bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
          {rank}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wide text-[#6e6e73] dark:text-slate-500">
              {item.device}
            </span>
            {chip && (
              <span className={`text-[11px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded border ${CONFIDENCE_CHIP[chip].cls}`}>
                {CONFIDENCE_CHIP[chip].label}
              </span>
            )}
          </div>
          <p className="text-sm font-bold text-[#1d1d1f] dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
            {item.symptom}
          </p>
          {reason && <p className="text-xs text-[#6e6e73] dark:text-slate-500 mt-1 line-clamp-2">{reason}</p>}
        </div>
      </div>
    </button>
  );
}

/** Kết quả luồng "AI chọn mục thư viện". Chỉ animate opacity lúc mở — KHÔNG dùng
 *  AnimatePresence, KHÔNG animate height: dự án từng bị kẹt animation ở tab nền/máy
 *  yếu khiến nội dung không hiện ra dù state đã đúng. */
export function MatchResultPanel({
  panel,
  isAnalyzing,
  onOpenItem,
  onAnalyze,
}: {
  panel: MatchPanelState;
  isAnalyzing: boolean;
  onOpenItem: (item: KnowledgeItem) => void;
  onAnalyze: () => void;
}) {
  const wrap = (children: ReactNode) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-4 border-t border-[#d2d2d7] dark:border-slate-800 space-y-2"
    >
      {children}
    </motion.div>
  );

  if (panel.kind === 'fallback') {
    const message =
      panel.reason === 'locked'
        ? 'Chưa có mã truy cập AI hợp lệ — đây là kết quả tìm trong thư viện.'
        : panel.reason === 'budget'
          ? 'Đã hết hạn mức AI tháng này — AI tự mở lại từ ngày 1 tháng sau. Đây là kết quả tìm trong thư viện.'
        : panel.reason === 'rate_limit'
          ? 'AI đã hết lượt hoặc đang bận — đây là kết quả tìm trong thư viện.'
          : 'AI đang không khả dụng — đây là kết quả tìm trong thư viện.';

    return wrap(
      <>
        <div className="flex items-start gap-2 p-3 rounded-lg border border-amber-500/30 bg-amber-500/10">
          <AlertTriangle size={15} className="text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">{message}</p>
        </div>
        {panel.items.length > 0 && <ReviewBadge source="library" size="sm" />}
        {panel.items.length ? (
          panel.items.map((item, i) => (
            <ResultCard key={item.id} rank={i + 1} item={item} onOpen={() => onOpenItem(item)} />
          ))
        ) : (
          <p className="text-xs text-[#6e6e73] dark:text-slate-500 py-2">
            Chưa tìm thấy mục phù hợp. Thử mô tả khác hoặc mở Thư viện.
          </p>
        )}
        {/* Không hiện nút "Tra cứu AI" ở đây: AI đang lỗi/hết lượt thì luồng tự do
            cũng sẽ lỗi y hệt. */}
      </>
    );
  }

  const { response, items } = panel;
  // Nhãn "Đã duyệt" + dòng "lấy nguyên văn từ thư viện" CHỈ hiện khi thật sự có mục
  // thư viện được trả về — không có kết quả mà vẫn ghi "Đã duyệt" sẽ làm nhân viên hiểu
  // nhầm là đã có đáp án được duyệt.
  const header = (hasResults: boolean) => (
    <div className="space-y-0.5">
      <div className="flex items-center gap-1.5">
        <Library size={14} className="text-emerald-600 dark:text-emerald-500 shrink-0" />
        <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-500">
          AI chọn từ thư viện
        </span>
        {hasResults && <ReviewBadge source="library" size="sm" />}
      </div>
      {hasResults && (
        <p className="text-[10px] text-[#6e6e73] dark:text-slate-500">
          Nội dung xử lý lấy nguyên văn từ thư viện đã duyệt
        </p>
      )}
    </div>
  );

  // Không có mục thư viện: App đã chuyển thẳng cho AI xử lý nên không có gì để hiện ở đây.
  if (response.verdict === 'none' || !items.length) return null;

  const metaById = new Map(response.matches.map((m) => [m.id, m]));
  // "Khớp cao" = nhánh 1: App đã tự mở nguyên văn mục số 1. Không khớp cao = chỉ là gợi ý,
  // nhân viên đối chiếu hoặc chuyển sang nhánh 2 (hỏi AI).
  const topIsHigh = metaById.get(items[0].id)?.confidence === 'high';

  return wrap(
    <>
      {header(true)}
      {items.map((item, i) => (
        <ResultCard
          key={item.id}
          rank={i + 1}
          item={item}
          chip={metaById.get(item.id)?.confidence}
          reason={metaById.get(item.id)?.reason}
          onOpen={() => onOpenItem(item)}
        />
      ))}
      {!topIsHigh && (
        <>
          <div className="flex items-start gap-2 p-3 rounded-lg border border-amber-500/30 bg-amber-500/10">
            <AlertTriangle size={15} className="text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
              Thư viện chưa có mục khớp cao — đối chiếu kỹ với triệu chứng của khách, không đúng thì hỏi AI
            </p>
          </div>
          <AskAiButton onAnalyze={onAnalyze} isAnalyzing={isAnalyzing} />
        </>
      )}
    </>
  );
}
