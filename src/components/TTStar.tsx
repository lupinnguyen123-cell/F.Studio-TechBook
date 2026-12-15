import type { CSSProperties } from 'react';

/** Dấu * sáu cánh nêm của Trung Trainer — dùng thay icon "lấp lánh" cho mọi chỗ
 *  nói về AI / mẹo (quy tắc icon của hệ: dấu * chỉ cho Trainer, mẹo, AI, nội dung mới).
 *  Nhận cùng props với icon lucide (size, className, style) để thay thế trực tiếp;
 *  màu lấy theo currentColor. */
export function TTStar({
  size = 16,
  className,
  style,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <polygon
        fill="currentColor"
        points="72.19,10 127.81,10 115.87,72.51 164.04,30.92 191.85,79.08 131.74,100 191.85,120.92 164.04,169.08 115.87,127.49 127.81,190 72.19,190 84.13,127.49 35.96,169.08 8.15,120.92 68.26,100 8.15,79.08 35.96,30.92 84.13,72.51"
      />
    </svg>
  );
}
