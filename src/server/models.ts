// Ưu tiên model RẺ (Trung chốt 15/12/2026). Giá trả phí /1 triệu token vào–ra, đọc tại
// aistudio.google.com/docs/pricing ngày 15/12/2026:
//   gemini-3.1-flash-lite  $0.25 / $1.50   ← model chính
//   gemini-3.5-flash-lite  $0.30 / $2.50   ← dự phòng khi model chính quá tải
//   gemini-3.6-flash       $0.75 / $3.75   (gấp đôi từ 01/01/2027) — đắt, lại hay quá tải
//   gemini-2.5-flash-lite  $0.10 / $0.40   — rẻ nhất nhưng trả 404 "no longer available
//                                           to new users" với khóa API này.
// Đo thật 15/12/2026 (6 lượt: tra lỗi, hỏi lại, trả lời SOP): 3.1-lite đạt 5/6, 1–5 giây;
// 3.5-lite đạt 3/6 (hay trả thiếu phần SOP bắt buộc). Đổi model: sửa 2 hằng dưới đây
// (và thêm giá vào aiBudget.ts). File riêng để maintenance.ts và geminiClient.ts cùng
// dùng mà không import vòng lẫn nhau.
export const GEMINI_MODEL = 'gemini-3.1-flash-lite';
export const GEMINI_FALLBACK_MODEL = 'gemini-3.5-flash-lite';

/** Bộ bảo trì chỉ được xoay thứ tự giữa các model này — không bao giờ tự nhảy sang model đắt. */
export const CANDIDATE_MODELS: readonly string[] = [GEMINI_MODEL, GEMINI_FALLBACK_MODEL];
