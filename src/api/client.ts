import { AnalyzeResponse, Brand, Clarification, MatchResponse } from '../types';

export async function analyzeError(
  brandId: Brand,
  errorDescription: string,
  signal?: AbortSignal,
  image?: string,
  clarify?: { clarifications: Clarification[]; round: number }
): Promise<AnalyzeResponse> {
  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brandId, errorDescription, ...(image ? { image } : {}), ...(clarify ?? {}) }),
    signal,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(data?.error || 'Đã có lỗi xảy ra trong quá trình phân tích. Vui lòng thử lại sau.', res.status);
  }

  // Nhánh 2 luôn là nguồn 'ai' (Chưa duyệt) — ép lại, không tin trường source của response.
  if (data?.kind === 'clarify' && Array.isArray(data.questions) && data.questions.length) {
    return { kind: 'clarify', questions: data.questions.map(String), round: Number(data.round) || 1, source: 'ai' };
  }
  return { kind: 'answer', result: String(data?.result ?? ''), source: 'ai' };
}

export async function getHealth(): Promise<{ status: string; aiConfigured: boolean }> {
  const res = await fetch('/api/health');
  return res.json();
}

/** Giữ lại mã HTTP để client phân biệt 429 (hết lượt AI) với các lỗi khác. */
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function matchLibrary(
  brandId: Brand,
  errorDescription: string,
  signal?: AbortSignal
): Promise<MatchResponse> {
  const res = await fetch('/api/match', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brandId, errorDescription }),
    signal,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(data?.error || 'Đã có lỗi xảy ra trong quá trình phân tích. Vui lòng thử lại sau.', res.status);
  }

  return data as MatchResponse;
}

export async function describeImage(
  brandId: Brand,
  image: string,
  note: string,
  signal?: AbortSignal
): Promise<string> {
  const res = await fetch('/api/describe-image', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brandId, image, note }),
    signal,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(data?.error || 'Không đọc được ảnh lúc này. Vui lòng thử lại sau.', res.status);
  }

  return String(data.description ?? '');
}
