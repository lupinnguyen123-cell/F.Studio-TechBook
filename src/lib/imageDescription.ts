export const IMAGE_LINE_PREFIX = '📷 Ảnh: ';

/** Bỏ mọi dòng mô tả ảnh, giữ phần chữ người dùng tự nhập. */
export function stripImageLine(text: string): string {
  return text
    .split(/\r?\n/)
    .filter((line) => !line.startsWith(IMAGE_LINE_PREFIX))
    .join('\n')
    .trim();
}

/** Thay dòng mô tả ảnh cũ (nếu có) bằng dòng mới ở cuối ô nhập. */
export function mergeImageDescription(current: string, description: string): string {
  const base = stripImageLine(current);
  const line = IMAGE_LINE_PREFIX + description.replace(/\s+/g, ' ').trim();
  return base ? `${base}\n${line}` : line;
}
