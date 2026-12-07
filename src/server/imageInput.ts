// Kiểm tra ảnh do client gửi lên (base64 hoặc data URL) trước khi đưa cho Gemini.
export const MAX_IMAGE_BYTES = 1_572_864; // 1,5 MB sau giải mã

export type ImageMime = 'image/jpeg' | 'image/png' | 'image/webp';
export type ParsedImage =
  | { ok: true; mimeType: ImageMime; data: string }
  | { ok: false; status: 400 | 413; error: string };

const INVALID: ParsedImage = { ok: false, status: 400, error: 'Ảnh không hợp lệ. Vui lòng chụp hoặc chọn lại ảnh.' };
export const IMAGE_TOO_LARGE_MESSAGE = 'Ảnh quá lớn. Vui lòng chọn ảnh khác.';
const TOO_LARGE: ParsedImage = { ok: false, status: 413, error: IMAGE_TOO_LARGE_MESSAGE };

function detectMime(buf: Buffer): ImageMime | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return 'image/png';
  }
  if (buf.length >= 12 && buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP') {
    return 'image/webp';
  }
  return null;
}

export function parseImageInput(raw: unknown): ParsedImage {
  if (typeof raw !== 'string' || !raw) return INVALID;
  const data = raw.replace(/^data:[^;,]*;base64,/i, '').replace(/\s+/g, '');
  if (!data || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return INVALID;

  // Chặn sớm theo độ dài base64 để khỏi giải mã chuỗi quá lớn
  if (Math.floor((data.length * 3) / 4) > MAX_IMAGE_BYTES + 3) return TOO_LARGE;
  const buf = Buffer.from(data, 'base64');
  if (buf.length > MAX_IMAGE_BYTES) return TOO_LARGE;

  const mimeType = detectMime(buf);
  if (!mimeType) return INVALID;
  return { ok: true, mimeType, data };
}

export const MAX_IMAGES = 5;
// Tổng sau giải mã của cả lượt gửi — 5 ảnh đã nén ở máy (~100–300 KB/ảnh) dư sức; giữ
// dưới giới hạn body 6 MB của Netlify Functions (base64 nở thêm ~33%).
export const MAX_TOTAL_IMAGE_BYTES = 4 * 1024 * 1024;
export const TOO_MANY_IMAGES_MESSAGE = `Chỉ gửi được tối đa ${MAX_IMAGES} ảnh mỗi lần.`;

export type ParsedImages =
  | { ok: true; images: { mimeType: ImageMime; data: string }[] }
  | { ok: false; status: 400 | 413; error: string };

/** Đọc danh sách ảnh: `images` (mảng, tối đa 5) hoặc `image` (1 ảnh, kiểu cũ). Không có
 *  ảnh → mảng rỗng. Ảnh nào hỏng thì từ chối cả lượt (không âm thầm bỏ ảnh). */
export function parseImageInputs(images: unknown, legacyImage?: unknown): ParsedImages {
  let raw: unknown[] = [];
  if (Array.isArray(images)) raw = images;
  else if (images !== undefined && images !== null && images !== '') return INVALID as ParsedImages;
  if (!raw.length && legacyImage !== undefined && legacyImage !== null && legacyImage !== '') raw = [legacyImage];
  if (raw.length > MAX_IMAGES) return { ok: false, status: 400, error: TOO_MANY_IMAGES_MESSAGE };

  const out: { mimeType: ImageMime; data: string }[] = [];
  let total = 0;
  for (const item of raw) {
    const parsed = parseImageInput(item);
    if (!parsed.ok) return parsed;
    total += Math.floor((parsed.data.length * 3) / 4);
    if (total > MAX_TOTAL_IMAGE_BYTES) return TOO_LARGE as ParsedImages;
    out.push({ mimeType: parsed.mimeType, data: parsed.data });
  }
  return { ok: true, images: out };
}
