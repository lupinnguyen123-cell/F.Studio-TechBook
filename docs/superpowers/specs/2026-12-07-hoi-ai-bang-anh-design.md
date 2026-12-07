# Hỏi AI bằng ảnh — thiết kế

Ngày: 07/12/2026 · Dự án: `so-tay-ky-thuat`

## Mục đích

Nhân viên tại quầy chụp ảnh (hoặc chọn ảnh có sẵn) tình trạng máy của khách — màn hình
báo lỗi, máy hỏng — để AI giúp xác định lỗi và cách xử lý. Hiện tại chỉ hỏi được bằng chữ.

## Mục tiêu / Không làm / Thất bại nếu

- **Mục tiêu:** từ 1 ảnh (kèm hoặc không kèm chữ) ra được kết quả xử lý, ưu tiên mục
  **Đã duyệt** trong thư viện như luồng chữ hiện nay.
- **Không làm:** nhiều ảnh một lượt, video, lưu ảnh lại để xem sau, đính ảnh vào thư viện.
- **Thất bại nếu:** ảnh khiến app bỏ qua thư viện đã duyệt; ảnh/thông tin cá nhân của
  khách bị lưu hoặc ghi log; điện thoại phải gửi ảnh nhiều MB qua 4G.

## Ràng buộc

- Máy chủ đang nhận tối đa 50 KB/lượt; Netlify Function chặn body > 6 MB.
- Lớp chặn chung `src/server/apiGuard.ts` (POST + JSON + rate limit) áp cho mọi route AI,
  chạy giống nhau ở `server.ts` (local) và `netlify/functions/*.mts` (production).
- Không log mô tả của nhân viên hay nội dung trả về (cam kết riêng tư đang có trong code).
- Model: `GEMINI_MODEL` hiện dùng (`gemini-3.6-flash`) nhận được ảnh.
- Safari/iOS cũ: không dùng `AbortSignal.timeout()`, dùng AbortController như hiện nay.

## Các cách đã cân nhắc

- **A — AI đọc ảnh thành chữ rồi đi luồng thư viện (ĐÃ CHỌN).** Giữ nguyên nguyên tắc
  "Đã duyệt trước", nhân viên thấy và sửa được mô tả AI đọc ra. Đổi lại: thường 2 lượt gọi
  Gemini, chậm hơn ~3–8 giây.
- **B — Gửi ảnh thẳng vào /api/analyze.** 1 lượt gọi, nhưng mọi câu hỏi có ảnh đều ra
  "Chưa duyệt", bỏ qua 277 mục thư viện. Loại vì ngược thiết kế của app.
- **C — Gửi ảnh + toàn bộ danh mục cho AI chọn.** ~46.000 ký tự/lượt, đắt và chậm. Loại.

Trung chọn A (07/12/2026).

## Thiết kế

### Giao diện (ô "Tra lỗi & Hỏi AI" trong DetailView)

```
┌─────────────────────────────────────────┐
│ Mô tả tình trạng lỗi…                   │
│                                         │
└─────────────────────────────────────────┘
[📷 Chụp ảnh] [🖼 Chọn ảnh]
┌──────┐
│ ảnh  │ ✕   ← ảnh xem trước, bấm ✕ để bỏ
└──────┘
[ ✨ Hỏi AI ]
```

- Hai nút: **Chụp ảnh** (`<input type="file" accept="image/*" capture="environment">`) và
  **Chọn ảnh** (`accept="image/*"`, không `capture`). Tối đa 1 ảnh; chọn ảnh mới thì thay ảnh cũ.
- Nút **Hỏi AI** bấm được khi có chữ **hoặc** có ảnh.
- Trong lúc AI đọc ảnh: nút hiện "Đang đọc ảnh…".

### Luồng khi bấm Hỏi AI mà có ảnh

1. Client thu nhỏ ảnh: cạnh dài tối đa 1280 px, JPEG chất lượng ~0,75 (canvas), ra
   ~150–350 KB; base64 gửi đi. Ảnh không đọc được → báo lỗi, không gọi API.
