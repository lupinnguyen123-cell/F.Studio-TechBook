# Nút "Hỏi AI" gọi thẳng AI, thư viện để nhân viên tự chọn — thiết kế ngắn

Ngày: 15/12/2026 · Trung duyệt trong cuộc trao đổi cùng ngày.

## Vì sao
Hiện bấm "Tra lỗi" thì AI đối chiếu thư viện trước; mục số 1 khớp cao là app mở thẳng
mục đó, không hỏi AI. Máy chủ `/api/analyze` cũng tự trả mục thư viện khi khớp chắc. Ca
"lỗi rất giống mục thư viện nhưng hướng dẫn trong đó chưa thuyết phục" vì vậy không có
cách nào hỏi AI.

## Mục tiêu
- Nút chính đổi thành "Hỏi AI": bấm là gọi AI ngay, không qua bước đối chiếu thư viện.
- Khối "Có sẵn trong thư viện" (hiện khi đang gõ) giữ nguyên; nhân viên thấy khớp thì tự
  bấm, mở nguyên văn mục đã duyệt.
- AI được xem các mục thư viện gần nhất (cả chẩn đoán và cách xử lý) làm tư liệu: dựa vào
  đó, bổ sung chỗ thiếu, ghi nguồn "Thư viện lib-xxx" khi dùng.

## Không làm
- Không đổi khuôn SOP, cách hỏi lại khi thiếu bối cảnh, hay đường hạ về thư viện khi AI
  lỗi/hết hạn mức.
- Không xóa endpoint `/api/match` ở máy chủ trong lượt này (app thôi gọi; dọn sau).

## Cách làm đã chọn
Cân nhắc: (a) giữ bước đối chiếu nhưng thêm nút "Vẫn hỏi AI" trên kết quả thư viện — vẫn
tốn một lượt gọi AI và thêm một bước bấm; (b) nút chính gọi thẳng AI, thư viện chỉ là gợi ý
tự chọn. Trung chọn (b), và cho AI tham khảo thư viện.

- Máy chủ: bỏ nhánh "thư viện trước" trong `analyzeWithGemini` (và `libraryChecked`);
  tư liệu tham khảo gửi kèm chẩn đoán + cách xử lý (cắt ngắn); lời dặn AI đổi từ "thư viện
  KHÔNG có mục khớp" thành "nhân viên đã xem thư viện, cần câu trả lời rõ/đủ hơn".
- App: nút gọi đọc ảnh (nếu có) rồi `handleAnalyze`; bỏ `handleMatch`, `matchDecision`,
  panel kết quả "AI chọn từ thư viện"; panel hạ về thư viện khi AI lỗi giữ nguyên.

## Để người làm tự quyết
Độ dài cắt tư liệu, câu chữ nhãn nút đang chạy ("Đang hỏi AI...").
