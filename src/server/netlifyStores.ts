import { netlifyBlobsBudgetStore, setBudgetStore } from './aiBudget';
import { netlifyBlobsStateStore, setStateStore } from './maintenance';

/** Gọi 1 lần ở đầu mỗi Netlify Function: mọi instance dùng chung số tiền tháng (trần $20)
 *  và trạng thái tự bảo trì (thứ tự model, nhật ký) qua Netlify Blobs. */
export function useNetlifyStores(): void {
  setBudgetStore(netlifyBlobsBudgetStore());
  setStateStore(netlifyBlobsStateStore());
}
