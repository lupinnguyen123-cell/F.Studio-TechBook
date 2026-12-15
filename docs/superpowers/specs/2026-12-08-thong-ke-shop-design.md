# Thí điểm: mở AI tự do + thống kê mức dùng theo shop

Ngày: 08/12/2026 · Trạng thái: chờ Trung duyệt

## Vì sao
App đang thí điểm, cần đơn giản nhất có thể: nhân viên hỏi AI không phải nhập mã.
Trung cần biết **shop nào dùng nhiều, shop nào chưa dùng** để đôn đốc trong đợt thí điểm.

## Mục tiêu
- Hỏi AI không cần mã truy cập.
- Mỗi máy chọn shop một lần; mọi lượt dùng được ghi kèm tên shop.
- Trang thống kê cho Trung: số lượt theo shop, shop chưa dùng lên đầu.

## Không làm
- Không xác thực shop (chọn nhầm shop là chấp nhận được trong thí điểm).
- Không lưu nội dung câu hỏi, ảnh, hay thông tin cá nhân — chỉ tên shop, thời gian, loại sự kiện.
- Không làm biểu đồ, xuất Excel, lọc theo ngày tùy ý.

## Cách làm đã chọn (A)
Đã cân nhắc: (A) chọn shop một lần trên máy — **đã chọn**: đơn giản, giữ AI tự do;
(B) mỗi shop 1 mã — chính xác hơn nhưng quay lại nhập mã; (C) đoán theo IP — không tin được (4G, chung nhà mạng).

### 1. Mở AI tự do
- Công tắc `REQUIRE_ACCESS_CODE = false` trong `src/server/apiGuard.ts`. Bật lại = đổi về `true`.
- Giữ nguyên giới hạn tần suất theo IP (match 10, analyze 5, describe 5 lượt/phút).
- Khuyến nghị Trung đặt hạn mức chi tiêu cho khóa Gemini trên Google Cloud.

### 2. Chọn shop
- Danh sách shop cố định trong code (`src/shops.ts`), Trung cung cấp.
- Lần đầu mở app (chưa chọn shop): màn chọn shop, không bỏ qua được. Lưu `localStorage`.
- Đổi shop được ở góc trang chủ (phòng chọn nhầm / máy dùng chung).

### 3. Ghi lượt dùng
- Endpoint `POST /api/usage` `{ shop, event }`, `event` ∈ `open` (mở app, tối đa 1 lần/ngày/máy), `lookup` (bấm Tra lỗi / Hỏi AI).
- Shop không có trong danh sách → bỏ qua. Lỗi ghi không bao giờ làm hỏng app (gửi ngầm, không chờ).
- Lưu bằng Netlify Blobs: mỗi ngày 1 bản ghi đếm `{ [shop]: { open, lookup } }`. Local (`npm run dev`) ghi vào bộ nhớ.

### 4. Trang thống kê `/thong-ke`
- Không có nút dẫn tới trong app; mở bằng đường dẫn. Không đặt mật khẩu (chỉ là số đếm, không nhạy cảm) — *quyết định của Claude, Trung có thể đổi*.
- Bảng: shop · lượt mở app · lượt tra lỗi, trong 7 ngày và 30 ngày; shop 0 lượt xếp đầu, tô đỏ.

## Để người làm tự quyết
Giao diện màn chọn shop và trang thống kê theo phong cách sẵn có của app; cách gom số liệu theo ngày.
