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

/** DANH SÁCH CHỜ DUYỆT (luồng 2 nhánh, 12/2026):
 *  - Nhánh 2 (AI, "Chưa duyệt") + "Hết lỗi": đáp án đã làm được ngoài thực tế nhưng chưa
 *    có trong thư viện → chờ Trung duyệt rồi mới viết thành mục mới. KHÔNG tự vào thư viện.
 *  - Nhánh 1 (thư viện) + "Không hết lỗi": mục đã duyệt chưa đủ → chờ Trung xem để sửa mục.
 *  Ca AI + "Không hết lỗi" (AI trả lời sai) và ca thư viện + "Hết lỗi" không xuất. */
export function needsReview(r: FeedbackRecord): boolean {
  return (r.source === 'ai' && r.outcome === 'resolved') || (r.source === 'library' && r.outcome === 'unresolved');
}

/** Cố tình để trống diagnosis/keywords (và device khi là kết quả AI): người duyệt
 *  phải tự rà và điền theo khuôn SOP 6 phần — `library_sync.py check` sẽ báo LỖI cho tới
 *  khi điền đủ, nên không có cách nào đưa nguyên văn nháp chưa duyệt vào thư viện. */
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
