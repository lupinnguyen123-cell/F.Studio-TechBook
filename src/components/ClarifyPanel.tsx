import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Send, Loader2 } from 'lucide-react';
import type { ClarifyState } from '../types';
import { ReviewBadge } from './ResultTrust';

/** Nhánh 2: AI thiếu bối cảnh nên hỏi lại 2–3 câu ngắn. Nhân viên trả lời rồi gửi —
 *  AI mới trả lời. Chỉ animate opacity (xem ghi chú ở MatchResultPanel). */
export function ClarifyPanel({
  state,
  isAnalyzing,
  onSubmit,
}: {
  state: ClarifyState;
  isAnalyzing: boolean;
  onSubmit: (answers: string[]) => void;
}) {
  const [answers, setAnswers] = useState<string[]>(() => state.questions.map(() => ''));
  useEffect(() => setAnswers(state.questions.map(() => '')), [state]);

  const canSend = !isAnalyzing && answers.some((a) => a.trim());

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-4 border-t border-[#d2d2d7] dark:border-slate-800 space-y-3"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          <HelpCircle size={14} className="text-violet-600 dark:text-violet-400 shrink-0" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            AI cần hỏi thêm trước khi trả lời
          </span>
          <ReviewBadge source="ai" size="sm" />
        </div>
        <p className="text-xs text-[#6e6e73] dark:text-slate-500">
          Thư viện chưa có mục khớp. Trả lời ngắn các câu dưới đây (không nhập thông tin cá nhân của khách).
        </p>
      </div>

      {state.questions.map((q, i) => (
        <label key={`${state.round}-${i}`} className="block space-y-1.5">
          <span className="text-sm font-semibold text-[#1d1d1f] dark:text-slate-200">
            {i + 1}. {q}
          </span>
          <input
            type="text"
            value={answers[i] ?? ''}
            maxLength={500}
            disabled={isAnalyzing}
            onChange={(e) => setAnswers((prev) => prev.map((a, j) => (j === i ? e.target.value : a)))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && canSend) onSubmit(answers);
            }}
            className="w-full min-h-[44px] bg-[#f5f5f7] dark:bg-slate-800/50 border border-[#d2d2d7] dark:border-slate-700 rounded-lg px-3 text-base text-[#1d1d1f] dark:text-slate-200 focus:ring-2 focus:ring-violet-500/50 focus:border-transparent disabled:opacity-60"
          />
        </label>
      ))}

      <button
        onClick={() => onSubmit(answers)}
        disabled={!canSend}
        className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors"
      >
        {isAnalyzing ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {isAnalyzing ? 'Đang hỏi AI...' : 'Gửi trả lời cho AI'}
      </button>
    </motion.div>
  );
}
