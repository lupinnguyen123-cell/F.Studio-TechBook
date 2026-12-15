import { netlifyBlobsBudgetStore, setBudgetStore } from './aiBudget';
import { netlifyBlobsStateStore, setStateStore } from './maintenance';
import { NETLIFY_DEADLINE_MS, setAiDeadlineMs } from './geminiClient';
import { netlifyBlobsAnswerCache, setAnswerCache } from './answerCache';

/** Gọi 1 lần ở đầu mỗi Netlify Function: mọi instance dùng chung số tiền tháng (trần $20)
 *  và trạng thái tự bảo trì (thứ tự model, nhật ký) qua Netlify Blobs; đặt hạn chót AI. */
export function useNetlifyStores(): void {
  setBudgetStore(netlifyBlobsBudgetStore());
  setStateStore(netlifyBlobsStateStore());
  setAnswerCache(netlifyBlobsAnswerCache());
  // Netlify gói miễn phí cắt mỗi lượt ở 10 giây: AI phải xong (hoặc báo lỗi gọn) trước đó.
  setAiDeadlineMs(NETLIFY_DEADLINE_MS);
}
