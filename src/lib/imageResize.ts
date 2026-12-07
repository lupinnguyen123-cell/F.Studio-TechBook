const READ_ERROR = 'Không đọc được ảnh. Vui lòng chọn ảnh khác.';

/** Số ảnh tối đa mỗi lần hỏi AI — khớp MAX_IMAGES ở src/server/imageInput.ts. */
export const MAX_IMAGES = 5;
const JPEG_PREFIX = 'data:image/jpeg;base64,';

type Decoded = { source: CanvasImageSource; width: number; height: number; release: () => void };

async function decode(file: File): Promise<Decoded> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
      return { source: bmp, width: bmp.width, height: bmp.height, release: () => bmp.close() };
    } catch {
      // rơi xuống nhánh <img>
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(READ_ERROR));
      el.src = url;
    });
    return { source: img, width: img.naturalWidth, height: img.naturalHeight, release: () => {} };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Thu nhỏ ảnh (không phóng to) và nén JPEG; xoay đúng theo EXIF. Cạnh dài 1024px (trước
 *  là 1280 cho 1 ảnh) để 5 ảnh gửi cùng lúc vẫn nhẹ (~100–250 KB/ảnh) mà chữ báo lỗi
 *  trên màn hình vẫn đọc được. */
export async function resizeImageToJpeg(
  file: File,
  maxEdge = 1024,
  quality = 0.72
): Promise<{ base64: string; previewUrl: string }> {
  let decoded: Decoded;
  try {
    decoded = await decode(file);
  } catch {
    throw new Error(READ_ERROR);
  }
  try {
    const { width, height } = decoded;
    if (!width || !height) throw new Error(READ_ERROR);
    const scale = Math.min(1, maxEdge / Math.max(width, height));
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error(READ_ERROR);
    ctx.fillStyle = '#fff'; // PNG trong suốt -> nền trắng thay vì đen
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(decoded.source, 0, 0, w, h);
    const previewUrl = canvas.toDataURL('image/jpeg', quality);
    if (!previewUrl.startsWith(JPEG_PREFIX)) throw new Error(READ_ERROR);
    return { base64: previewUrl.slice(JPEG_PREFIX.length), previewUrl };
  } finally {
    decoded.release();
  }
}
