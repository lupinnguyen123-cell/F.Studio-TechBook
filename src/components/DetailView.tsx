import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  FileText,
  ShieldCheck,
  Loader2,
  RotateCcw,
  X,
  AlertTriangle,
  Camera,
  Cloud,
  Package,
  Activity,
  Monitor,
  User,
  Library,
  ListChecks,
  Trash2,
} from 'lucide-react';
import { TTStar } from './TTStar';
import { VISIBLE_BRANDS } from '../constants';
import { WARRANTY_TERMS } from '../lib/warrantyTerms';
import { Brand, BrandDetail, ClarifyState, KnowledgeItem, LibraryEntry, MatchPanelState, ResultSource } from '../types';
import { deviceShortcuts } from '../lib/deviceGroups';
import { findLibraryMatches } from '../lib/searchLibrary';
import { DemoGuideSection } from './DemoGuideSection';
import { FeedbackButtons, ReviewBadge } from './ResultTrust';
import type { FeedbackOutcome } from '../hooks/useFeedback';
import { ScrollToTopButton } from './ScrollToTopButton';
import { SolutionDisplay } from './SolutionDisplay';
import { ClarifyPanel } from './ClarifyPanel';
import { MatchResultPanel } from './MatchResultPanel';
import { ImageAttach } from './ImageAttach';

const IconMap: Record<string, any> = {
  Camera,
  Cloud,
  ShieldCheck,
  Package,
  Activity,
  Monitor,
  User,
  AlertTriangle,
  FileText,
};

// Ví dụ trong ô nhập mô tả lỗi cũng phải theo hãng đang xem — trước đây hardcode ví dụ
// iPhone cho cả tab Garmin lẫn Android.
const BRAND_ERROR_PLACEHOLDER: Record<Brand, string> = {
  Apple: 'Mô tả tình trạng lỗi của thiết bị (ví dụ: iPhone 13 bị sọc màn hình sau khi rơi...)',
  Garmin: 'Mô tả tình trạng lỗi của thiết bị (ví dụ: Đồng hồ Fenix 7 báo lỗi không sạc được pin...)',
  Android: 'Mô tả tình trạng lỗi của thiết bị (ví dụ: Samsung Galaxy S23 bị treo logo sau khi cập nhật...)',
};

