import type { FeedbackRecord } from '../hooks/useFeedback';

/** 1 mục nháp theo định dạng scripts/library_sync.py nhận:
 *  {device, symptom, diagnosis, solution, keywords}. Các trường bắt đầu bằng "_" là
 *  ghi chú cho người duyệt — library_sync.py bỏ qua, không ghi vào thư viện. */
export interface BatchDraft {
  device: string;
  symptom: string;
  diagnosis: string;
  solution: string;
  keywords: string[];
  _phan_hoi: 'Hết lỗi' | 'Không hết lỗi';
  _nguon: 'Đã duyệt (thư viện)' | 'Chưa duyệt (AI tự viết)';
  _id_thu_vien?: string;
  _hang: string;
  _thoi_gian: string;
}

/** Ca nào cần người duyệt xem để thành mục mới / sửa mục cũ:
 *  - mọi ca "Không hết lỗi" (thư viện chưa đủ hoặc AI sai);
 *  - ca AI tự viết mà "Hết lỗi" (đáp án đúng nhưng chưa có trong thư viện).
 *  Ca thư viện + "Hết lỗi" không cần làm gì → không xuất. */
export function needsReview(r: FeedbackRecord): boolean {
  return r.outcome === 'unresolved' || r.source === 'ai';
}

/** Cố tình để trống diagnosis/keywords (và device khi là kết quả AI): người duyệt
 *  phải tự viết lại theo khuôn 5 phần — `library_sync.py check` sẽ báo LỖI cho tới khi
 *  điền đủ, nên không có cách nào đưa nguyên văn nháp chưa duyệt vào thư viện. */
export function buildFeedbackBatch(records: FeedbackRecord[]): BatchDraft[] {
  return records.filter(needsReview).map((r) => ({
    device: r.source === 'library' ? r.device || '' : '',
    symptom: r.description.trim(),
    diagnosis: '',
    solution: r.source === 'ai' ? r.result : '',
    keywords: [],
    _phan_hoi: r.outcome === 'resolved' ? 'Hết lỗi' : 'Không hết lỗi',
    _nguon: r.source === 'library' ? 'Đã duyệt (thư viện)' : 'Chưa duyệt (AI tự viết)',
    ...(r.libraryId ? { _id_thu_vien: r.libraryId } : {}),
    _hang: r.brandId,
    _thoi_gian: new Date(r.timestamp).toISOString(),
  }));
}

export function downloadBatchJson(drafts: BatchDraft[]): void {
  const blob = new Blob([JSON.stringify(drafts, null, 1)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'batch.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
