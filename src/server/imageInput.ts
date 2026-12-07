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