export function DetailView({
  currentBrand,
  activeTab,
  errorDescription,
  analysisResult,
  isAnalyzing,
  dynamicWarnings,
  onBack,
  onSelectTab,
  onErrorDescriptionChange,
  onMatch,
  matchPanel,
  clarifyState,
  onSubmitClarify,
  onResetAnalysis,
  onClearResult,
  onUseLibrarySolution,
  focusSignal,
  resultSource,
  resultDevice,
  isResultModalOpen,
  onOpenResultModal,
  onCloseResultModal,
  onFeedback,
  attachedImagePreviews,
  isReadingImage,
  imageError,
  onPickImages,
  onRemoveImage,
  singleBrand = false,
  isConnected = true,
  onOpenDevice,
  onQuickAccess,
  onShowLibrary,
}: {
  currentBrand: BrandDetail | undefined;
  activeTab: Brand;
  errorDescription: string;
  analysisResult: string | null;
  isAnalyzing: boolean;
  dynamicWarnings: { keywords: string[]; message: string }[];
  onBack: () => void;
  onSelectTab: (brandId: Brand) => void;
  onErrorDescriptionChange: (value: string) => void;
  onMatch: () => void;
  matchPanel: MatchPanelState | null;
  clarifyState: ClarifyState | null;
  onSubmitClarify: (answers: string[]) => void;
  onResetAnalysis: () => void;
  onClearResult: () => void;
  onUseLibrarySolution: (item: KnowledgeItem) => void;
  focusSignal?: number;
  resultSource: ResultSource;
  resultDevice?: string;
  isResultModalOpen: boolean;
  onOpenResultModal: () => void;
  onCloseResultModal: () => void;
  onFeedback: (outcome: FeedbackOutcome) => void;
  attachedImagePreviews: string[];
  isReadingImage: boolean;
  imageError: string | null;
  onPickImages: (files: File[]) => void;
  onRemoveImage: (index: number) => void;
  /** Chỉ còn 1 hãng: đây là trang chủ — không nút quay lại/tab hãng, có chip thiết bị + lỗi thường gặp. */
  singleBrand?: boolean;
  isConnected?: boolean;
  onOpenDevice?: (device: string) => void;
  onQuickAccess?: (item: LibraryEntry) => void;
  onShowLibrary?: () => void;
}) {
  const shortcuts = useMemo(() => (currentBrand ? deviceShortcuts(currentBrand) : []), [currentBrand]);
  const commonErrors = useMemo<LibraryEntry[]>(
    () =>
      currentBrand
        ? (currentBrand.library || []).slice(0, 3).map((item) => ({
            ...item,
            brandId: currentBrand.id,
            brandName: currentBrand.name,
            brandColor: currentBrand.accentColor,
          }))
        : [],
    [currentBrand]
  );

  const librarySuggestions = useMemo(
    () => findLibraryMatches(errorDescription, currentBrand?.library || [], 5),
    [errorDescription, currentBrand]
  );

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const prevSuggestionCount = useRef(0);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isProcessOpen, setIsProcessOpen] = useState(false);
  // Cả "Xóa kết quả" lẫn "Làm mới tất cả" đều không hoàn tác được nên phải qua 1 bước
  // xác nhận tại chỗ. Dùng CHUNG một state thay vì 2 boolean riêng để hai khối xác
  // nhận không bao giờ hiện cùng lúc — hiện cùng lúc sẽ tràn header modal trên mobile.
  const [confirming, setConfirming] = useState<'clear' | 'reset' | null>(null);

  // Thoát trạng thái xác nhận mỗi khi modal đóng/mở lại hoặc khi kết quả đổi — tránh
  // mở lại modal mà vẫn kẹt ở bước xác nhận còn sót từ lần trước.
  useEffect(() => {
    setConfirming(null);
  }, [isResultModalOpen, analysisResult]);

  // Bấm "Hỏi AI" từ trang Thư viện điều hướng vào đây — cuộn tới và focus sẵn ô nhập
  // để nhân viên gõ mô tả ngay, không cần tự tìm lại khối AI trên trang.
  useEffect(() => {
    if (!focusSignal) return;
    textareaRef.current?.scrollIntoView({ block: 'center' });
    textareaRef.current?.focus();
  }, [focusSignal]);

  // Khi gõ mô tả và thư viện bắt đầu có gợi ý (0 → >0), kéo khối gợi ý vào tầm nhìn
  // để nhân viên thấy ngay là "đã có sẵn đáp án, không cần hỏi AI". Chỉ chạy đúng lúc
  // chuyển trạng thái, không chạy mỗi lần số gợi ý thay đổi để tránh giật khi đang gõ.
  useEffect(() => {
    const prev = prevSuggestionCount.current;
    prevSuggestionCount.current = librarySuggestions.length;
    if (prev === 0 && librarySuggestions.length > 0) {
      suggestionsRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [librarySuggestions.length]);

  const isLibraryResult = resultSource === 'library';
  const resultAccent = isLibraryResult ? '#0E9F6E' : '#2B4BF2';
  const ResultIcon = isLibraryResult ? Library : TTStar;
  const resultTitle = isLibraryResult ? 'Kết quả từ Thư viện' : 'Kết quả từ AI';

  return (
    <motion.div
      key="detail"
      data-page="detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col"
    >
      {singleBrand ? (
        <div className="px-4 pt-4 flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h1 className="text-xl max-[359px]:text-lg sm:text-2xl font-bold">Sổ tay kỹ thuật {currentBrand?.name}<span className="tt-star" aria-hidden="true">*</span></h1>
            <p className="text-gray-700 dark:text-slate-400 text-sm font-medium">Mô tả lỗi để tra cách xử lý</p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0 pt-1.5 sm:pt-2">
            {/* Logo F.Studio: bản chữ đen cho nền sáng, bản chữ trắng cho chế độ tối (giữ màu FPT). */}
            <img src="/brand/fstudio-logo.png" alt="F.Studio by FPT" width={720} height={130} className="h-5 max-[359px]:h-4 sm:h-6 w-auto select-none dark:hidden" draggable={false} />
            <img src="/brand/fstudio-logo-dark.png" alt="F.Studio by FPT" width={720} height={130} className="h-5 max-[359px]:h-4 sm:h-6 w-auto select-none hidden dark:block" draggable={false} />
            {!isConnected && (
              <div role="status" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border bg-red-500/10 border-red-500/20">
                <div className="size-1.5 rounded-full bg-red-500" />
                <span className="text-xs font-bold text-red-500">Mất kết nối</span>
              </div>
            )}
          </div>
        </div>
      ) : (
      <div className="flex items-center border-b border-gray-300 dark:border-slate-800 bg-white dark:bg-ink sticky top-0 z-50">
        <button
          onClick={onBack}
          aria-label="Quay lại Trang chủ"
          className="min-w-[48px] min-h-[48px] flex items-center justify-center text-gray-700 dark:text-slate-500 hover:text-ink dark:hover:text-slate-100 transition-colors border-r border-gray-300 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800/50"
          title="Quay lại Trang chủ"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex px-2 gap-2 overflow-x-auto no-scrollbar flex-1">
          {VISIBLE_BRANDS.map((brand) => (
            <button
              key={brand.id}
              onClick={() => onSelectTab(brand.id)}
              className={`px-3 pb-3 pt-4 min-h-[48px] shrink-0 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                activeTab === brand.id ? 'text-ink dark:text-slate-100' : 'border-transparent text-gray-700 dark:text-slate-500 hover:text-ink dark:hover:text-slate-300'
              }`}
              style={{
                borderBottomColor: activeTab === brand.id ? brand.accentColor : 'transparent',
              }}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>
      )}

      {/* Brand Detail Content */}
      <div className="p-4 relative">
        <div className="space-y-4">
          <div>
            <div className="space-y-8">
              <section className="space-y-4">
                {!singleBrand && (
                  <div className="flex items-center gap-2">
                    <TTStar size={20} style={{ color: currentBrand?.accentColor }} />
                    <h2 className="text-xl font-bold tracking-tight">Tra lỗi &amp; Hỏi AI<span className="tt-star" aria-hidden="true">*</span></h2>
                  </div>
                )}
                <div className="bg-white dark:bg-slate-900/50 border border-gray-300 dark:border-slate-800 rounded-lg p-4 space-y-4">
                  <div className="space-y-3">
                    <textarea
                      ref={textareaRef}
                      value={errorDescription}
                      onChange={(e) => onErrorDescriptionChange(e.target.value)}
                      disabled={isReadingImage}
                      placeholder={
                        (currentBrand && BRAND_ERROR_PLACEHOLDER[currentBrand.id]) ||
                        'Mô tả tình trạng lỗi của thiết bị...'
                      }
                      className="w-full bg-gray-100 dark:bg-slate-800/50 border border-gray-300 dark:border-slate-700 rounded-lg p-3 text-base text-ink dark:text-slate-200 placeholder:text-gray-600 dark:placeholder:text-slate-500 focus:ring-2 focus:border-transparent transition-all resize-none min-h-[112px] disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ '--tw-ring-color': `${currentBrand?.accentColor}80` } as React.CSSProperties}
                    />
                    <p className="text-xs text-gray-700 dark:text-slate-500">
                      Đừng nhập tên, số điện thoại, email của khách. Ảnh chỉ dùng để hỏi AI, không được lưu.
                    </p>
                    <ImageAttach
                      previewUrls={attachedImagePreviews}
                      disabled={isAnalyzing || isReadingImage}
                      accentColor={currentBrand?.accentColor}
                      onPick={onPickImages}
                      onRemove={onRemoveImage}
                    />
                    {imageError && <p className="text-xs text-red-500">{imageError}</p>}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={onMatch}
                      disabled={isAnalyzing || isReadingImage || (!errorDescription.trim() && !attachedImagePreviews.length)}
                      className="flex-1 bg-cobalt-500 hover:bg-cobalt-600 disabled:bg-gray-200 disabled:text-gray-600 dark:disabled:bg-slate-800 dark:disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      {isReadingImage ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Đang đọc ảnh...
                        </>
                      ) : isAnalyzing ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Đang hỏi AI...
                        </>
                      ) : (
                        <>
                          <TTStar size={18} className="shrink-0" />
                          Hỏi AI
                        </>
                      )}
                    </button>

                    <button
                      onClick={onResetAnalysis}
                      disabled={isAnalyzing || isReadingImage || (!errorDescription.trim() && !analysisResult && !attachedImagePreviews.length)}
                      className="px-5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 disabled:opacity-50 text-gray-700 dark:text-slate-400 hover:text-ink dark:hover:text-slate-200 rounded-lg transition-all border border-gray-300 dark:border-slate-700 flex items-center justify-center active:scale-[0.98]"
                      title="Làm mới nội dung"
                    >
                      <RotateCcw size={18} />
                    </button>
                  </div>

                  {matchPanel && (
                    <MatchResultPanel
                      panel={matchPanel}
                      onOpenItem={onUseLibrarySolution}
                    />
                  )}

                  {clarifyState && (
                    <ClarifyPanel state={clarifyState} isAnalyzing={isAnalyzing} onSubmit={onSubmitClarify} />
                  )}

                  {/* Đặt DƯỚI nút Hỏi AI (Trung chốt 15/12/2026): trên điện thoại 5 gợi ý từng đẩy
                      nút Hỏi AI khỏi màn hình. Cũng dưới ô AI hỏi lại để ô trả lời không bị đẩy xuống. Cuộn tới chỉ dòng tiêu đề (không cả khối) để ô nhập
                      và nút vẫn trong tầm nhìn khi đang gõ.
                      opacity-only, không animate height: 'auto' — animation đó cần JS đo
                      kích thước qua requestAnimationFrame, nếu bị trì hoãn (tab nền, máy
                      yếu) phần tử kẹt ở height:0 = ẩn hoàn toàn dù điều kiện render đã
                      đúng. Từng gặp đúng lỗi này khi test — sửa luôn tại đây. */}
                  {librarySuggestions.length > 0 && matchPanel === null && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-2"
                      >
                        <div ref={suggestionsRef} className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          <Library size={12} />
                          Có sẵn trong thư viện
                        </div>
                        {librarySuggestions.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => onUseLibrarySolution(item)}
                            className="w-full min-h-[48px] text-left p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 transition-all group"
                          >
                            <div className="flex items-center gap-2">
                              <Library size={16} className="text-emerald-500 shrink-0" />
                              <span className="text-sm font-bold text-ink dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                                {item.symptom}
                              </span>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                  )}


                  {/* Nội dung kết quả đầy đủ nay hiển thị trong modal (không phải inline
                      như trước) — chỗ này chỉ còn 1 thẻ tóm tắt để mở lại modal sau khi
                      đã đóng, vì đóng modal KHÔNG xóa kết quả. Không có thẻ này thì kết
                      quả vẫn nằm trong state nhưng người dùng không còn đường mở lại. */}
                  {analysisResult && !isResultModalOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="pt-4 border-t border-gray-300 dark:border-slate-800"
                      >
                        <button
                          onClick={onOpenResultModal}
                          className="w-full flex items-center gap-3 p-4 rounded-lg border transition-all text-left group"
                          style={{ backgroundColor: `${resultAccent}0d`, borderColor: `${resultAccent}33` }}
                        >
                          <div
                            className="size-8 rounded-full flex items-center justify-center shrink-0"
                            style={{ backgroundColor: resultAccent }}
                          >
                            <ResultIcon size={16} className="text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-bold" style={{ color: resultAccent }}>
                                {resultTitle}
                              </span>
                              <ReviewBadge source={resultSource} size="sm" />
                            </span>
                            <p className="text-xs text-gray-700 dark:text-slate-500 mt-0.5 line-clamp-1">
                              {analysisResult}
                            </p>
                          </div>
                          <span className="text-xs font-bold shrink-0" style={{ color: resultAccent }}>
                            Xem lại
                          </span>
                          <ChevronRight size={16} className="shrink-0 group-hover:translate-x-0.5 transition-transform" style={{ color: resultAccent }} />
                        </button>
                      </motion.div>
                  )}
                </div>
              </section>
            </div>

          </div>

          {/* Cảnh báo theo mô tả lỗi — cảnh báo an toàn nên luôn hiện nổi bật, ngay dưới
              ô Tra lỗi. Không dùng AnimatePresence: cảnh báo phải biến mất NGAY khi mô tả
              không còn khớp từ khóa, không được sót cảnh báo của mô tả trước. */}
          {dynamicWarnings.length > 0 && (
            <section className="space-y-3" aria-label="Lưu ý dựa trên mô tả lỗi">
              {dynamicWarnings.map((warning, idx) => (
                <motion.div
                  key={`dyn-warn-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 rounded-lg border border-red-500/30 bg-red-500/10"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-red-700 dark:text-red-400 leading-relaxed">{warning.message.replace(/^\s*⚠️\s*/, '')}</p>
                  </div>
                </motion.div>
              ))}
            </section>
          )}

          {singleBrand && shortcuts.length > 0 && (
            <section className="space-y-3" aria-labelledby="theo-thiet-bi">
              <h3 id="theo-thiet-bi" className="text-lg font-bold tracking-tight">Theo thiết bị</h3>
              <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
                {shortcuts.map((s) => (
                  <button
                    key={s.device}
                    onClick={() => onOpenDevice?.(s.device)}
                    aria-label={`Mở thư viện ${s.device}, ${s.count} lỗi`}
                    className="shrink-0 min-h-[44px] px-4 flex items-center gap-2 rounded-full border border-gray-300 dark:border-slate-800 bg-white dark:bg-slate-900/50 text-sm font-semibold text-ink dark:text-slate-200 hover:border-blue-500/50 active:scale-[0.98] transition-all"
                  >
                    {s.label}
                    <span className="text-xs font-bold text-gray-700 dark:text-slate-500">{s.count}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Ẩn khi đang gõ mô tả: lúc đó gợi ý "Có sẵn trong thư viện" đã thay chỗ. */}
          {singleBrand && !errorDescription.trim() && commonErrors.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold tracking-tight">Lỗi thường gặp</h3>
                <button onClick={onShowLibrary} className="min-h-[44px] px-2 -mr-2 text-sm font-bold text-blue-500 hover:underline">
                  Xem tất cả
                </button>
              </div>
              <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {commonErrors.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onQuickAccess?.(item)}
                    className="text-left min-h-[56px] bg-white dark:bg-slate-900/40 border border-gray-300 dark:border-slate-800 rounded-lg p-4 hover:border-blue-500/50 transition-all group"
                  >
                    <span className="text-xs font-semibold text-gray-700 dark:text-slate-400">{item.device}</span>
                    <h4 className="mt-1 text-sm font-bold text-ink dark:text-slate-200 line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{item.symptom}</h4>
                    <p className="text-xs text-gray-700 dark:text-slate-500 mt-1 line-clamp-2">{item.diagnosis}</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Quy trình cố định của hãng (kiểm tra ngoại quan, sao lưu…) giống nhau cho mọi
              ca nên thu gọn thành 1 dòng, chạm để mở — trước đây luôn bày 3 thẻ lớn cuối
              trang (Trung duyệt thu gọn 07/12/2026). */}
          {/* Kèm T&C phiếu biên nhận bảo hành (dùng chung mọi hãng, Trung duyệt 15/12/2026). */}
          {currentBrand && (
            <section className="rounded-lg border border-gray-300 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
              <button
                onClick={() => setIsProcessOpen((v) => !v)}
                aria-expanded={isProcessOpen}
                className="w-full min-h-[56px] flex items-center gap-3 p-4 text-left hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="size-10 rounded-lg flex items-center justify-center shrink-0 bg-red-500/10 text-red-500">
                  <AlertTriangle size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-ink dark:text-slate-200">Nhắc khi nhận máy</h3>
                  <p className="text-xs text-gray-700 dark:text-slate-500 mt-0.5 line-clamp-1">
                    {[...currentBrand.processes.map((p) => p.title), 'Điều khoản phiếu biên nhận bảo hành'].join(', ')}
                  </p>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-gray-700 dark:text-slate-500 shrink-0 transition-transform ${isProcessOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isProcessOpen && (
                <div className="border-t border-gray-300 dark:border-slate-800">
                <ul className="divide-y divide-gray-300 dark:divide-slate-800">
                  {currentBrand.processes.map((process) => {
                    const Icon = IconMap[process.icon] || FileText;
                    return (
                      <li key={process.id} className="flex items-start gap-3 p-4">
                        <Icon size={20} className="shrink-0 mt-0.5" style={{ color: currentBrand.accentColor }} />
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-ink dark:text-slate-200">{process.title}</h4>
                          <p className="text-sm text-gray-700 dark:text-slate-400 mt-1 leading-relaxed">{process.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="border-t border-gray-300 dark:border-slate-800 bg-gray-50 dark:bg-slate-900/70 px-4 py-3">
                  <h4 className="text-sm font-bold text-ink dark:text-slate-200">Điều khoản phiếu biên nhận bảo hành</h4>
                  <p className="text-xs text-gray-700 dark:text-slate-500 mt-0.5">Khách ký xác nhận các ý này khi gửi máy. Nói trước với khách trước khi lập phiếu.</p>
                </div>
                <ul className="divide-y divide-gray-300 dark:divide-slate-800 border-t border-gray-300 dark:border-slate-800">
                  {WARRANTY_TERMS.map((term) => {
                    const Icon = IconMap[term.icon] || FileText;
                    return (
                      <li key={term.id} className="flex items-start gap-3 p-4">
                        <Icon size={20} className="shrink-0 mt-0.5" style={{ color: currentBrand.accentColor }} />
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-ink dark:text-slate-200">{term.title}</h4>
                          <p className="text-sm text-gray-700 dark:text-slate-400 mt-1 leading-relaxed">{term.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                </div>
              )}
            </section>
          )}

          {/* Hướng dẫn cài đặt Demo — đặt DƯỚI ô Tra lỗi (việc chính của nhân viên nằm đầu màn hình); card tóm tắt, bấm vào mở modal (chỉ hiện khi
              thương hiệu có dữ liệu demoGuide; hiện tại chỉ Apple có). */}
          {currentBrand?.demoGuide && currentBrand.demoGuide.length > 0 && (
            <button
              onClick={() => setIsDemoModalOpen(true)}
              className="w-full flex items-center gap-3 p-4 min-h-[56px] rounded-lg border border-gray-300 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-gray-400 dark:hover:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all text-left group"
            >
              <div
                className="size-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${currentBrand.accentColor}1a`, color: currentBrand.accentColor }}
              >
                <ListChecks size={20} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-ink dark:text-slate-200">Hướng dẫn cài đặt Demo</h4>
                {/* Danh sách thiết bị lấy từ chính dữ liệu demoGuide, không hardcode tên
                    thiết bị Apple — nếu sau này hãng khác có demoGuide sẽ tự hiện đúng. */}
                <p className="text-xs text-gray-700 dark:text-slate-500 mt-0.5 line-clamp-1">
                  {currentBrand.demoGuide.map((d) => d.name).join(', ')}
                </p>
              </div>
              <ChevronRight size={18} className="text-gray-700 dark:text-slate-500 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          )}
        </div>
      </div>

      {/* Modal "Hướng dẫn cài đặt Demo" — không dùng AnimatePresence để đóng: nhất
          quán với các chỗ khác trong app, đóng modal phải diễn ra NGAY khi bấm, không
          phụ thuộc animation thoát hoàn tất (đã từng gặp animation bị trì hoãn ở tab
          nền/máy yếu khiến nội dung/màn hình kẹt lại — với modal, hậu quả còn tệ hơn
          vì sẽ khóa người dùng không thoát ra được). Chỉ animate lúc MỞ. */}
      {isDemoModalOpen && currentBrand?.demoGuide && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={() => setIsDemoModalOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50 dark:bg-black/70" />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-3xl max-h-[85vh] rounded-xl bg-white dark:bg-ink border border-gray-300 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col"
          >
            <div className="flex justify-end p-2 border-b border-gray-300 dark:border-slate-800 shrink-0">
              <button
                onClick={() => setIsDemoModalOpen(false)}
                aria-label="Đóng"
                className="size-11 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-400 hover:text-ink dark:hover:text-slate-200 transition-colors"
                title="Đóng"
              >
                <X size={20} />
              </button>
            </div>
            <div className="overflow-y-auto p-5">
              <DemoGuideSection devices={currentBrand.demoGuide} accentColor={currentBrand.accentColor} />
            </div>
          </motion.div>
        </div>
      )}

      {/* Modal kết quả (gợi ý thư viện đã chọn / câu trả lời AI) — cùng pattern với modal
          Hướng dẫn cài demo ở trên: chỉ animate lúc mở, đóng tức thời. State tách riêng
          (isDemoModalOpen vs isResultModalOpen) để 2 modal không xung đột nhau. */}
      {isResultModalOpen && analysisResult && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={onCloseResultModal}
        >
          <div className="absolute inset-0 bg-black/50 dark:bg-black/70" />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-3xl max-h-[85vh] rounded-xl bg-white dark:bg-ink border border-gray-300 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col"
          >
            <div
              className="flex items-center gap-2 p-4 border-b shrink-0"
              style={{ backgroundColor: `${resultAccent}0d`, borderColor: `${resultAccent}33` }}
            >
              <div
                className="size-8 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: resultAccent }}
              >
                <ResultIcon size={16} className="text-white" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold block mb-1" style={{ color: resultAccent }}>
                  {resultTitle}
                </span>
                <ReviewBadge source={resultSource} />
              </div>
              {/* gap-2 (thay vì gap-1) để nút Xóa không nằm sát nút Đóng, giảm nguy cơ
                  bấm nhầm khi thao tác nhanh. */}
              <div className="ml-auto flex items-center gap-2 shrink-0">
                {/* Làm mới tất cả — xóa CẢ mô tả lỗi lẫn kết quả nên cũng cần xác nhận,
                    thậm chí mất nhiều dữ liệu hơn nút Xóa (chỉ xóa kết quả). Dùng tông
                    hổ phách để phân biệt với xác nhận Xóa (đỏ): trên mobile nhãn chữ bị
                    ẩn nên màu là thứ duy nhất cho biết đang xác nhận thao tác nào. */}
                {confirming === 'reset' ? (
                  <div className="flex items-center gap-1.5 pl-2 pr-1 py-1 rounded-md bg-amber-500/10 border border-amber-500/30">
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-500 hidden sm:inline">
                      Làm mới?
                    </span>
                    <button
                      onClick={() => {
                        onResetAnalysis();
                        setConfirming(null);
                      }}
                      className="min-h-[44px] px-3 rounded-md text-xs font-bold text-white bg-amber-500 hover:bg-amber-600 transition-colors"
                      title="Xác nhận làm mới tất cả"
                      aria-label="Xác nhận làm mới tất cả"
                    >
                      Làm mới
                    </button>
                    <button
                      onClick={() => setConfirming(null)}
                      className="min-h-[44px] px-3 rounded-md text-xs font-bold text-gray-700 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                      title="Hủy làm mới"
                      aria-label="Hủy làm mới"
                    >
                      Hủy
                    </button>
                  </div>
                ) : confirming === null ? (
                  <button
                    onClick={() => setConfirming('reset')}
                    className="size-11 flex items-center justify-center hover:bg-amber-500/10 rounded-lg transition-colors text-gray-700 dark:text-slate-500 hover:text-amber-500"
                    title="Làm mới tất cả"
                    aria-label="Làm mới tất cả"
                  >
                    <RotateCcw size={18} />
                  </button>
                ) : null}

                {confirming === 'clear' ? (
                  <div className="flex items-center gap-1.5 pl-2 pr-1 py-1 rounded-md bg-red-500/10 border border-red-500/30">
                    <span className="text-xs font-semibold text-red-500 hidden sm:inline">Xóa?</span>
                    <button
                      onClick={() => {
                        onClearResult();
                        setConfirming(null);
                      }}
                      className="min-h-[44px] px-3 rounded-md text-xs font-bold text-white bg-red-500 hover:bg-red-600 transition-colors"
                      title="Xác nhận xóa kết quả"
                      aria-label="Xác nhận xóa kết quả"
                    >
                      Xóa
                    </button>
                    <button
                      onClick={() => setConfirming(null)}
                      className="min-h-[44px] px-3 rounded-md text-xs font-bold text-gray-700 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                      title="Hủy xóa"
                      aria-label="Hủy xóa"
                    >
                      Hủy
                    </button>
                  </div>
                ) : confirming === null ? (
                  <button
                    onClick={() => setConfirming('clear')}
                    className="size-11 flex items-center justify-center hover:bg-red-500/10 rounded-lg transition-colors text-gray-700 dark:text-slate-500 hover:text-red-500"
                    title="Xóa kết quả"
                    aria-label="Xóa kết quả"
                  >
                    <Trash2 size={18} />
                  </button>
                ) : null}

                <button
                  onClick={onCloseResultModal}
                  className="size-11 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-400 hover:text-ink dark:hover:text-slate-200 transition-colors"
                  title="Đóng"
                  aria-label="Đóng"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto p-5 space-y-4">
              <SolutionDisplay content={analysisResult} accentColor={currentBrand?.accentColor} device={resultDevice} />
              <div className="pt-4 border-t border-gray-300 dark:border-slate-800">
                <FeedbackButtons onFeedback={onFeedback} resetKey={`${resultSource}|${analysisResult}`} />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      <ScrollToTopButton />
    </motion.div>
  );
}
