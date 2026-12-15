import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Database, Search, X, Info, ChevronDown, Sparkles } from 'lucide-react';
import { Brand, LibraryEntry } from '../types';
import { VISIBLE_BRANDS } from '../constants';
import { ScrollToTopButton } from './ScrollToTopButton';
import { groupByDevice } from '../lib/deviceGroups';
import { getScrollTarget } from '../lib/scrollContainer';

export function LibraryView({
  filteredLibrary,
  librarySearchTerm,
  onLibrarySearchChange,
  onBack,
  onOpenEntry,
  onAskAI,
  focusDevice = null,
}: {
  filteredLibrary: LibraryEntry[];
  librarySearchTerm: string;
  onLibrarySearchChange: (value: string) => void;
  onBack: () => void;
  onOpenEntry: (item: LibraryEntry) => void;
  onAskAI: () => void;
  /** Vào từ chip thiết bị ở trang chủ: mở sẵn nhóm này và cuộn tới. */
  focusDevice?: string | null;
}) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const grouped = useMemo(() => {
    return VISIBLE_BRANDS.map((brand) => {
      const items = filteredLibrary.filter((item) => item.brandId === brand.id);
      return { brand, deviceGroups: groupByDevice(items, brand.id), total: items.length };
    }).filter((g) => g.total > 0);
  }, [filteredLibrary]);

  const [openDevices, setOpenDevices] = useState<Record<string, boolean>>({});
  const isSearching = librarySearchTerm.trim().length > 0;

  // Vào từ chip thiết bị: xóa chữ tìm cũ (để nhóm không bị lọc trống), mở nhóm của
  // thiết bị đó ở mọi hãng có thiết bị này, rồi cuộn nhóm vào giữa màn hình.
  useEffect(() => {
    if (!focusDevice) return;
    if (librarySearchTerm) onLibrarySearchChange('');
    setOpenDevices((prev) => {
      const next = { ...prev };
      for (const b of VISIBLE_BRANDS) next[`${b.id}|${focusDevice}`] = true;
      return next;
    });
    setCollapsed({});
    // Trang tra lỗi (data-page="detail") còn nằm phía trên trong lúc animation thoát
    // chạy (AnimatePresence không dùng mode="wait"), nên vị trí nhóm chỉ đúng khi trang
    // đó đã gỡ hẳn. Chờ tới lúc đó (tối đa ~1,2s) rồi mới cuộn tức thì, đặt đầu nhóm ngay
    // dưới thanh tìm kiếm dính trên cùng của Thư viện.
    let tries = 0;
    const t = setInterval(() => {
      if (document.querySelector('[data-page="detail"]') && ++tries < 24) return;
      clearInterval(t);
      const el = document.querySelector<HTMLElement>(`[data-device-group="${CSS.escape(focusDevice)}"]`);
      const scroller = getScrollTarget();
      if (!el || !scroller) return;
      const header = el.closest('[data-page="library"]')?.querySelector<HTMLElement>('.sticky');
      const offset = (header?.getBoundingClientRect().height ?? 0) + 12;
      scroller.scrollTo({ top: scroller.scrollTop + el.getBoundingClientRect().top - offset });
    }, 50);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusDevice]);

  const toggleBrand = (brandId: string) => setCollapsed((prev) => ({ ...prev, [brandId]: !prev[brandId] }));
  const toggleDevice = (key: string) => setOpenDevices((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <motion.div
      key="library"
      data-page="library"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-24"
    >
      {/* Header dính trên cùng khi cuộn danh sách dài — dùng đúng bộ class như header
          của DetailView để đồng bộ phong cách giữa các trang. */}
      <div className="sticky top-0 z-50 bg-white dark:bg-[#101922] border-b border-[#d2d2d7] dark:border-slate-800 px-4 pt-4 pb-3 space-y-3">
      <div className="flex items-center gap-4">
        <button onClick={onBack} aria-label="Quay lại" className="size-11 -ml-2 flex items-center justify-center shrink-0 rounded-full hover:bg-[#f5f5f7] dark:hover:bg-slate-800 text-[#6e6e73] dark:text-slate-400 hover:text-[#1d1d1f] dark:hover:text-slate-100 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-3">
            <Database size={24} className="text-blue-500" />
            Thư viện kỹ thuật
          </h2>
          <p className="text-xs text-[#6e6e73] dark:text-slate-500 font-bold uppercase tracking-widest mt-1 italic">
            {filteredLibrary.length} lỗi đã ghi nhận · Chia theo hãng &amp; thiết bị
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e6e73] dark:text-slate-500" size={18} />
          <input
            type="text"
            value={librarySearchTerm}
            onChange={(e) => onLibrarySearchChange(e.target.value)}
            placeholder="Tìm triệu chứng, tên máy hoặc giải pháp..."
            className="w-full bg-[#f5f5f7] dark:bg-slate-900/50 border border-[#d2d2d7] dark:border-slate-800 rounded-xl py-3 pl-10 pr-11 text-base text-[#1d1d1f] dark:text-slate-200 placeholder:text-[#6e6e73] dark:placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
          />
          {librarySearchTerm && (
            <button
              onClick={() => onLibrarySearchChange('')}
              aria-label="Xóa từ khóa"
              className="absolute right-0 top-1/2 size-11 flex items-center justify-center -translate-y-1/2 text-[#6e6e73] dark:text-slate-500 hover:text-[#1d1d1f] dark:hover:text-slate-300"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <button
          onClick={onAskAI}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white shadow-lg active:scale-[0.98] transition-all shrink-0"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #6366f1)', boxShadow: '0 10px 20px -8px #8b5cf699' }}
        >
          <Sparkles size={16} />
          Không thấy? Hỏi AI
        </button>
      </div>
      </div>

      <div className="p-4 space-y-6">
      {grouped.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-[#6e6e73] dark:text-slate-600 space-y-4 text-center">
          <Info size={48} strokeWidth={1} />
          <div>
            <p className="text-sm font-medium">Không tìm thấy giải pháp phù hợp trong thư viện</p>
            <p className="text-xs mt-1">Thử từ khóa khác, hoặc bấm "Hỏi AI" ở trên để được hỗ trợ trực tiếp.</p>
          </div>
          <button
            onClick={onAskAI}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg active:scale-[0.98] transition-all"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #6366f1)' }}
          >
            <Sparkles size={16} />
            Hỏi AI ngay
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(({ brand, deviceGroups, total }) => {
            const isCollapsed = collapsed[brand.id];
            return (
              <section key={brand.id}>
                <button
                  onClick={() => toggleBrand(brand.id)}
                  className="w-full min-h-[44px] flex items-center justify-between gap-3 mb-3 group"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="text-sm font-black uppercase tracking-widest px-2.5 py-1 rounded-lg"
                      style={{ backgroundColor: `${brand.accentColor}22`, color: brand.accentColor }}
                    >
                      {brand.name}
                    </span>
                    <span className="text-xs text-[#6e6e73] dark:text-slate-500 font-bold">{total} lỗi</span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-[#6e6e73] dark:text-slate-500 group-hover:text-[#1d1d1f] dark:group-hover:text-slate-300 transition-transform ${isCollapsed ? '-rotate-90' : ''}`}
                  />
                </button>

                {/* Không dùng AnimatePresence ở đây: exit animation phụ thuộc
                    requestAnimationFrame, nếu bị trì hoãn (tab nền, máy yếu) nhóm sẽ
                    kẹt ở trạng thái mở dù đã bấm thu gọn. Ẩn/hiện thẳng, không animation. */}
                {/* Mỗi lỗi chỉ còn 1 dòng (tên lỗi), chạm là mở thẳng kết quả. Nhóm thiết bị
                    thu gọn sẵn để trang không dài hàng trăm màn hình trên điện thoại; khi đang
                    tìm kiếm thì mở hết để thấy ngay kết quả khớp. */}
                {!isCollapsed && (
                    <div className="space-y-3">
                      {deviceGroups.map(({ device, items }) => {
                        const key = `${brand.id}|${device}`;
                        const isOpen = isSearching || openDevices[key];
                        return (
                        <div key={device} data-device-group={device} className="rounded-xl border border-[#d2d2d7] dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
                          <button
                            onClick={() => toggleDevice(key)}
                            aria-expanded={isOpen}
                            className="w-full min-h-[48px] flex items-center gap-2 px-4 py-3 text-left hover:bg-[#f5f5f7] dark:hover:bg-slate-800/60 transition-colors"
                          >
                            <h3 className="flex-1 text-sm font-bold text-[#1d1d1f] dark:text-slate-200">{device}</h3>
                            <span className="text-xs text-[#6e6e73] dark:text-slate-500 font-bold">
                              {items.length}
                            </span>
                            <ChevronDown
                              size={18}
                              className={`text-[#6e6e73] dark:text-slate-500 transition-transform ${isOpen ? '' : '-rotate-90'}`}
                            />
                          </button>
                          {isOpen && (
                            <ul className="divide-y divide-[#d2d2d7] dark:divide-slate-800 border-t border-[#d2d2d7] dark:border-slate-800">
                              {items.map((item) => (
                                <li key={item.id}>
                                  <button
                                    onClick={() => onOpenEntry(item)}
                                    className="w-full min-h-[52px] flex items-center gap-3 px-4 py-3 text-left hover:bg-[#f5f5f7] dark:hover:bg-slate-800/60 active:bg-[#e8e8ed] dark:active:bg-slate-800 transition-colors group"
                                  >
                                    <span className="flex-1 text-sm font-medium text-[#1d1d1f] dark:text-slate-200 leading-snug line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                      {item.symptom}
                                    </span>
                                    <ChevronRight size={18} className="text-[#6e6e73] dark:text-slate-500 shrink-0" />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        );
                      })}
                    </div>
                )}
              </section>
            );
          })}
        </div>
      )}
      </div>

      <ScrollToTopButton />
    </motion.div>
  );
}
