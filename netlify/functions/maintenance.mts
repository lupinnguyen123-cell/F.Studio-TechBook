import type { Config } from '@netlify/functions';
import { runMaintenance } from '../../src/server/maintenance';
import { useNetlifyStores } from '../../src/server/netlifyStores';

useNetlifyStores();

// Tự bảo trì chạy ngầm mỗi giờ (chỉ chạy trên bản deploy chính thức, không chạy ở bản xem trước).
// Gọi thử từng model rẻ, tự đổi thứ tự khi model chính hỏng, ghi cảnh báo chi tiêu.
export default async () => {
  const apiKey = Netlify.env.get('GEMINI_API_KEY') || '';
  if (!apiKey) {
    console.warn('[maintenance] chưa cấu hình GEMINI_API_KEY — bỏ qua');
    return;
  }
  const state = await runMaintenance({ apiKey });
  console.log('[maintenance]', JSON.stringify({ order: state.order, models: state.models }));
};

export const config: Config = {
  schedule: '0 * * * *', // phút 0 mỗi giờ (giờ UTC, trùng phút với giờ Việt Nam)
};
