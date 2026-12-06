import { useEffect, useState } from 'react';
import { AlertTriangle, ShieldCheck, ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import { ResultSource } from '../types';
import type { FeedbackOutcome } from '../hooks/useFeedback';

export const UNVERIFIED_WARNING =
  'Nội dung do AI tự viết, chưa có trong thư viện đã duyệt — kiểm tra lại trước khi làm theo, không làm theo bước rủi ro.';

/** Nhãn độ tin cậy của 1 kết quả, theo đúng nguồn server trả về. */
export function ReviewBadge({ source, size = 'md' }: { source: ResultSource; size?: 'sm' | 'md' }) {
  const pad = size === 'sm' ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 py-1 text-[10px]';
  if (source === 'library') {
    return (
      <span className={`inline-flex items-center gap-1 rounded-md border font-bold uppercase tracking-widest ${pad} bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/40`}>
        <ShieldCheck size={size === 'sm' ? 11 : 13} className="shrink-0" />
        Đã duyệt
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-md border font-bold uppercase tracking-widest ${pad} bg-amber-500 text-white border-amber-600`}>
      <AlertTriangle size={size === 'sm' ? 11 : 13} className="shrink-0" />
      Chưa duyệt
    </span>
  );
}

/** Dòng cảnh báo bắt buộc đi kèm mọi kết quả "Chưa duyệt". */
export function UnverifiedWarning() {
  return (
    <div role="alert" className="flex items-start gap-2 p-3 rounded-lg border-2 border-amber-500/60 bg-amber-500/10">
      <AlertTriangle size={16} className="text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
      <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 leading-relaxed">{UNVERIFIED_WARNING}</p>
    </div>
  );
}

/** 2 nút phản hồi dưới mỗi kết quả. resetKey đổi (kết quả khác) thì cho bấm lại. */
export function FeedbackButtons({
  onFeedback,
  resetKey,
}: {
  onFeedback: (outcome: FeedbackOutcome) => void;
  resetKey: string;
}) {
  const [sent, setSent] = useState<FeedbackOutcome | null>(null);
  useEffect(() => setSent(null), [resetKey]);

  if (sent) {
    return (
      <div className="flex items-center justify-center gap-2 py-3 text-xs font-bold text-[#6e6e73] dark:text-slate-400">
        <Check size={14} className="text-emerald-500" />
        Đã ghi nhận: {sent === 'resolved' ? 'Hết lỗi' : 'Không hết lỗi'} — lưu trên máy này, xuất ở trang Lịch sử
      </div>
    );
  }

  const send = (o: FeedbackOutcome) => {
    onFeedback(o);
    setSent(o);
  };

  return (
    <div className="space-y-2">
      <p className="text-[10px] font-bold uppercase tracking-widest text-[#6e6e73] dark:text-slate-500 text-center">
        Làm theo xong, máy khách thế nào?
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => send('resolved')}
          className="flex-1 min-h-[44px] flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm font-bold hover:bg-emerald-500/20 transition-colors"
        >
          <ThumbsUp size={16} />
          Hết lỗi
        </button>
        <button
          onClick={() => send('unresolved')}
          className="flex-1 min-h-[44px] flex items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-400 text-sm font-bold hover:bg-red-500/20 transition-colors"
        >
          <ThumbsDown size={16} />
          Không hết lỗi
        </button>
      </div>
    </div>
  );
}
