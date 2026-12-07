import { Smartphone, Watch, Layers } from 'lucide-react';
import { BrandDetail } from '../types';

/** Ô chọn hãng ở Trang chủ. Cả ô là 1 nút bấm; trên điện thoại 3 ô nằm chung 1 hàng
 *  để "Lỗi thường gặp" lên ngay màn hình đầu (trước đây mỗi hãng là 1 thẻ lớn ~180px
 *  kèm dòng trang trí "Dịch vụ Cao cấp"… và nút "Mở sổ tay kỹ thuật" riêng). */
export function BrandCard({
  brand,
  onOpen,
}: {
  brand: BrandDetail;
  onOpen: () => void;
}) {
  const Icon = brand.id === 'Apple' ? Smartphone : brand.id === 'Garmin' ? Watch : Layers;

  return (
    <button
      onClick={onOpen}
      aria-label={`Mở sổ tay ${brand.name}`}
      className={`w-full min-h-[96px] rounded-2xl p-3 sm:p-5 text-left relative overflow-hidden border border-black/5 dark:border-white/5 bg-gradient-to-br ${brand.gradient} shadow-md active:scale-[0.98] transition-transform flex flex-col justify-between gap-2`}
    >
      <Icon size={24} className={brand.textColor} aria-hidden="true" />
      <div className="min-w-0">
        <h3 className={`text-base sm:text-2xl font-bold tracking-tight ${brand.textColor}`}>{brand.name}</h3>
        <p className={`hidden sm:block text-sm opacity-80 mt-1 ${brand.textColor}`}>{brand.subtitle}</p>
      </div>
    </button>
  );
}
