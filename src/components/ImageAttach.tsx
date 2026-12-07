import { useRef } from 'react';
import { Camera, ImagePlus, X } from 'lucide-react';
import { MAX_IMAGES } from '../lib/imageResize';

const BUTTON_CLASS =
  'flex-1 min-h-[44px] px-3 bg-[#f5f5f7] dark:bg-slate-800 hover:bg-[#e8e8ed] dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-[#1d1d1f] dark:text-slate-200 rounded-xl border border-[#d2d2d7] dark:border-slate-700 text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]';

/** Chụp/chọn tối đa MAX_IMAGES ảnh để hỏi AI. Chỉ lo phần chọn file và xem trước — việc thu nhỏ, đọc ảnh nằm ở App.
 *  Chọn ảnh: chọn nhiều ảnh một lần. Chụp ảnh: mỗi lần mở camera chụp 1 ảnh, bấm lại để chụp thêm. */
export function ImageAttach({
  previewUrls,
  disabled,
  accentColor,
  onPick,
  onRemove,
}: {
  previewUrls: string[];
  disabled: boolean;
  accentColor?: string;
  onPick: (files: File[]) => void;
  onRemove: (index: number) => void;
}) {
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    // Xoá value để chọn lại đúng file cũ vẫn kích hoạt onChange.
    e.target.value = '';
    if (files.length) onPick(files);
  };

  const full = previewUrls.length >= MAX_IMAGES;

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <button type="button" disabled={disabled || full} onClick={() => cameraRef.current?.click()} className={BUTTON_CLASS}>
          <Camera size={18} style={{ color: accentColor }} />
          Chụp ảnh
        </button>
        <button type="button" disabled={disabled || full} onClick={() => galleryRef.current?.click()} className={BUTTON_CLASS}>
          <ImagePlus size={18} style={{ color: accentColor }} />
          Chọn ảnh
        </button>
        <input ref={cameraRef} type="file" accept="image/*" capture="environment" hidden onChange={handleChange} />
        <input ref={galleryRef} type="file" accept="image/*" multiple hidden onChange={handleChange} />
      </div>

      {previewUrls.length > 0 && (
        <div className="flex flex-wrap gap-4 pt-2 pr-2">
          {previewUrls.map((url, index) => (
            <div key={url} className="relative w-20 h-20">
              <img
                src={url}
                alt={`Ảnh đính kèm ${index + 1}`}
                className="w-20 h-20 object-cover rounded-xl border border-[#d2d2d7] dark:border-slate-700"
              />
              <button
                type="button"
                aria-label={`Bỏ ảnh ${index + 1}`}
                disabled={disabled}
                onClick={() => onRemove(index)}
                className="absolute -top-[18px] -right-[18px] w-11 h-11 flex items-center justify-center disabled:opacity-50"
              >
                {/* Vòng tròn nhỏ để nhìn, vùng bấm 44x44 để chạm trên điện thoại. */}
                <span className="w-7 h-7 rounded-full bg-[#1d1d1f] dark:bg-slate-200 text-white dark:text-slate-900 flex items-center justify-center shadow">
                  <X size={14} />
                </span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
