# Thư viện lỗi thường gặp — Nguồn dữ liệu

Đây là nơi lưu **toàn bộ nội dung** hiển thị trong mục "Thư viện kỹ thuật" và phần gợi ý tức thì (không cần AI) của app.

- `apple.md` — iPhone, iPad, Mac, Watch, AirPods, Dịch vụ & Tài khoản Apple
- `garmin.md` — Fenix, Forerunner, Edge
- `android.md` — Samsung, Xiaomi, Oppo, Vivo, Pixel...

App hiển thị Thư viện theo dạng danh mục: **Hãng → Thiết bị**, mỗi thiết bị kèm số đếm để dễ quan sát đang thiếu/thừa lỗi ở đâu. Vì vậy mỗi mục **bắt buộc phải gắn đúng 1 thiết bị** trong danh sách chuẩn dưới đây — dùng đúng tên (kể cả dấu câu) để lỗi được xếp đúng nhóm, không tạo nhóm mới tùy ý:

- **Apple:** `iPhone` · `iPad` · `Mac` · `Apple Watch` · `AirPods` · `Dịch vụ & Tài khoản Apple` (chỉ dùng cho chủ đề xuyên thiết bị: Apple ID, iCloud, gói đăng ký, Family Sharing, phần mềm/ứng dụng — lỗi gắn với 1 loại máy thì vẫn ghi đúng tên máy)
- **Garmin:** `Đồng hồ (Fenix/Forerunner)` · `Edge (xe đạp)`
- **Android:** `Samsung` · `Xiaomi` · `Oppo` · `Vivo` · `Pixel` · `Chung (mọi hãng)` (dùng khi lỗi không đặc thù hãng nào)

Bạn chỉnh sửa nội dung sai, thêm mục mới ngay trong các file này — không cần đụng vào code. Khi xong (hoặc xong từng phần), báo Claude để đồng bộ vào app.

## Khuôn SOP 6 phần (chuẩn từ 12/2026)

Mỗi mục thư viện là một **SOP từng bước**: nhân viên đọc xong phải biết bấm vào đâu, làm bước nào trước, tới đâu thì dừng. Mục nào **không đủ 6 phần dưới đây, đúng thứ tự** thì coi là **chưa đạt** (`npm run check-sync` báo số mục đạt / chưa đạt).

1. **⏱️ Kiểm tra nhanh 30 giây** — nhìn/hỏi gì trong 30 giây đầu để biết đúng lỗi, và khi nào chuyển sang mục khác.
2. **🛠️ Các bước làm** — đánh số theo đúng thứ tự, ghi rõ đường bấm trong máy (ví dụ: `Cài đặt > Cài đặt chung > Giới thiệu`).
3. **🔁 Nếu vẫn lỗi** — làm gì tiếp, đánh số.
4. **📦 Dừng và gửi hãng** — điều kiện dừng cụ thể; câu chuẩn gửi TTBH; với máy gửi bảo hành: **chạy Phone Doctor Biz trước khi lập phiếu**.
5. **🚫 Không được làm** — thao tác/lời hứa cấm.
6. **💬 Câu nói với khách** — câu nhân viên nói thẳng với khách, trong ngoặc kép.

Quy tắc đã chốt — không được làm mất hoặc viết khác đi khi viết lại mục:
- Hotline Apple: **18001127**.
- Cập nhật iOS: **giữ tối thiểu 30% dung lượng trống, dưới 25GB trống thường cập nhật lỗi**.
- **Không ép kính riêng tại shop.**
- **Không hứa khôi phục dữ liệu 100%.**
- **Chạy Phone Doctor Biz trước khi lập phiếu bảo hành.**
- **T&C phiếu biên nhận bảo hành** (nguồn: `src/lib/warrantyTerms.ts`): khách tự sao lưu và thoát tài khoản, cửa hàng miễn trừ trách nhiệm dữ liệu; hãng quyết định nhận hay từ chối bảo hành, không hứa chắc chắn được bảo hành, không cam kết trả nguyên trạng; bị từ chối thì chỉ sửa dịch vụ khi khách đồng ý phí; **phiếu có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy**, quá hạn vào danh sách thanh lý; tổng đài FPT Shop **18006616**.
- **Cài đặt lại máy** (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại macOS/firmware, flash ROM, đặt lại cài đặt gốc): nhân viên và khách **ký Biên bản cài đặt thiết bị** trước khi làm. Mục có bước này thì thêm vào phần 🚫 Không được làm: "Không cài đặt lại máy (...) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị."