2. Gọi **`POST /api/describe-image`** `{ brandId, image: "<base64 jpeg>", note: "<chữ nhân viên gõ, có thể rỗng>" }`.
   Server gọi Gemini với ảnh + note, trả `{ description }`: 1–3 câu tiếng Việt mô tả
   thiết bị và triệu chứng nhìn thấy. Instruction yêu cầu **không chép** email, số điện
   thoại, tên, Apple ID hay nội dung tin nhắn trên ảnh vào mô tả.
   Nếu ảnh không phải thiết bị/lỗi → trả 422 với câu báo dễ hiểu.
3. Client ghép vào ô mô tả: giữ chữ nhân viên đã gõ, thêm dòng `📷 Ảnh: <description>`
   (thay dòng 📷 cũ nếu có), để nhân viên đọc lại và sửa được.
4. Chạy tiếp `handleMatch()` như luồng chữ hiện nay với ô mô tả mới:
   - Có ứng viên trong thư viện → `/api/match` → **Đã duyệt** (không gửi ảnh, không đổi server match).
   - Không có ứng viên → `/api/analyze` **kèm ảnh** → **Chưa duyệt**. `analyzeWithGemini`
     nhận thêm tham số ảnh tuỳ chọn, gắn vào `parts` cùng chữ.
5. Hỏi lại cùng ảnh và cùng ghi chú không gọi describe lần nữa (nhớ mô tả theo ảnh trong phiên).
6. Nút làm mới (↺) và đổi hãng xoá ảnh đang chọn.

### Máy chủ

- `src/server/geminiImage.ts` (mới): `describeImageWithGemini(apiKey, brandId, image, note)`
  — kiểm tra brand, kiểm tra ảnh (chuỗi base64 hợp lệ, ≤ 1,5 MB sau giải mã, đầu file là
  JPEG/PNG/WebP), gọi Gemini (`thinkingLevel: MINIMAL`, `maxOutputTokens` nhỏ), dùng chung
  `mapGeminiError`. Trả mô tả đã cắt tối đa ~500 ký tự.
- `apiGuard.ts`: thêm route `'describe'` với rate limit **5 lượt/phút/IP** (bằng analyze).
- `/api/analyze`: nhận thêm `image` tuỳ chọn, cùng kiểm tra như trên.
- `server.ts`: route mới `/api/describe-image`; giới hạn body cho route có ảnh nâng lên
  **2 MB** (route chỉ chữ giữ 50 KB).
- `netlify/functions/describe-image.mts` (mới), cùng khuôn với `analyze.mts`.
- Log: chỉ số đo kỹ thuật (ms, kích thước ảnh, token), **không** log ảnh, ghi chú, mô tả.

### Lịch sử

Lịch sử chỉ lưu chữ như hiện nay (ô mô tả đã có dòng `📷 Ảnh: …`), **không lưu ảnh**.

### Lỗi và hạ cấp

- describe-image lỗi/hết lượt/quá giờ (timeout 25 s): báo lỗi ngắn, giữ ảnh và chữ để
  nhân viên thử lại hoặc tự gõ mô tả. Nếu đã có chữ, vẫn chạy luồng chữ như cũ.
- Các lỗi khác của match/analyze giữ nguyên cách hạ về tìm thư viện đang có.

## Để người làm tự quyết

Tên biến/component, icon (lucide `Camera`, `ImagePlus`), câu chữ chi tiết của thông báo,
cách tách component ảnh khỏi DetailView.

## Kiểm tra

Repo chưa có bộ test tự động. Kiểm tra bằng: `npm run lint`, `npm run build`, gọi thử API
bằng curl (ảnh hợp lệ, ảnh quá lớn, không phải ảnh, thiếu brand), và chạy thử trên trình
duyệt ở khổ điện thoại: chụp/chọn ảnh, ra Đã duyệt, ra Chưa duyệt, xoá ảnh.
