import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import { KnowledgeItem, MatchPanelState } from '../types';
import { ReviewBadge } from './ResultTrust';

function ResultCard({
  rank,
  item,
  onOpen,
}: {
  rank: number;
  item: KnowledgeItem;
  onOpen: () => void;
}) {
  return (
    <button
      onClick={onOpen}
      className="w-full min-h-[44px] text-left p-3 rounded-lg border border-gray-300 dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 hover:bg-gray-100 dark:hover:bg-slate-800/60 transition-all group"
    >
      <div className="flex items-start gap-2.5">
        <span className="size-5 rounded-full bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
          {rank}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-semibold text-gray-700 dark:text-slate-500">
              {item.device}
            </span>
          </div>
          <p className="text-sm font-bold text-ink dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
            {item.symptom}
          </p>
        </div>
      </div>
    </button>
  );
}

/** Panel hạ về kết quả tìm thư viện khi AI lỗi/hết lượt/hết hạn mức. Chỉ animate opacity lúc mở — KHÔNG dùng
 *  AnimatePresence, KHÔNG animate height: dự án từng bị kẹt animation ở tab nền/máy
 *  yếu khiến nội dung không hiện ra dù state đã đúng. */
export function MatchResultPanel({
  panel,
  onOpenItem,
}: {
  panel: MatchPanelState;
  onOpenItem: (item: KnowledgeItem) => void;
}) {
  const wrap = (children: ReactNode) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-4 border-t border-gray-300 dark:border-slate-800 space-y-2"
    >
      {children}
    </motion.div>
  );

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
        <p className="text-xs text-gray-700 dark:text-slate-500 py-2">
          Chưa tìm thấy mục phù hợp. Thử mô tả khác hoặc mở Thư viện.
        </p>
      )}
      {/* Không hiện nút "Tra cứu AI" ở đây: AI đang lỗi/hết lượt thì luồng tự do
          cũng sẽ lỗi y hệt. */}
    </>
  );
}
