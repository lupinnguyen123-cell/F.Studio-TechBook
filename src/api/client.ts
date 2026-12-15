import { AnalyzeResponse, Brand, Clarification, MatchResponse } from '../types';

// Mã truy cập AI của shop: nhân viên nhập 1 lần trên mỗi máy, lưu ở localStorage máy đó,
// gửi kèm header X-Shop-Code cho mọi endpoint AI. Thư viện không cần mã.
const ACCESS_CODE_KEY = 'sotay-ky-thuat:ma-truy-cap-ai';

export function getAccessCode(): string {
  try {
    return localStorage.getItem(ACCESS_CODE_KEY) || '';
  } catch {
    return '';
  }
}

export function setAccessCode(code: string): void {
  try {
    if (code.trim()) localStorage.setItem(ACCESS_CODE_KEY, code.trim());
    else localStorage.removeItem(ACCESS_CODE_KEY);
  } catch {
    // localStorage bị tắt — mã chỉ không được nhớ, lần sau phải nhập lại.
  }
}

function aiHeaders(): Record<string, string> {
  const code = getAccessCode();
  return code ? { 'Content-Type': 'application/json', 'X-Shop-Code': code } : { 'Content-Type': 'application/json' };
}

export async function analyzeError(
  brandId: Brand,
  errorDescription: string,
  signal?: AbortSignal,
  images?: string[],
  clarify?: { clarifications: Clarification[]; round: number },
  libraryChecked?: string[]
): Promise<AnalyzeResponse> {
  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: aiHeaders(),
    body: JSON.stringify({
      brandId,
      errorDescription,
      ...(images?.length ? { images } : {}),
      ...(clarify ?? {}),
      ...(libraryChecked?.length ? { libraryChecked } : {}),
    }),
    signal,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(data?.error || 'Đã có lỗi xảy ra trong quá trình phân tích. Vui lòng thử lại sau.', res.status, data?.code === 'ACCESS_CODE', data?.code === 'AI_BUDGET');
  }

  if (data?.kind === 'library' && typeof data.libraryId === 'string') {
    return { kind: 'library', libraryId: data.libraryId, source: 'library' };
  }
  // Nhánh 2 luôn là nguồn 'ai' (không gắn nhãn Đã duyệt) — ép lại, không tin trường source của response.
  if (data?.kind === 'clarify' && Array.isArray(data.questions) && data.questions.length) {
    return { kind: 'clarify', questions: data.questions.map(String), round: Number(data.round) || 1, source: 'ai' };
  }
  return { kind: 'answer', result: String(data?.result ?? ''), source: 'ai' };
}

export async function getHealth(): Promise<{ status: string; aiConfigured: boolean }> {
  const res = await fetch('/api/health');
  return res.json();
}

/** Giữ lại mã HTTP để client phân biệt 429 (hết lượt AI) với các lỗi khác.
 *  accessDenied = server từ chối vì thiếu/sai mã truy cập AI của shop. */
export class ApiError extends Error {
  status: number;
  accessDenied: boolean;
  /** Máy chủ đã chạm trần chi tiêu AI của tháng (MONTHLY_BUDGET_USD). */
  budgetExceeded: boolean;
  constructor(message: string, status: number, accessDenied = false, budgetExceeded = false) {
    super(message);
    this.status = status;
    this.accessDenied = accessDenied;
    this.budgetExceeded = budgetExceeded;
  }
}

export async function matchLibrary(
  brandId: Brand,
  errorDescription: string,
  signal?: AbortSignal
): Promise<MatchResponse> {
  const res = await fetch('/api/match', {
    method: 'POST',
    headers: aiHeaders(),
    body: JSON.stringify({ brandId, errorDescription }),
    signal,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(data?.error || 'Đã có lỗi xảy ra trong quá trình phân tích. Vui lòng thử lại sau.', res.status, data?.code === 'ACCESS_CODE', data?.code === 'AI_BUDGET');
  }

  return data as MatchResponse;
}

export async function describeImage(
  brandId: Brand,
  images: string[],
  note: string,
  signal?: AbortSignal
): Promise<string> {
  const res = await fetch('/api/describe-image', {
    method: 'POST',
    headers: aiHeaders(),
    body: JSON.stringify({ brandId, images, note }),
    signal,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(data?.error || 'Không đọc được ảnh lúc này. Vui lòng thử lại sau.', res.status, data?.code === 'ACCESS_CODE', data?.code === 'AI_BUDGET');
  }

  return String(data.description ?? '');
}