Không viết lại cả thư viện một lúc: viết lại trước nhóm lỗi hay gặp nhất (chuyển dữ liệu, iCloud / Activation Lock, cập nhật iOS, màn hình, Face ID, sạc không vào, không lên nguồn, mất sóng); mục ít gặp chỉ áp khuôn SOP khi sửa tới. Mục chưa viết lại vẫn giữ khuôn cũ 5 phần và app vẫn hiển thị bình thường.

### Khối mẫu SOP

```markdown
### <Tên triệu chứng — khách/nhân viên mô tả thế nào thì viết vậy>
- **ID:** <để trống nếu là mục mới — Claude sẽ tự sinh khi đồng bộ; sửa mục cũ thì giữ nguyên ID>
- **Thiết bị:** <chọn đúng 1 tên trong danh sách chuẩn ở trên>
- **Chẩn đoán ngắn:** <nguyên nhân cốt lõi, 1 câu>
- **Từ khóa:** <3-5 từ khóa cách nhau bằng dấu phẩy, dùng để tìm kiếm>

**⏱️ Kiểm tra nhanh 30 giây:** <nhìn/hỏi gì trong 30 giây đầu>

**🛠️ Các bước làm:**
1. <bước 1 — ghi rõ đường bấm: Cài đặt > ... > ...>
2. <bước 2>

**🔁 Nếu vẫn lỗi:**
1. <làm gì tiếp>

**📦 Dừng và gửi hãng:** <dừng khi nào>: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý. Trước khi lập phiếu bảo hành: chạy Phone Doctor Biz trước. (Lỗi xử lý được tại shop thì ghi rõ "Xử lý tại shop, không gửi TTBH" và điều kiện ngoại lệ.)

**🚫 Không được làm:** <thao tác/lời hứa cấm>

**💬 Câu nói với khách:** "<câu nói tự nhiên>"

---
```

Mục dài có thể chia nhóm bước và dùng gạch đầu dòng (dạng batch 1 và batch 2, 07/12/2026):

- Trong **Các bước làm**: dòng `Bước 1 — <tên nhóm>` (đúng dấu gạch dài `—`) là tiêu đề nhóm; các bước bên dưới đánh số lại từ 1. App hiện tiêu đề nhóm chữ đậm.
- Ngay dưới dòng `Bước N — …` được viết thêm 1 dòng dẫn (ví dụ "Làm trong Cài đặt > …, từ trên xuống:") trước các bước đánh số.
- Trong **Kiểm tra nhanh 30 giây**, **Dừng và gửi hãng**, **Không được làm**: mỗi ý một dòng `- …` (gạch đầu dòng) hoặc `1. …` (danh sách số); bảng viết kiểu markdown `| cột | cột |` với dòng kẻ `|---|---|`; để 1 dòng trống để sang đoạn mới. Dòng thường viết liền nhau (không có dấu đầu dòng, không cách dòng trống) thì gộp thành 1 đoạn như cũ.

Đồng bộ mục đã sửa sang app (không sửa tay `src/constants.ts`):

```bash
python3 scripts/library_sync.py sync-md lib-a24 lib-a25
npm run check-sync
```

## Khuôn cũ 5 phần (mục chưa đạt SOP)

Các mục chưa viết lại dùng khuôn cũ dưới đây. Không dùng khuôn này cho mục mới.


