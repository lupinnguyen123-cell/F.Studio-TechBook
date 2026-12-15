import { useState } from 'react';
import { KeyRound, X } from 'lucide-react';

/** Hộp nhập mã truy cập AI của shop — hiện khi server từ chối vì thiếu/sai mã.
 *  Mã do quản trị cấp cho từng shop; lưu trên máy này, chỉ nhập 1 lần. */
export function AccessCodeDialog({
  message,
  initialCode,
  onSave,
  onClose,
}: {
  message: string;
  initialCode: string;
  onSave: (code: string) => void;
  onClose: () => void;
}) {
  const [code, setCode] = useState(initialCode);
  const canSave = code.trim().length >= 6;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="access-code-title">
      <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#101922] border border-[#d2d2d7] dark:border-slate-800 shadow-2xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <KeyRound size={18} className="text-violet-600 dark:text-violet-400 shrink-0" />
            <h2 id="access-code-title" className="text-base font-bold text-[#1d1d1f] dark:text-slate-100">
              Mã truy cập AI của shop
            </h2>
          </div>
          <button onClick={onClose} aria-label="Đóng" className="min-w-[44px] min-h-[44px] -m-3 flex items-center justify-center text-[#6e6e73] dark:text-slate-400">
            <X size={18} />
          </button>
        </div>
        <p className="text-sm text-[#6e6e73] dark:text-slate-400 leading-relaxed">
          {message} Mã do quản trị cấp cho shop, chỉ cần nhập 1 lần trên máy này. Tra thư viện không cần mã.
        </p>
        <input
          type="text"
          value={code}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={100}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && canSave) onSave(code);
          }}
          placeholder="Nhập mã truy cập"
          className="w-full min-h-[44px] bg-[#f5f5f7] dark:bg-slate-800/50 border border-[#d2d2d7] dark:border-slate-700 rounded-lg px-3 text-base text-[#1d1d1f] dark:text-slate-200 focus:ring-2 focus:ring-violet-500/50 focus:border-transparent"
        />
        <button
          onClick={() => onSave(code)}
          disabled={!canSave}
          className="w-full min-h-[44px] rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors"
        >
          Lưu mã, rồi bấm Tra lỗi lại
        </button>
      </div>
    </div>
  );
}
