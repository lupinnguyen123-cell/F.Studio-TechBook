# Trang chủ một trang (chỉ còn Apple)

Ngày: 15/12/2026 · Trạng thái: Trung đã duyệt hướng gộp (15/12/2026)

## Vì sao
Garmin/Android đã ẩn (`HIDDEN_BRANDS`). Trang chủ còn 1 thẻ "Apple" là bước bấm thừa, và có
2 ô tìm (trang chủ chỉ tìm thư viện; trang Apple tìm thư viện rồi hỏi AI) khiến nhân viên
không biết gõ vào đâu. Mục tiêu: mở app là tra lỗi được ngay, chỉ 1 ô nhập.

## Bố cục đã duyệt
```
Sổ tay kỹ thuật Apple
[ Mô tả lỗi ...                                  ]
[Chụp ảnh] [Chọn ảnh]                  [Tra lỗi]
  ↳ khi gõ: "Có sẵn trong thư viện" (như hiện nay)
Theo thiết bị: [iPhone 82] [iPad 35] [Mac 55] [Watch 34] [AirPods 23] [Tài khoản 17]
Lỗi thường gặp                              Xem tất cả
▸ Nhắc khi nhận máy   ▸ Hướng dẫn cài đặt Demo
```
- Bỏ thẻ hãng, hàng tab hãng, nút quay lại trong trang tra lỗi, nhãn "Apple" trên thẻ lỗi.
- Đổi dòng phụ "Chọn hãng hoặc tìm lỗi".
- Chip thiết bị: mở Thư viện, mở sẵn nhóm thiết bị đó.
- Thanh dưới giữ nguyên. "Trang chủ" = về đầu trang tra lỗi.

## Cách làm
Đã cân nhắc: (1) gộp 1 trang — **đã chọn**; (2) giữ 2 bước, chỉ làm gọn — vẫn còn bước thừa.

- Khi `VISIBLE_BRANDS` chỉ có 1 hãng (`SINGLE_BRAND`): App luôn đặt `currentBrandId` = hãng đó,
  nên trang "docs" luôn là DetailView. Quay lại/Trang chủ không đưa về HomeView.
- DetailView ở chế độ 1 hãng: ẩn nút quay lại + tab; thêm tiêu đề, hàng chip thiết bị,
  "Lỗi thường gặp" (lấy từ HomeView, bỏ nhãn hãng).
- HomeView giữ nguyên trong code cho lúc hiện lại nhiều hãng (xóa khỏi `HIDDEN_BRANDS` là về như cũ).
- LibraryView nhận thiết bị cần mở sẵn.

## Không làm
Không đổi luồng tra lỗi (thư viện trước, AI sau), không đổi Thư viện/Lịch sử ngoài việc mở sẵn nhóm thiết bị.
Phần thống kê theo shop là việc riêng (spec 08/12/2026), chưa làm ở đây.