```markdown
### <Tên triệu chứng — khách/nhân viên mô tả thế nào thì viết vậy>
- **ID:** <để trống — Claude sẽ tự sinh khi đồng bộ>
- **Thiết bị:** <chọn đúng 1 tên trong danh sách chuẩn ở trên>
- **Chẩn đoán ngắn:** <nguyên nhân cốt lõi, 1 câu>
- **Từ khóa:** <3-5 từ khóa cách nhau bằng dấu phẩy, dùng để tìm kiếm>

**🔍 Chẩn đoán:** <cách xác định nhanh, loại trừ nguyên nhân khác>

**🛠️ Hướng dẫn xử lý:**
1. <bước 1 — theo đúng thứ tự nhân viên sẽ làm>
2. <bước 2>
3. <bước 3, nếu có>

**🚫 Tuyệt đối không được làm:** <những thao tác/lời hứa nhân viên KHÔNG được làm, dù chỉ 1 lần — nếu không có rủi ro đặc biệt, ghi lưu ý thận trọng chung>

**💬 Kịch bản tư vấn:** "<câu nói tự nhiên để giải thích/trấn an khách>"

**📦 Lưu ý TTBH:** <lý do kỹ thuật>: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý. (Nếu xử lý được tại chỗ, ghi rõ hướng xử lý tại chỗ thay vì gửi TTBH.)

---
```

## Quy tắc

- **Thiết bị** quyết định lỗi này hiện ở nhóm nào trong Thư viện — chỉ dùng đúng tên trong danh sách chuẩn ở trên, không tự đặt tên mới (ví dụ đừng ghi "iPhone 13" hay "Realme", ghi đúng "iPhone" hoặc dùng "Chung (mọi hãng)" nếu không đặc thù hãng).
- **Từ khóa** quan trọng nhất cho việc tìm kiếm — nghĩ như khách/nhân viên sẽ gõ gì (ví dụ: "sạc", "không lên nguồn", chứ không chỉ thuật ngữ kỹ thuật).
- **Hướng dẫn xử lý** viết thành các bước đánh số theo đúng thứ tự thao tác thực tế, không viết dồn thành 1 đoạn văn dài — nhân viên mới vào nghề cũng làm theo được.
- **Tuyệt đối không được làm** là mục bắt buộc phải có nội dung cho mọi mục lỗi (không để trống) — kể cả lỗi ít rủi ro cũng nên có ít nhất 1 lưu ý (ví dụ: không tự ý cam kết thời gian sửa chữa, không xóa dữ liệu khách chưa xác nhận).
- **Tên menu/nút bấm** trong "Hướng dẫn xử lý" ghi theo đúng giao diện hiện hành tại thời điểm viết. Nếu giao diện máy khách không khớp 100% (do hãng đổi UI ở bản cập nhật mới), nhân viên tìm mục có chức năng tương đương thay vì máy móc theo đúng câu chữ.
- **Lưu ý TTBH**: khi lỗi không xử lý tại chỗ được, luôn viết theo mẫu "<lý do kỹ thuật>: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý." — thống nhất cách nhân viên tư vấn khách trên toàn hệ thống. Chỉ bỏ qua mẫu này nếu lỗi thực sự xử lý được tại chỗ hoặc không liên quan phần cứng (ví dụ: vấn đề tài khoản, phần mềm thuần túy).
- Mỗi mục nên tập trung 1 triệu chứng cụ thể, đừng gộp nhiều lỗi khác nhau vào 1 mục.
- Giữ giọng văn tự nhiên, gần gũi ở phần "Kịch bản tư vấn" — đây là câu nhân viên sẽ nói thẳng với khách.
- Muốn **sửa** mục đã có: giữ nguyên dòng `ID`, sửa nội dung bên dưới — Claude sẽ cập nhật đúng mục đó thay vì tạo mục trùng.
- Muốn **xóa** mục: xóa cả khối (từ `###` đến hết `---`) khỏi file.
- Không cần lo về việc trùng ID giữa các file — mỗi hãng có tiền tố ID riêng.

## Quy trình đồng bộ

1. Bạn sửa/thêm nội dung trong `apple.md` / `garmin.md` / `android.md`.
2. Báo Claude: "đã cập nhật file, đồng bộ vào app giúp tôi".
3. Claude đọc lại 3 file, cập nhật `src/constants.ts` bằng script (`library_sync.py insert` cho mục mới, `library_sync.py sync-md <ID>` cho mục đã sửa — không sửa tay), chạy `npm run check-sync`, test lại trên app, rồi báo kết quả (mục nào mới, mục nào sửa, có gì cần bạn rà lại không).
