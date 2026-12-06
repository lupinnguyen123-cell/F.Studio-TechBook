import { useEffect, useState } from 'react';
import { Brand, ResultSource } from '../types';

export type FeedbackOutcome = 'resolved' | 'unresolved';

/** Phản hồi "Hết lỗi" / "Không hết lỗi" của nhân viên cho 1 kết quả. Chỉ lưu trên máy
 *  (localStorage) như Lịch sử — không gửi lên server. */
export interface FeedbackRecord {
  id: string;
  timestamp: number;
  brandId: Brand;
  description: string;
  source: ResultSource;
  libraryId?: string;   // chỉ có khi kết quả lấy từ thư viện
  device?: string;      // chỉ có khi kết quả lấy từ thư viện
  result: string;       // nội dung đã hiển thị cho nhân viên lúc phản hồi
  outcome: FeedbackOutcome;
}

const STORAGE_KEY = 'sotay-ky-thuat:feedback';
const MAX_ITEMS = 200;

function load(): FeedbackRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useFeedback() {
  const [feedback, setFeedback] = useState<FeedbackRecord[]>(() => load());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(feedback));
    } catch {
      // localStorage đầy/bị tắt — phản hồi chỉ còn trong bộ nhớ phiên này.
    }
  }, [feedback]);

  const addFeedback = (item: Omit<FeedbackRecord, 'id' | 'timestamp'>) => {
    setFeedback((prev) =>
      [{ ...item, id: Math.random().toString(36).slice(2, 11), timestamp: Date.now() }, ...prev].slice(0, MAX_ITEMS)
    );
  };

  const clearFeedback = () => setFeedback([]);

  return { feedback, addFeedback, clearFeedback };
}
