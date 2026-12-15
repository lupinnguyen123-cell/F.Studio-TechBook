# Apple — Danh mục lỗi thường gặp

> File này lưu dữ liệu lỗi cho dòng sản phẩm: iPhone, iPad, Mac, Watch, AirPods, và nhóm Dịch vụ & Tài khoản Apple (iCloud, Apple ID, gói đăng ký, phần mềm — xuyên thiết bị)
> Xem hướng dẫn định dạng ở README.md cùng thư mục.

---

### Quên mật khẩu Macbook
- **ID:** lib-a1
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Người dùng không nhớ mật khẩu đăng nhập hoặc mật khẩu Firmware.
- **Từ khóa:** macbook, mật khẩu, pass

**🔍 Chẩn đoán:** Xác định là quên mật khẩu ĐĂNG NHẬP (macOS) hay mật khẩu FIRMWARE (khởi động bằng Option). Kiểm tra máy có chip T2/M1-M3 không (Menu Apple > Giới thiệu về máy Mac này).

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách quên mật khẩu lúc đăng nhập màn hình chính hay lúc khởi động giữ phím Option (Firmware Password).
2. Nếu quên mật khẩu đăng nhập: tại màn hình đăng nhập, chọn "Quên mật khẩu?" → xác minh qua Apple ID đã liên kết → đặt mật khẩu mới.
3. Nếu không có Apple ID liên kết: khởi động lại, giữ Cmd+R để vào Recovery Mode → mở Terminal (menu Tiện ích) → gõ `resetpassword` để reset qua công cụ Reset Password.
4. Yêu cầu khách xuất trình hóa đơn mua hàng hoặc giấy tờ chứng minh chủ sở hữu trước khi hỗ trợ reset.

**🚫 Tuyệt đối không được làm:** Không reset mật khẩu khi khách chưa xác minh được là chủ sở hữu hợp lệ (đặc biệt với mật khẩu Firmware trên máy chip T2/M1-M3); không tự ý xóa dữ liệu máy nếu khách chưa đồng ý.

**💬 Kịch bản tư vấn:** "Dạ máy mình có thể khôi phục lại được ạ, em cần xác minh anh/chị là chủ sở hữu qua Apple ID trước khi hỗ trợ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Là mật khẩu FIRMWARE trên máy có chip T2/M1-M3 và khách không có hóa đơn chứng minh sở hữu: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) chính hãng để kiểm tra và có phương án xử lý. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Quên mật khẩu iCloud (Activation Lock)
- **ID:** lib-a2
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Thiết bị bị khóa kích hoạt do không nhớ ID/Pass iCloud.
- **Từ khóa:** icloud, khóa, activation

**🔍 Chẩn đoán:** Xác nhận máy đang ở màn hình khóa kích hoạt (Activation Lock — logo iCloud kèm dòng "Find My iPhone đang bật"), kiểm tra khách còn giữ hóa đơn mua hàng hoặc email Apple ID không.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận máy đang ở đúng màn hình Activation Lock (không phải màn hình nhập mật khẩu thông thường).
2. Hỏi khách còn nhớ Apple ID/mật khẩu đã đăng nhập trên máy trước đó không.
3. Nếu còn nhớ: hướng dẫn khách truy cập iforgot.apple.com trên thiết bị khác → nhập Apple ID để tự khôi phục mật khẩu → đăng nhập lại trên máy.
4. Nếu không nhớ và có hóa đơn hợp lệ: hướng dẫn khách chuẩn bị hóa đơn mua hàng (ghi rõ IMEI/số serial) để nộp cho Apple xác minh chủ sở hữu.

**🚫 Tuyệt đối không được làm:** Không dùng bất kỳ công cụ/phần mềm bên thứ 3 nào để "bẻ khóa" Activation Lock; không nhận xử lý nếu không xác minh được nguồn gốc máy hợp pháp.

**💬 Kịch bản tư vấn:** "Đây là tính năng bảo vệ máy khỏi mất cắp ạ, mình cung cấp hóa đơn mua hàng để Apple xác minh chủ sở hữu và mở khóa giúp mình nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Không có hóa đơn hợp lệ và khách không nhớ Apple ID: đề xuất khách nhận bảo hành kèm chứng từ mua hàng (nếu có); thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để Apple kiểm tra và xử lý, không có cách nào bỏ qua khóa này tại cửa hàng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPhone hao pin, nóng máy nhanh
- **ID:** lib-a3
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Pin bị chai hoặc có ứng dụng chạy ngầm gây xung đột hệ thống.
- **Từ khóa:** pin, hao pin, nóng máy

**⏱️ Kiểm tra nhanh 30 giây:**
- Hỏi khách: máy nóng khi nào — lúc sạc, lúc chơi game / quay video, hay để không cũng nóng và tụt pin? Bắt đầu từ khi nào, sau khi cập nhật iOS hay cài app mới?
- Sờ lưng máy: ấm nhẹ khi dùng nặng là bình thường, nóng ran khi để không hoặc đang sạc là bất thường.
- Vào Cài đặt > Pin, xem % pin tụt bao nhiêu trong 1 giờ gần nhất và app nào đứng đầu danh sách dùng pin.

**🛠️ Các bước làm:**
Bước 1 — Xem pin và app ngốn pin trước
1. Vào Cài đặt > Pin, xem biểu đồ 24 giờ qua: app nào dùng pin nhiều nhất, có app nào chạy nền nhiều không. Nếu 1 app lạ đứng đầu: cập nhật app đó, hoặc xóa rồi cài lại.
2. Vào Cài đặt > Pin > Tình trạng pin & Sạc, xem Dung lượng tối đa. Dưới 80% hoặc máy báo "Dịch vụ" / "Bảo trì" thì pin đã yếu, chuyển sang Bước 3.
3. Vào Cài đặt > Cài đặt chung > Cập nhật phần mềm, cập nhật iOS nếu có bản mới — hao pin sau cập nhật thường hết sau 1–2 ngày máy ổn định lại, báo khách điều này trước.
Bước 2 — Giảm tải cho máy
1. Tắt Làm mới ứng dụng trong nền cho app không cần thiết: Cài đặt > Cài đặt chung > Làm mới ứng dụng trong nền.
2. Kiểm tra app đang dùng vị trí liên tục: Cài đặt > Quyền riêng tư & Bảo mật > Dịch vụ định vị, chuyển app không cần thiết sang "Khi dùng ứng dụng" hoặc "Không bao giờ".
3. Giảm độ sáng màn hình, tắt 5G khi sóng yếu (Cài đặt > Di động > Tùy chọn dữ liệu di động > Thoại & Dữ liệu, chọn 4G nếu 5G chập chờn).
4. Tháo ốp lưng dày khi sạc, sạc ở chỗ thoáng mát, không vừa sạc vừa chơi game / quay video 4K liên tục.
Bước 3 — Test sạc và pin
1. Sạc bằng cáp và củ sạc tốt của shop, để máy yên 30 phút, xem % pin có tăng đều không và máy có nóng ran không.
2. Khởi động lại máy 1 lần, dùng bình thường 1–2 giờ rồi xem lại Cài đặt > Pin: nếu vẫn tụt nhanh dù không mở app nặng thì ghi lại, chuyển sang mục gửi hãng.
3. Nếu khách dùng sạc không dây: thử sạc có dây để loại trừ — sạc không dây làm máy ấm hơn là bình thường, nhưng nóng ran thì dừng.

**🔁 Nếu vẫn lỗi:**
1. Pin tụt nhanh sau khi đã cập nhật iOS, xóa app ngốn pin và khởi động lại: ghi rõ dung lượng tối đa, % pin tụt trong 1 giờ, và máy nóng ở lúc nào.
2. Máy nóng kèm theo tự sập nguồn hoặc báo "iPhone cần hạ nhiệt trước khi dùng": để máy nguội tự nhiên ở chỗ mát, không làm mát cưỡng bức.

**📦 Dừng và gửi hãng:**
- Dung lượng tối đa dưới 80%, máy báo pin cần bảo trì, pin phồng làm hở màn hình / nắp lưng, máy nóng ran khi để không hoặc khi sạc bằng phụ kiện tốt.
- Máy có dấu hiệu vào nước (LCI ở khay SIM chuyển đỏ / hồng) kèm hao pin.
- Trước khi gửi: kiểm tra bảo hành / AppleCare+, nhắc khách sao lưu, chạy Phone Doctor Biz trước khi lập phiếu nếu máy còn thao tác được.

**🚫 Không được làm:**
- Không cho máy vào tủ lạnh, không dội nước / xịt khí lạnh để hạ nhiệt.
- Không vừa sạc vừa test tiếp khi máy nóng bất thường — rút sạc ngay.
- Không tháo máy tại shop để kiểm tra pin, không hứa "thay pin là hết nóng" khi chưa loại trừ app và phần mềm.
- Không để khách tiếp tục dùng máy pin phồng — pin phồng là nguy hiểm, dừng sử dụng ngay.

**💬 Câu nói với khách:** "Nóng máy với hao pin em xem pin và app ngốn pin trước ạ, vì nhiều ca do một app chạy nền hoặc bản iOS mới chưa ổn định, không phải pin hỏng. Em kiểm tra dung lượng tối đa của pin, nếu pin còn tốt thì em chỉnh lại app và sạc đúng cách, còn pin dưới 80% hoặc phồng thì em gửi hãng thay pin chứ không tự tháo máy tại shop ạ."

---

### iPhone không sạc được, cắm sạc không lên nguồn
- **ID:** lib-a4
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Cổng sạc bám bụi/oxi hóa, cáp sạc lỗi, hoặc IC nguồn có vấn đề.
- **Từ khóa:** sạc, không lên nguồn, cổng sạc, không sạc được

**⏱️ Kiểm tra nhanh 30 giây:**
1. Hỏi khách: sạc không vào hoàn toàn, sạc chập chờn, hay sạc rất chậm? Bắt đầu từ khi nào, máy có rơi / vào nước không?
2. Nhìn phụ kiện khách mang theo: cáp có đứt / gãy đầu không, củ sạc có phải hàng rõ nguồn gốc không?
3. Soi đèn vào cổng sạc của máy: có bụi / xơ vải đóng bên trong không?

**🛠️ Các bước làm:**
Bước 1 — Loại trừ phụ kiện trước
1. Lấy cáp và củ sạc chính hãng khác của shop cắm thử vào máy khách, chờ 1–2 phút xem máy có hiện biểu tượng đang sạc không.
2. Lấy chính cáp + củ sạc của khách cắm thử sang 1 máy khác của shop: máy khác sạc được thì phụ kiện khách không lỗi, máy khác cũng không sạc được thì lỗi ở phụ kiện.
3. Nếu có sạc không dây MagSafe / Qi tại shop, đặt máy lên sạc thử: sạc không dây vào mà sạc có dây không vào thì lỗi tập trung ở cổng sạc / cáp.
Bước 2 — Vệ sinh cổng sạc đúng cách
1. Tắt nguồn máy.
2. Dùng tăm tre khô hoặc que nhựa mềm khều nhẹ bụi / xơ vải trong cổng sạc ra ngoài, soi đèn kiểm tra lại. Làm nhẹ, không chọc sâu, không ngoáy mạnh.
3. Cắm lại cáp của shop, chờ 1–2 phút và kiểm tra biểu tượng sạc.
Bước 3 — Kiểm tra phần mềm và tình trạng pin
1. Khởi động lại máy, cắm sạc lại.
2. Vào Cài đặt > Pin > Tình trạng pin & Sạc, xem dung lượng tối đa và có báo bảo trì / linh kiện không.
3. Cắm sạc để yên 30 phút, kiểm tra % pin có tăng không. Nếu cắm vào máy tính được, kiểm tra máy tính có nhận máy không để loại trừ thêm.
Bước 4 — Kiểm tra dấu hiệu vào nước
1. Nhìn khay SIM: kiểm tra chỉ thị tiếp xúc chất lỏng (LCI) ở khay SIM — bình thường màu trắng / bạc, chuyển đỏ / hồng là máy đã vào nước.
2. Nếu LCI đỏ / hồng: dừng vệ sinh và sạc thử, chuyển sang mục gửi hãng, nói rõ tình trạng với khách.

**🔁 Nếu vẫn lỗi:**
1. Đã đổi phụ kiện tốt, vệ sinh cổng, khởi động lại mà vẫn không sạc, và sạc không dây cũng không vào: nghi lỗi phần cứng (cổng sạc, IC sạc, pin). Dừng test tại shop.
2. Máy sạc được nhưng % pin không tăng hoặc tụt khi đang sạc: ghi rõ hiện tượng, gửi TTBH kiểm tra pin.

**📦 Dừng và gửi hãng:**
- LCI đỏ / hồng, cổng sạc lỏng / cong / có dấu hiệu cháy, máy nóng bất thường khi cắm sạc, hoặc cả sạc có dây và không dây đều không vào.
- Trước khi gửi: kiểm tra bảo hành / AppleCare+, ghi số seri, ghi rõ đã test bằng phụ kiện nào và kết quả từng bước. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

**🚫 Không được làm:**
- Không dùng vật kim loại (kim, nhíp, tăm sắt) chọc vào cổng sạc.
- Không xịt khí nén / chất lỏng vệ sinh vào cổng sạc, không sấy nóng máy.
- Không hứa "chắc chắn sửa được ngay tại shop" khi chưa loại trừ xong phụ kiện và cổng sạc.
- Không vừa sạc vừa test tiếp khi máy nóng bất thường — rút sạc ngay.

**💬 Câu nói với khách:** "Em test theo thứ tự cho chắc ạ: đổi cáp và củ sạc tốt trước, rồi kiểm tra bụi trong cổng sạc, sau đó mới tính tới lỗi trong máy. Nếu do bụi hay phụ kiện thì xử lý được ngay tại shop. Nếu đã đổi phụ kiện, vệ sinh cổng mà vẫn không vào, hoặc máy có dấu hiệu vào nước, em sẽ gửi hãng kiểm tra phần cứng chứ không tự tháo máy ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

---

### Loa iPhone rè, nghe gọi rột rẹt hoặc nhỏ tiếng
- **ID:** lib-a5
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Màng loa dính bụi/nước, hoặc có thể do cấu hình âm thanh bị lỗi sau cập nhật.
- **Từ khóa:** loa, rè, nhỏ tiếng, nghe gọi

**🔍 Chẩn đoán:** Phát nhạc to (mở Nhạc hoặc video) để xác định rè ở loa thoại (trên/gần camera trước) hay loa ngoài (đáy máy), một bên hay cả hai.

**🛠️ Hướng dẫn xử lý:**
1. Mở app Nhạc/YouTube, bật âm lượng tối đa để xác định vị trí rè (loa thoại trên hay loa ngoài dưới đáy máy).
2. Kiểm tra Cài đặt > Âm thanh & Xúc giác, xem chế độ âm thanh/EQ có bị chỉnh sai không.
3. Dùng cọ mềm/tăm bông khô vệ sinh lưới loa, thao tác nhẹ để không đẩy bụi vào sâu hơn.
4. Khởi động lại máy sau khi vệ sinh, phát lại nhạc để kiểm tra.

**🚫 Tuyệt đối không được làm:** Không dùng vật nhọn/kim loại chọc vào lưới loa; không dùng khí nén xịt quá mạnh có thể đẩy bụi vào sâu hơn màng loa.

**💬 Kịch bản tư vấn:** "Em đã vệ sinh loa và kiểm tra cài đặt âm thanh cho mình rồi ạ, nếu vẫn rè thì màng loa có thể đã hỏng cần thay mới."

**📦 Lưu ý TTBH:** Vệ sinh không hết rè — cần thay màng loa, có thể xử lý tại chỗ nếu có linh kiện, không nhất thiết phải gửi TTBH.

---

### Face ID không nhận diện khuôn mặt
- **ID:** lib-a6
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Cảm biến TrueDepth bị che khuất, kính cường lực dày, hoặc lỗi phần mềm Face ID.
- **Từ khóa:** face id, không nhận diện, khuôn mặt

**🔍 Chẩn đoán:** Kiểm tra camera trước (cụm TrueDepth quanh tai thỏ/notch) có bị che bởi cường lực dày không, xác nhận cụm camera có từng bị thay ngoài chính hãng chưa.

**🛠️ Hướng dẫn xử lý:**
1. Quan sát vùng camera trước, hỏi khách đang dán loại cường lực nào (cường lực dày/viền đen dễ che cảm biến).
2. Gỡ thử miếng dán cường lực, lau sạch cụm camera trước bằng khăn microfiber khô.
3. Vào Cài đặt > Face ID & Mật mã (nhập mật mã) > Đặt lại Face ID.
4. Thiết lập lại Face ID theo hướng dẫn trên màn hình (đưa mặt vào khung, xoay đầu theo vòng tròn 2 lần).
5. Kiểm tra máy có báo "Không thể xác minh linh kiện Camera trước" trong Cài đặt chung > Giới thiệu không — đây là dấu hiệu cụm camera từng bị thay ngoài.

**🚫 Tuyệt đối không được làm:** Không cam kết Face ID sẽ hoạt động lại 100% nếu cụm camera trước đã từng thay ngoài chính hãng — phải giải thích rõ với khách trước khi nhận máy để tránh khiếu nại sau này.

**💬 Kịch bản tư vấn:** "Em thử thiết lập lại Face ID cho mình xem có nhận được không nhé, nếu cụm camera từng thay ngoài thì máy sẽ báo linh kiện không xác định ạ."

**📦 Lưu ý TTBH:** Camera trước từng thay ngoài chính hãng — Face ID sẽ không bao giờ khôi phục được, cần giải thích rõ với khách trước khi nhận máy.

---

### iPhone bị vô hiệu hóa (iPhone Unavailable) do nhập sai mật khẩu
- **ID:** lib-a7
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Nhập sai passcode quá số lần cho phép, máy tự khóa theo thời gian tăng dần.
- **Từ khóa:** vô hiệu hóa, unavailable, sai mật khẩu, khóa máy

**🔍 Chẩn đoán:** Xác nhận máy đang ở màn hình "iPhone Unavailable" (nền đen, biểu tượng khóa, đồng hồ đếm ngược), kiểm tra phiên bản iOS (từ 15.2 trở lên có Erase iPhone ngay màn hình khóa).

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận máy đang ở màn hình "iPhone Unavailable" — hỏi khách có nhớ vừa cập nhật iOS gần đây không.
2. Kiểm tra: nếu máy đang có mạng (Wi-Fi/di động) và chạy iOS 15.2 trở lên, bên dưới đồng hồ đếm ngược sẽ hiện dòng chữ đỏ "Erase iPhone".
3. Nếu có dòng "Erase iPhone": chạm vào đó → chạm "Erase iPhone" lần nữa để xác nhận → máy tự xóa dữ liệu và khởi động lại về màn hình thiết lập ban đầu (Hello).
4. Ở màn hình thiết lập: chọn ngôn ngữ → kết nối Wi-Fi → đến bước "Apps & Data", chọn "Restore from iCloud Backup" (nếu khách có sao lưu iCloud) hoặc nối máy tính chọn "Restore from Mac or PC" → đăng nhập Apple ID của khách → chọn bản sao lưu gần nhất.
5. Nếu KHÔNG có dòng "Erase iPhone" (chưa lên iOS 15.2) hoặc máy không có mạng: nối cáp với máy tính (Finder trên macOS Catalina+, hoặc Apple Devices/iTunes trên Windows) → đưa máy vào Recovery Mode theo đúng dòng máy (từ iPhone 8: nhấn nhanh Volume Up → nhấn nhanh Volume Down → giữ nút Side đến khi hiện màn hình kết nối máy tính) → trên máy tính chọn "Restore".

**🚫 Tuyệt đối không được làm:** Không tự ý bấm Erase iPhone khi chưa xác nhận khách có bản sao lưu hoặc đã hiểu rõ sẽ mất dữ liệu; không hứa chắc chắn khôi phục được dữ liệu nếu khách không có backup. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Máy mình bị khóa do nhập sai mật khẩu nhiều lần ạ, nếu mình có backup thì dữ liệu vẫn khôi phục lại được sau khi xóa máy."

**📦 Lưu ý TTBH:** Không có backup và không nhớ Apple ID: dữ liệu sẽ mất hoàn toàn khi khôi phục, cần xác nhận rõ với khách trước khi thao tác. (Không cần gửi TTBH — xử lý được tại chỗ.)

---

### MacBook không lên nguồn, đèn sạc không sáng
- **ID:** lib-a8
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Sạc/cáp lỗi, pin cạn sâu, hoặc lỗi mạch nguồn logic board.
- **Từ khóa:** macbook, không lên nguồn, không sạc, đèn sạc

**🔍 Chẩn đoán:** Thử cáp/củ sạc chính hãng khác, kiểm tra đèn cổng sạc MagSafe có sáng không.

**🛠️ Hướng dẫn xử lý:**
1. Thử cắm sạc chính hãng khác, quan sát đèn báo trên đầu sạc MagSafe (cam = đang sạc, xanh = đầy pin).
2. Nếu không có đèn: cắm sạc và giữ tối thiểu 30 phút (đề phòng pin cạn sâu, máy cần thời gian nạp trước khi lên hình).
3. Sau 30 phút, nhấn giữ nút nguồn khoảng 10 giây để khởi động lại, thả tay và nhấn lại 1 lần để bật máy.
4. Nếu vẫn không lên hình: thử tổ hợp phím khởi động SMC/NVRAM tương ứng với dòng máy (chip Apple Silicon: tắt máy, giữ nút nguồn 10 giây rồi thả).

**🚫 Tuyệt đối không được làm:** Không tự ý tháo vỏ máy để kiểm tra pin/mạch nguồn tại cửa hàng nếu không có chuyên môn phần cứng Mac; không sạc bằng củ sạc công suất không phù hợp trong lúc chờ xử lý.

**💬 Kịch bản tư vấn:** "Máy mình có thể chỉ bị cạn pin sâu thôi ạ, em đang sạc và thử khởi động lại xem có lên nguồn không nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Sạc 30 phút vẫn không lên nguồn, khả năng lỗi mạch nguồn logic board: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### MacBook chạy chậm, quạt kêu to liên tục
- **ID:** lib-a9
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Bộ nhớ đầy, quá nhiều ứng dụng chạy nền, hoặc quạt tản nhiệt bám bụi.
- **Từ khóa:** macbook, chạy chậm, quạt kêu to, nóng máy

**🔍 Chẩn đoán:** Mở Activity Monitor (Ứng dụng > Tiện ích) xem tiến trình chiếm CPU cao, kiểm tra dung lượng ổ đĩa còn trống (Menu Apple > Giới thiệu về máy Mac này > Bộ nhớ lưu trữ).

**🛠️ Hướng dẫn xử lý:**
1. Mở Activity Monitor, sắp xếp theo cột "% CPU" để tìm tiến trình bất thường đang chiếm tài nguyên cao.
2. Vào Menu Apple > Giới thiệu về máy Mac này > Bộ nhớ lưu trữ, kiểm tra dung lượng trống (cần tối thiểu 15-20%).
3. Nếu ổ đĩa gần đầy: hướng dẫn khách dọn bớt file lớn, cache, hoặc dùng tính năng "Tối ưu hóa bộ nhớ lưu trữ" trong mục này.
4. Khởi động lại ở Safe Mode (giữ Shift khi khởi động với Mac Intel, hoặc giữ nút nguồn rồi chọn ổ đĩa + giữ Shift với Apple Silicon) để loại trừ xung đột phần mềm khởi động cùng hệ thống.
5. Nếu quạt vẫn kêu to ngay cả lúc máy nhàn rỗi (không mở app nặng): ghi nhận lại và cân nhắc đề xuất vệ sinh tản nhiệt chuyên sâu.

**🚫 Tuyệt đối không được làm:** Không tự ý xóa file/ứng dụng của khách để giải phóng dung lượng khi chưa xác nhận; không tháo vỏ máy để tự vệ sinh quạt tản nhiệt nếu cửa hàng không có quy trình/dụng cụ chuyên dụng cho Mac.

**💬 Kịch bản tư vấn:** "Em đang kiểm tra xem có phải do đầy ổ cứng hoặc ứng dụng chạy ngầm gây chậm máy không ạ, mình đợi em chút nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Quạt kêu to bất thường kể cả khi máy nhàn rỗi, có thể do tản nhiệt cần vệ sinh chuyên sâu: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPad không nhận sạc hoặc sạc rất chậm
- **ID:** lib-a10
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Củ sạc công suất thấp, cáp lỗi, hoặc cổng sạc bám bụi.
- **Từ khóa:** ipad, không nhận sạc, sạc chậm

**🔍 Chẩn đoán:** Kiểm tra công suất củ sạc (tối thiểu 20W cho iPad Pro), soi cổng sạc xem có bụi/xơ vải không.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách đang dùng củ sạc công suất bao nhiêu W — đối chiếu với khuyến nghị của dòng máy (iPad Pro cần tối thiểu 20W).
2. Soi đèn pin vào cổng sạc (Lightning hoặc USB-C tùy đời máy), kiểm tra bụi/xơ vải.
3. Vệ sinh nhẹ nhàng bằng tăm tre khô hoặc que nhựa mềm.
4. Đổi sang củ sạc và cáp chính hãng đúng công suất, cắm lại và theo dõi biểu tượng sạc trong 5-10 phút.

**🚫 Tuyệt đối không được làm:** Không dùng củ sạc không rõ nguồn gốc/công suất quá cao so với khuyến nghị để "sạc thử nhanh hơn"; không chọc vật cứng sâu vào cổng sạc.

**💬 Kịch bản tư vấn:** "Dạ có thể do củ sạc chưa đủ công suất cho máy mình ạ, em thử đổi sạc đúng chuẩn xem có cải thiện không nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã đổi sạc/cáp và vệ sinh vẫn chập chờn, khả năng chân cổng sạc cong/hỏng: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Wifi hoặc Bluetooth chập chờn, tự ngắt kết nối
- **ID:** lib-a11
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Xung đột phần mềm sau cập nhật iOS, hoặc lỗi anten/IC sóng.
- **Từ khóa:** wifi, bluetooth, mất kết nối, chập chờn

**🔍 Chẩn đoán:** Kiểm tra máy vừa cập nhật iOS gần đây không, xác nhận máy có từng rơi vỡ/vào nước không.

**🛠️ Hướng dẫn xử lý:**
1. Vuốt mở Trung tâm điều khiển, tắt rồi bật lại Wifi và Bluetooth.
2. Vào Cài đặt > Wi-Fi, chạm biểu tượng (i) cạnh mạng đang dùng > "Quên mạng này", sau đó kết nối lại từ đầu và nhập mật khẩu.
3. Nếu vẫn chập chờn: vào Cài đặt > Cài đặt chung > Chuyển hoặc Đặt lại iPhone > Đặt lại > Đặt lại Cài đặt Mạng (không mất dữ liệu, chỉ mất mật khẩu Wifi/VPN đã lưu).
4. Khởi động lại máy sau khi đặt lại cài đặt mạng, kiểm tra kết nối lại.

**🚫 Tuyệt đối không được làm:** Không đặt lại cài đặt mạng nhiều lần liên tục trong thời gian ngắn (có thể xóa mất cấu hình VPN/Wifi công ty của khách mà không báo trước); không kết luận lỗi phần cứng khi chưa loại trừ nguyên nhân phần mềm.

**💬 Kịch bản tư vấn:** "Em đã thử đặt lại cài đặt mạng cho mình rồi ạ, đa số trường hợp là do xung đột phần mềm sau cập nhật thôi. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Máy từng rơi vỡ/vào nước và vẫn mất kết nối sau khi reset, khả năng lỗi phần cứng anten: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPhone bị vào nước, có dấu hiệu ẩm (LCI đỏ)
- **ID:** lib-a12
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Chỉ báo tiếp xúc chất lỏng (Liquid Contact Indicator) đã chuyển đỏ, nước có thể đã vào bo mạch.
- **Từ khóa:** vào nước, ẩm, lci, rơi nước

**🔍 Chẩn đoán:** Kiểm tra chỉ báo LCI trong khay SIM đã chuyển đỏ chưa để xác nhận với khách (dùng khay lấy SIM soi đèn pin vào lỗ nhỏ trong khe SIM).

**🛠️ Hướng dẫn xử lý:**
1. KHÔNG sạc/bấm nguồn máy ngay khi tiếp nhận.
2. Dùng khăn mềm khô lau sạch ngoại quan (cổng sạc, khe loa, khe SIM).
3. Kiểm tra chỉ báo LCI trong khay SIM bằng đèn pin để xác nhận với khách.
4. Đặt máy nơi khô ráo, thoáng khí (không dùng máy sấy tóc, lò vi sóng, hay để dưới nắng gắt), giữ tối thiểu 24-48 giờ.
5. Sau thời gian chờ, thử cắm sạc và bật nguồn lại để kiểm tra.

**🚫 Tuyệt đối không được làm:** Không sạc hoặc bấm nguồn ngay sau khi máy vào nước; không dùng nhiệt cao (máy sấy, lò vi sóng, phơi nắng gắt) hoặc gạo để hút ẩm — đều có thể làm hỏng thêm hoặc gây cháy nổ.

**💬 Kịch bản tư vấn:** "Máy mình cần để khô tự nhiên trước ạ, em khuyên mình chưa nên sạc hoặc bật máy trong 24-48 giờ tới để tránh chập mạch. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Sau thời gian để khô vẫn lỗi (không lên nguồn, chập chờn): đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để vệ sinh bo mạch chuyên sâu và kiểm tra. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Màn hình iPhone bị vỡ kính nhưng cảm ứng vẫn dùng được
- **ID:** lib-a13
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Kính cường lực bên ngoài nứt/vỡ nhưng lớp cảm ứng và hiển thị bên trong chưa bị ảnh hưởng.
- **Từ khóa:** màn hình vỡ, vỡ kính, nứt màn hình

**🔍 Chẩn đoán:** Kiểm tra cảm ứng và hiển thị còn hoạt động bình thường không dù kính đã nứt/vỡ (thử vuốt/chạm các góc màn hình, kiểm tra có sọc/ám màu không).

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra toàn bộ màn hình còn cảm ứng và hiển thị bình thường không, đặc biệt 4 góc (dấu hiệu lớp hiển thị bị ảnh hưởng).
2. Dán tạm 1 lớp cường lực/dán màn hình để tránh vỡ lan rộng và bảo vệ tay khách trong lúc chờ thay.
3. Tư vấn khách phương án thay cụm màn hình chính hãng (giữ đúng màu sắc, True Tone) hoặc loại thay thế theo ngân sách.
4. Báo giá và thời gian dự kiến trước khi tiến hành thay.

**🚫 Tuyệt đối không được làm:** Không tiếp tục dùng máy trong tình trạng kính vỡ có cạnh sắc mà không dán tạm bảo vệ; không tự ý thay cụm màn hình không rõ nguồn gốc mà không thông báo với khách về ảnh hưởng đến True Tone/chống nước.

**💬 Kịch bản tư vấn:** "Máy mình vỡ kính ngoài nhưng cảm ứng vẫn dùng tốt ạ, em tư vấn thay cụm màn hình chính hãng để giữ đúng màu sắc và True Tone nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Có thể thay màn hình tại chỗ nếu có linh kiện; chỉ cần gửi TTBH nếu khách muốn giữ zin 100% chính hãng Apple. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPhone báo đầy bộ nhớ dù đã xóa bớt ứng dụng/ảnh
- **ID:** lib-a14
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Dữ liệu cache hệ thống, tin nhắn/video đính kèm, hoặc ảnh chưa đồng bộ xong iCloud vẫn chiếm dung lượng.
- **Từ khóa:** đầy bộ nhớ, hết dung lượng, bộ nhớ

**🔍 Chẩn đoán:** Vào Cài đặt > Cài đặt chung > Dung lượng iPhone để xem loại dữ liệu chiếm nhiều nhất.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Cài đặt chung > Dung lượng iPhone, đợi máy quét và hiển thị danh sách dung lượng theo loại dữ liệu.
2. Nếu Ảnh chiếm nhiều: vào Cài đặt > Ảnh > bật "Tối ưu hóa bộ nhớ iPhone" (thay vì "Tải xuống và Giữ bản gốc").
3. Vào app Tin nhắn, kiểm tra các đoạn chat có nhiều ảnh/video cũ — xóa bớt file đính kèm không cần thiết (thường bị bỏ sót vì không hiện trong mục Ảnh).
4. Quay lại mục Dung lượng iPhone, chọn từng app nặng để xóa cache/dữ liệu không cần thiết (Xóa ứng dụng > Cài lại nếu cần).

**🚫 Tuyệt đối không được làm:** Không tự ý xóa ảnh, video, tin nhắn hoặc ứng dụng của khách khi chưa xác nhận — đặc biệt dữ liệu chưa đồng bộ xong lên iCloud.

**💬 Kịch bản tư vấn:** "Em kiểm tra thấy phần lớn dung lượng máy mình do tin nhắn có ảnh/video cũ ạ, mình cho em dọn bớt để máy chạy mượt hơn nhé."

**📦 Lưu ý TTBH:** Đây là vấn đề phần mềm thuần túy, không cần gửi TTBH.

---

### Apple Watch không lên nguồn hoặc không sạc được
- **ID:** lib-a15
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Đế sạc từ tính không áp sát, cạn pin sâu, hoặc lỗi mạch nguồn.
- **Từ khóa:** apple watch, không sạc, không lên nguồn

**🔍 Chẩn đoán:** Kiểm tra đế sạc và mặt sau đồng hồ có khô ráo, sạch sẽ không (nước/mồ hôi cản từ tính).

**🛠️ Hướng dẫn xử lý:**
1. Lau khô mặt sau đồng hồ và mặt đế sạc bằng khăn mềm khô.
2. Đặt đồng hồ đúng tâm đế sạc từ tính (cảm nhận độ "hít" nam châm khớp), quan sát biểu tượng sét vàng hiện lên.
3. Nếu không lên đèn: đổi sang đế sạc/cáp chính hãng khác.
4. Cắm giữ tối thiểu 30 phút (đề phòng cạn pin sâu) trước khi kết luận không lên nguồn.
5. Sau 30 phút, nhấn giữ nút Side đến khi thấy logo Apple để khởi động lại.

**🚫 Tuyệt đối không được làm:** Không dùng đế sạc từ tính không chính hãng hoặc sai chuẩn (dễ không nhận diện, thậm chí hỏng cổng sạc); không cạy nắp lưng đồng hồ để kiểm tra pin tại quầy.

**💬 Kịch bản tư vấn:** "Em đang thử sạc lại cho đồng hồ mình bằng sạc chính hãng khác ạ, có thể chỉ do đế sạc bị bẩn thôi. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Sạc 30 phút với sạc khác vẫn không lên nguồn: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra mạch nguồn và có phương án xử lý. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Apple Watch báo lỗi khi ghép đôi với iPhone
- **ID:** lib-a16
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Xung đột dữ liệu ghép đôi cũ, sai phiên bản watchOS/iOS tương thích, hoặc Bluetooth lỗi.
- **Từ khóa:** apple watch, ghép đôi, pairing, kết nối

**⏱️ Kiểm tra nhanh 30 giây:**
- Hỏi khách: Watch mới mua chưa ghép lần nào, hay trước đó đã ghép rồi giờ mất kết nối? Watch có đang ghép với iPhone khác không?
- Xem màn hình Watch: đang ở màn hình ghép đôi, màn hình khóa kích hoạt, hay đã vào mặt đồng hồ mà không nhận thông báo?
- Kiểm tra nhanh: iPhone đã bật Bluetooth và Wi-Fi chưa, iPhone và Watch có đang ở gần nhau không, iPhone có phải bản iOS mới nhất không — Watch mới thường đòi iOS mới mới ghép được.

**🛠️ Các bước làm:**
Bước 1 — Kiểm tra tương thích và kết nối
1. Trên iPhone: vào Cài đặt > Bluetooth, bật Bluetooth; vào Cài đặt > Wi-Fi, bật Wi-Fi; đặt Watch cạnh iPhone trong lúc ghép.
2. Kiểm tra iPhone có hỗ trợ Watch này không: Watch mới cần iPhone và iOS tương ứng, nếu iPhone quá cũ thì cập nhật iOS trước (Cài đặt > Cài đặt chung > Cập nhật phần mềm), hoặc báo khách Watch này không ghép được với iPhone đó.
3. Khởi động lại cả 2 máy: iPhone khởi động lại bình thường; Watch giữ nút sườn cho tới khi hiện nút nguồn, tắt rồi bật lại.
Bước 2 — Ghép đôi lại đúng cách
1. Mở app Watch trên iPhone, nếu Watch đang hiện là đã ghép thì bấm "Tất cả đồng hồ" > chữ "i" > "Hủy ghép đôi Apple Watch" — báo khách trước: hủy ghép sẽ xóa dữ liệu trên Watch và sao lưu vào iPhone trước khi xóa, khách phải nhớ mật khẩu Apple ID.
2. Đưa camera iPhone quét hình động trên Watch để ghép đôi, hoặc bấm "Ghép đôi thủ công" nếu quét không được.
3. Làm theo hướng dẫn trên màn hình: đăng nhập Apple ID, chọn khôi phục từ bản sao lưu hay thiết lập như mới, chờ đồng bộ xong rồi mới đeo thử.
Bước 3 — Nếu Watch kẹt ở màn hình ghép đôi / khóa kích hoạt
1. Nếu Watch báo Khóa kích hoạt và yêu cầu Apple ID cũ: Watch đang gắn với tài khoản cũ, khách phải nhập đúng tài khoản cũ hoặc gọi Apple qua 18001127 kèm hóa đơn — shop không mở khóa Watch.
2. Nếu Watch không hiện hình động để quét: vào Cài đặt trên Watch > Cài đặt chung > Đặt lại > Xóa tất cả nội dung và cài đặt, rồi ghép lại từ đầu. Báo khách trước bước này xóa hết dữ liệu trên Watch.
3. Nếu Watch đã ghép mà không nhận thông báo / cuộc gọi: vào app Watch trên iPhone > Thông báo, kiểm tra app đã bật thông báo chưa; kiểm tra Watch có đang ở chế độ Không làm phiền / Chế độ máy bay không.

**🔁 Nếu vẫn lỗi:**
1. Đã hủy ghép, đặt lại Watch và ghép lại mà iPhone vẫn không tìm thấy Watch, hoặc ghép tới một bước rồi báo lỗi: ghi lại nguyên văn lỗi trên màn hình, phiên bản iOS và watchOS.
2. Watch lúc kết nối lúc mất sau khi đã ghép xong: kiểm tra Bluetooth trên iPhone có đang kết nối thiết bị khác gây nhiễu không, thử tắt Bluetooth của thiết bị khác rồi test lại.

**📦 Dừng và gửi hãng:**
- Watch không lên nguồn sau khi sạc đủ bằng cáp sạc tốt, màn hình nứt / cảm ứng liệt, hoặc Watch báo lỗi phần cứng trong lúc ghép.
- Watch bị khóa kích hoạt mà khách không còn tài khoản cũ và không có hóa đơn — shop không gửi TTBH để mở khóa, chỉ hướng dẫn khách làm việc với Apple.
- Trước khi gửi: kiểm tra bảo hành / AppleCare+, ghi số seri của Watch, nhắc khách mang cả dây và cáp sạc, chạy Phone Doctor Biz trước khi lập phiếu nếu là iPhone / iPad đi kèm — Watch thì ghi rõ tình trạng lúc nhận.

**🚫 Không được làm:**
- Không hứa "ghép lại là xong" khi Watch đã bị khóa kích hoạt bằng tài khoản cũ.
- Không dùng dịch vụ mở khóa Watch bên ngoài.
- Không đặt lại Watch nhiều lần liên tiếp khi chưa xác định được nguyên nhân — mỗi lần đặt lại là xóa hết dữ liệu trên Watch.
- Không kết luận "Watch lỗi" khi chưa kiểm tra iOS trên iPhone có đủ mới để ghép Watch đó không.
- Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Câu nói với khách:** "Watch không ghép đôi em kiểm tra iPhone và Watch có tương thích không trước ạ, vì Watch mới thường đòi iOS mới mới ghép được. Em khởi động lại cả hai máy rồi ghép lại từ đầu, nếu Watch đang khóa bằng tài khoản cũ thì chỉ chủ tài khoản đó hoặc Apple mới gỡ được, bên em không mở khóa thay ạ."

---

### Kính Apple Watch bị nứt hoặc trầy nặng
- **ID:** lib-a17
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Va đập mạnh làm nứt kính Ion-X/Sapphire, chưa chắc ảnh hưởng màn hình cảm ứng bên trong.
- **Từ khóa:** apple watch, kính nứt, vỡ kính, trầy

**🔍 Chẩn đoán:** Kiểm tra cảm ứng/hiển thị còn hoạt động bình thường không dù kính nứt.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra cảm ứng và hiển thị của đồng hồ còn hoạt động bình thường không.
2. Dán tạm miếng bảo vệ lên mặt kính nứt để tránh mảnh vỡ rơi ra gây xước tay khách.
3. Tư vấn phương án thay kính/màn hình chính hãng, báo rõ chi phí và thời gian.
4. Giải thích với khách việc thay kính rời có thể ảnh hưởng đến độ kín chống nước của máy, ghi chú vào phiếu tiếp nhận.

**🚫 Tuyệt đối không được làm:** Không để khách tiếp tục đeo máy có kính nứt sắc cạnh mà không dán bảo vệ tạm; không cam kết máy vẫn chống nước như cũ sau khi thay kính rời nếu chưa kiểm tra lại gioăng.

**💬 Kịch bản tư vấn:** "Kính đồng hồ mình bị nứt do va đập ạ, em tư vấn thay kính chính hãng, lưu ý sau khi thay có thể ảnh hưởng độ kín chống nước nhé."

**📦 Lưu ý TTBH:** Thay kính rời có ảnh hưởng chuẩn chống nước — cần thông báo rõ và ghi vào phiếu trước khi làm.

---

### AirPods chỉ một bên có tiếng hoặc mất kết nối một bên
- **ID:** lib-a18
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Lệch pin giữa 2 bên tai, bám bụi ở lưới loa, hoặc lỗi đồng bộ cặp đôi.
- **Từ khóa:** airpods, một bên, mất kết nối, mất tiếng

**⏱️ Kiểm tra nhanh 30 giây:**
- Hỏi khách: AirPods không hiện trong Bluetooth, kết nối rồi mà không có tiếng, hay chỉ nghe 1 bên? Bắt đầu từ khi nào, sau khi rơi, vào nước, hay đổi iPhone mới?
- Mở nắp hộp sạc: đèn trạng thái có sáng không, cả 2 tai có hiện % pin trong mục Bluetooth / widget Pin không?
- Hỏi khách đã thử AirPods này trên iPhone / máy khác chưa, và đã thử tai nghe khác trên máy khách chưa.

**🛠️ Các bước làm:**
Bước 1 — Kiểm tra pin và vệ sinh
1. Đặt cả 2 tai vào hộp sạc, đóng nắp, cắm sạc hộp 15 phút rồi mở nắp xem đèn có sáng và iPhone có hiện bảng AirPods không.
2. Lau lưới loa của tai nghe bằng khăn khô mềm, lấy ráy tai / bụi bám ở lưới loa ra nhẹ nhàng. Không dùng vật nhọn chọc vào lưới loa.
3. Kiểm tra 1 tai có pin 0% trong khi tai còn lại đầy không — tai hết pin có thể do tiếp xúc sạc trong hộp bẩn, lau điểm tiếp xúc kim loại trong hộp bằng khăn khô.
Bước 2 — Ngắt kết nối rồi ghép đôi lại
1. Vào Cài đặt > Bluetooth, bấm chữ "i" cạnh tên AirPods, chọn "Quên thiết bị này".
2. Đặt cả 2 tai vào hộp, mở nắp, giữ nút tròn sau hộp khoảng 15 giây cho tới khi đèn nhấp nháy màu hổ phách rồi chuyển trắng — đây là đặt lại AirPods về mặc định.
3. Để hộp mở nắp gần iPhone, bấm Kết nối trên màn hình hiện ra, chờ ghép đôi xong rồi test nhạc / gọi điện cả 2 tai.
Bước 3 — Kiểm tra cân bằng âm thanh và phần mềm
1. Vào Cài đặt > Trợ năng > Âm thanh & Hình ảnh, xem thanh Cân bằng có bị lệch hẳn sang 1 bên không — nếu lệch thì kéo về giữa.
2. Vào Cài đặt > Bluetooth, bấm chữ "i" cạnh AirPods, kiểm tra phiên bản firmware có phải bản mới nhất không; nếu iPhone báo có cập nhật firmware thì để AirPods trong hộp gần iPhone, cắm sạc, chờ cập nhật.
3. Thử AirPods trên 1 iPhone khác của shop: máy khác nghe đủ 2 tai thì lỗi ở cài đặt / Bluetooth máy khách; máy khác cũng chỉ nghe 1 bên thì lỗi ở tai nghe.

**🔁 Nếu vẫn lỗi:**
1. Đã đặt lại AirPods, quên thiết bị rồi ghép lại mà 1 bên vẫn không có tiếng, hoặc AirPods không hiện trong Bluetooth sau khi đặt lại: ghi rõ bên nào lỗi, đèn hộp báo gì, đã thử trên máy nào.
2. AirPods lúc kết nối lúc mất, đặc biệt sau khi vào nước: ghi rõ thời điểm vào nước, đừng đặt lại thêm lần nữa.

**📦 Dừng và gửi hãng:**
- 1 bên tai hoàn toàn không có tiếng sau khi đã đặt lại và thử trên máy khác, hộp sạc không sạc được cho 1 bên, hoặc AirPods từng vào nước / rơi mạnh.
- Trước khi gửi: kiểm tra bảo hành / AppleCare+, ghi số seri của AirPods (trong Cài đặt > Bluetooth > chữ "i", hoặc dưới nắp hộp sạc), nhắc khách mang đủ cả hộp sạc và 2 tai. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

**🚫 Không được làm:**
- Không dùng kim / tăm nhọn chọc vào lưới loa hay cổng sạc của hộp.
- Không ngâm / rửa AirPods để vệ sinh, không sấy nóng.
- Không hứa "đặt lại là xong" khi 1 bên tai đã chết hẳn — đặt lại chỉ sửa lỗi phần mềm / ghép đôi.
- Không tháo AirPods tại shop.

**💬 Câu nói với khách:** "AirPods không kết nối hoặc chỉ nghe một bên em đặt lại rồi ghép đôi lại từ đầu ạ, vì nhiều ca chỉ là lỗi ghép đôi. Em kiểm tra pin từng tai và lau lưới loa trước, nếu đặt lại rồi mà một bên vẫn không có tiếng thì khả năng tai đó lỗi phần cứng, em gửi hãng kiểm tra chứ không tự tháo tai nghe tại shop ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

---

### Hộp sạc AirPods không sạc được hoặc đèn báo không sáng
- **ID:** lib-a19
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Cổng sạc/tiếp điểm hộp bám bẩn, cáp/đế sạc lỗi, hoặc pin hộp đã chai.
- **Từ khóa:** airpods, hộp sạc, không sạc, đèn không sáng

**🔍 Chẩn đoán:** Kiểm tra chấu tiếp điểm kim loại trong hộp có bám bẩn không, thử cáp/đế sạc khác.

**🛠️ Hướng dẫn xử lý:**
1. Mở nắp hộp, soi đèn pin kiểm tra 2 chấu tiếp điểm kim loại (nơi tai nghe chạm vào) có bám bẩn/oxi hóa không.
2. Dùng tăm bông khô hoặc thấm chút cồn isopropyl lau nhẹ chấu tiếp điểm, để khô hoàn toàn trước khi đặt tai nghe vào lại.
3. Đặt AirPods vào đúng khớp trong hộp (nghe/cảm nhận tiếng "cạch" nam châm hút), đóng nắp.
4. Cắm sạc bằng cáp/đế sạc chính hãng khác, quan sát đèn LED phía trước hộp (hé nắp để xem đèn khi đang sạc).

**🚫 Tuyệt đối không được làm:** Không dùng cồn/chất lỏng đổ trực tiếp vào hộp; không cạy mở hộp sạc để kiểm tra pin bên trong tại quầy.

**💬 Kịch bản tư vấn:** "Em đã vệ sinh chấu sạc trong hộp cho mình rồi ạ, mình thử sạc lại xem đèn báo đã sáng chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Vệ sinh và đổi sạc vẫn không lên đèn: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra pin/mạch hộp sạc. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### AirPods bị rè hoặc âm thanh rột rẹt khi nghe
- **ID:** lib-a20
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Lưới loa bám bụi/ráy tai, xung đột Bluetooth, hoặc màng loa ẩm.
- **Từ khóa:** airpods, rè, rột rẹt, âm thanh

**🔍 Chẩn đoán:** Kiểm tra lưới loa có bám bụi/ráy tai không, xác nhận rè liên tục hay chỉ khi di chuyển xa thiết bị.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách rè liên tục hay chỉ khi đi xa iPhone (nếu chỉ khi đi xa — là do tín hiệu Bluetooth yếu, không phải lỗi phần cứng).
2. Quan sát lưới loa từng bên tai có bám bụi/ráy tai bằng đèn pin.
3. Dùng cọ khô (không dùng vật nhọn) vệ sinh nhẹ nhàng lưới loa.
4. Trên iPhone: Cài đặt > Bluetooth > (i) cạnh AirPods > "Quên thiết bị này", sau đó ghép đôi lại từ đầu (đặt trong hộp, mở nắp, giữ nút Thiết lập).

**🚫 Tuyệt đối không được làm:** Không dùng vật nhọn/kim loại chọc vào lưới loa; nếu tai nghe vừa qua khu vực ẩm/mưa, không sạc ngay mà để khô tự nhiên trước.

**💬 Kịch bản tư vấn:** "Em đã vệ sinh và kết nối lại AirPods cho mình rồi ạ, nếu vừa qua khu vực ẩm thì để khô tự nhiên thêm nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Vệ sinh và kết nối lại vẫn rè, khả năng màng loa ẩm/hỏng: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra và có phương án xử lý. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPhone/iPad bị treo ở màn hình táo (kèm thanh tiến trình) khi đang cập nhật phần mềm
- **ID:** lib-a21
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Quá trình cài đặt bản cập nhật iOS/iPadOS bị gián đoạn hoặc kéo dài bất thường.
- **Từ khóa:** treo táo, treo logo, cập nhật, thanh tiến trình, đứng máy khi update

**🔍 Chẩn đoán:** Xác nhận máy đang cập nhật phần mềm (không phải khôi phục dữ liệu), quan sát thanh tiến trình dưới logo Apple có nhích lên trong ít nhất 1 giờ không.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách máy đang cập nhật phần mềm (không phải đang restore từ backup).
2. Theo dõi thanh tiến trình dưới logo Apple trong tối thiểu 1 giờ, xem có nhích lên không.
3. Nếu không nhích sau 1 giờ: kết nối máy với máy tính bằng cáp (Mac dùng Finder trên macOS Catalina trở lên, Windows dùng Apple Devices hoặc iTunes).
4. Đưa máy vào Recovery Mode theo đúng dòng máy (từ iPhone 8: nhấn nhanh Volume Up → nhấn nhanh Volume Down → giữ Side đến khi hiện màn hình kết nối máy tính).
5. Trên máy tính, khi được hỏi chọn "Update" trước (giữ dữ liệu); chỉ chọn "Restore" (xóa toàn bộ máy) nếu Update không thành công.

**🚫 Tuyệt đối không được làm:** Không tự ý chọn "Restore" (xóa máy) ngay từ đầu khi chưa thử "Update" trước và chưa xác nhận với khách về khả năng mất dữ liệu. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Máy mình đang treo giữa chừng lúc cập nhật ạ, em kết nối với máy tính để cài lại bản cập nhật mà không mất dữ liệu, mình yên tâm chờ em vài phút nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Nếu bắt buộc phải Restore (xóa máy) mới hết treo, cần thông báo rõ và xác nhận với khách trước khi thao tác vì sẽ mất dữ liệu chưa sao lưu; nếu Update/Restore qua máy tính vẫn không cứu được máy: đề xuất khách nhận bảo hành, thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra phần cứng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### AirPods Pro mất/giảm tính năng khử tiếng ồn (Active Noise Cancellation)
- **ID:** lib-a22
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Sai lệch cài đặt, đầu tai không kín (fit) hoặc bám bẩn khiến khử ồn hoạt động không hiệu quả.
- **Từ khóa:** airpods, khử ồn, chống ồn, anc, noise cancellation

**🔍 Chẩn đoán:** Kiểm tra AirPods và iPhone đã cập nhật phần mềm mới nhất chưa, xác nhận tính năng "Khử tiếng ồn chủ động" đang bật và Adaptive Audio đang tắt trong Cài đặt.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra iPhone và AirPods đã cập nhật phiên bản mới nhất chưa (Cài đặt > Cài đặt chung > Giới thiệu, chọn AirPods để xem phiên bản firmware).
2. Vào Cài đặt > Bluetooth > (i) cạnh AirPods, xác nhận chế độ đang chọn là "Khử tiếng ồn" (không phải Trong suốt hoặc Tắt), tắt Adaptive Audio nếu đang bật.
3. Chạy bài kiểm tra độ khít tai nghe: Cài đặt > Bluetooth > (i) cạnh AirPods > "Kiểm tra vừa vặn của đầu tai" (AirPods Pro 1/2) để xác nhận đúng size.
4. Vệ sinh lưới loa và cảm biến áp suất bằng cọ khô.
5. Nếu vẫn chưa cải thiện: đặt cả 2 tai vào hộp, giữ nút Thiết lập mặt sau hộp 15 giây đến khi đèn nhấp nháy vàng cam rồi trắng để Reset AirPods, sau đó ghép đôi lại.

**🚫 Tuyệt đối không được làm:** Không tự ý đổi size đầu tai khi khách chưa xác nhận cảm thấy thoải mái; không dùng vật cứng đâm vào lưới loa/cảm biến khi vệ sinh.

**💬 Kịch bản tư vấn:** "Em kiểm tra thấy đầu tai chưa khít/cần vệ sinh nên khử ồn chưa tối ưu ạ, em đổi size đầu tai và vệ sinh lại cho mình, mình đeo thử lại xem đã êm hơn chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã đổi đầu tai đúng size, vệ sinh và reset vẫn không cải thiện khử ồn: đề xuất khách nhận bảo hành; thiết bị sẽ được gửi về Trung tâm bảo hành (TTBH) để kiểm tra micro/cảm biến áp suất trên tai nghe. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPhone/iPad báo "Không có SIM" hoặc "SIM không hợp lệ"
- **ID:** lib-a23
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Máy không nhận diện được SIM vật lý hoặc eSIM, có thể do khay SIM lỏng, SIM lỗi, hoặc thiết bị bị khóa mạng.
- **Từ khóa:** sim, không có sim, invalid sim, mất sóng

**🔍 Chẩn đoán:** Kiểm tra Cài đặt > Cài đặt chung > Giới thiệu xem có dòng "Không giới hạn SIM" hay không (máy bị khóa mạng sẽ không có). Hỏi khách gần đây có làm rơi máy, thay SIM, hay đổi gói cước không.

**🛠️ Hướng dẫn xử lý:**
1. Khởi động lại máy.
2. Nếu dùng SIM vật lý: tháo khay SIM ra, kiểm tra SIM không cong vênh/bẩn, lắp lại cho khay đóng khít hoàn toàn.
3. Vào Cài đặt > Cài đặt chung > Giới thiệu, kiểm tra và cài bản Cập nhật SIM (Carrier Update) nếu có.
4. Nếu dùng eSIM: hướng dẫn khách liên hệ nhà mạng để được hỗ trợ (do eSIM cần chuyển từ phía nhà mạng).
5. Thử lắp SIM đó sang máy khác (hoặc SIM khác vào máy này) để xác định lỗi do SIM hay do máy.

**🚫 Tuyệt đối không được làm:** Không tự ý bẻ/cắt SIM hoặc dùng vật nhọn không đúng chuẩn để lấy khay SIM (dễ trầy khay, kẹt khay); không khẳng định máy lỗi phần cứng khi chưa thử SIM khác.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra thử SIM và khay SIM trước, đa phần trường hợp này do SIM tiếp xúc không tốt, xử lý được ngay ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Nếu đã thử SIM khác vẫn báo lỗi (loại trừ do SIM/nhà mạng) và máy có "Không giới hạn SIM" nhưng vẫn không nhận bất kỳ SIM nào — khả năng lỗi khay SIM hoặc IC sóng, cần gửi TTBH kiểm tra phần cứng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPhone báo SOS hoặc "Không có dịch vụ" liên tục
- **ID:** lib-a24
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Máy không bắt được sóng nhà mạng ổn định, hiển thị SOS/Không có dịch vụ dù ở khu vực có sóng.
- **Từ khóa:** sos, không có dịch vụ, mất sóng, no service, không bắt được sóng

**⏱️ Kiểm tra nhanh 30 giây:**
- Hỏi khách: mất sóng hẳn, sóng yếu, hay chỉ mất 4G/5G? Bắt đầu từ khi nào, sau khi cập nhật, đổi SIM, hay đi vùng khác về?
- Nhìn góc màn hình: báo "Không có dịch vụ", "Đang tìm kiếm", "SIM không hợp lệ", hay hiện tên nhà mạng mà không gọi được?
- Hỏi khách: SIM này lắp sang máy khác có sóng không? Máy này là máy lock nhà mạng hay máy quốc tế? Khách dùng SIM vật lý hay eSIM?

**🛠️ Các bước làm:**
Bước 1 — Loại trừ SIM và nhà mạng trước khi đụng vào máy
1. Tắt rồi bật lại Chế độ máy bay 1 lần, chờ 30 giây xem sóng có về không.
2. Tháo SIM ra, lau nhẹ mặt tiếp xúc bằng khăn khô, lắp lại đúng chiều, khởi động lại máy.
3. Lấy SIM của khách lắp sang 1 máy khác của shop: máy khác có sóng thì SIM tốt, lỗi ở máy khách; máy khác cũng mất sóng thì lỗi ở SIM / nhà mạng, làm tiếp Bước 3.
4. Nếu khách dùng eSIM: vào Cài đặt > Di động, xem gói eSIM còn hiện không, có báo lỗi không. Đừng xóa eSIM khi chưa có mã QR / hướng dẫn cấp lại của nhà mạng.
Bước 2 — Kiểm tra trong máy
1. Vào Cài đặt > Cài đặt chung > Giới thiệu, xem mục Nhà mạng và phiên bản nhà mạng có hiện không. Nếu máy báo "SIM không hợp lệ" hoặc không đọc được SIM sau khi đã thử SIM khác tốt: ghi lại, chuyển sang mục gửi hãng.
2. Vào Cài đặt > Cài đặt chung > Cập nhật phần mềm, cập nhật iOS nếu có bản mới, vì lỗi sóng đôi khi do bản iOS cũ.
3. Đặt lại cài đặt mạng: Cài đặt > Cài đặt chung > Chuyển hoặc đặt lại iPhone > Đặt lại > Đặt lại cài đặt mạng. Báo khách trước: bước này xóa mật khẩu Wi-Fi đã lưu và cài đặt VPN, khách phải nhập lại Wi-Fi sau đó. Chỉ làm 1 lần, làm xong khởi động lại máy và test gọi / 4G.
Bước 3 — Kiểm tra phía nhà mạng
1. Nếu SIM lắp máy khác cũng mất sóng: gọi tổng đài nhà mạng (Viettel / VinaPhone / MobiFone) để kiểm tra SIM có bị khóa, hết hạn, lỗi phôi SIM, hay khu vực đang lỗi sóng.
2. Nếu máy là máy lock nhà mạng: hỏi khách máy lock của nhà mạng nào, SIM đang dùng có đúng nhà mạng đó không. Máy lock lắp SIM nhà mạng khác sẽ mất sóng — đây không phải lỗi phần cứng, shop không mở lock bằng dịch vụ ngoài.
3. Nếu nhà mạng xác nhận SIM lỗi: hướng dẫn khách ra điểm giao dịch nhà mạng làm lại SIM, giữ lại SIM cũ để đối chiếu.

**🔁 Nếu vẫn lỗi:**
1. SIM tốt, lắp máy khác có sóng, đặt lại cài đặt mạng 1 lần rồi mà máy khách vẫn "Không có dịch vụ": ghi rõ đã thử SIM nào, đã đặt lại mạng lúc nào, và máy báo gì.
2. Máy lúc có sóng lúc mất, đặc biệt sau khi rơi / vào nước: ghi rõ điều kiện mất sóng, đừng đặt lại mạng thêm lần nữa.

**📦 Dừng và gửi hãng:**
- SIM tốt mà máy không đọc được SIM, máy báo "SIM không hợp lệ" sau khi đã thử SIM khác tốt, hoặc khay SIM cong / gãy chân tiếp xúc.
- Máy lock nhưng khách không rõ lock nhà mạng nào và không có SIM gốc để đối chiếu — shop không tự mở lock.
- Trước khi gửi: kiểm tra bảo hành / AppleCare+, ghi số seri và IMEI, ghi rõ đã test SIM nào và kết quả từng bước, chạy Phone Doctor Biz trước khi lập phiếu nếu máy còn thao tác được. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

**🚫 Không được làm:**
- Không dùng dịch vụ mở lock / ghép SIM ngoài để "cho có sóng ngay".
- Không đặt lại cài đặt mạng nhiều lần liên tiếp — làm 1 lần là đủ để loại trừ, làm thêm không sửa được lỗi phần cứng.
- Không xóa eSIM khi chưa chắc nhà mạng cấp lại được.
- Không kết luận "máy lỗi sóng" khi chưa thử SIM của khách trên máy khác và chưa kiểm tra phía nhà mạng.

**💬 Câu nói với khách:** "Mất sóng em kiểm tra SIM và nhà mạng trước ạ, vì nhiều ca lỗi ở SIM hoặc nhà mạng chứ không phải ở máy. Em thử SIM của anh/chị sang máy khác, đặt lại cài đặt mạng một lần, nếu vẫn không có sóng thì em mới kết luận lỗi máy và gửi hãng. Nếu máy là máy lock thì phải dùng đúng SIM nhà mạng đó, bên em không mở lock bằng dịch vụ ngoài ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

---

### iPhone không lên nguồn, màn hình đen dù đã sạc
- **ID:** lib-a25
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Máy không phản hồi khi bấm nguồn, màn hình tối đen, có thể do treo phần mềm hoặc hết pin sâu.
- **Từ khóa:** không lên nguồn, màn hình đen, sạc không lên, chết máy, tự sập nguồn, sập nguồn

**⏱️ Kiểm tra nhanh 30 giây:**
- Hỏi khách: máy sập nguồn khi đang dùng, hay cắm sạc / để qua đêm rồi không lên nữa? Trước đó máy có rơi, vào nước, thay pin / thay màn hình không?
- Cắm sạc: màn hình có hiện biểu tượng pin yếu, logo Apple, hay đen hoàn toàn? Máy có rung / có tiếng khi gạt công tắc im lặng không?
- Hỏi khách có sao lưu iCloud hoặc trên máy tính không, và sao lưu gần nhất là ngày nào — hỏi trước khi làm bất cứ bước nào có nguy cơ xóa máy.

**🛠️ Các bước làm:**
Bước 1 — Sạc đúng cách trước, đừng kết luận máy chết vội
1. Dùng cáp và củ sạc tốt của shop, cắm vào ổ điện chắc chắn, để máy sạc yên 30 phút, không bấm nút liên tục trong lúc sạc.
2. Nếu sau 30 phút màn hình vẫn đen: thử cáp và củ sạc khác của shop, thử ổ điện khác.
3. Nếu máy hiện pin yếu rồi tắt lại: để sạc tiếp thêm 30 phút rồi mới bấm nguồn.
Bước 2 — Ép khởi động lại theo đúng dòng máy
1. iPhone 8 trở lên: bấm nhanh nút Tăng âm lượng, bấm nhanh nút Giảm âm lượng, rồi giữ nút Nguồn cho tới khi thấy logo Apple thì thả ra.
2. Chỉ làm 1 lần sau khi đã sạc đủ. Nếu máy lên lại: vào Cài đặt > Pin, xem có app nào ngốn pin bất thường không; vào Cài đặt > Cài đặt chung > Cập nhật phần mềm, cập nhật iOS nếu có bản mới, vì sập nguồn lặp lại hay do lỗi phần mềm.
3. Nếu máy lên rồi lại sập khi mở một app cụ thể: xóa app đó rồi cài lại, đừng kết luận lỗi máy vội.
Bước 3 — Cắm máy tính để loại trừ lỗi màn hình
1. Cắm máy vào máy tính bằng cáp tốt, mở Finder (Mac) hoặc iTunes / Apple Devices (Windows).
2. Máy tính nhận máy nhưng màn hình vẫn đen: nghi lỗi màn hình / hiển thị, chuyển sang mục gửi hãng, không ép khôi phục.
3. Máy tính không nhận máy sau khi đã đổi cáp và đổi cổng: ghi lại, chuyển sang mục gửi hãng.

**🔁 Nếu vẫn lỗi:**
1. Máy sập nguồn lặp lại nhiều lần trong ngày dù pin còn trên 20% và đã cập nhật iOS: ghi lại tần suất sập, app đang mở lúc sập, và tình trạng pin ở Cài đặt > Pin > Tình trạng pin & Sạc.
2. Máy chỉ sập khi nóng hoặc khi mở camera / chơi game: ghi rõ điều kiện sập, đừng cố test lại nhiều lần cho nóng thêm.

**📦 Dừng và gửi hãng:**
- Sạc đủ 30 phút bằng phụ kiện tốt, ép khởi động lại đúng cách mà máy vẫn đen hoàn toàn và máy tính không nhận.
- Máy có dấu hiệu vào nước (chỉ thị LCI ở khay SIM chuyển đỏ / hồng), pin phồng, máy nóng bất thường khi cắm sạc, hoặc có mùi khét.
- Trước khi gửi: kiểm tra bảo hành / AppleCare+ (ghi số seri nếu máy còn đọc được), nhắc khách sao lưu nếu máy còn lên được, chạy Phone Doctor Biz trước khi lập phiếu bảo hành nếu máy còn bật và thao tác được. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

**🚫 Không được làm:**
- Không bấm Khôi phục / Restore trên máy tính khi khách chưa sao lưu — khôi phục sẽ xóa máy.
- Không tháo máy tại shop để kiểm tra pin / bo mạch.
- Không sạc bằng củ sạc không rõ nguồn gốc để "test cho nhanh", không vừa sạc vừa test tiếp khi máy nóng bất thường — rút sạc ngay.
- Không hứa "sạc một lúc là lên" khi chưa biết máy có sao lưu hay không.
- Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Câu nói với khách:** "Máy không lên nguồn em sạc thử bằng phụ kiện tốt của shop trước ạ, để yên 30 phút rồi mới bấm nguồn, vì nhiều máy chỉ là hết kiệt pin. Nếu sạc đủ mà máy vẫn đen và máy tính cũng không nhận thì khả năng là lỗi phần cứng, em gửi hãng kiểm tra chứ không tự tháo máy tại shop. Trước đó em hỏi sao lưu để tránh mất dữ liệu ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

---

### iPhone/iPad báo lỗi khi cập nhật hoặc khôi phục qua máy tính (mã lỗi 4013, 9, 4014, 53...)
- **ID:** lib-a26
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Quá trình update/restore qua Finder hoặc iTunes trên máy tính bị gián đoạn, hiện mã lỗi cụ thể.
- **Từ khóa:** lỗi cập nhật, lỗi khôi phục, itunes, 4013, lỗi 53, restore

**🔍 Chẩn đoán:** Ghi lại chính xác mã lỗi hiển thị (vd: 4013, 9, 4005, 4014, 53, 1015) vì mỗi mã có nguyên nhân khác nhau — phần lớn liên quan kết nối cáp/cổng USB hoặc phần mềm máy tính, không phải lỗi phần cứng iPhone/iPad.

**🛠️ Hướng dẫn xử lý:**
1. Cập nhật máy tính (Mac/Windows) và ứng dụng Apple Devices/iTunes lên bản mới nhất.
2. Cắm iPhone/iPad trực tiếp vào cổng USB trên máy tính, KHÔNG qua hub/bàn phím trung gian.
3. Thử cáp Apple chính hãng khác và cổng USB khác.
4. Khởi động lại cả máy tính và iPhone/iPad, thử lại quá trình cập nhật/khôi phục.
5. Kiểm tra phần mềm diệt virus/tường lửa trên máy tính có đang chặn kết nối không, tạm tắt thử nếu nghi ngờ.
6. Nếu vẫn lỗi, thử trên một máy tính khác/mạng khác để loại trừ do môi trường máy tính của khách.

**🚫 Tuyệt đối không được làm:** Không vội kết luận lỗi phần cứng iPhone/iPad khi chưa thử đổi cáp/cổng/máy tính khác; không thực hiện khôi phục (restore) khi khách chưa xác nhận đã sao lưu dữ liệu. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ lỗi này thường do kết nối cáp hoặc phần mềm bên máy tính, chưa chắc do máy mình, em thử đổi cáp/cổng kết nối trước ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã đổi cáp, cổng, và thử trên máy tính khác vẫn báo cùng mã lỗi khi khôi phục (đặc biệt lỗi 53 thường liên quan Touch ID/Face ID hoặc bo mạch) — gửi TTBH kiểm tra phần cứng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Ứng dụng trên iPhone/iPad bị đứng, tự thoát hoặc không mở được
- **ID:** lib-a27
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Một hoặc nhiều ứng dụng gặp lỗi khi mở, treo, hoặc tự đóng bất thường.
- **Từ khóa:** treo app, ứng dụng lỗi, app crash, không mở được app

**🔍 Chẩn đoán:** Xác định lỗi xảy ra ở MỘT ứng dụng cụ thể (thường do bản thân app lỗi/cần cập nhật) hay TẤT CẢ ứng dụng (nghi ngờ do hệ điều hành/bộ nhớ đầy).

**🛠️ Hướng dẫn xử lý:**
1. Buộc đóng ứng dụng (vuốt lên từ dưới màn hình, giữ giữa màn hình rồi vuốt app lên trên) rồi mở lại.
2. Khởi động lại máy.
3. Kiểm tra và cập nhật ứng dụng trong App Store; nếu không có cập nhật app, kiểm tra cập nhật iOS/iPadOS.
4. Kiểm tra dung lượng máy còn trống (Cài đặt > Cài đặt chung > Dung lượng iPhone) — máy quá đầy dễ gây treo app.
5. Nếu vẫn lỗi: xóa ứng dụng và cài lại từ App Store (lưu ý báo khách có thể mất dữ liệu lưu cục bộ trong app).

**🚫 Tuyệt đối không được làm:** Không xóa app hoặc reset máy khi khách chưa đồng ý (có thể mất dữ liệu chưa đồng bộ); không kết luận lỗi phần cứng khi vấn đề chỉ xảy ra ở phần mềm/ứng dụng.

**💬 Kịch bản tư vấn:** "Dạ mình thử cập nhật và cài lại ứng dụng trước, đa phần lỗi treo app là do bản thân ứng dụng hoặc bộ nhớ máy đầy ạ."

**📦 Lưu ý TTBH:** Trường hợp này thuộc lỗi phần mềm, thường không cần gửi TTBH — chỉ gửi TTBH nếu nghi ngờ chuyển sang lỗi phần cứng khác đi kèm (vd: máy nóng bất thường, tự khởi động lại liên tục).

---

### Mac khởi động lên màn hình trống/xám hoặc bị kernel panic
- **ID:** lib-a28
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Máy có lên nguồn (quạt/đèn hoạt động) nhưng màn hình không hiển thị gì hoặc hiện thông báo khởi động lại do sự cố.
- **Từ khóa:** màn hình trống, kernel panic, mac không khởi động, màn hình xám

**🔍 Chẩn đoán:** Phân biệt với lỗi "không lên nguồn" (đèn/quạt không chạy) — trường hợp này máy CÓ hoạt động nhưng màn hình trống hoặc tự khởi động lại kèm thông báo lỗi. Hỏi khách sự cố xảy ra sau khi cài phần mềm/cập nhật macOS hay tự nhiên.

**🛠️ Hướng dẫn xử lý:**
1. Giữ nút nguồn khoảng 10 giây để tắt hẳn máy, sau đó khởi động lại bình thường.
2. Nếu vẫn màn hình trống, thử khởi động vào chế độ Recovery (giữ nút nguồn đến khi thấy tùy chọn khởi động với máy Apple Silicon, hoặc giữ Cmd+R với máy Intel).
3. Nếu vào được Recovery: mở Disk Utility, chạy First Aid trên ổ đĩa khởi động để sửa lỗi ổ đĩa, sau đó khởi động lại bình thường.
4. Kiểm tra có màn hình rời/thiết bị ngoại vi nào gây xung đột không, thử rút hết ra và khởi động lại.
5. Nếu vẫn lỗi và không vào được Recovery: cần công cụ chuyên dụng để khôi phục firmware (thuộc phạm vi TTBH).

**🚫 Tuyệt đối không được làm:** Không tự ý chạy "Xóa và cài lại" (Erase) trong Disk Utility khi chưa xác nhận khách đã sao lưu dữ liệu; không tháo máy khi chưa loại trừ hết các bước phần mềm. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ máy có tín hiệu hoạt động nên khả năng cao là lỗi phần mềm khởi động, mình thử vào chế độ khôi phục để sửa trước ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Không vào được chế độ Recovery, hoặc đã chạy First Aid/cài lại macOS mà máy vẫn khởi động lên màn hình trống — gửi TTBH kiểm tra phần cứng (ổ đĩa/bo mạch). Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Bàn phím hoặc trackpad MacBook không phản hồi, bị đơ hoặc kẹt phím
- **ID:** lib-a29
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Bàn phím/trackpad tích hợp gõ không ăn, phản hồi chậm, hoặc một số phím bị kẹt/không nhận.
- **Từ khóa:** bàn phím lỗi, trackpad không phản hồi, kẹt phím, macbook keyboard

**🔍 Chẩn đoán:** Xác định lỗi ở TOÀN BỘ bàn phím/trackpad (nghi phần mềm hoặc kết nối) hay CHỈ MỘT SỐ PHÍM cụ thể (nghi vật lý — dị vật, phím kẹt). Hỏi khách gần đây có làm đổ nước/thức ăn lên máy không.

**🛠️ Hướng dẫn xử lý:**
1. Khởi động lại máy.
2. Kiểm tra Cài đặt hệ thống > Bàn phím / Trackpad xem có tùy chỉnh nào đang gây hiểu nhầm là "lỗi" không.
3. Nếu dùng bàn phím/trackpad rời (Magic Keyboard/Trackpad): kiểm tra pin, tắt/bật lại Bluetooth, thử kết nối lại bằng cáp để sạc và ghép đôi lại.
4. Với bàn phím tích hợp: dùng khí nén thổi nhẹ quanh các phím bị kẹt để loại bỏ bụi/dị vật (không xịt trực tiếp chất lỏng).
5. Khởi động vào Safe Mode (giữ Shift khi khởi động) để kiểm tra có phải do phần mềm/tiện ích bên thứ ba gây xung đột không.

**🚫 Tuyệt đối không được làm:** Không tự ý tháo phím hoặc dùng vật nhọn cạy phím khi chưa được đào tạo (dễ gãy chân phím, hỏng bàn phím); không dùng chất lỏng vệ sinh trực tiếp lên bàn phím.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra thử có dị vật kẹt ở phím không và thử vài bước phần mềm trước, nếu vẫn còn lỗi thì mới cần kiểm tra sâu hơn ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Có tiền sử vào nước/chất lỏng, hoặc nhiều phím kẹt vật lý không xử lý được bằng khí nén, hoặc lỗi vẫn còn sau khi loại trừ nguyên nhân phần mềm — gửi TTBH kiểm tra/thay bàn phím. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### AirPods không kết nối được hoặc không hiện hộp thoại ghép đôi khi mở nắp gần iPhone
- **ID:** lib-a30
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** AirPods không xuất hiện popup ghép đôi hoặc không kết nối được với iPhone/iPad qua Bluetooth.
- **Từ khóa:** airpods không kết nối, không ghép đôi được, airpods pairing, không hiện popup

**🔍 Chẩn đoán:** Xác định đây là lần ghép đôi ĐẦU TIÊN hay AirPods đã từng kết nối được trước đó rồi mất kết nối. Kiểm tra đèn báo trên hộp sạc khi mở nắp (không sáng = có thể hết pin).

**🛠️ Hướng dẫn xử lý:**
1. Cập nhật iOS/iPadOS trên thiết bị lên bản mới nhất.
2. Đặt cả 2 tai nghe vào hộp sạc, sạc đầy để đảm bảo đủ pin.
3. Bật Bluetooth trong Cài đặt trên iPhone/iPad.
4. Mở Trung tâm Điều khiển, kiểm tra AirPods có xuất hiện trong danh sách thiết bị âm thanh không.
5. Đóng nắp hộp, chờ 15 giây, mở lại nắp gần iPhone để kích hoạt lại popup ghép đôi.
6. Nếu vẫn không hiện popup: nhấn giữ nút thiết lập (Setup) ở mặt sau hộp sạc đến khi đèn báo nhấp nháy trắng, sau đó đưa hộp lại gần iPhone.
7. Nếu vẫn lỗi: vào Cài đặt > Bluetooth, chọn "Quên thiết bị" (nếu đã từng ghép) rồi lặp lại bước 6.

**🚫 Tuyệt đối không được làm:** Không khẳng định AirPods lỗi phần cứng khi chưa thử sạc đầy và reset ghép đôi lại từ đầu; không tháo/mở hộp sạc để can thiệp phần cứng.

**💬 Kịch bản tư vấn:** "Dạ mình thử sạc đầy và ghép đôi lại từ đầu trước, phần lớn trường hợp không hiện popup là do pin yếu hoặc cần reset kết nối ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã sạc đầy, đã thử reset ghép đôi (giữ nút Setup) trên nhiều thiết bị Apple khác nhau mà vẫn không nhận/không hiện popup — gửi TTBH kiểm tra AirPods hoặc hộp sạc. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Apple Pencil không ghép đôi hoặc không sạc được với iPad
- **ID:** lib-a31
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Apple Pencil không nhận kết nối Bluetooth với iPad hoặc không nạp pin khi gắn/kết nối.
- **Từ khóa:** apple pencil không ghép đôi, pencil không sạc, bút cảm ứng ipad

**🔍 Chẩn đoán:** Xác định đời Apple Pencil (thế hệ 1 gắn cổng Lightning, thế hệ 2 hoặc USB-C gắn nam châm cạnh iPad) và kiểm tra có TƯƠNG THÍCH với model iPad của khách không (một nguyên nhân phổ biến là dùng sai đời Pencil cho iPad).

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận Apple Pencil đúng đời tương thích với iPad đang dùng.
2. Gắn/kết nối Pencil đúng cách vào iPad và giữ nguyên trong lúc khởi động lại iPad.
3. Kiểm tra Bluetooth trên iPad đang bật (Cài đặt > Bluetooth).
4. Nếu đã từng ghép đôi trước đó: vào Cài đặt > Bluetooth, tìm Apple Pencil trong "Thiết bị của tôi", chọn biểu tượng thông tin rồi "Quên thiết bị này", sau đó gắn lại Pencil và chờ nút Ghép đôi xuất hiện.
5. Nếu chưa hiện nút Ghép đôi: tháo Pencil ra, chờ khoảng 1 phút để Pencil được sạc, rồi gắn lại và thử tiếp.
6. Với Pencil thế hệ 2/Pro: gỡ ốp lưng/bao da iPad ra trước khi thử kết nối (ốp dày có thể cản từ tính).

**🚫 Tuyệt đối không được làm:** Không kết luận Pencil hỏng khi chưa xác nhận đúng đời tương thích với iPad; không cạy/tháo đầu ngòi Pencil khi không được hướng dẫn.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra lại đời Pencil có đúng với iPad không và thử ghép đôi lại trước ạ, khá nhiều trường hợp là do sai đời Pencil hoặc cần sạc lại. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã xác nhận đúng đời tương thích, đã thử quên thiết bị và ghép đôi lại, đã sạc đủ mà Pencil vẫn không được iPad nhận diện — gửi TTBH kiểm tra Pencil. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Apple Watch đo nhịp tim không chính xác hoặc không hiển thị số đo
- **ID:** lib-a32
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Cảm biến nhịp tim trên Apple Watch không cho kết quả đo hoặc kết quả không ổn định/không hợp lý.
- **Từ khóa:** nhịp tim không đo được, cảm biến apple watch, heart rate lỗi

**🔍 Chẩn đoán:** Hỏi khách vấn đề xảy ra lúc nào — trong lúc tập luyện (vận động mạnh, không đều như tennis/boxing dễ gây sai số) hay cả lúc bình thường/nghỉ ngơi. Kiểm tra khách có đeo đúng cách và có hình xăm ở vùng cổ tay đeo đồng hồ không (mực xăm có thể cản cảm biến ánh sáng).

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra đồng hồ được đeo ĐÚNG CÁCH: ôm sát phía trên cổ tay, không quá lỏng, cảm biến tiếp xúc da tốt (đặc biệt khi tập luyện cần đeo chặt hơn bình thường một chút).
2. Kiểm tra Cài đặt quyền riêng tư: mở app Watch trên iPhone > Quyền riêng tư & Bảo mật, xác nhận Nhịp tim đang được BẬT.
3. Vệ sinh mặt sau đồng hồ và cổ tay (mồ hôi, kem chống nắng, bụi bẩn có thể cản cảm biến).
4. Khởi động lại cả Apple Watch và iPhone đi kèm.
5. Kiểm tra cập nhật watchOS mới nhất.
6. Nếu khách vận động trong môi trường lạnh hoặc máu lưu thông kém ở cổ tay: gợi ý khởi động làm nóng cơ thể trước khi đo, hoặc dùng thêm đai đo nhịp tim Bluetooth ngoài nếu cần độ chính xác cao khi tập các môn vận động không đều.

**🚫 Tuyệt đối không được làm:** Không đưa ra kết luận/tư vấn y tế về tình trạng sức khỏe của khách dựa trên số đo; không khẳng định lỗi phần cứng khi khách đeo sai cách hoặc chưa vệ sinh cảm biến.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra lại cách đeo và vệ sinh cảm biến trước ạ, nhiều trường hợp đo không chính xác là do đeo lỏng hoặc cảm biến bị cản chứ không phải lỗi máy. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã đeo đúng cách, đã vệ sinh cảm biến, đã cập nhật watchOS mà nhịp tim vẫn không đo được hoặc sai lệch rõ rệt ngay cả lúc nghỉ ngơi bình thường — gửi TTBH kiểm tra cảm biến. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### MacBook pin hao nhanh dù đã sạc đầy
- **ID:** lib-a33
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Pin bị chai (giảm dung lượng tối đa) hoặc có ứng dụng/tiến trình chạy ngầm tiêu hao nhiều năng lượng.
- **Từ khóa:** pin macbook hao nhanh, chai pin, battery health, tình trạng pin

**🔍 Chẩn đoán:** Kiểm tra tình trạng pin tại Cài đặt hệ thống > Pin > Tình trạng pin (xem % Dung lượng tối đa và Số chu kỳ sạc). Mở Activity Monitor (Màn hình hoạt động) > tab Năng lượng để xem ứng dụng nào đang tiêu hao pin bất thường.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra % Dung lượng tối đa của pin — dưới 80% là dấu hiệu pin đã chai theo thời gian sử dụng (không phải lỗi).
2. Mở Activity Monitor > tab Năng lượng, sắp xếp theo "Tác động năng lượng" để tìm ứng dụng ngốn pin bất thường.
3. Kiểm tra các tab trình duyệt mở nhiều, hoặc đồng bộ đám mây (iCloud, Dropbox...) chạy ngầm liên tục.
4. Giảm độ sáng màn hình, bật "Tự động điều chỉnh độ sáng" nếu đang tắt.
5. Cập nhật macOS lên bản mới nhất (Apple thường tối ưu quản lý năng lượng qua các bản cập nhật).

**🚫 Tuyệt đối không được làm:** Không khẳng định "pin hỏng cần thay" chỉ dựa vào cảm nhận của khách khi chưa kiểm tra % Dung lượng tối đa và Số chu kỳ sạc thực tế; không tháo pin khi chưa loại trừ nguyên nhân phần mềm.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra tình trạng pin thực tế xem còn bao nhiêu % dung lượng gốc, rồi xem thử có ứng dụng nào đang ngốn pin bất thường không nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** % Dung lượng tối đa dưới 80% hoặc số chu kỳ sạc cao và khách còn trong hạn bảo hành/AppleCare — đề xuất khách nhận bảo hành kiểm tra thay pin; nếu hết bảo hành, tư vấn chi phí thay pin dịch vụ ngoài bảo hành. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Màn hình MacBook có vệt sáng bất thường, mất đèn nền một phần hoặc ố màu
- **ID:** lib-a34
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Dấu hiệu điển hình của lỗi cáp màn hình/đèn nền (thường gặp ở một số dòng MacBook Pro Touch Bar đời cũ — cộng đồng gọi là "Stage Light"/"Flexgate"), không phải do va đập hay vết bẩn thông thường.
- **Từ khóa:** màn hình macbook ố màu, mất đèn nền, vệt sáng màn hình, stage light, flexgate

**🔍 Chẩn đoán:** Quan sát vết ố/vệt sáng có CỐ ĐỊNH ở một vị trí (thường viền dưới màn hình) và rõ hơn khi mở màn hình quá một góc nhất định không — đây là đặc điểm điển hình của cáp màn hình bị mỏi do gập mở nhiều lần. Hỏi khách máy có từng rơi/va đập ở khu vực màn hình không.

**🛠️ Hướng dẫn xử lý:**
1. Lau thử màn hình bằng khăn khô mềm chuyên dụng để loại trừ khả năng chỉ là bụi/vết bẩn bên ngoài (không xịt dung dịch trực tiếp lên màn hình).
2. Mở màn hình ở nhiều góc độ khác nhau, quan sát vệt sáng có thay đổi độ rõ theo góc mở không — nếu có, đây là dấu hiệu phần cứng, không xử lý được bằng phần mềm.
3. Tra số serial trên trang hỗ trợ Apple hoặc hỏi TTBH xem máy có thuộc diện chương trình sửa chữa mở rộng cho lỗi màn hình không (Apple từng có chương trình này cho một số model/năm sản xuất cụ thể).

**🚫 Tuyệt đối không được làm:** Không cố lau/ấn vào vùng có vệt sáng để "làm hết vết ố" — có thể làm hỏng thêm màn hình; không kết luận đây là lỗi do khách làm rơi/va đập khi chưa kiểm tra kỹ đặc điểm vệt sáng theo góc mở.

**💬 Kịch bản tư vấn:** "Dạ đây là dấu hiệu liên quan đến cáp màn hình bên trong, không phải vết bẩn nên mình không tự lau được ạ, em kiểm tra xem máy mình có thuộc diện được hỗ trợ đặc biệt từ Apple không nhé."

**📦 Lưu ý TTBH:** Vệt sáng/mất đèn nền thay đổi theo góc mở màn hình là lỗi phần cứng — luôn cần gửi TTBH kiểm tra, không xử lý tại chỗ được; kiểm tra thêm serial xem có nằm trong chương trình sửa chữa mở rộng miễn phí không để tư vấn đúng chi phí cho khách.

---

### Bản lề MacBook lỏng, màn hình rung lắc hoặc phát ra tiếng kêu cọt kẹt khi mở/đóng
- **ID:** lib-a35
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Bản lề bị lỏng ốc hoặc mòn theo thời gian sử dụng, khiến màn hình không giữ cố định ở góc mở mong muốn.
- **Từ khóa:** bản lề macbook lỏng, màn hình rung lắc, kêu cọt kẹt, hinge

**🔍 Chẩn đoán:** Xác định màn hình chỉ LỎNG/RUNG NHẸ khi di chuyển máy hay đã ĐỔ SẬP/không tự đứng được ở bất kỳ góc nào (mức độ nặng hơn). Hỏi khách máy đã dùng bao lâu, tần suất mở/đóng nắp.

**🛠️ Hướng dẫn xử lý:**
1. Quan sát và mô tả mức độ lỏng: nhẹ (rung khi gõ phím/di chuyển) hay nặng (không giữ được góc mở, tự đóng/mở).
2. Kiểm tra có tiếng kêu lạ (cọt kẹt, lạch cạch) khi mở/đóng không — dấu hiệu bản lề bị nứt/mòn cần thay thế.
3. Hỏi khách có tự ý tháo hoặc từng mang đi sửa bên ngoài không (ảnh hưởng diện bảo hành).
4. Ghi nhận tình trạng kèm hình ảnh/video (nếu có) để chuyển bộ phận kỹ thuật đánh giá — đây là lỗi cơ khí không xử lý được bằng phần mềm hay điều chỉnh bên ngoài.

**🚫 Tuyệt đối không được làm:** Không tự ý vặn/siết ốc bản lề hoặc tháo máy khi không thuộc phạm vi được đào tạo (dễ làm hỏng thêm cáp màn hình đi qua bản lề); không cố mở màn hình quá góc giới hạn khi đã phát hiện lỏng.

**💬 Kịch bản tư vấn:** "Dạ đây là lỗi cơ khí ở bản lề, em không tự điều chỉnh tại quầy được vì bên trong bản lề có cả dây cáp màn hình đi qua, cần bộ phận kỹ thuật kiểm tra kỹ hơn ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Bản lề lỏng/kêu là lỗi cơ khí, hầu như luôn cần gửi TTBH để kiểm tra và siết/thay bản lề đúng chuẩn, không tự xử lý tại quầy để tránh ảnh hưởng cáp màn hình bên trong. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### MacBook không nhận diện ổ cứng ngoài hoặc thiết bị qua cổng USB-C
- **ID:** lib-a36
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** macOS không phát hiện thiết bị ngoại vi khi cắm qua cổng USB-C/Thunderbolt, có thể do cáp/hub hoặc cổng.
- **Từ khóa:** macbook không nhận ổ cứng ngoài, usb-c không nhận, cổng usb lỗi

**🔍 Chẩn đoán:** Xác định lỗi xảy ra với MỌI thiết bị cắm vào cổng đó (nghi cổng/macOS) hay CHỈ MỘT thiết bị/ổ cứng cụ thể (nghi cáp hoặc chính thiết bị đó). Hỏi khách có dùng hub/adapter chuyển đổi không.

**🛠️ Hướng dẫn xử lý:**
1. Thử cắm trực tiếp (không qua hub) vào cổng USB-C khác trên máy để loại trừ do cổng hỏng.
2. Thử cáp/adapter khác, và thử chính thiết bị đó trên máy tính khác để xác định lỗi do đâu.
3. Mở Tiện ích Ổ đĩa (Disk Utility), kiểm tra ổ cứng có hiện tên trong danh sách bên trái không — nếu có hiện nhưng không mount được, chọn ổ và bấm "Gắn kết".
4. Kiểm tra Cài đặt hệ thống > Quyền riêng tư & Bảo mật xem có thông báo chặn phụ kiện cần cho phép thủ công không.
5. Nếu dùng hub/adapter: kiểm tra hub có cần nguồn điện riêng không.

**🚫 Tuyệt đối không được làm:** Không kết luận cổng USB-C của máy hỏng khi chưa thử với cáp/thiết bị/hub khác; không format hoặc "Xóa" ổ cứng ngoài của khách khi chưa xác nhận đã sao lưu dữ liệu quan trọng.

**💬 Kịch bản tư vấn:** "Dạ mình thử đổi cáp và cổng khác trước ạ, phần lớn trường hợp không nhận thiết bị ngoài là do cáp/hub chứ không phải do cổng trên máy. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã thử nhiều cáp/thiết bị/cổng khác nhau mà một cổng cụ thể trên máy luôn không nhận bất kỳ thiết bị nào (trong khi cổng khác vẫn bình thường) — gửi TTBH kiểm tra cổng/bo mạch. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Màn hình iPad chạm sai vị trí hoặc tự chạm không do người dùng (ghost touch)
- **ID:** lib-a37
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Màn hình cảm ứng ghi nhận chạm không chính xác hoặc tự phát sinh thao tác dù không ai chạm vào.
- **Từ khóa:** ipad chạm sai, ghost touch, cảm ứng lỗi, tự chạm

**🔍 Chẩn đoán:** Hỏi khách hiện tượng xảy ra ở TOÀN BỘ màn hình hay chỉ MỘT VÙNG cụ thể, và có xảy ra ngay cả khi tháo hết ốp lưng/dán màn hình không (ốp/dán kém chất lượng là nguyên nhân phổ biến). Hỏi máy gần đây có bị rơi hoặc dính nước không.

**🛠️ Hướng dẫn xử lý:**
1. Lau sạch màn hình bằng khăn khô mềm, đảm bảo không có bụi/ẩm trên bề mặt hoặc tay cầm máy.
2. Tháo thử ốp lưng và miếng dán màn hình hiện tại (nếu có) — ốp/dán không đúng chuẩn có thể tạo áp lực không đều lên màn hình gây chạm sai.
3. Khởi động lại máy, cập nhật iPadOS lên bản mới nhất.
4. Vào Cài đặt > Trợ năng > Cảm ứng > Điều chỉnh cảm ứng, thử bật "Thời lượng giữ" để lọc bớt chạm ngoài ý muốn trong lúc chờ xác định nguyên nhân gốc.
5. Nếu hiện tượng chỉ ở một vùng cố định dù đã thử hết các bước trên: khả năng cao là lỗi phần cứng ở khu vực cảm ứng (digitizer) đó.

**🚫 Tuyệt đối không được làm:** Không khẳng định lỗi phần cứng ngay khi khách đang dùng ốp/dán màn hình không rõ nguồn gốc mà chưa thử tháo ra kiểm tra; không thực hiện khôi phục cài đặt gốc khi khách chưa xác nhận đã sao lưu dữ liệu. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ mình thử tháo ốp/dán màn hình hiện tại xem có phải nguyên nhân không trước ạ, khá nhiều trường hợp chạm sai là do phụ kiện gắn thêm chứ không phải máy. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã tháo ốp/dán, lau màn hình, cập nhật phần mềm mà hiện tượng chạm sai vẫn xảy ra (đặc biệt nếu cố định ở một vùng màn hình hoặc sau khi máy từng rơi/vào nước) — gửi TTBH kiểm tra cảm ứng/digitizer. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPad không nhận diện phụ kiện hoặc ổ đĩa ngoài qua cổng USB-C
- **ID:** lib-a38
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** iPadOS không phát hiện thiết bị lưu trữ/phụ kiện khi cắm qua cổng USB-C, có thể do cáp, định dạng ổ đĩa, hoặc quyền truy cập.
- **Từ khóa:** ipad không nhận usb, ổ cứng ngoài không nhận, cổng usb-c ipad

**🔍 Chẩn đoán:** Xác định thiết bị cắm vào là loại gì (ổ cứng/USB, máy ảnh, hub) và ổ đĩa định dạng theo chuẩn nào (iPadOS đọc tốt exFAT/FAT32, NTFS bị giới hạn). Hỏi khách đã mở ứng dụng Tệp (Files) để tìm thiết bị chưa.

**🛠️ Hướng dẫn xử lý:**
1. Cắm trực tiếp (không qua hub) vào cổng USB-C của iPad, thử cáp/adapter khác.
2. Mở ứng dụng Tệp (Files) > mục "Duyệt" > xem thiết bị có hiện trong danh sách vị trí không (thiết bị ngoài không tự hiện trên màn hình chính như trên Mac).
3. Kiểm tra định dạng ổ đĩa — nếu định dạng NTFS, khuyến nghị khách đổi sang exFAT bằng máy tính trước khi dùng với iPad.
4. Nếu dùng hub nhiều cổng: kiểm tra hub có cần cấp nguồn riêng không.
5. Khởi động lại iPad và thử lại.

**🚫 Tuyệt đối không được làm:** Không kết luận cổng USB-C của iPad hỏng khi chưa thử cáp/thiết bị/hub khác; không định dạng lại ổ đĩa ngoài của khách khi chưa xác nhận đã sao lưu dữ liệu.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra định dạng ổ đĩa và thử đổi cáp trước ạ, iPad có một số giới hạn định dạng khác với máy tính nên đôi khi không phải lỗi máy. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã thử nhiều thiết bị/cáp khác nhau và xác nhận đúng định dạng hỗ trợ mà cổng USB-C trên iPad vẫn không nhận bất kỳ thiết bị nào — gửi TTBH kiểm tra cổng kết nối. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Bàn phím rời (Magic Keyboard/Smart Keyboard) không kết nối được với iPad
- **ID:** lib-a39
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** iPad không nhận diện bàn phím gắn ngoài qua cổng Smart Connector hoặc Bluetooth.
- **Từ khóa:** bàn phím ipad không kết nối, magic keyboard lỗi, smart keyboard không nhận

**🔍 Chẩn đoán:** Xác định loại bàn phím (gắn qua Smart Connector — không cần Bluetooth/sạc riêng, hay bàn phím Bluetooth rời cần ghép đôi) và kiểm tra có đúng dòng iPad tương thích với bàn phím đó không.

**🛠️ Hướng dẫn xử lý:**
1. Với bàn phím Smart Connector: tháo ra lắp lại đảm bảo các chấu tiếp xúc sạch, không có dị vật; kiểm tra đúng chiều gắn.
2. Khởi động lại iPad trong lúc vẫn gắn bàn phím.
3. Với bàn phím Bluetooth rời: kiểm tra Bluetooth trên iPad đang bật, pin bàn phím còn đủ, vào Cài đặt > Bluetooth để ghép đôi lại nếu cần.
4. Cập nhật iPadOS lên bản mới nhất.
5. Vệ sinh nhẹ các chấu tiếp xúc Smart Connector bằng khăn khô mềm nếu nghi có bụi bẩn/oxi hóa.

**🚫 Tuyệt đối không được làm:** Không kết luận bàn phím hỏng khi chưa xác nhận đúng dòng iPad tương thích; không dùng vật kim loại/sắc nhọn cạy hoặc vệ sinh chấu tiếp xúc Smart Connector.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra lại đúng loại bàn phím có tương thích với iPad mình không và vệ sinh thử chấu kết nối trước ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã xác nhận đúng tương thích, đã vệ sinh chấu kết nối/thử ghép đôi lại mà vẫn không nhận — gửi TTBH kiểm tra bàn phím hoặc cổng Smart Connector trên iPad. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPad hao pin nhanh bất thường dù ít sử dụng
- **ID:** lib-a40
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Pin sụt nhanh dù máy ở chế độ chờ hoặc ít thao tác, có thể do ứng dụng chạy ngầm hoặc pin đã chai.
- **Từ khóa:** ipad hao pin nhanh, pin ipad chai, hao pin chế độ chờ

**🔍 Chẩn đoán:** Hỏi khách pin hao nhanh khi ĐANG SỬ DỤNG (thường do ứng dụng/game nặng, độ sáng cao) hay cả khi Ở CHẾ ĐỘ CHỜ không dùng tới (đáng chú ý hơn, có thể do ứng dụng chạy ngầm hoặc lỗi đồng bộ).

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Pin, xem biểu đồ mức sử dụng pin theo ứng dụng trong 24h/10 ngày qua để tìm ứng dụng tiêu hao bất thường.
2. Kiểm tra độ sáng màn hình, tắt bớt nếu để quá cao; bật Tự động khóa ở thời gian ngắn hơn nếu đang để dài.
3. Kiểm tra Dịch vụ vị trí và Làm mới ứng dụng nền trong Cài đặt > Cài đặt chung, tắt bớt cho ứng dụng không cần thiết.
4. Cập nhật iPadOS lên bản mới nhất.

**🚫 Tuyệt đối không được làm:** Không khẳng định "pin hỏng cần thay" ngay khi chưa kiểm tra mục sử dụng pin theo ứng dụng; không tự ý tắt hết các tính năng nền của khách mà không giải thích lý do.

**💬 Kịch bản tư vấn:** "Dạ mình xem thử ứng dụng nào đang ngốn pin nhiều bất thường trước ạ, đa phần hao pin nhanh là do phần mềm chứ chưa chắc do pin yếu. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã kiểm tra và loại trừ nguyên nhân ứng dụng/cài đặt, đã cập nhật phần mềm mà pin vẫn hao bất thường ở chế độ chờ, hoặc máy đã dùng lâu năm và khách nghi ngờ pin chai — đề xuất khách nhận bảo hành kiểm tra pin nếu còn trong hạn, hoặc tư vấn chi phí thay pin dịch vụ nếu đã hết bảo hành. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Apple Watch pin hao nhanh bất thường
- **ID:** lib-a41
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Pin sụt nhanh hơn bình thường, có thể do cài đặt hao pin, tính năng theo dõi liên tục, hoặc pin đã chai.
- **Từ khóa:** apple watch hao pin, pin watch nhanh hết, watch battery drain

**🔍 Chẩn đoán:** Hỏi khách pin hao nhanh khi tập luyện (bình thường nếu dùng GPS/đo nhịp tim liên tục) hay cả lúc đeo bình thường không tập. Kiểm tra Watch có đang mất kết nối liên tục với iPhone không.

**🛠️ Hướng dẫn xử lý:**
1. Giữ Apple Watch trong phạm vi kết nối Bluetooth với iPhone càng nhiều càng tốt, ưu tiên Wifi hơn dữ liệu di động (bản LTE) khi ở xa iPhone.
2. Tắt bớt tính năng Luôn hiển thị (Always On Display) nếu đang bật.
3. Bật Chế độ Tiết kiệm pin (Low Power Mode) để kiểm tra xem có cải thiện rõ rệt không.
4. Khi tập luyện: giảm tần suất lấy mẫu GPS/nhịp tim nếu không cần độ chính xác cao, dùng AirPods thay vì loa ngoài.
5. Nếu hao pin bất thường ngay sau khi cập nhật watchOS: đợi vài ngày để hệ thống tối ưu lại rồi kiểm tra lại.
6. Kiểm tra Cài đặt > Pin có thông báo "Pin cần được kiểm tra dịch vụ" không.

**🚫 Tuyệt đối không được làm:** Không khẳng định pin hỏng ngay khi khách đang dùng nhiều tính năng theo dõi liên tục mà chưa kiểm tra cách sử dụng thực tế; không tháo pin khi chưa loại trừ nguyên nhân phần mềm.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra thử các tính năng đang bật có tiêu hao nhiều pin không trước ạ, một số tính năng theo dõi liên tục sẽ hao pin nhanh hơn bình thường. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Cài đặt > Pin báo "Pin cần được kiểm tra dịch vụ", hoặc đã thử hết các bước tối ưu mà pin vẫn hao bất thường ngay cả khi dùng nhẹ — đề xuất khách nhận bảo hành kiểm tra pin. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Apple Watch bị treo ở màn hình logo Apple, không vào được máy
- **ID:** lib-a42
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Máy đứng ở màn hình logo Apple, không tiếp tục khởi động hoặc cập nhật được, thường xảy ra khi đang cập nhật watchOS.
- **Từ khóa:** apple watch treo logo, watch không cập nhật được, treo màn hình táo

**🔍 Chẩn đoán:** Xác nhận sự cố xảy ra trong lúc đang cập nhật watchOS hay tự nhiên xuất hiện. Kiểm tra Watch có đang gắn sạc và ở gần iPhone đã ghép đôi không (bắt buộc để hoàn tất cập nhật).

**🛠️ Hướng dẫn xử lý:**
1. Đảm bảo Apple Watch đang được sạc và để gần iPhone đã ghép đôi (bắt buộc để hoàn tất cập nhật).
2. Ép khởi động lại: giữ đồng thời nút Bên hông và Digital Crown đến khi màn hình tắt và logo Apple xuất hiện lại.
3. Nếu vẫn treo: mở app Watch trên iPhone > Cài đặt chung > Cập nhật phần mềm, thử cài lại.
4. Nếu vẫn không cải thiện: hủy ghép đôi (Unpair) qua app Watch, sau đó ghép đôi lại từ đầu (có thể khôi phục từ bản sao lưu gần nhất).

**🚫 Tuyệt đối không được làm:** Không hủy ghép đôi khi khách chưa được thông báo rõ về việc cần thiết lập lại từ đầu; không rút sạc giữa chừng khi đang cập nhật. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ đồng hồ đang treo giữa chừng lúc cập nhật, em cắm sạc và để gần điện thoại để đồng hồ tự hoàn tất cập nhật, mình đợi em vài phút nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã sạc, để gần iPhone, ép khởi động lại và thử hủy ghép đôi/ghép đôi lại mà Watch vẫn treo ở logo Apple — gửi TTBH kiểm tra phần cứng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iCloud không đồng bộ ảnh, danh bạ hoặc dữ liệu giữa các thiết bị
- **ID:** lib-a43
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Ảnh/Danh bạ/Lịch không cập nhật đồng thời trên các thiết bị dùng chung Apple ID, do cài đặt đồng bộ tắt hoặc gián đoạn kết nối.
- **Từ khóa:** icloud không đồng bộ, ảnh không đồng bộ, danh bạ không đồng bộ

**🔍 Chẩn đoán:** Xác nhận các thiết bị đang đăng nhập CÙNG một Apple ID. Mở ứng dụng Ảnh, xem thông báo trạng thái thư viện hiển thị lý do tạm dừng đồng bộ.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận tất cả thiết bị cần đồng bộ đang đăng nhập cùng một Apple ID.
2. Kiểm tra Cài đặt > [tên tài khoản] > iCloud, xác nhận Ảnh/Danh bạ/Lịch đang BẬT trên từng thiết bị.
3. Mở app Ảnh, đọc thông báo trạng thái thư viện — thường nêu lý do: Chế độ tiết kiệm dữ liệu/pin, pin yếu, máy nóng, hoặc bộ nhớ iCloud đầy.
4. Kết nối vào nguồn điện và Wifi, để đồng bộ qua đêm không bị gián đoạn.
5. Kiểm tra dung lượng iCloud còn trống — nếu đầy, cần khách nâng cấp gói hoặc xóa bớt dữ liệu cũ.
6. Cập nhật iOS/iPadOS/macOS lên bản mới nhất trên tất cả thiết bị liên quan.

**🚫 Tuyệt đối không được làm:** Không tắt/bật lại Ảnh iCloud khi khách chưa hiểu rõ có thể ảnh hưởng ảnh lưu cục bộ; không tự ý xóa dữ liệu trên iCloud của khách để "dọn chỗ" khi chưa xác nhận.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra lại các thiết bị có đang đăng nhập cùng một tài khoản Apple ID và cùng bật đồng bộ chưa trước ạ, đây là nguyên nhân phổ biến nhất."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/tài khoản, không thuộc phạm vi TTBH; nếu đã xác nhận đúng tài khoản, đủ dung lượng, đã thử đồng bộ qua đêm mà vẫn không được, hướng dẫn khách liên hệ Hỗ trợ Apple (Apple Support) để kiểm tra sâu hơn phía máy chủ iCloud.

---

### AirDrop không hoạt động giữa các thiết bị Apple
- **ID:** lib-a44
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Không gửi/nhận được file qua AirDrop giữa 2 thiết bị Apple ở gần nhau.
- **Từ khóa:** airdrop không hoạt động, airdrop không thấy máy, chia sẻ file iphone

**🔍 Chẩn đoán:** Xác nhận cả 2 thiết bị đều bật Wifi VÀ Bluetooth (AirDrop cần cả 2), và không thiết bị nào đang bật Phát điểm truy cập cá nhân. Hỏi thiết bị nhận có phải người lạ/không có trong Danh bạ của người gửi không.

**🛠️ Hướng dẫn xử lý:**
1. Bật Wifi và Bluetooth trên cả 2 thiết bị.
2. Tắt Phát điểm truy cập cá nhân (Personal Hotspot) trên cả 2 máy nếu đang bật.
3. Trên thiết bị NHẬN: mở Trung tâm Điều khiển, nhấn giữ khối mạng, chọn AirDrop, đổi thành "Mọi người trong 10 phút" nếu người gửi không có trong Danh bạ.
4. Đưa 2 thiết bị lại gần nhau hơn.
5. Khởi động lại cả 2 thiết bị nếu vẫn không thấy nhau trong danh sách AirDrop.

**🚫 Tuyệt đối không được làm:** Không hướng dẫn khách chuyển hẳn AirDrop sang "Mọi người" và quên đổi lại — nhắc khách đây chỉ là chế độ tạm 10 phút, tự động tắt sau đó vì lý do bảo mật.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra lại Wifi, Bluetooth trên cả 2 máy và chỉnh AirDrop nhận từ 'Mọi người' tạm thời nếu 2 máy chưa lưu danh bạ của nhau nhé."

**📦 Lưu ý TTBH:** Đây là lỗi cài đặt/kết nối phần mềm thuần túy, không cần gửi TTBH; nếu đã kiểm tra đúng hết các bước trên mà vẫn không thấy thiết bị, khả năng do phần cứng Wifi/Bluetooth thì mới cần gửi TTBH kiểm tra.

---

### Find My không định vị được thiết bị (hiện "Không có vị trí")
- **ID:** lib-a45
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Ứng dụng Tìm (Find My) không hiển thị vị trí hiện tại của thiết bị đang tìm, do thiết bị mất kết nối mạng hoặc tắt dịch vụ định vị.
- **Từ khóa:** find my không định vị, tìm iphone không thấy, mất máy, không có vị trí

**🔍 Chẩn đoán:** Xác định thiết bị đang tìm là của CHÍNH KHÁCH hay của người thân được chia sẻ vị trí — quyền và cách xử lý khác nhau. Hỏi thiết bị đó lần cuối online là khi nào.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận Dịch vụ định vị và tính năng Tìm đang BẬT trên thiết bị cần tìm (nếu khách còn quyền truy cập thiết bị khác cùng Apple ID để kiểm tra).
2. Nếu thiết bị mất kết nối mạng/hết pin: app Tìm sẽ hiển thị VỊ TRÍ CUỐI CÙNG được ghi nhận (không phải thời gian thực) — giải thích rõ điều này cho khách.
3. Với thiết bị nghi bị mất/thất lạc: hướng dẫn khách bật Chế độ Mất (Lost Mode) để khóa từ xa và hiển thị thông tin liên hệ trên màn hình khóa.
4. Kiểm tra thiết bị dùng để TÌM đã đăng nhập đúng Apple ID và có kết nối mạng ổn định không.
5. Với AirTag/phụ kiện Tìm: nhắc rằng các thiết bị này cần mạng lưới Tìm từ thiết bị Apple khác ở gần để cập nhật vị trí, không có GPS riêng.

**🚫 Tuyệt đối không được làm:** Không cam kết chắc chắn định vị được/khôi phục được máy đã mất — Find My phụ thuộc vào việc thiết bị còn bật nguồn, còn kết nối mạng và chưa bị xóa cài đặt; không truy cập thông tin vị trí người khác khi chưa có sự đồng ý hợp lệ.

**💬 Kịch bản tư vấn:** "Dạ vị trí hiện tại đang hiển thị là lần cuối máy còn online, có thể máy đang tắt nguồn hoặc mất mạng nên chưa cập nhật được vị trí mới ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đây không phải lỗi phần cứng để gửi TTBH — nếu nghi ngờ thiết bị mất/bị đánh cắp, hướng dẫn khách các bước trong Find My (Đánh dấu là đã mất, khóa máy, trình báo cơ quan chức năng nếu cần) thay vì xử lý kỹ thuật tại cửa hàng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Không thể thêm thẻ vào Apple Pay / Ví (Wallet)
- **ID:** lib-a46
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Hệ thống báo lỗi khi khách cố thêm thẻ ngân hàng vào ứng dụng Ví để thanh toán bằng Apple Pay.
- **Từ khóa:** apple pay không thêm được thẻ, ví lỗi, wallet error, không thêm thẻ ngân hàng

**🔍 Chẩn đoán:** Xác định lỗi cụ thể hiển thị (vd: "Không thể thêm thẻ", "Thẻ không hợp lệ", "Đã đạt giới hạn số thiết bị") — mỗi lỗi có nguyên nhân khác nhau, phần lớn liên quan phía ngân hàng phát hành thẻ chứ không phải lỗi máy.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận điều kiện cơ bản: ngân hàng có hỗ trợ Apple Pay không, máy đã cập nhật iOS mới nhất, đã cài Face ID/Touch ID hoặc mã khóa màn hình, đã bật xác thực hai yếu tố (2FA) cho Apple ID.
2. Kiểm tra tình trạng dịch vụ Apple Pay có đang gặp sự cố không.
3. Nếu báo "Không thể thêm thẻ"/"Thẻ không hợp lệ": hướng dẫn khách liên hệ trực tiếp ngân hàng để xác nhận thẻ đã kích hoạt Apple Pay phía ngân hàng (Apple không có quyền phê duyệt/từ chối thẻ).
4. Nếu báo "Đã đạt giới hạn số thiết bị": thẻ đã thêm vào số lượng thiết bị tối đa, cần khách gỡ bớt thẻ khỏi thiết bị cũ qua ngân hàng.

**🚫 Tuyệt đối không được làm:** Không tự ý nhập/thao tác với thông tin thẻ ngân hàng của khách; không cam kết thay mặt xử lý lỗi phía ngân hàng vì nằm ngoài phạm vi kỹ thuật của cửa hàng.

**💬 Kịch bản tư vấn:** "Dạ lỗi này phần lớn liên quan đến phía ngân hàng phát hành thẻ chứ không phải máy mình, anh/chị liên hệ tổng đài ngân hàng để xác nhận thẻ đã bật Apple Pay chưa nhé, mình chỉ hỗ trợ kiểm tra phần cài đặt trên máy thôi ạ."

**📦 Lưu ý TTBH:** Đây là lỗi liên quan tài khoản/dịch vụ thanh toán, không thuộc phạm vi TTBH; chỉ khi đã loại trừ hết nguyên nhân phía ngân hàng/tài khoản mà nghi ngờ do phần cứng Face ID/Touch ID không xác thực được mới cần kiểm tra thêm phần cứng liên quan.

---

### Camera iPhone/iPad bị mờ hoặc không lấy nét được
- **ID:** lib-a47
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Ảnh/video chụp ra bị mờ, nhòe hoặc camera không tự lấy nét được vào chủ thể.
- **Từ khóa:** camera mờ, không lấy nét, camera iphone lỗi, ảnh nhòe

**🔍 Chẩn đoán:** Xác định lỗi ở camera trước hay camera sau (hoặc cả 2), và có xảy ra với TẤT CẢ ứng dụng camera hay chỉ riêng app Camera mặc định. Kiểm tra ống kính vật lý có bẩn/trầy hoặc bị ốp lưng/dán che khuất một phần không.

**🛠️ Hướng dẫn xử lý:**
1. Lau ống kính camera bằng khăn khô mềm chuyên dụng — bụi bẩn/dấu vân tay là nguyên nhân phổ biến nhất.
2. Kiểm tra ốp lưng/miếng dán có che khuất một phần ống kính không, tháo thử để so sánh.
3. Mở app Camera, chạm vào màn hình để lấy nét thủ công vào chủ thể.
4. Kiểm tra ứng dụng camera bên thứ 3 (nếu khách dùng) có bị mờ tương tự không — nếu chỉ app đó bị mờ, lỗi do ứng dụng chứ không phải phần cứng.
5. Khởi động lại máy, cập nhật iOS/iPadOS lên bản mới nhất.
6. Quan sát kỹ ống kính xem có vết nứt, hơi nước lọt vào bên trong không (dấu hiệu từng vào nước hoặc va đập).

**🚫 Tuyệt đối không được làm:** Không dùng vật cứng/sắc nhọn cạy hoặc lau mạnh lên ống kính; không kết luận lỗi phần cứng khi chưa loại trừ nguyên nhân ốp/dán che khuất hoặc ứng dụng bên thứ 3.

**💬 Kịch bản tư vấn:** "Dạ mình lau thử ống kính và kiểm tra ốp lưng trước ạ, phần lớn trường hợp mờ là do bụi bẩn hoặc ốp che khuất chứ không phải lỗi camera. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã lau ống kính, tháo ốp/dán, thử app Camera mặc định vẫn mờ/không lấy nét được, hoặc quan sát thấy ống kính có hơi nước/nứt vỡ bên trong — gửi TTBH kiểm tra cụm camera. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Mất quyền truy cập Apple ID do quên xác thực hai yếu tố (2FA), không còn thiết bị tin cậy
- **ID:** lib-a48
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Khách không đăng nhập được Apple ID vì không nhận được mã xác minh (không còn thiết bị tin cậy nào hoạt động, đổi số điện thoại...).
- **Từ khóa:** mất quyền truy cập apple id, quên 2fa, khôi phục apple id, xác thực hai yếu tố

**🔍 Chẩn đoán:** Hỏi khách còn giữ BẤT KỲ thiết bị nào từng đăng nhập Apple ID này và vẫn hoạt động không (kể cả máy cũ), hoặc còn quyền truy cập số điện thoại/email khôi phục đã đăng ký không.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách có thiết bị Apple nào khác (kể cả máy cũ) đang đăng nhập sẵn Apple ID này không — có thể đổi mật khẩu trực tiếp từ thiết bị đó.
2. Nếu có người thân/bạn bè đã đặt làm "Người liên hệ khôi phục tài khoản": hướng dẫn khách nhờ người đó hỗ trợ khôi phục.
3. Nếu không còn cách nào ở trên: hướng dẫn khách vào iforgot.apple.com, chọn "Đặt lại mật khẩu" và làm theo quy trình Khôi phục tài khoản.
4. Giải thích rõ với khách: quy trình khôi phục có thể mất VÀI NGÀY (Apple xác nhận qua email trong 72 giờ báo thời gian dự kiến) — đây là chính sách bảo mật chung, cửa hàng và cả Apple Support đều không thể rút ngắn thời gian này.
5. Trong lúc chờ: khuyên khách kiểm tra kỹ email/số điện thoại khôi phục đã đăng ký để không bỏ lỡ thông báo từ Apple.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn có thể "mở khóa nhanh" hoặc rút ngắn thời gian khôi phục tài khoản; không yêu cầu khách cung cấp mật khẩu Apple ID cho nhân viên dưới bất kỳ hình thức nào.

**💬 Kịch bản tư vấn:** "Dạ trường hợp này Apple có quy trình khôi phục tài khoản riêng để bảo vệ an toàn cho mình, có thể mất vài ngày, cửa hàng không rút ngắn được thời gian này, mình theo dõi email/tin nhắn Apple gửi để làm tiếp nhé."

**📦 Lưu ý TTBH:** Đây là vấn đề tài khoản/bảo mật phía Apple, không liên quan phần cứng — không gửi TTBH, chỉ hướng dẫn khách quy trình Khôi phục tài khoản chính thức qua iforgot.apple.com.

---

### Mac không nhận diện màn hình ngoài hoặc máy chiếu
- **ID:** lib-a49
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Mac không hiển thị hình ảnh lên màn hình rời/máy chiếu dù đã kết nối cáp.
- **Từ khóa:** mac không nhận màn hình ngoài, không xuất hình máy chiếu, external display

**🔍 Chẩn đoán:** Xác định màn hình ngoài có nhận điện (đèn nguồn sáng) nhưng không nhận tín hiệu từ Mac, hay hoàn toàn không phản hồi gì. Hỏi khách đang dùng cổng/adapter chuyển đổi nào.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt hệ thống > Màn hình, giữ phím Option và bấm "Phát hiện màn hình".
2. Rút cáp màn hình ra khỏi Mac rồi cắm lại, đảm bảo cắm chắc đúng cổng.
3. Kiểm tra đang dùng đúng loại cáp và đúng adapter chuyển đổi nếu cần.
4. Cho Mac vào chế độ ngủ rồi đánh thức lại để máy dò lại thiết bị hiển thị.
5. Với màn hình/máy chiếu bên thứ 3: kiểm tra tài liệu hướng dẫn đi kèm (một số máy chiếu cần bật nguồn trước khi cắm cáp).
6. Thử cáp/adapter khác hoặc thử màn hình khác để xác định lỗi do cáp/màn hình hay do máy.

**🚫 Tuyệt đối không được làm:** Không kết luận cổng xuất hình trên Mac hỏng khi chưa thử cáp/adapter/màn hình khác; không tháo máy khi chưa loại trừ hết nguyên nhân phụ kiện kết nối.

**💬 Kịch bản tư vấn:** "Dạ mình thử đổi cáp/adapter và bấm dò lại màn hình trước ạ, phần lớn trường hợp không nhận màn hình ngoài là do cáp/adapter chứ không phải do máy. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã thử nhiều cáp/adapter/màn hình khác nhau mà Mac vẫn không xuất được hình ảnh ra bất kỳ màn hình ngoài nào — gửi TTBH kiểm tra cổng xuất hình/card đồ họa. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Màn hình iPhone loạn cảm ứng, tự chạm không do người dùng (ghost touch)
- **ID:** lib-a50
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Do lớp cảm ứng (digitizer) bị hỏng, dây cáp màn hình lỏng, hoặc màn hình từng bị va đập/ép kính không đúng chuẩn.
- **Từ khóa:** ghost touch, cảm ứng loạn, tự chạm, màn hình

**🔍 Chẩn đoán:** Quan sát máy có tự bấm/mở ứng dụng ngẫu nhiên ngay cả khi không chạm vào màn hình không, kiểm tra máy có từng bị rơi, ép kính hoặc dán miếng dán cường lực dày/sai kích thước không.

**🛠️ Hướng dẫn xử lý:**
1. Tháo miếng dán màn hình và ốp lưng (nếu có) rồi quan sát lại — nhiều trường hợp do miếng dán kém chất lượng gây nhiễu cảm ứng.
2. Khởi động lại máy (tắt nguồn rồi bật lại) để loại trừ lỗi phần mềm tạm thời.
3. Vào Cài đặt > Cài đặt chung > Chuyển hoặc Đặt lại iPhone > Đặt lại > Đặt lại tất cả cài đặt để loại trừ xung đột phần mềm (không mất dữ liệu).
4. Nếu vẫn còn hiện tượng, kiểm tra lịch sử máy: từng rơi rớt, ép kính ở nơi khác, hoặc vào nước gần đây không.

**🚫 Tuyệt đối không được làm:** Không tự ý tháo màn hình kiểm tra dây cáp nếu không được đào tạo phần cứng; không khẳng định "chắc chắn do phần mềm" khi máy từng có va đập hoặc ép kính bên ngoài.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra và loại trừ được nguyên nhân phần mềm/miếng dán rồi ạ, nếu máy vẫn còn hiện tượng chạm ảo thì khả năng cao là màn hình hoặc cáp kết nối có vấn đề, em cần kiểm tra sâu hơn. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Sau khi loại trừ phần mềm/miếng dán vẫn còn ghost touch, đặc biệt trên máy chưa từng ép kính lại: đề xuất khách nhận bảo hành; gửi TTBH kiểm tra màn hình/cáp kết nối. Nếu máy từng ép kính không chính hãng, thông báo khách có thể mất bảo hành phần này. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Pin iPhone bị phồng, đội mặt lưng hoặc màn hình
- **ID:** lib-a51
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Pin lithium-ion bị chai/hỏng hóa học sinh khí bên trong, thường sau thời gian sử dụng dài hoặc sạc kém chất lượng.
- **Từ khóa:** pin phồng, phồng pin, an toàn, cháy nổ

**🔍 Chẩn đoán:** Đây là tình huống AN TOÀN CẦN ƯU TIÊN — kiểm tra ngay dấu hiệu phồng bằng mắt (màn hình/lưng bị đội lên, hở khe) và hỏi khách máy có nóng bất thường, có mùi lạ không.

**🛠️ Hướng dẫn xử lý:**
1. Yêu cầu khách NGỪNG SỬ DỤNG và ngừng sạc máy ngay lập tức.
2. Không được ép, đè hoặc cố gắng tháo pin phồng bằng lực — nguy cơ pin phát nổ hoặc bốc cháy.
3. Đặt máy ở nơi thoáng, tránh xa vật dễ cháy, không để trong túi quần/túi xách khi di chuyển đến cửa hàng.
4. Tiếp nhận máy trong hộp/túi chống cháy nếu có, bàn giao ngay cho bộ phận kỹ thuật xử lý bằng quy trình pin lỗi (tháo pin đúng chuẩn an toàn).
5. Thông báo ngay cho quản lý ca trực nếu pin phồng nặng, biến dạng rõ hoặc rò rỉ dịch.

**🚫 Tuyệt đối không được làm:** Tuyệt đối không dùng vật nhọn/kim loại chọc vào khu vực pin phồng; không sạc lại máy để "kiểm tra thử"; không để máy gần nguồn nhiệt hoặc trong ngăn kéo kín; không cố gắng bẻ thẳng lại mặt lưng/màn hình bị đội phồng.

**💬 Kịch bản tư vấn:** "Dạ pin máy mình đang bị phồng, đây là lỗi cần xử lý ngay vì lý do an toàn ạ. Anh/chị vui lòng không sạc hay dùng máy nữa, em sẽ ưu tiên xử lý thay pin mới cho mình ngay hôm nay. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Pin phồng luôn cần thay thế, không sửa/ép lại được — nếu máy còn bảo hành pin chính hãng và không có dấu hiệu tác động ngoại lực, gửi TTBH xử lý theo chính sách bảo hành pin; nếu hết bảo hành, tư vấn thay pin chính hãng tại cửa hàng càng sớm càng tốt. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Nút nguồn hoặc nút âm lượng bị liệt, kẹt
- **ID:** lib-a52
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Nút vật lý bị kẹt bụi bẩn, oxi hóa tiếp điểm, hoặc dây flex nút bị đứt/lỏng do va đập/vào nước.
- **Từ khóa:** nút nguồn, nút âm lượng, liệt nút, kẹt nút

**🔍 Chẩn đoán:** Xác định nút nào bị lỗi (nguồn/tăng âm/giảm âm/Action Button), kiểm tra máy có từng rơi, vào nước, hoặc dùng ốp lưng dày gây kẹt nút vật lý không.

**🛠️ Hướng dẫn xử lý:**
1. Tháo ốp lưng đang dùng, kiểm tra ốp có che/đè vào nút gây kẹt không.
2. Dùng khí nén hoặc bàn chải mềm vệ sinh nhẹ quanh khe nút để loại bỏ bụi bẩn.
3. Thử bấm giữ nút và quan sát độ nảy (nút liệt thường mất độ nảy, bấm chìm hẳn hoặc không phản hồi).
4. Kiểm tra tính năng thay thế: dùng AssistiveTouch (Cài đặt > Trợ năng > Cảm ứng > AssistiveTouch) để tạm mô phỏng nút nguồn/âm lượng trong lúc chờ sửa.
5. Hỏi khách máy có từng vào nước hoặc rơi mạnh gần đây không để xác định hướng xử lý.

**🚫 Tuyệt đối không được làm:** Không dùng lực mạnh cạy nút để "thử" vì có thể làm gãy chân nút hoặc hỏng dây flex bên trong; không khẳng định thay được ngay tại chỗ khi chưa mở máy kiểm tra.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra bên ngoài, nút này khả năng cao bị lỗi cơ hoặc dây kết nối bên trong ạ, em cần mở máy kiểm tra kỹ hơn để báo chính xác chi phí và thời gian sửa cho mình. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Nút liệt không do vào nước/rơi vỡ và máy còn bảo hành: gửi TTBH kiểm tra dây flex/cụm nút. Nếu có dấu hiệu vào nước/va đập, tư vấn sửa chữa trả phí tại cửa hàng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Taptic Engine (rung) không hoạt động hoặc rung yếu bất thường
- **ID:** lib-a53
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Motor rung (Taptic Engine) bị lỏng kết nối, hỏng, hoặc do cài đặt rung bị tắt/xung đột phần mềm.
- **Từ khóa:** rung, taptic engine, không rung, haptic

**🔍 Chẩn đoán:** Kiểm tra Cài đặt > Âm thanh & Xúc giác xem đã bật "Rung khi Đổ chuông"/"Rung khi Im lặng" chưa; thử bấm bàn phím xem có haptic feedback khi gõ không.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra công tắc gạt Chuông/Im lặng ở cạnh máy đang ở chế độ nào, và cài đặt rung tương ứng trong Cài đặt > Âm thanh & Xúc giác.
2. Vào Cài đặt > Trợ năng > Cảm ứng > Phản hồi Rung, đảm bảo đang bật.
3. Thử gọi thử vào máy hoặc đặt hẹn giờ để kiểm tra rung thực tế thay vì chỉ xem cài đặt.
4. Khởi động lại máy để loại trừ lỗi phần mềm tạm thời.
5. Nếu vẫn không rung dù cài đặt đúng, khả năng cao do phần cứng (motor Taptic Engine).

**🚫 Tuyệt đối không được làm:** Không khẳng định ngay là hỏng phần cứng khi chưa kiểm tra hết các cài đặt phần mềm liên quan; không tháo máy kiểm tra nếu không được đào tạo phần cứng.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra cài đặt rung của mình rồi ạ, nếu vẫn không rung thì khả năng cao do motor rung bên trong bị lỗi, em cần mở máy kiểm tra thêm. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ nguyên nhân cài đặt/phần mềm, máy còn bảo hành và không có dấu hiệu vào nước/va đập: gửi TTBH kiểm tra Taptic Engine. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Cổng sạc/khay SIM bị gỉ sét, ăn mòn do từng vào nước
- **ID:** lib-a54
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Nước/hơi ẩm đọng lại lâu ngày trong cổng sạc hoặc khay SIM gây oxi hóa, ăn mòn tiếp điểm kim loại.
- **Từ khóa:** gỉ sét, ăn mòn, cổng sạc, khay sim, oxi hóa

**🔍 Chẩn đoán:** Soi đèn pin quan sát màu sắc chân tiếp điểm cổng sạc/khay SIM (gỉ thường có màu trắng/xanh lá dạng bột hoặc đóng cặn), kiểm tra chỉ báo tiếp xúc chất lỏng (LCI) trong khay SIM.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách máy có từng vào nước, để nơi ẩm ướt, hoặc dùng khi ra mồ hôi nhiều không và từ bao lâu.
2. Soi đèn pin kiểm tra tình trạng gỉ sét ở cổng sạc và khay SIM.
3. Không cắm sạc/SIM vào khi đang thấy rõ gỉ sét — có nguy cơ chập mạch.
4. Đề xuất vệ sinh chuyên sâu bằng dung dịch chuyên dụng và máy hút ẩm chân không tại xưởng kỹ thuật (không tự vệ sinh bằng vật dụng tại quầy).

**🚫 Tuyệt đối không được làm:** Không cắm sạc vào cổng đang gỉ sét rõ để "thử xem còn sạc được không"; không dùng cồn/nước rửa tay thông thường để vệ sinh gỉ sét; không cạy gỉ bằng vật kim loại sắc nhọn.

**💬 Kịch bản tư vấn:** "Dạ cổng sạc của mình đang bị oxi hóa do từng tiếp xúc nước/ẩm ạ, em cần đưa vào xưởng vệ sinh chuyên sâu, không nên tự cắm sạc lúc này vì có thể ảnh hưởng thêm đến máy."

**📦 Lưu ý TTBH:** Gỉ sét do vào nước không thuộc diện bảo hành lỗi nhà sản xuất — tư vấn dịch vụ vệ sinh/sửa chữa trả phí tại cửa hàng, không gửi TTBH.

---

### Màn hình ám vàng/ám xanh, mất True Tone sau khi ép kính
- **ID:** lib-a55
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Màn hình thay thế không chính hãng hoặc chưa cấy IC màn hình đúng chuẩn khiến mất cảm biến True Tone/hiển thị sai màu.
- **Từ khóa:** true tone, ám vàng, ám xanh, màn hình ép, mất true tone

**🔍 Chẩn đoán:** Vào Cài đặt > Màn hình & Độ sáng, kiểm tra mục True Tone còn hiển thị tùy chọn để bật/tắt không (nếu mất hẳn dòng này là dấu hiệu rõ màn hình thay thế chưa cấy đúng chip). Hỏi khách máy có từng thay màn hình ở đâu khác không.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Cài đặt > Cài đặt chung > Giới thiệu, xem có dòng cảnh báo "Không xác định được đây có phải màn hình Apple chính hãng" không.
2. So sánh màu hiển thị với một máy cùng dòng còn màn hình zin để xác nhận chênh lệch màu.
3. Giải thích cho khách nguyên nhân do màn hình thay thế trước đó không phải chính hãng hoặc thợ chưa cấy đúng IC.
4. Tư vấn phương án: chấp nhận màu hiện tại, hoặc thay lại màn hình chính hãng/zin bóc máy để khôi phục True Tone.

**🚫 Tuyệt đối không được làm:** Không cam kết "cấy lại IC là hết ám màu 100%" nếu chưa kiểm tra thực tế; không đổ lỗi hoàn toàn cho khách khi chưa xác nhận rõ lịch sử sửa chữa của máy.

**💬 Kịch bản tư vấn:** "Dạ máy mình từng thay màn hình rồi nên bị mất tính năng tự cân màu ạ, nếu muốn khôi phục đẹp như ban đầu thì cần thay lại màn hình chính hãng, em tư vấn chi tiết chi phí cho mình nhé."

**📦 Lưu ý TTBH:** Màn hình đã từng thay ngoài không phải lỗi bảo hành của Apple — không gửi TTBH cho lỗi này; tư vấn thay màn hình chính hãng trả phí tại cửa hàng nếu khách có nhu cầu.

---

### Không gửi/nhận được iMessage, tin nhắn hiện màu xanh lá thay vì xanh dương
- **ID:** lib-a56
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iMessage chưa được kích hoạt, mất kết nối mạng/Apple ID, hoặc máy nhận đang tắt iMessage/không có dữ liệu di động.
- **Từ khóa:** imessage, tin nhắn xanh lá, tin nhắn xanh dương, không gửi được tin nhắn

**🔍 Chẩn đoán:** Kiểm tra Cài đặt > Tin nhắn xem iMessage đã bật chưa, kiểm tra kết nối Wi-Fi/dữ liệu di động và trạng thái đăng nhập Apple ID.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Tin nhắn, kiểm tra công tắc iMessage đã bật (màu xanh) chưa.
2. Nếu đã bật, tắt đi rồi bật lại, chờ 1-2 phút để máy đăng ký lại số điện thoại/Apple ID với hệ thống iMessage.
3. Kiểm tra kết nối mạng ổn định (Wi-Fi hoặc dữ liệu di động), vì iMessage cần Internet để hoạt động.
4. Vào Cài đặt > [Tên người dùng] > kiểm tra đã đăng nhập đúng Apple ID chưa; đăng xuất và đăng nhập lại nếu cần.
5. Kiểm tra ngày giờ máy đã đúng tự động chưa (Cài đặt > Cài đặt chung > Ngày & Giờ > Tự động).

**🚫 Tuyệt đối không được làm:** Không đăng xuất Apple ID của khách khi chưa xác nhận khách nhớ mật khẩu để đăng nhập lại; không khẳng định lỗi này luôn là do máy người nhận khi chưa kiểm tra máy người gửi.

**💬 Kịch bản tư vấn:** "Dạ tin nhắn xanh lá là gửi qua SMS thường, còn xanh dương là iMessage qua Internet ạ. Em đã kiểm tra và kích hoạt lại iMessage cho máy mình rồi, mình thử nhắn lại xem đã lên xanh dương chưa nhé."

**📦 Lưu ý TTBH:** Đây là lỗi cấu hình phần mềm/tài khoản, không liên quan phần cứng — không cần gửi TTBH, xử lý ngay tại cửa hàng.

---

### Không khôi phục được từ bản sao lưu iCloud/máy tính khi thiết lập máy mới
- **ID:** lib-a57
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Kết nối mạng không ổn định, dung lượng iCloud không đủ so với bản sao lưu, hoặc bản sao lưu bị lỗi/không tương thích phiên bản iOS.
- **Từ khóa:** khôi phục, restore, sao lưu, icloud backup, thiết lập máy mới

**🔍 Chẩn đoán:** Xác định khôi phục qua iCloud (cần Wi-Fi) hay qua máy tính (cần cáp + Finder/iTunes), kiểm tra dung lượng bản sao lưu và mốc thời gian sao lưu gần nhất.

**🛠️ Hướng dẫn xử lý:**
1. Nếu khôi phục qua iCloud: đảm bảo máy đang kết nối Wi-Fi ổn định và cắm sạc trong suốt quá trình, không tắt màn hình khóa máy giữa chừng.
2. Kiểm tra dung lượng iCloud của khách còn đủ chứa bản sao lưu muốn khôi phục không (Cài đặt > Apple ID > iCloud).
3. Nếu khôi phục qua máy tính: kiểm tra cáp kết nối, cập nhật Finder/iTunes lên bản mới nhất, thử đổi cổng USB khác.
4. Nếu báo lỗi cụ thể, ghi lại mã lỗi để tra cứu hướng xử lý tương ứng (một số lỗi cần cập nhật iOS lên phiên bản mới hơn bản sao lưu).
5. Kiên nhẫn chờ đủ thời gian ước tính hiển thị trên máy, không rút sạc/ngắt kết nối giữa chừng vì có thể làm hỏng dữ liệu khôi phục dở dang.

**🚫 Tuyệt đối không được làm:** Không rút cáp, tắt Wi-Fi hoặc tắt nguồn máy khi đang trong quá trình khôi phục; không xóa bản sao lưu gốc trên iCloud/máy tính khi khôi phục chưa hoàn tất và chưa xác nhận thành công.

**💬 Kịch bản tư vấn:** "Dạ quá trình khôi phục dữ liệu cần thời gian và mạng ổn định ạ, mình vui lòng để máy yên và cắm sạc, em sẽ theo dõi cùng mình đến khi hoàn tất."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/tài khoản, không liên quan phần cứng — không gửi TTBH; nếu nghi ngờ bản sao lưu bị hỏng, hướng dẫn khách liên hệ Apple Support qua kênh chính thức để được hỗ trợ khôi phục dữ liệu.

---

### Bàn phím ảo gõ lag, tự sửa sai hoặc nhảy chữ liên tục
- **ID:** lib-a58
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Bộ nhớ đệm bàn phím bị lỗi, từ điển gõ tắt (Text Replacement) xung đột, hoặc máy thiếu bộ nhớ trống khiến hệ thống xử lý chậm.
- **Từ khóa:** bàn phím lag, gõ chữ lag, tự sửa sai, nhảy chữ

**🔍 Chẩn đoán:** Kiểm tra hiện tượng xảy ra ở mọi ứng dụng hay chỉ riêng 1 app cụ thể (Zalo, Facebook...), kiểm tra dung lượng trống còn lại của máy.

**🛠️ Hướng dẫn xử lý:**
1. Khởi động lại máy để làm mới bộ nhớ đệm hệ thống.
2. Vào Cài đặt > Cài đặt chung > Bàn phím, kiểm tra và tắt thử tính năng "Sửa lỗi chính tả"/"Dự đoán" nếu nghi ngờ xung đột.
3. Vào Cài đặt > Cài đặt chung > Chuyển hoặc Đặt lại iPhone > Đặt lại > Đặt lại Từ điển Bàn phím để xóa các từ gõ tắt lỗi.
4. Kiểm tra dung lượng trống của máy (Cài đặt > Cài đặt chung > Dung lượng iPhone) — máy gần đầy bộ nhớ thường gõ giật/lag.
5. Nếu chỉ xảy ra ở 1 ứng dụng cụ thể, gỡ và cài lại ứng dụng đó để loại trừ lỗi riêng của app.

**🚫 Tuyệt đối không được làm:** Không xóa toàn bộ dữ liệu máy (Erase All Content) chỉ để xử lý lỗi gõ phím khi chưa thử các bước nhẹ hơn; không tự ý xóa ứng dụng của khách mà chưa hỏi ý kiến. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ em đã khắc phục lỗi bàn phím cho mình bằng cách làm mới lại từ điển gõ và bộ nhớ đệm rồi ạ, mình thử gõ lại xem còn bị giật/nhảy chữ không nhé."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm thông thường, không cần gửi TTBH; nếu vẫn còn sau khi thử hết các bước, đề xuất khách sao lưu dữ liệu và cập nhật/cài lại iOS.

---

### Camera trước (Face ID/selfie) bị mờ do bụi bẩn hoặc trầy cảm biến TrueDepth
- **ID:** lib-a59
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Cụm cảm biến TrueDepth (camera trước) bị bám bụi/dấu vân tay, hoặc kính bảo vệ/miếng dán che khuất vùng cảm biến.
- **Từ khóa:** camera trước mờ, selfie mờ, truedepth, face id mờ

**🔍 Chẩn đoán:** Quan sát vùng Dynamic Island/tai thỏ có miếng dán cường lực che phủ không đúng khu vực khoét lỗ cảm biến; kiểm tra vệ sinh cụm camera trước bằng mắt.

**🛠️ Hướng dẫn xử lý:**
1. Dùng khăn microfiber khô lau nhẹ khu vực camera trước/cảm biến TrueDepth.
2. Kiểm tra miếng dán màn hình có che đúng vị trí khoét camera/cảm biến không, gỡ dán lại nếu cần.
3. Mở ứng dụng Camera, chuyển sang chế độ chụp trước, so sánh độ nét trước và sau khi vệ sinh.
4. Nếu vẫn mờ, kiểm tra Face ID có báo lỗi kèm theo không để xác định cụm cảm biến có vấn đề sâu hơn hay chỉ do bụi bẩn ngoài kính.

**🚫 Tuyệt đối không được làm:** Không dùng vật cứng/sắc nhọn cạy hoặc chọc vào cụm cảm biến TrueDepth; không dùng dung dịch tẩy rửa mạnh lau lên khu vực camera.

**💬 Kịch bản tư vấn:** "Dạ em đã vệ sinh camera trước cho mình rồi ạ, nếu ảnh vẫn còn mờ thì khả năng cao là cụm cảm biến bên trong bị trầy hoặc hỏng, cần kiểm tra kỹ hơn. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Vệ sinh không cải thiện, không có dấu hiệu va đập/vào nước, máy còn bảo hành: gửi TTBH kiểm tra cụm camera trước/TrueDepth. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPhone tự khởi động lại liên tục khi đang sử dụng bình thường
- **ID:** lib-a60
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Xung đột phần mềm/ứng dụng, lỗi hệ điều hành sau cập nhật, hoặc phần cứng (pin/main) không ổn định gây sập nguồn đột ngột.
- **Từ khóa:** tự khởi động lại, random reboot, tự tắt nguồn, khởi động lại liên tục

**🔍 Chẩn đoán:** Hỏi khách hiện tượng xảy ra khi dùng ứng dụng cụ thể hay ngẫu nhiên, tần suất bao nhiêu lần/ngày, có kèm nóng máy hoặc hao pin bất thường không.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra phiên bản iOS hiện tại và xem có bản cập nhật mới hơn để sửa lỗi đã biết không (Cài đặt > Cài đặt chung > Cập nhật phần mềm).
2. Kiểm tra dung lượng trống, gỡ bớt ứng dụng nặng/ít dùng nếu máy gần đầy bộ nhớ.
3. Xác định ứng dụng nào đang mở lúc máy tự khởi động lại (nếu khách nhớ được) — có thể là ứng dụng lỗi cần cập nhật/gỡ cài lại.
4. Kiểm tra tình trạng pin (Cài đặt > Pin > Tình trạng pin & Sạc) — pin chai nặng có thể gây sập nguồn đột ngột khi cần dòng điện cao (chơi game, chụp ảnh).
5. Nếu vẫn tiếp diễn sau khi cập nhật/dọn máy, cần kiểm tra phần cứng (main, pin).

**🚫 Tuyệt đối không được làm:** Không khẳng định chắc chắn là lỗi phần mềm hay phần cứng khi chưa kiểm tra tình trạng pin và log sử dụng; không xóa dữ liệu máy khi khách chưa đồng ý và chưa sao lưu.

**💬 Kịch bản tư vấn:** "Dạ hiện tượng này có thể do phần mềm hoặc pin yếu ạ, em đã kiểm tra tình trạng pin và cập nhật hệ điều hành cho mình, mình theo dõi thêm vài ngày xem còn tự khởi động lại không nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ nguyên nhân phần mềm/pin chai, hiện tượng vẫn tiếp diễn và máy còn bảo hành: gửi TTBH kiểm tra bo mạch chủ (main). Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Touch ID (iPhone SE/8 trở về trước) không nhận diện vân tay
- **ID:** lib-a61
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Cảm biến vân tay ở nút Home bị bẩn/ẩm, vân tay lưu chưa rõ nét, hoặc dây cáp cảm biến bị lỗi sau sửa chữa nút Home.
- **Từ khóa:** touch id, vân tay, không nhận vân tay, nút home

**🔍 Chẩn đoán:** Kiểm tra tay khách có bị ướt/nhiều mồ hôi/kem dưỡng khi đặt vân tay không, xác nhận máy có từng thay nút Home/màn hình gần đây không (Touch ID gắn liền với IC bảo mật của từng máy, thay nút Home không đúng chuẩn sẽ mất Touch ID vĩnh viễn).

**🛠️ Hướng dẫn xử lý:**
1. Lau khô, sạch ngón tay và mặt cảm biến nút Home trước khi thử lại.
2. Vào Cài đặt > Touch ID & Mã khóa, xóa vân tay cũ và đặt lại vân tay mới, đặt nhiều góc ngón tay khi quét.
3. Khởi động lại máy để làm mới cảm biến.
4. Hỏi khách máy có từng sửa/thay nút Home hoặc màn hình ở nơi khác gần đây không.
5. Nếu chưa từng sửa chữa gì mà vẫn không nhận: khả năng cao lỗi cảm biến/dây cáp bên trong.

**🚫 Tuyệt đối không được làm:** Không tự ý thay hoặc hoán đổi nút Home giữa 2 máy khác nhau — Touch ID không thể hoạt động lại nếu đổi nút Home khác máy do liên kết phần cứng bảo mật; không cam kết khôi phục Touch ID nếu máy đã từng thay nút Home không chính hãng.

**💬 Kịch bản tư vấn:** "Dạ Touch ID được mã hóa riêng cho từng máy nên nếu từng thay nút Home ở nơi khác thì sẽ không dùng lại được đâu ạ, mình có thể dùng mật khẩu thường thay thế hoặc thay lại đúng nút Home chính hãng của máy. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Máy chưa từng sửa chữa nút Home/màn hình, còn bảo hành: gửi TTBH kiểm tra cảm biến Touch ID. Máy từng thay nút Home không chính hãng: không thể khôi phục Touch ID, tư vấn khách chuyển sang dùng mật khẩu. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Cảnh báo "Không thể xác minh phụ kiện này/Pin không xác định" sau khi thay pin/màn hình
- **ID:** lib-a62
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Pin hoặc màn hình thay thế không phải chính hãng Apple, hoặc chính hãng nhưng chưa được cấy/ghép nối IC đúng chuẩn qua phần mềm hiệu chỉnh của Apple.
- **Từ khóa:** không xác minh phụ kiện, pin không xác định, linh kiện không chính hãng, unable to verify

**🔍 Chẩn đoán:** Kiểm tra Cài đặt > Pin (hoặc Cài đặt > Màn hình & Độ sáng) xem có dòng cảnh báo màu vàng cam không; hỏi khách linh kiện được thay ở đâu, có phải chính hãng không.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ cho khách đây là cơ chế cảnh báo bảo mật của Apple, không phải máy bị lỗi hay hư hỏng — máy vẫn dùng bình thường.
2. Thông báo các tính năng có thể bị ảnh hưởng: mất Tình trạng pin chính xác (%), mất True Tone, hoặc một số cảnh báo trên màn hình khóa.
3. Với linh kiện chính hãng nhưng thay ngoài: tư vấn khách có thể mang máy đến nơi có thiết bị hiệu chỉnh (calibration) chính hãng để cấy lại, nếu cửa hàng có hỗ trợ dịch vụ này.
4. Với linh kiện không chính hãng: tư vấn khách cân nhắc thay lại linh kiện chính hãng nếu muốn khôi phục đầy đủ tính năng và độ an toàn.

**🚫 Tuyệt đối không được làm:** Không khẳng định cảnh báo này có thể "xóa vĩnh viễn bằng phần mềm bên thứ 3"; không nói cảnh báo này đồng nghĩa máy sắp hỏng để gây hoang mang không cần thiết cho khách.

**💬 Kịch bản tư vấn:** "Dạ đây là cảnh báo bảo mật vì linh kiện thay thế chưa được hệ thống Apple xác minh chính hãng, máy vẫn dùng được bình thường ạ, chỉ mất một số tính năng đo lường/tự động thôi."

**📦 Lưu ý TTBH:** Máy đã can thiệp linh kiện ngoài sẽ không đủ điều kiện bảo hành chính hãng cho phần đó — không gửi TTBH; tư vấn dịch vụ thay lại linh kiện chính hãng tại cửa hàng nếu khách có nhu cầu.

---

### Mất tiếng micro khi gọi FaceTime/Zalo dù loa ngoài vẫn nghe nhạc bình thường
- **ID:** lib-a63
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Ứng dụng chưa được cấp quyền truy cập Microphone, lỗ micro bị bít bụi/nước, hoặc xung đột phần mềm khi gọi qua ứng dụng bên thứ 3.
- **Từ khóa:** mất tiếng micro, facetime không nghe, mic không hoạt động, gọi video không tiếng

**🔍 Chẩn đoán:** Xác định lỗi xảy ra khi gọi điện thoại thường hay chỉ riêng ứng dụng gọi video (FaceTime/Zalo/Messenger); kiểm tra quyền Microphone của ứng dụng đó.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > [Tên ứng dụng, ví dụ Zalo], kiểm tra quyền Microphone đã được bật chưa.
2. Thử ghi âm giọng nói bằng ứng dụng Ghi âm giọng nói (Voice Memos) để kiểm tra micro chính có hoạt động không.
3. Nếu micro hoạt động ở ứng dụng khác nhưng không ở app gọi video cụ thể: gỡ và cài lại ứng dụng đó.
4. Soi đèn pin kiểm tra các lỗ micro (cạnh dưới máy, gần camera sau) có bị bít bụi bẩn không.
5. Kiểm tra ốp lưng/miếng dán có che lỗ micro không.

**🚫 Tuyệt đối không được làm:** Không tự ý dùng vật nhọn chọc vào lỗ micro để "thông"; không cấp quyền Microphone cho ứng dụng lạ không rõ nguồn gốc khi hỗ trợ khách kiểm tra.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra và cấp lại quyền micro cho ứng dụng của mình rồi ạ, mình thử gọi lại xem đối phương đã nghe được tiếng chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Nếu micro chính (ghi âm bằng Voice Memos) cũng không hoạt động ở mọi ứng dụng, không do quyền/phần mềm: gửi TTBH kiểm tra cụm micro phần cứng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Không cập nhật được iOS qua OTA, báo thiếu dung lượng hoặc tải xuống bị treo
- **ID:** lib-a64
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Máy không đủ dung lượng trống tạm thời cho gói cập nhật, kết nối mạng không ổn định, hoặc máy chủ Apple đang quá tải vào thời điểm phát hành bản mới.
- **Từ khóa:** cập nhật ios, ota, thiếu dung lượng, tải cập nhật treo

**🔍 Chẩn đoán:** Kiểm tra dung lượng trống hiện tại của máy và dung lượng bản cập nhật yêu cầu; kiểm tra mạng Wi-Fi đang dùng có ổn định không.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Cài đặt chung > Dung lượng iPhone, kiểm tra dung lượng trống — cần trống nhiều hơn dung lượng bản cập nhật yêu cầu.
2. Nếu thiếu dung lượng: gỡ tạm vài ứng dụng ít dùng hoặc video/ảnh nặng (đã sao lưu) để giải phóng chỗ trống, cài lại sau khi cập nhật xong.
3. Đảm bảo máy kết nối Wi-Fi ổn định (không dùng dữ liệu di động cho bản cập nhật lớn) và cắm sạc trong suốt quá trình.
4. Nếu tải bị treo: vào Cài đặt > Cài đặt chung > Cập nhật phần mềm, xóa bản tải dở rồi tải lại.
5. Nếu vẫn lỗi, thử cập nhật qua máy tính bằng Finder/iTunes thay vì OTA.

**🚫 Tuyệt đối không được làm:** Không rút sạc hoặc tắt máy khi thanh tiến trình cập nhật đang chạy dở; không xóa dữ liệu quan trọng của khách mà chưa xác nhận đã sao lưu.

**💬 Kịch bản tư vấn:** "Dạ máy mình cần thêm dung lượng trống để tải bản cập nhật ạ, em hỗ trợ dọn bớt và cập nhật lại cho mình, dữ liệu quan trọng mình yên tâm không bị mất."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/dung lượng thông thường, không cần gửi TTBH.

---

### Định vị GPS sai vị trí hoặc la bàn chỉ sai hướng
- **ID:** lib-a65
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Nhiễu từ trường do ốp lưng có nam châm/kim loại, chưa hiệu chuẩn la bàn, hoặc tín hiệu GPS yếu do ở trong nhà/tòa nhà cao tầng.
- **Từ khóa:** gps sai, định vị sai, la bàn sai hướng, compass

**🔍 Chẩn đoán:** Kiểm tra khách đang ở trong nhà/hầm hay ngoài trời thoáng khi gặp lỗi định vị; kiểm tra ốp lưng/phụ kiện có gắn nam châm (ví, MagSafe...) không.

**🛠️ Hướng dẫn xử lý:**
1. Ra khu vực thoáng, ngoài trời để có tín hiệu GPS/vệ tinh tốt hơn, tránh nhà cao tầng, hầm, gần thiết bị điện từ mạnh.
2. Tháo thử ốp lưng, ví đựng thẻ từ hoặc phụ kiện có nam châm rồi kiểm tra lại la bàn.
3. Mở ứng dụng La bàn, thực hiện thao tác hiệu chuẩn bằng cách xoay máy theo hình số 8 khi có yêu cầu trên màn hình.
4. Kiểm tra Cài đặt > Quyền riêng tư & Bảo mật > Dịch vụ định vị đã bật cho ứng dụng Bản đồ/La bàn chưa.
5. Khởi động lại máy nếu đã thử các bước trên mà vẫn sai lệch.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy lỗi phần cứng ngay khi khách đang dùng ốp có nam châm hoặc đang ở khu vực tín hiệu yếu; không tắt vĩnh viễn Dịch vụ định vị của khách mà không hỏi ý kiến.

**💬 Kịch bản tư vấn:** "Dạ em đã hướng dẫn mình hiệu chuẩn lại la bàn và kiểm tra phụ kiện gây nhiễu rồi ạ, mình thử lại ở khu vực thoáng xem định vị đã chính xác chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ nguyên nhân môi trường/phụ kiện nhiễu từ mà vẫn sai lệch liên tục: gửi TTBH kiểm tra cảm biến la bàn/GPS. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Không thanh toán được bằng Apple Pay dù đã thêm thẻ (chạm NFC không phản hồi)
- **ID:** lib-a66
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Antenna NFC bị lỗi/che khuất bởi ốp lưng dày, máy POS không hỗ trợ đúng chuẩn, hoặc chưa đặt đúng thẻ mặc định/xác thực Face ID-Touch ID khi thanh toán.
- **Từ khóa:** apple pay, thanh toán không chạm, nfc không hoạt động, chạm thanh toán

**🔍 Chẩn đoán:** Xác nhận máy POS của cửa hàng khác có hỗ trợ thanh toán không chạm (contactless) không; kiểm tra khách có đang dùng ốp lưng dày/có tấm chắn kim loại không.

**🛠️ Hướng dẫn xử lý:**
1. Tháo ốp lưng, thử chạm lại khu vực gần camera sau (vị trí ăng-ten NFC) vào máy POS.
2. Xác nhận đã bấm đúp nút nguồn (hoặc nút Home với máy có Touch ID) để mở màn hình thanh toán Apple Pay trước khi chạm, không chỉ đơn thuần mở Ví.
3. Xác thực bằng Face ID/Touch ID khi có yêu cầu, giữ máy chạm ổn định 1-2 giây, không đưa quá xa hoặc quá gần cảm biến POS.
4. Kiểm tra thẻ trong Ví (Wallet) chưa hết hạn/còn hoạt động qua ứng dụng ngân hàng.
5. Thử tại một máy POS khác để loại trừ do đầu đọc thẻ tại điểm đó.

**🚫 Tuyệt đối không được làm:** Không yêu cầu khách cung cấp thông tin thẻ, mã OTP ngân hàng qua điện thoại/tin nhắn để "hỗ trợ kiểm tra"; không tự ý thao tác trên ứng dụng ngân hàng của khách.

**💬 Kịch bản tư vấn:** "Dạ mình thử tháo ốp và mở đúng màn hình thanh toán Apple Pay trước khi chạm nhé, đa số trường hợp là do ốp dày che ăng-ten hoặc chưa mở đúng màn hình thanh toán thôi ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ ốp/quy trình thao tác mà vẫn không chạm được ở nhiều máy POS khác nhau: gửi TTBH kiểm tra ăng-ten NFC. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Khung viền/khung máy bị móp cong do rơi, nắp lưng/màn hình lắp không khít
- **ID:** lib-a67
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Va đập mạnh làm biến dạng khung nhôm/thép bên trong, ảnh hưởng độ kín khít và khả năng chống nước của máy.
- **Từ khóa:** móp khung, cong khung, rơi vỡ, lắp không khít, khung viền

**🔍 Chẩn đoán:** Quan sát bằng mắt vị trí móp, kiểm tra độ hở giữa màn hình/nắp lưng với khung viền, hỏi khách thời điểm và độ cao rơi máy.

**🛠️ Hướng dẫn xử lý:**
1. Quan sát và chụp ảnh lại vị trí móp cong, mức độ hở giữa các khe ghép để lưu hồ sơ tình trạng máy trước khi sửa.
2. Thông báo ngay cho khách: khung đã móp gần như chắc chắn làm mất khả năng chống nước/bụi nguyên bản của máy dù có ép khít lại.
3. Kiểm tra các chức năng khác có bị ảnh hưởng theo không (nút bấm gần khu vực móp có bị kẹt không, màn hình có xuất hiện ám/sọc không).
4. Tư vấn phương án: nắn/ép lại khung (thẩm mỹ tạm thời, không đảm bảo phục hồi 100% và không phục hồi chống nước) hoặc thay khung mới (chi phí cao hơn nhưng đảm bảo hơn).

**🚫 Tuyệt đối không được làm:** Không cam kết ép/nắn khung sẽ khôi phục 100% khả năng chống nước như máy mới; không dùng lực mạnh cố nắn thẳng khung khi máy còn gắn màn hình/pin bên trong nếu chưa tháo đúng quy trình.

**💬 Kịch bản tư vấn:** "Dạ khung máy mình bị móp do va đập rồi ạ, em có thể hỗ trợ ép/nắn lại cho khít hơn nhưng sẽ không đảm bảo chống nước như ban đầu, mình cân nhắc phương án thay khung nếu muốn chắc chắn hơn nhé."

**📦 Lưu ý TTBH:** Móp méo do rơi/va đập là lỗi ngoại lực, không thuộc diện bảo hành — không gửi TTBH; tư vấn dịch vụ sửa chữa trả phí tại cửa hàng.

---

### Bàn phím MacBook dính phím, gõ nhảy hoặc lặp ký tự sau khi đổ nước/cà phê
- **ID:** lib-a68
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Chất lỏng (nước, cà phê, trà sữa...) đổ vào bàn phím làm dính cơ chế phím bấm hoặc gây chập mạch tạm thời.
- **Từ khóa:** bàn phím dính, đổ nước, đổ cà phê, nhảy phím, macbook

**🔍 Chẩn đoán:** Hỏi khách thời điểm đổ chất lỏng, loại chất lỏng (nước lọc ít rủi ro hơn nước ngọt/cà phê có đường dễ dính), và máy đã tắt nguồn ngay hay vẫn dùng tiếp sau khi đổ.

**🛠️ Hướng dẫn xử lý:**
1. Nếu khách vừa đổ chất lỏng, hướng dẫn tắt nguồn máy ngay lập tức, không gõ thử để kiểm tra.
2. Dựng máy hình chữ V ngược (như mái nhà) để chất lỏng chảy ra ngoài, không lật ngửa lại.
3. Không sấy nóng trực tiếp, để máy khô tự nhiên tối thiểu 24-48 giờ ở nơi thoáng trước khi bật lại.
4. Nếu máy đã bật lại và bị dính/nhảy phím, ghi nhận các phím cụ thể bị ảnh hưởng để báo kỹ thuật kiểm tra.
5. Với chất lỏng có đường (cà phê, nước ngọt): luôn cần vệ sinh sâu vì đường sẽ kết tinh gây dính về sau dù hiện tại có vẻ bình thường.

**🚫 Tuyệt đối không được làm:** Không dùng máy sấy tóc/nhiệt cao sấy trực tiếp; không cố gõ liên tục để "thử xem còn dính không" khi máy vừa bị đổ chất lỏng; không cắm sạc khi máy còn ẩm.

**💬 Kịch bản tư vấn:** "Dạ trường hợp đổ chất lỏng vào bàn phím cần vệ sinh sâu bên trong để tránh dính/ăn mòn về sau ạ, em sẽ kiểm tra và báo lại tình trạng cụ thể cho mình."

**📦 Lưu ý TTBH:** Đổ chất lỏng là lỗi ngoại lực, không thuộc diện bảo hành — tư vấn dịch vụ vệ sinh/sửa chữa trả phí tại cửa hàng, không gửi TTBH.

---

### Loa MacBook rè hoặc mất tiếng một bên
- **ID:** lib-a69
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Loa bị lỗi phần cứng, hoặc cài đặt âm thanh/cân bằng loa (balance) bị lệch.
- **Từ khóa:** loa rè, mất tiếng, loa macbook, âm thanh lệch

**🔍 Chẩn đoán:** Kiểm tra Cài đặt Hệ thống > Âm thanh > Đầu ra, xem thanh cân bằng (Balance) có bị lệch hẳn về 1 bên không; thử phát nhạc/video để xác nhận bên nào bị rè/mất tiếng.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt Hệ thống > Âm thanh > Đầu ra, kiểm tra thanh trượt Cân bằng đang ở giữa hay lệch.
2. Kiểm tra không có thiết bị Bluetooth/AirPlay nào đang kết nối gây chuyển hướng âm thanh nhầm.
3. Khởi động lại máy để làm mới driver âm thanh.
4. Vào Launchpad > Other > Audio MIDI Setup, kiểm tra cấu hình thiết bị âm thanh mặc định có đúng loa trong máy không.
5. Nếu đã kiểm tra hết cài đặt mà vẫn rè/mất tiếng 1 bên, khả năng lỗi phần cứng loa.

**🚫 Tuyệt đối không được làm:** Không khẳng định hỏng loa ngay khi chưa kiểm tra thanh cân bằng âm thanh; không tháo máy kiểm tra loa nếu không được đào tạo phần cứng.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra cài đặt âm thanh của máy mình rồi ạ, nếu vẫn còn rè/mất tiếng một bên thì khả năng cao là lỗi loa vật lý, em cần kiểm tra sâu hơn. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ nguyên nhân cài đặt, máy còn bảo hành và không có dấu hiệu vào nước/va đập: gửi TTBH kiểm tra cụm loa. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Webcam MacBook không hoạt động hoặc hình ảnh mờ/nhiễu xanh
- **ID:** lib-a70
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Ứng dụng chưa được cấp quyền Camera, xung đột phần mềm gọi video, hoặc cảm biến camera bị lỗi/bám bụi.
- **Từ khóa:** webcam lỗi, camera mac không hoạt động, hình mờ, facetime camera

**🔍 Chẩn đoán:** Kiểm tra đèn báo camera (đèn xanh cạnh webcam) có sáng khi mở ứng dụng gọi video không; xác định lỗi xảy ra ở mọi ứng dụng hay chỉ riêng 1 app.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt Hệ thống > Quyền riêng tư & Bảo mật > Camera, kiểm tra ứng dụng đang dùng đã được cấp quyền chưa.
2. Mở ứng dụng Photo Booth có sẵn trên máy để kiểm tra camera hoạt động độc lập với app khác không.
3. Đóng hoàn toàn các ứng dụng khác có thể đang chiếm quyền dùng camera (chỉ 1 ứng dụng dùng được camera tại một thời điểm).
4. Lau nhẹ vùng camera bằng khăn microfiber khô nếu hình ảnh bị mờ/bụi bẩn.
5. Khởi động lại máy để làm mới driver camera.

**🚫 Tuyệt đối không được làm:** Không cấp quyền Camera cho ứng dụng lạ không rõ nguồn gốc; không tháo/cạy viền màn hình để kiểm tra camera nếu không được đào tạo phần cứng.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra quyền camera và thử qua Photo Booth cho mình rồi ạ, nếu vẫn còn lỗi thì khả năng cao do phần cứng camera, em cần kiểm tra thêm. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ quyền/phần mềm mà camera vẫn không hoạt động hoặc mờ nặng, máy còn bảo hành: gửi TTBH kiểm tra cụm camera. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Micro MacBook không thu được âm thanh khi gọi Zoom/FaceTime/Teams
- **ID:** lib-a71
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Ứng dụng chưa được cấp quyền Microphone, sai thiết bị micro mặc định trong cài đặt, hoặc lỗ micro bị bụi bẩn che khuất.
- **Từ khóa:** mất tiếng micro mac, micro không hoạt động, zoom không nghe, teams

**🔍 Chẩn đoán:** Kiểm tra Cài đặt Hệ thống > Quyền riêng tư & Bảo mật > Microphone đã cấp quyền cho ứng dụng đang dùng chưa; xác định lỗi ở 1 ứng dụng hay toàn bộ.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt Hệ thống > Âm thanh > Đầu vào, kiểm tra đã chọn đúng "Microphone" tích hợp (không phải micro ngoài không cắm hoặc tai nghe Bluetooth chưa kết nối) chưa.
2. Cấp quyền Microphone cho ứng dụng gọi video trong Cài đặt Hệ thống > Quyền riêng tư & Bảo mật > Microphone.
3. Test thử bằng ứng dụng Voice Memos (Ghi âm giọng nói) có sẵn để xác nhận micro phần cứng còn hoạt động.
4. Gỡ và cài lại ứng dụng gọi video nếu chỉ lỗi riêng ứng dụng đó.
5. Kiểm tra lỗ micro (thường ở cạnh trên bàn phím hoặc gần loa) có bị bụi/vật che khuất không.

**🚫 Tuyệt đối không được làm:** Không tự ý chọc vật vào lỗ micro để "thông"; không cấp quyền Microphone cho ứng dụng lạ không rõ nguồn gốc.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra và cấp lại quyền micro, chọn đúng thiết bị đầu vào cho máy mình rồi ạ, mình thử gọi lại xem đối phương nghe được chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Micro không hoạt động ở cả Voice Memos (test độc lập), đã loại trừ quyền/cài đặt, máy còn bảo hành: gửi TTBH kiểm tra cụm micro. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### MacBook không kết nối được Wi-Fi hoặc mạng chập chờn liên tục
- **ID:** lib-a72
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Xung đột cấu hình mạng, vị trí router yếu sóng, hoặc lỗi driver Wi-Fi sau cập nhật macOS.
- **Từ khóa:** wifi chập chờn, mất kết nối mạng, macbook không vào wifi

**🔍 Chẩn đoán:** Kiểm tra các thiết bị khác cùng mạng Wi-Fi đó có bị chập chờn không (loại trừ do router), và xem biểu tượng Wi-Fi trên máy có hiện dấu chấm than không.

**🛠️ Hướng dẫn xử lý:**
1. Tắt Wi-Fi rồi bật lại trên máy, thử quên mạng (Forget This Network) và kết nối lại từ đầu.
2. Khởi động lại router/modem nếu các thiết bị khác cũng bị chập chờn.
3. Vào Cài đặt Hệ thống > Wi-Fi > chi tiết (i), kiểm tra địa chỉ IP có nhận được không (DHCP lease failed là dấu hiệu lỗi xin IP).
4. Đặt lại cài đặt mạng: xóa và tạo lại vị trí mạng mới trong Cài đặt Hệ thống > Mạng.
5. Kiểm tra bản cập nhật macOS mới nhất — Apple thường vá lỗi Wi-Fi qua các bản cập nhật.

**🚫 Tuyệt đối không được làm:** Không khẳng định lỗi phần cứng Wi-Fi khi chưa loại trừ nguyên nhân từ router/mạng; không thay đổi cấu hình mạng công ty/khách sạn khi chưa được phép.

**💬 Kịch bản tư vấn:** "Dạ em đã thử kết nối lại mạng và kiểm tra cấu hình cho máy mình rồi ạ, mình thử dùng thêm ở mạng khác xem có ổn định hơn không nhé để mình xác định rõ nguyên nhân. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Wifi chập chờn ở nhiều mạng khác nhau, đã loại trừ phần mềm/cấu hình, máy còn bảo hành: gửi TTBH kiểm tra card Wi-Fi/anten. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Mac báo "Đĩa khởi động gần đầy" dù dữ liệu người dùng không nhiều
- **ID:** lib-a73
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Bộ nhớ cache hệ thống, file tạm, hoặc dữ liệu "Khác" (ảnh iCloud, thư mục ẩn) chiếm dung lượng lớn dù file người dùng thấy được không nhiều.
- **Từ khóa:** đĩa khởi động đầy, hết dung lượng mac, storage almost full

**🔍 Chẩn đoán:** Vào Apple Menu > Giới thiệu về máy Mac này > Lưu trữ, xem biểu đồ phân loại dung lượng đang chiếm nhiều nhất ở mục nào (Ứng dụng, Tài liệu, Hệ thống, Khác...).

**🛠️ Hướng dẫn xử lý:**
1. Xem chi tiết biểu đồ Lưu trữ để biết mục nào (Hệ thống/Khác/iCloud) đang chiếm dung lượng bất thường.
2. Dọn thùng rác (Trash) — file xóa vẫn chiếm dung lượng cho đến khi dọn sạch thùng rác.
3. Kiểm tra và dọn bớt ảnh/video trong thư viện Photos nếu đang lưu trữ toàn bộ nội dung gốc trên máy thay vì tối ưu iCloud.
4. Sử dụng gợi ý tối ưu hóa lưu trữ có sẵn của macOS (mục "Đề xuất" trong màn hình Lưu trữ) như dọn tự động file tải về cũ.
5. Khởi động lại máy sau khi dọn dẹp để hệ thống cập nhật lại dung lượng hiển thị chính xác.

**🚫 Tuyệt đối không được làm:** Không xóa các thư mục hệ thống ẩn (Library, System) mà không rõ tác dụng; không xóa dữ liệu người dùng khi chưa xác nhận đã sao lưu.

**💬 Kịch bản tư vấn:** "Dạ máy mình báo đầy do một số dữ liệu hệ thống/ảnh chiếm dung lượng chứ không phải hỏng ổ cứng ạ, em hỗ trợ dọn bớt giúp mình nhé."

**📦 Lưu ý TTBH:** Đây là vấn đề dung lượng lưu trữ thông thường, không cần gửi TTBH.

---

### Time Machine sao lưu lỗi hoặc không nhận diện ổ đĩa sao lưu
- **ID:** lib-a74
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Ổ đĩa sao lưu bị ngắt kết nối/lỗi định dạng, cấu hình Time Machine bị lỗi, hoặc ổ đĩa mạng (NAS) mất kết nối.
- **Từ khóa:** time machine lỗi, sao lưu không hoạt động, ổ đĩa sao lưu

**🔍 Chẩn đoán:** Xác định ổ sao lưu là ổ cứng ngoài cắm trực tiếp hay ổ mạng (NAS/Time Capsule); kiểm tra ổ đĩa còn được máy nhận diện trong Finder không.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra cáp/kết nối ổ cứng ngoài, thử cổng USB khác hoặc cáp khác.
2. Vào Cài đặt Hệ thống > Chung > Time Machine, kiểm tra đã chọn đúng ổ đĩa sao lưu chưa.
3. Nếu là ổ mạng, kiểm tra máy và ổ NAS có cùng mạng Wi-Fi/LAN không, thử kết nối lại thủ công qua Finder > Go > Connect to Server.
4. Kiểm tra định dạng ổ đĩa có tương thích (Mac OS Extended hoặc APFS) không — ổ định dạng cho Windows (NTFS) sẽ không dùng được cho Time Machine.
5. Nếu báo lỗi bản sao lưu bị hỏng, có thể cần bắt đầu sao lưu mới (mất lịch sử sao lưu cũ nhưng đảm bảo sao lưu tiếp tục hoạt động).

**🚫 Tuyệt đối không được làm:** Không định dạng lại (format/xóa) ổ đĩa sao lưu khi chưa xác nhận với khách là được phép, vì sẽ mất toàn bộ lịch sử sao lưu cũ; không rút ổ đĩa giữa lúc đang sao lưu.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra kết nối và cấu hình Time Machine cho máy mình rồi ạ, nếu ổ sao lưu cũ có vấn đề thì mình cân nhắc dùng ổ mới để đảm bảo dữ liệu được sao lưu an toàn."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/ổ đĩa ngoài, không thuộc diện bảo hành máy Mac — không gửi TTBH.

---

### Touch ID trên MacBook không nhận diện vân tay
- **ID:** lib-a75
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Cảm biến Touch ID bị bẩn/ẩm, vân tay lưu chưa rõ nét, hoặc lỗi phần mềm bảo mật (Secure Enclave) cần khởi động lại.
- **Từ khóa:** touch id mac không nhận, vân tay macbook, touch id lỗi

**🔍 Chẩn đoán:** Kiểm tra tay khách có ướt/nhiều kem dưỡng khi đặt vân tay không; xác định máy có từng sửa chữa bàn phím/Touch ID gần đây không.

**🛠️ Hướng dẫn xử lý:**
1. Lau khô, sạch ngón tay và mặt cảm biến Touch ID trước khi thử lại.
2. Vào Cài đặt Hệ thống > Touch ID & Mật khẩu, xóa vân tay cũ và đặt lại vân tay mới với nhiều góc ngón tay.
3. Khởi động lại máy để làm mới Secure Enclave.
4. Hỏi khách máy có từng sửa/thay bàn phím (nơi tích hợp Touch ID) ở nơi khác không.
5. Nếu chưa từng sửa chữa mà vẫn không nhận: khả năng lỗi cảm biến/phần cứng.

**🚫 Tuyệt đối không được làm:** Không tự ý thay bàn phím tích hợp Touch ID giữa 2 máy khác nhau — tương tự iPhone, Touch ID gắn với Secure Enclave riêng của từng máy.

**💬 Kịch bản tư vấn:** "Dạ em đã đặt lại vân tay và khởi động lại máy cho mình rồi ạ, mình thử lại xem đã nhận diện được chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Máy chưa từng sửa chữa bàn phím/Touch ID, còn bảo hành: gửi TTBH kiểm tra cảm biến. Máy từng thay bàn phím không chính hãng: khó khôi phục, tư vấn dùng mật khẩu thay thế. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### MacBook cắm sạc nhưng không tăng phần trăm pin (đèn cáp vẫn sáng)
- **ID:** lib-a76
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Cáp/củ sạc lỗi, cổng sạc bám bụi/hỏng, hoặc IC quản lý sạc (SMC) gặp lỗi tạm thời.
- **Từ khóa:** không sạc được macbook, cắm sạc không lên pin, sạc macbook lỗi

**⏱️ Kiểm tra nhanh 30 giây:**
- Hỏi khách: MacBook sạc không vào hoàn toàn, sạc chập chờn, hay sạc tới 80% rồi dừng? Máy có rơi, vào nước, hay dùng củ sạc không phải của Apple không?
- Nhìn củ sạc và cáp: MagSafe hay USB-C, đèn MagSafe có sáng không, đầu cáp có cháy / cong không? Củ sạc bao nhiêu W — MacBook Pro cần củ sạc đủ công suất, củ yếu sẽ sạc rất chậm hoặc không vào.
- Vào biểu tượng pin trên thanh menu: máy báo "Đang sạc", "Không sạc", hay "Nguồn điện: Bộ sạc"?

**🛠️ Các bước làm:**
Bước 1 — Loại trừ củ sạc, cáp và ổ cắm trước
1. Đổi sang củ sạc và cáp tốt của shop, đúng công suất cho dòng máy đó (MacBook Air dùng củ nhỏ hơn MacBook Pro 14 / 16 inch), cắm vào ổ điện khác.
2. Thử từng cổng USB-C trên máy (nếu máy dùng USB-C): cổng này không vào thì thử cổng khác — 1 cổng lỗi không có nghĩa cả máy lỗi sạc.
3. Nếu máy dùng MagSafe: lau nhẹ đầu MagSafe và cổng trên máy bằng khăn khô, cắm lại cho tới khi nghe tiếng "tách" và đèn sáng. Thử sạc bằng USB-C (nếu máy hỗ trợ) để loại trừ riêng cổng MagSafe.
4. Cắm sạc để yên 15 phút, xem % pin có tăng không. Nếu máy báo "Sạc đã tạm dừng" hoặc dừng ở 80%: đây có thể là Sạc pin tối ưu (Optimized Battery Charging) của macOS, không phải lỗi — vào Cài đặt hệ thống > Pin, xem có đang bật tối ưu không, tắt tạm để test rồi bật lại cho khách.
Bước 2 — Kiểm tra pin và phần mềm trong máy
1. Vào Cài đặt hệ thống > Pin, xem Tình trạng pin: "Bình thường", "Cần bảo trì", hay "Cần thay thế". Nếu báo cần bảo trì / thay thế thì chuyển sang mục gửi hãng.
2. Vào Cài đặt hệ thống > Cài đặt chung > Cập nhật phần mềm, cập nhật macOS nếu có bản mới.
3. Khởi động lại máy 1 lần rồi cắm sạc lại. Với Mac Apple silicon không có tổ hợp phím reset SMC như máy Intel cũ — đừng hướng dẫn khách bấm tổ hợp phím SMC, chỉ khởi động lại máy.
4. Kiểm tra app nào đang ngốn pin / CPU: mở Activity Monitor, xem app nào dùng CPU cao bất thường, tắt app đó rồi test sạc lại.
Bước 3 — Kiểm tra dấu hiệu vào nước và cổng sạc
1. Soi đèn vào cổng USB-C / MagSafe: có bụi, xơ vải, chân tiếp xúc cong / cháy không? Vệ sinh nhẹ bằng khăn khô, không dùng vật kim loại chọc vào cổng.
2. Hỏi khách máy có từng vào nước không. Nếu nghi vào nước: dừng sạc thử, chuyển sang mục gửi hãng ngay, không cắm sạc thêm.

**🔁 Nếu vẫn lỗi:**
1. Đã đổi củ sạc / cáp tốt đủ công suất, thử hết các cổng, khởi động lại mà pin vẫn không tăng, hoặc máy chỉ chạy khi cắm sạc và rút ra là tắt ngay: ghi rõ đã thử củ sạc nào, cổng nào, và % pin lúc test.
2. Máy sạc được nhưng % pin không tăng hoặc tụt khi đang sạc: ghi rõ hiện tượng, đừng kết luận pin hỏng khi chưa kiểm tra tình trạng pin ở Bước 2.

**📦 Dừng và gửi hãng:**
- Cổng sạc lỏng / cong / cháy, máy có mùi khét, pin phồng làm kênh trackpad / nắp máy, máy từng vào nước, hoặc cả sạc MagSafe và USB-C đều không vào.
- Tình trạng pin báo "Cần bảo trì" / "Cần thay thế" kèm theo sạc không vào.
- Trước khi gửi: kiểm tra bảo hành / AppleCare+, ghi số seri, ghi rõ đã test bằng củ sạc / cáp nào và kết quả từng cổng, nhắc khách sao lưu dữ liệu, chạy Phone Doctor Biz trước khi lập phiếu nếu có thiết bị iPhone / iPad đi kèm — với MacBook thì ghi rõ tình trạng lúc nhận và ảnh chụp cổng sạc. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

**🚫 Không được làm:**
- Không dùng vật kim loại chọc vào cổng sạc, không xịt chất lỏng vệ sinh vào cổng.
- Không hứa "thay pin là hết" khi chưa loại trừ củ sạc, cáp và cổng — sạc không vào có nhiều nguyên nhân ngoài pin.
- Không hướng dẫn reset SMC trên Mac Apple silicon — máy Apple silicon không có thao tác này.
- Không vừa sạc vừa test tiếp khi máy nóng bất thường hoặc có mùi khét — rút sạc ngay.

**💬 Câu nói với khách:** "MacBook không sạc em test củ sạc và cáp trước ạ, vì nhiều ca lỗi ở củ sạc không đủ công suất hoặc một cổng USB-C bị lỗi, không phải ở máy. Em thử từng cổng bằng củ sạc tốt của shop, kiểm tra tình trạng pin trong máy, nếu đã đổi đủ phụ kiện mà vẫn không vào thì em gửi hãng kiểm tra phần cứng chứ không tự tháo máy tại shop ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

---

### Ứng dụng trên Mac bị treo, hiện "Không phản hồi" (Not Responding) liên tục
- **ID:** lib-a77
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Ứng dụng gặp xung đột bộ nhớ, phiên bản ứng dụng lỗi thời không tương thích macOS, hoặc file dữ liệu ứng dụng bị hỏng.
- **Từ khóa:** ứng dụng treo mac, not responding, app đơ macbook

**🔍 Chẩn đoán:** Xác định 1 ứng dụng cụ thể hay nhiều ứng dụng đều bị treo; kiểm tra ứng dụng đã cập nhật phiên bản mới nhất chưa.

**🛠️ Hướng dẫn xử lý:**
1. Nhấn Cmd+Option+Esc để mở Buộc thoát ứng dụng (Force Quit), chọn ứng dụng đang treo và thoát.
2. Mở lại ứng dụng, kiểm tra và cập nhật lên phiên bản mới nhất qua App Store hoặc trang chủ nhà phát triển.
3. Nếu treo liên tục, gỡ cài đặt và cài lại ứng dụng đó.
4. Kiểm tra dung lượng ổ đĩa còn trống và bộ nhớ RAM đang sử dụng qua Activity Monitor (Giám sát hoạt động).
5. Khởi động lại máy để làm mới toàn bộ tiến trình hệ thống.

**🚫 Tuyệt đối không được làm:** Không ép tắt nguồn bằng cách giữ nút nguồn khi ứng dụng chỉ đơn thuần treo (ưu tiên Force Quit trước) để tránh mất dữ liệu chưa lưu của các ứng dụng khác.

**💬 Kịch bản tư vấn:** "Dạ em đã buộc thoát và cập nhật lại ứng dụng cho máy mình rồi ạ, mình dùng thử lại xem còn bị treo không nhé."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm ứng dụng thông thường, không cần gửi TTBH.

---

### Cập nhật macOS bị treo hoặc báo lỗi khi cài đặt
- **ID:** lib-a78
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Dung lượng trống không đủ, kết nối mạng gián đoạn giữa chừng, hoặc file cập nhật tải về bị lỗi.
- **Từ khóa:** cập nhật macos lỗi, macos treo cập nhật, update macos treo

**🔍 Chẩn đoán:** Kiểm tra dung lượng trống hiện tại và dung lượng bản cập nhật yêu cầu; xác định máy đang treo ở bước tải xuống hay bước cài đặt/khởi động lại.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Apple Menu > Giới thiệu về máy Mac này > Lưu trữ, đảm bảo đủ dung lượng trống (thường cần vài chục GB tùy phiên bản).
2. Đảm bảo máy kết nối mạng ổn định và cắm sạc trong suốt quá trình cập nhật.
3. Nếu treo lâu ở màn hình thanh tiến trình, chờ tối thiểu 30-60 phút trước khi can thiệp (cập nhật lớn có thể mất nhiều thời gian).
4. Nếu thực sự treo cứng, khởi động vào Chế độ khôi phục (Recovery Mode: giữ nguồn hoặc Cmd+R tùy dòng máy) để cài đặt lại macOS.
5. Kiểm tra và xóa bản cập nhật tải dở trong Cài đặt Hệ thống > Cập nhật phần mềm rồi tải lại.

**🚫 Tuyệt đối không được làm:** Không ngắt nguồn hoặc rút sạc khi thanh tiến trình cập nhật đang chạy, kể cả khi có vẻ như đứng yên lâu; không tự ý cài đặt lại macOS khi chưa xác nhận khách đã sao lưu dữ liệu. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ quá trình cập nhật lớn có thể mất thời gian ạ, mình vui lòng để máy yên và cắm sạc, nếu quá lâu không lên được thì em sẽ hỗ trợ cài đặt lại qua chế độ khôi phục."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/cập nhật thông thường, không cần gửi TTBH.

---

### Vỏ máy/bản lề MacBook bị nứt, hở ốc sau thời gian sử dụng dài
- **ID:** lib-a79
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Hao mòn tự nhiên qua thời gian, va đập nhẹ tích lũy, hoặc ốc vít bị lỏng dần do đóng mở máy nhiều.
- **Từ khóa:** vỏ máy nứt, hở ốc, vỏ macbook, bản lề nứt

**🔍 Chẩn đoán:** Quan sát vị trí nứt/hở ốc, kiểm tra có ảnh hưởng đến độ chắc chắn khi cầm/gõ máy không, hỏi khách máy dùng bao lâu và tần suất mang đi lại.

**🛠️ Hướng dẫn xử lý:**
1. Chụp ảnh lưu lại tình trạng nứt/hở ốc hiện tại trước khi thao tác thêm.
2. Kiểm tra các ốc vít xung quanh khu vực nứt có bị lỏng/thiếu ốc không.
3. Đánh giá mức độ ảnh hưởng: chỉ thẩm mỹ hay đã ảnh hưởng đến độ chắc chắn/an toàn khi sử dụng.
4. Tư vấn phương án: siết lại ốc, dán/ép lại vỏ (thẩm mỹ tạm thời), hoặc thay vỏ máy mới tùy mức độ.

**🚫 Tuyệt đối không được làm:** Không tự ý siết chặt quá lực các ốc vít gần bo mạch/pin vì có thể làm hỏng linh kiện bên trong; không cam kết vỏ nứt có thể phục hồi nguyên bản 100%.

**💬 Kịch bản tư vấn:** "Dạ vỏ máy mình bị hao mòn theo thời gian sử dụng ạ, em tư vấn phương án khắc phục phù hợp, mình cân nhắc thay vỏ mới nếu muốn chắc chắn và thẩm mỹ hơn."

**📦 Lưu ý TTBH:** Hao mòn tự nhiên theo thời gian thường không thuộc diện bảo hành lỗi nhà sản xuất — tư vấn dịch vụ sửa chữa trả phí; nếu nứt bất thường sớm và máy còn bảo hành, có thể đề xuất khách liên hệ TTBH để đánh giá thêm.

---

### Quạt tản nhiệt MacBook kêu to bất thường dù không chạy tác vụ nặng, hoặc có mùi khét
- **ID:** lib-a80
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Quạt bám bụi lâu ngày gây mất cân bằng khi quay, keo tản nhiệt khô, hoặc có dấu hiệu chập linh kiện (mùi khét).
- **Từ khóa:** quạt kêu to, mùi khét, quá nhiệt, macbook nóng

**🔍 Chẩn đoán:** Đây là tình huống cần ưu tiên nếu có MÙI KHÉT — hỏi khách rõ có ngửi thấy mùi khét/nhựa cháy không, quạt kêu to xảy ra khi nào (mở máy lên ngay hay sau khi dùng lâu).

**🛠️ Hướng dẫn xử lý:**
1. Nếu khách báo có MÙI KHÉT: yêu cầu tắt máy ngay lập tức, không sử dụng tiếp, chuyển bộ phận kỹ thuật kiểm tra khẩn.
2. Nếu chỉ quạt kêu to không mùi lạ: mở Activity Monitor kiểm tra có ứng dụng nào đang chiếm CPU cao bất thường không.
3. Kiểm tra khe thông gió có bị che (đặt trên gối, chăn) hoặc bám nhiều bụi không.
4. Đề xuất vệ sinh quạt tản nhiệt chuyên sâu tại xưởng kỹ thuật nếu máy dùng lâu chưa vệ sinh lần nào.
5. Theo dõi nhiệt độ máy qua ứng dụng giám sát nếu nghi ngờ quá nhiệt.

**🚫 Tuyệt đối không được làm:** Không tiếp tục dùng hoặc sạc máy khi đã phát hiện mùi khét; không tự ý xịt bất kỳ dung dịch nào vào khe tản nhiệt.

**💬 Kịch bản tư vấn:** "Dạ nếu máy có mùi khét thì mình cần ngừng sử dụng ngay ạ để đảm bảo an toàn, em sẽ ưu tiên kiểm tra ngay cho mình. Còn nếu chỉ quạt kêu to bình thường thì khả năng do bám bụi, em vệ sinh lại giúp mình. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Có mùi khét/dấu hiệu chập linh kiện: gửi TTBH khẩn ngay, không thao tác thêm tại cửa hàng. Chỉ bám bụi thông thường: vệ sinh trả phí tại cửa hàng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Trackpad MacBook bị rơ, click đúp không ăn hoặc phát tiếng lạch cạch khi nhấn
- **ID:** lib-a81
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Cơ chế Force Touch/Taptic Engine của trackpad bị lỏng, hoặc cài đặt độ nhạy click chưa phù hợp.
- **Từ khóa:** trackpad rơ, trackpad kêu, click đúp không ăn, force touch

**🔍 Chẩn đoán:** Kiểm tra máy dùng trackpad có Force Touch (không lún vật lý, dùng cảm biến áp lực + rung phản hồi) hay trackpad cơ học đời cũ; xác định click đúp lỗi ở toàn màn hình hay chỉ 1 khu vực trackpad.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt Hệ thống > Trackpad, kiểm tra và điều chỉnh độ nhạy Click (Click Pressure: Light/Medium/Firm).
2. Kiểm tra tính năng Force Click & Haptic Feedback đã bật đúng mức mong muốn chưa.
3. Vệ sinh bề mặt trackpad bằng khăn microfiber khô, kiểm tra có dị vật kẹt dưới viền trackpad không.
4. Khởi động lại máy để làm mới driver trackpad.
5. Nếu chỉ 1 khu vực trackpad phản hồi kém/kêu lạch cạch bất thường, ghi nhận vị trí cụ thể để báo kỹ thuật.

**🚫 Tuyệt đối không được làm:** Không ấn mạnh nhiều lần liên tục để "test" khi nghi ngờ trackpad lỗi cơ, có thể làm nặng thêm tình trạng lỏng; không tháo trackpad nếu không được đào tạo phần cứng.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra và điều chỉnh lại độ nhạy trackpad cho máy mình rồi ạ, nếu vẫn còn tiếng kêu lạ hoặc rơ thì khả năng cao do cơ cấu bên trong, em cần kiểm tra thêm. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ cài đặt, trackpad vẫn rơ/kêu lạch cạch bất thường, máy còn bảo hành: gửi TTBH kiểm tra cụm trackpad. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Bản lề MacBook để lại vết lõm/cấn trên màn hình khi đóng nắp
- **ID:** lib-a82
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Bụi/dị vật kẹt giữa bàn phím và màn hình khi đóng máy, hoặc áp lực đóng nắp không đều lâu ngày để lại vết hằn.
- **Từ khóa:** vết cấn màn hình, màn hình bị hằn, bản lề cấn

**🔍 Chẩn đoán:** Quan sát vị trí vết cấn có trùng với hàng phím hoặc viền bàn phím không (dấu hiệu điển hình của việc đóng máy khi còn dị vật/bụi trên phím).

**🛠️ Hướng dẫn xử lý:**
1. Vệ sinh sạch bàn phím và màn hình trước khi đánh giá, dùng khăn microfiber lau nhẹ vùng bị cấn.
2. Xác định vết cấn là tạm thời (mờ dần sau vài giờ/ngày) hay vĩnh viễn (đã ăn vào lớp phủ màn hình).
3. Nhắc khách luôn vệ sinh bàn phím sạch bụi trước khi đóng nắp máy để tránh tái diễn.
4. Nếu vết cấn nhẹ và mới xuất hiện, có thể cải thiện phần nào theo thời gian, không cần can thiệp ngay.

**🚫 Tuyệt đối không được làm:** Không dùng hóa chất tẩy rửa mạnh chà lên vết cấn màn hình; không cố ấn/miết mạnh vào vết cấn để "làm phẳng lại".

**💬 Kịch bản tư vấn:** "Dạ vết cấn này thường do bụi/dị vật kẹt lúc đóng máy ạ, mình lưu ý vệ sinh bàn phím sạch trước khi đóng nắp để tránh bị thêm nhé, em kiểm tra xem vết này có cải thiện được không."

**📦 Lưu ý TTBH:** Vết cấn do dị vật khi sử dụng là lỗi ngoại lực, không thuộc diện bảo hành — không gửi TTBH.

---

### Mac bị treo với biểu tượng cầu vồng xoay liên tục (spinning beach ball), phải ép buộc khởi động lại
- **ID:** lib-a83
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Ứng dụng/tiến trình chiếm dụng CPU hoặc bộ nhớ quá tải, ổ đĩa gần đầy khiến hệ thống xử lý chậm, hoặc xung đột phần mềm sau cập nhật.
- **Từ khóa:** spinning beach ball, macbook treo, cầu vồng xoay, đơ máy

**🔍 Chẩn đoán:** Xác định hiện tượng xảy ra khi dùng ứng dụng cụ thể hay ngẫu nhiên toàn hệ thống; kiểm tra dung lượng ổ đĩa còn trống.

**🛠️ Hướng dẫn xử lý:**
1. Chờ 1-2 phút vì đôi khi hệ thống chỉ đang xử lý tác vụ nặng tạm thời rồi tự hết treo.
2. Nếu treo lâu, mở Activity Monitor (nếu máy vẫn thao tác được) để xem tiến trình nào đang chiếm CPU/bộ nhớ cao nhất và buộc thoát tiến trình đó.
3. Kiểm tra dung lượng ổ đĩa trống (Apple Menu > Giới thiệu về máy Mac này > Lưu trữ) — ổ gần đầy khiến máy dễ bị treo.
4. Nếu máy treo cứng hoàn toàn không thao tác được, giữ nút nguồn 10 giây để ép buộc tắt máy, sau đó khởi động lại.
5. Kiểm tra và cập nhật ứng dụng/macOS lên bản mới nhất nếu tình trạng lặp lại thường xuyên.

**🚫 Tuyệt đối không được làm:** Không ép tắt nguồn ngay lập tức khi máy chỉ mới treo vài giây (nên chờ và thử Activity Monitor trước); không xóa dữ liệu người dùng để "giải phóng dung lượng" khi chưa hỏi ý kiến.

**💬 Kịch bản tư vấn:** "Dạ máy mình bị treo do xử lý tác vụ nặng hoặc gần đầy dung lượng ạ, em đã xử lý và dọn bớt giúp mình rồi, mình theo dõi thêm xem còn bị treo thường xuyên không nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Tình trạng lặp lại thường xuyên dù đã dọn dung lượng và cập nhật phần mềm, nghi ngờ phần cứng (ổ SSD, RAM): gửi TTBH kiểm tra. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### AirDrop hoặc Handoff giữa Mac và iPhone không hoạt động
- **ID:** lib-a84
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Wi-Fi/Bluetooth chưa bật đủ trên cả 2 máy, cài đặt AirDrop/Handoff bị giới hạn, hoặc 2 thiết bị chưa đăng nhập cùng Apple ID (với Handoff).
- **Từ khóa:** airdrop không hoạt động, handoff lỗi, chia sẻ file mac iphone

**🔍 Chẩn đoán:** Xác định lỗi ở AirDrop (chia sẻ file) hay Handoff (chuyển tiếp thao tác giữa thiết bị); kiểm tra cả Mac và iPhone/iPad đã bật Wi-Fi và Bluetooth chưa.

**🛠️ Hướng dẫn xử lý:**
1. Đảm bảo cả 2 thiết bị đã bật Wi-Fi và Bluetooth (AirDrop/Handoff cần cả 2 để hoạt động).
2. Trên Mac, vào Finder > AirDrop, kiểm tra chế độ "Cho phép tôi được phát hiện bởi" đã chọn Mọi người hoặc Chỉ liên hệ phù hợp.
3. Trên iPhone/iPad, vào Cài đặt > Chung > AirDrop, kiểm tra tương tự.
4. Với Handoff: kiểm tra cả 2 thiết bị đã đăng nhập cùng Apple ID, bật Handoff trong Cài đặt Hệ thống > Chung > AirDrop & Handoff (Mac) và Cài đặt > Chung > AirPlay & Handoff (iPhone/iPad).
5. Đưa 2 thiết bị lại gần nhau (trong phạm vi Bluetooth) và thử lại.

**🚫 Tuyệt đối không được làm:** Không đăng nhập Apple ID của khách lên thiết bị khác để "test" mà chưa được đồng ý rõ ràng; không tắt vĩnh viễn các tính năng bảo mật liên quan khi chưa hỏi ý kiến khách.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra và bật lại đầy đủ cài đặt AirDrop/Handoff trên cả 2 thiết bị của mình rồi ạ, mình thử lại xem đã hoạt động chưa nhé."

**📦 Lưu ý TTBH:** Đây là lỗi cấu hình phần mềm, không liên quan phần cứng — không gửi TTBH.

---

### Bluetooth Mac không kết nối được hoặc chập chờn với chuột/bàn phím không dây
- **ID:** lib-a85
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Xung đột danh sách thiết bị đã ghép đôi (paired), pin phụ kiện yếu, hoặc nhiễu sóng từ thiết bị điện tử khác gần đó.
- **Từ khóa:** bluetooth mac không kết nối, chuột bluetooth chập chờn, bàn phím không dây lỗi

**🔍 Chẩn đoán:** Kiểm tra pin của chuột/bàn phím còn đủ không; xác định thiết bị từng kết nối tốt trước đây hay chưa từng ghép đôi thành công.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra và thay pin/sạc đầy cho chuột, bàn phím không dây.
2. Vào Cài đặt Hệ thống > Bluetooth, xóa thiết bị (Remove/Forget) rồi ghép đôi lại từ đầu.
3. Tắt Bluetooth trên Mac, chờ 10 giây rồi bật lại.
4. Di chuyển ra xa các thiết bị phát sóng khác (router Wi-Fi, loa Bluetooth khác) có thể gây nhiễu.
5. Khởi động lại máy để làm mới driver Bluetooth.

**🚫 Tuyệt đối không được làm:** Không khẳng định hỏng module Bluetooth khi chưa thử thay pin và ghép đôi lại từ đầu; không xóa toàn bộ danh sách thiết bị Bluetooth khác của khách mà chưa hỏi ý kiến.

**💬 Kịch bản tư vấn:** "Dạ em đã ghép đôi lại thiết bị Bluetooth cho máy mình rồi ạ, mình thử dùng lại xem còn bị chập chờn không nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ pin phụ kiện/ghép đôi lại mà vẫn chập chờn với nhiều thiết bị Bluetooth khác nhau, máy còn bảo hành: gửi TTBH kiểm tra module Bluetooth. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPad không lên nguồn, màn hình đen dù đã sạc đầy
- **ID:** lib-a86
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Lỗi phần mềm treo màn hình, pin cạn sâu cần thời gian sạc trước khi lên logo, hoặc lỗi phần cứng (IC nguồn/màn hình).
- **Từ khóa:** ipad không lên nguồn, màn hình đen, ipad không khởi động

**🔍 Chẩn đoán:** Cắm sạc bằng củ/cáp chính hãng, chờ tối thiểu 15-30 phút trước khi thử bật lại (pin cạn sâu cần thời gian nạp trước khi lên nguồn).

**🛠️ Hướng dẫn xử lý:**
1. Cắm sạc bằng củ sạc và cáp chính hãng, để yên tối thiểu 15-30 phút.
2. Thử ép buộc khởi động lại: nhấn giữ đồng thời nút Nguồn và nút Home (hoặc nút Tăng âm lượng với iPad không có nút Home) trong 10 giây đến khi thấy logo Apple.
3. Thử cổng sạc và cáp khác để loại trừ lỗi phụ kiện.
4. Kết nối với máy tính qua Finder/iTunes, kiểm tra máy tính có nhận diện được thiết bị không (dù màn hình đen).
5. Nếu máy tính nhận diện được, có thể thử khôi phục qua chế độ DFU/Recovery.

**🚫 Tuyệt đối không được làm:** Không sạc bằng củ sạc công suất không rõ nguồn gốc; không tháo máy kiểm tra nếu không được đào tạo phần cứng. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ em đã thử sạc và ép khởi động lại cho máy mình rồi ạ, nếu vẫn không lên nguồn thì em cần kiểm tra sâu hơn về phần cứng. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã thử sạc đủ thời gian và ép khởi động lại không được, không có dấu hiệu vào nước/va đập, máy còn bảo hành: gửi TTBH kiểm tra. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Loa iPad rè hoặc phát nhạc nhỏ tiếng bất thường
- **ID:** lib-a87
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Loa bị bụi/dị vật che khuất, cài đặt âm lượng giới hạn (Volume Limit), hoặc lỗi phần cứng loa.
- **Từ khóa:** loa ipad rè, loa nhỏ tiếng, ipad mất tiếng

**🔍 Chẩn đoán:** Kiểm tra Cài đặt > Âm nhạc > Giới hạn âm lượng có đang bật mức thấp không; kiểm tra âm lượng chuông/phương tiện riêng biệt.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra và tắt/tăng giới hạn âm lượng trong Cài đặt > Âm nhạc.
2. Soi đèn pin kiểm tra lỗ loa (thường ở 1 hoặc 2 cạnh máy) có bị bụi/dị vật che không, vệ sinh nhẹ nếu cần.
3. Kiểm tra không có ốp lưng/bao da nào che khuất lỗ loa.
4. Phát thử nhạc ở nhiều mức âm lượng để xác định rè xảy ra ở mức nào (thường rè rõ ở âm lượng lớn nếu lỗi màng loa).
5. Khởi động lại máy để loại trừ lỗi phần mềm tạm thời.

**🚫 Tuyệt đối không được làm:** Không chọc vật nhọn vào lỗ loa để vệ sinh; không khẳng định hỏng loa khi chưa kiểm tra cài đặt giới hạn âm lượng.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra cài đặt và vệ sinh loa cho máy mình rồi ạ, nếu vẫn còn rè ở âm lượng lớn thì khả năng do màng loa, em cần kiểm tra thêm. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã loại trừ cài đặt/bụi bẩn, loa vẫn rè rõ, máy còn bảo hành: gửi TTBH kiểm tra cụm loa. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Face ID trên iPad Pro không nhận diện khuôn mặt
- **ID:** lib-a88
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Cảm biến TrueDepth bị che/bẩn, góc quét Face ID khác thói quen dùng iPhone theo chiều dọc (iPad Pro có Face ID hoạt động cả khi cầm ngang), hoặc cần đăng ký lại khuôn mặt.
- **Từ khóa:** face id ipad không nhận, face id ipad pro lỗi

**🔍 Chẩn đoán:** Hỏi khách thường cầm máy theo chiều nào khi mở khóa (iPad Pro hỗ trợ Face ID đa hướng nhưng camera phải không bị che); kiểm tra có ốp/bao da che khuất cụm camera trước không.

**🛠️ Hướng dẫn xử lý:**
1. Lau sạch vùng camera trước bằng khăn microfiber khô.
2. Kiểm tra ốp/bao da có che khuất cụm TrueDepth khi mở nắp không.
3. Vào Cài đặt > Face ID & Mã khóa, xóa và đăng ký lại Face ID, quét đủ góc theo hướng dẫn trên màn hình.
4. Đảm bảo đủ ánh sáng khi quét, tránh ngược sáng hoàn toàn.
5. Khởi động lại máy nếu vẫn chưa cải thiện.

**🚫 Tuyệt đối không được làm:** Không dùng vật cứng lau chùi camera; không đăng ký Face ID bằng khuôn mặt người khác để "test hộ" khách.

**💬 Kịch bản tư vấn:** "Dạ em đã vệ sinh camera và đăng ký lại Face ID cho máy mình rồi ạ, mình thử mở khóa lại xem đã nhận diện tốt hơn chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã vệ sinh và đăng ký lại vẫn không cải thiện, không có dấu hiệu va đập/vào nước, máy còn bảo hành: gửi TTBH kiểm tra cụm TrueDepth. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Touch ID ở nút nguồn iPad (Air/mini) không nhận diện vân tay
- **ID:** lib-a89
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Cảm biến vân tay tích hợp trong nút nguồn bị bẩn/ẩm, hoặc vân tay lưu chưa đủ rõ nét.
- **Từ khóa:** touch id ipad không nhận, vân tay ipad air, nút nguồn touch id

**🔍 Chẩn đoán:** Kiểm tra tay khách có ướt/nhiều mồ hôi khi đặt vân tay không; xác nhận máy có từng thay nút nguồn ở nơi khác không.

**🛠️ Hướng dẫn xử lý:**
1. Lau khô, sạch ngón tay và bề mặt nút nguồn trước khi thử lại.
2. Vào Cài đặt > Touch ID & Mã khóa, xóa vân tay cũ và đặt lại, đặt trọn vẹn đầu ngón tay lên nút thay vì chỉ chạm nhẹ.
3. Khởi động lại máy để làm mới cảm biến.
4. Hỏi khách máy có từng sửa/thay nút nguồn ở nơi khác gần đây không.

**🚫 Tuyệt đối không được làm:** Không tự ý hoán đổi nút nguồn giữa 2 máy khác nhau — tương tự Touch ID trên iPhone/Mac, không thể hoạt động lại nếu đổi linh kiện khác máy.

**💬 Kịch bản tư vấn:** "Dạ em đã đặt lại vân tay cho máy mình rồi ạ, mình đặt trọn đầu ngón tay lên nút nguồn khi mở khóa để nhận diện tốt hơn nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Máy chưa từng sửa chữa nút nguồn, còn bảo hành: gửi TTBH kiểm tra cảm biến. Máy từng thay nút nguồn không chính hãng: khó khôi phục, tư vấn dùng mật khẩu. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Camera iPad bị mờ hoặc không lấy nét được
- **ID:** lib-a90
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Ống kính camera bị bám bụi/dấu vân tay, ốp lưng che một phần camera, hoặc lỗi phần cứng cụm camera.
- **Từ khóa:** camera ipad mờ, ipad không lấy nét, camera ipad lỗi

**🔍 Chẩn đoán:** Kiểm tra camera trước hay sau bị mờ, quan sát ống kính có vết bẩn/trầy xước bằng mắt không.

**🛠️ Hướng dẫn xử lý:**
1. Dùng khăn microfiber khô lau nhẹ ống kính camera.
2. Kiểm tra ốp lưng có che một phần camera hoặc đèn flash gây lóa không.
3. Mở ứng dụng Camera, thử chụp ở các điều kiện ánh sáng khác nhau để xác nhận mức độ mờ.
4. Kiểm tra Cài đặt > Camera xem có tùy chọn Định dạng/Lưới nào ảnh hưởng không (loại trừ nguyên nhân do cài đặt).
5. Nếu vệ sinh không cải thiện, kiểm tra ống kính có bị trầy xước vật lý rõ ràng không.

**🚫 Tuyệt đối không được làm:** Không dùng vật cứng/sắc nhọn cạy vòng camera; không dùng dung dịch tẩy rửa mạnh lau ống kính.

**💬 Kịch bản tư vấn:** "Dạ em đã vệ sinh camera cho máy mình rồi ạ, nếu ảnh vẫn còn mờ thì khả năng do ống kính trầy hoặc cụm camera bên trong có vấn đề, em cần kiểm tra thêm. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Vệ sinh không cải thiện, không có dấu hiệu va đập/vào nước, máy còn bảo hành: gửi TTBH kiểm tra cụm camera. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### iPad không nhận Wi-Fi hoặc bị ngắt kết nối liên tục
- **ID:** lib-a91
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Xung đột cấu hình mạng đã lưu, vị trí yếu sóng, hoặc lỗi phần mềm sau cập nhật iPadOS.
- **Từ khóa:** ipad không nhận wifi, ipad mất wifi, wifi ipad chập chờn

**🔍 Chẩn đoán:** Kiểm tra các thiết bị khác cùng mạng có bị chập chờn không; xác định lỗi xảy ra với mọi mạng Wi-Fi hay chỉ 1 mạng cụ thể.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Wi-Fi, chọn mạng đang dùng > Quên mạng này, sau đó kết nối lại và nhập mật khẩu từ đầu.
2. Khởi động lại router nếu các thiết bị khác cùng mạng cũng chập chờn.
3. Vào Cài đặt > Cài đặt chung > Chuyển hoặc Đặt lại iPad > Đặt lại > Đặt lại Cài đặt Mạng (sẽ mất mật khẩu Wi-Fi đã lưu, cần nhập lại).
4. Kiểm tra bản cập nhật iPadOS mới nhất.
5. Thử kết nối ở một mạng Wi-Fi khác để xác định lỗi do máy hay do mạng ban đầu.

**🚫 Tuyệt đối không được làm:** Không khẳng định lỗi phần cứng Wi-Fi khi chưa loại trừ nguyên nhân từ mạng/router; không thay đổi cấu hình mạng công cộng khi chưa được phép.

**💬 Kịch bản tư vấn:** "Dạ em đã kết nối lại mạng và kiểm tra cấu hình cho máy mình rồi ạ, mình thử dùng thêm ở mạng khác xem có ổn định hơn không nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Wifi chập chờn ở nhiều mạng khác nhau, đã loại trừ phần mềm, máy còn bảo hành: gửi TTBH kiểm tra ăng-ten Wi-Fi. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Chế độ đa nhiệm Split View/Slide Over trên iPad bị lỗi, không mở được 2 ứng dụng cùng lúc
- **ID:** lib-a92
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Ứng dụng không hỗ trợ đa nhiệm, cài đặt đa nhiệm bị tắt, hoặc thao tác kéo thả chưa đúng cách.
- **Từ khóa:** split view lỗi, slide over không hoạt động, đa nhiệm ipad

**🔍 Chẩn đoán:** Kiểm tra ứng dụng khách muốn dùng song song có hỗ trợ Split View không (không phải app nào cũng hỗ trợ); kiểm tra Cài đặt > Trang chủ & Dock > Đa nhiệm đã bật "Cho phép nhiều ứng dụng" chưa.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Trang chủ & Dock > Đa nhiệm & Cử chỉ, đảm bảo "Cho phép Nhiều Ứng dụng" đang bật.
2. Hướng dẫn thao tác đúng: mở app từ Dock, kéo thả sang mép màn hình để mở Split View, hoặc kéo vào giữa để mở Slide Over.
3. Kiểm tra ứng dụng đích có hỗ trợ đa nhiệm không (một số ứng dụng chỉ chạy toàn màn hình).
4. Cập nhật ứng dụng và iPadOS lên bản mới nhất.
5. Khởi động lại máy nếu thao tác đúng mà vẫn không mở được.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy lỗi khi ứng dụng khách chọn vốn không hỗ trợ đa nhiệm; không thay đổi cài đặt trợ năng khác của khách khi không liên quan.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra và bật lại cài đặt đa nhiệm, hướng dẫn thao tác kéo thả cho mình rồi ạ, mình thử lại xem đã mở được 2 ứng dụng cùng lúc chưa nhé."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/thao tác, không cần gửi TTBH.

---

### iPad không tải hoặc cài đặt được ứng dụng từ App Store, báo lỗi hoặc treo giữa chừng
- **ID:** lib-a93
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Dung lượng trống không đủ, kết nối mạng không ổn định, tài khoản Apple ID có vấn đề thanh toán, hoặc cài đặt hạn chế nội dung (Screen Time) đang chặn.
- **Từ khóa:** app store lỗi, không tải được ứng dụng, cài đặt app treo

**🔍 Chẩn đoán:** Kiểm tra dung lượng trống, kết nối mạng, và Cài đặt > Thời gian sử dụng > Giới hạn Nội dung & Quyền riêng tư xem có đang chặn cài đặt ứng dụng không.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Cài đặt > Cài đặt chung > Dung lượng iPad còn đủ trống không.
2. Đảm bảo kết nối Wi-Fi ổn định, thử tải qua mạng khác để loại trừ do mạng.
3. Vào Cài đặt > [Tên người dùng] > Media & Mua hàng, kiểm tra đăng nhập đúng Apple ID và không có cảnh báo thanh toán.
4. Kiểm tra Cài đặt > Thời gian sử dụng > Giới hạn Nội dung & Quyền riêng tư > Mua hàng trên iTunes & App Store xem có đang chặn Cài đặt ứng dụng không.
5. Khởi động lại máy và thử tải lại.

**🚫 Tuyệt đối không được làm:** Không đăng nhập Apple ID khác vào máy khách để "test" khi chưa được đồng ý; không tắt Giới hạn Nội dung của khách (đặc biệt máy trẻ em) mà không hỏi ý kiến người quản lý thiết bị.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra dung lượng, mạng và cài đặt tài khoản cho máy mình rồi ạ, mình thử tải lại ứng dụng xem đã được chưa nhé."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/tài khoản, không cần gửi TTBH.

---

### iPad bị vào nước, có dấu hiệu ẩm (LCI đổi màu)
- **ID:** lib-a94
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** iPad tiếp xúc trực tiếp với nước/chất lỏng, không có chuẩn chống nước chính thức như iPhone nên rủi ro hư hỏng cao hơn.
- **Từ khóa:** ipad vào nước, ẩm ipad, lci đổi màu

**🔍 Chẩn đoán:** Kiểm tra chỉ báo tiếp xúc chất lỏng (LCI) trong khay SIM (với bản có SIM) hoặc quan sát dấu hiệu ẩm ở cổng sạc/loa; hỏi khách thời điểm và mức độ vào nước.

**🛠️ Hướng dẫn xử lý:**
1. Tắt nguồn máy ngay lập tức, không cắm sạc hoặc bật lại khi còn ẩm.
2. Lau khô bên ngoài bằng khăn mềm, dựng máy nghiêng để nước thoát ra khỏi các khe cổng.
3. Không dùng máy sấy tóc/nhiệt để sấy khô — hơi nóng có thể đẩy hơi ẩm vào sâu hơn.
4. Để máy ở nơi khô thoáng tối thiểu 24-48 giờ trước khi thử bật lại.
5. Đề xuất mang vào xưởng kỹ thuật vệ sinh chuyên sâu, kiểm tra bo mạch sớm nhất có thể (nước để lâu dễ ăn mòn hơn).

**🚫 Tuyệt đối không được làm:** Không cắm sạc hoặc bật máy khi còn nghi ngờ ẩm bên trong; không lắc mạnh máy để "dốc nước ra" vì có thể đẩy nước vào sâu hơn các linh kiện khác.

**💬 Kịch bản tư vấn:** "Dạ máy mình cần được kiểm tra và vệ sinh chuyên sâu sớm sau khi vào nước để tránh ăn mòn thêm ạ, mình không nên bật máy lúc này."

**📦 Lưu ý TTBH:** Vào nước là lỗi ngoại lực (iPad không có chuẩn chống nước như iPhone), không thuộc diện bảo hành — tư vấn dịch vụ vệ sinh/sửa chữa trả phí tại cửa hàng, không gửi TTBH.

---

### iPad bị khóa Activation Lock do quên Apple ID
- **ID:** lib-a95
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Tính năng Find My (Tìm iPad) vẫn bật khiến máy yêu cầu xác thực Apple ID cũ trước khi sử dụng được.
- **Từ khóa:** ipad activation lock, khóa kích hoạt ipad, quên apple id

**🔍 Chẩn đoán:** Xác nhận máy đang ở đúng màn hình Activation Lock (logo iCloud kèm dòng chữ khóa kích hoạt), hỏi khách còn giữ hóa đơn mua hàng hoặc nhớ Apple ID không.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách còn nhớ Apple ID/mật khẩu đã đăng nhập trên máy trước đó không.
2. Nếu còn nhớ: hướng dẫn khách truy cập iforgot.apple.com trên thiết bị khác để tự khôi phục mật khẩu rồi đăng nhập lại.
3. Nếu không nhớ và có hóa đơn hợp lệ: hướng dẫn khách chuẩn bị hóa đơn mua hàng (ghi rõ số serial) để nộp cho Apple xác minh chủ sở hữu.
4. Kiểm tra máy có phải iPad được mua lại/tặng lại từ người khác không — nếu vậy cần liên hệ đúng chủ Apple ID trước đó để họ gỡ khỏi tài khoản Find My.

**🚫 Tuyệt đối không được làm:** Không dùng bất kỳ công cụ/phần mềm bên thứ 3 nào để "bẻ khóa" Activation Lock; không nhận xử lý nếu không xác minh được nguồn gốc máy hợp pháp.

**💬 Kịch bản tư vấn:** "Dạ đây là tính năng bảo vệ máy khỏi mất cắp ạ, mình cung cấp hóa đơn mua hàng hoặc liên hệ chủ tài khoản trước đó để gỡ khóa giúp mình nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Không có hóa đơn hợp lệ và khách không nhớ Apple ID: đề xuất khách nhận bảo hành kèm chứng từ mua hàng (nếu có); gửi TTBH để Apple kiểm tra và xử lý, không có cách bỏ qua khóa này tại cửa hàng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Stage Manager trên iPad Pro/Air bị lỗi hiển thị hoặc treo khi kéo thả cửa sổ
- **ID:** lib-a96
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Xung đột phần mềm khi chuyển đổi giữa nhiều cửa sổ, hoặc thiết bị không đủ điều kiện phần cứng chạy đầy đủ tính năng Stage Manager (yêu cầu chip M1 trở lên).
- **Từ khóa:** stage manager lỗi, đa nhiệm ipad pro, stage manager treo

**🔍 Chẩn đoán:** Kiểm tra dòng máy khách đang dùng có đủ điều kiện chạy Stage Manager không (cần chip M1 trở lên), xác định lỗi xảy ra khi thao tác cụ thể nào (kéo thả, thay đổi kích thước cửa sổ...).

**🛠️ Hướng dẫn xử lý:**
1. Vào Trung tâm Điều khiển, kiểm tra Stage Manager đã bật đúng chưa, tắt rồi bật lại.
2. Cập nhật iPadOS lên phiên bản mới nhất — Stage Manager được cải thiện qua nhiều bản cập nhật.
3. Đóng bớt các ứng dụng đang mở trong Stage Manager nếu số lượng cửa sổ quá nhiều.
4. Khởi động lại máy để làm mới giao diện.
5. Nếu vẫn lỗi, hướng dẫn khách tạm quay lại chế độ đa nhiệm thông thường (tắt Stage Manager) trong lúc chờ bản cập nhật vá lỗi.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy lỗi phần cứng khi đây là vấn đề đã biết của tính năng phần mềm mới; không xóa dữ liệu ứng dụng của khách để "sửa lỗi" khi chưa cần thiết.

**💬 Kịch bản tư vấn:** "Dạ Stage Manager là tính năng khá mới nên đôi khi còn lỗi vặt ạ, em đã cập nhật và khởi động lại cho máy mình rồi, mình dùng thử lại xem ổn định hơn chưa nhé."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm, không cần gửi TTBH.

---

### Màn hình iPad không tự xoay theo hướng cầm máy (Orientation Lock lỗi)
- **ID:** lib-a97
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Tính năng Khóa Xoay Màn hình (Orientation Lock) đang bật trong Trung tâm Điều khiển, hoặc cảm biến gia tốc bị lỗi.
- **Từ khóa:** ipad không xoay màn hình, khóa xoay màn hình, orientation lock

**🔍 Chẩn đoán:** Kiểm tra biểu tượng khóa xoay (hình ổ khóa với mũi tên vòng) trong Trung tâm Điều khiển có đang bật (màu cam) không.

**🛠️ Hướng dẫn xử lý:**
1. Mở Trung tâm Điều khiển (vuốt từ góc trên bên phải), kiểm tra và tắt biểu tượng Khóa Xoay Màn hình nếu đang bật.
2. Kiểm tra ứng dụng đang mở có hỗ trợ xoay ngang/dọc không (một số ứng dụng chỉ hỗ trợ 1 chiều cố định).
3. Khởi động lại máy để làm mới cảm biến gia tốc.
4. Thử xoay máy ở nhiều ứng dụng khác nhau (như Cài đặt, Safari) để xác định lỗi ở 1 app hay toàn hệ thống.

**🚫 Tuyệt đối không được làm:** Không khẳng định lỗi cảm biến phần cứng khi chưa kiểm tra khóa xoay màn hình trong Trung tâm Điều khiển.

**💬 Kịch bản tư vấn:** "Dạ máy mình đang bật khóa xoay màn hình ạ, em đã tắt lại giúp mình rồi, mình thử xoay máy xem đã tự chuyển hướng chưa nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Đã tắt khóa xoay mà vẫn không xoay được ở nhiều ứng dụng hỗ trợ xoay: gửi TTBH kiểm tra cảm biến gia tốc. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Ứng dụng trên iPad bị crash liên tục hoặc không mở được
- **ID:** lib-a98
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Ứng dụng lỗi phiên bản, xung đột dữ liệu cache, hoặc máy thiếu dung lượng/RAM xử lý.
- **Từ khóa:** ứng dụng ipad crash, app ipad không mở được, ipad app đơ

**🔍 Chẩn đoán:** Xác định 1 ứng dụng cụ thể hay nhiều ứng dụng đều crash; kiểm tra ứng dụng đã cập nhật phiên bản mới nhất chưa.

**🛠️ Hướng dẫn xử lý:**
1. Đóng hoàn toàn ứng dụng (vuốt lên từ thanh Home và đóng lại từ danh sách đa nhiệm) rồi mở lại.
2. Kiểm tra và cập nhật ứng dụng lên phiên bản mới nhất qua App Store.
3. Gỡ cài đặt và cài lại ứng dụng nếu vẫn crash sau khi cập nhật.
4. Kiểm tra dung lượng trống của máy, dọn bớt nếu gần đầy.
5. Cập nhật iPadOS lên bản mới nhất nếu nhiều ứng dụng cùng gặp lỗi.

**🚫 Tuyệt đối không được làm:** Không xóa toàn bộ dữ liệu máy khi chỉ 1 ứng dụng cụ thể bị lỗi; không tự ý xóa dữ liệu/tài khoản trong ứng dụng của khách mà chưa hỏi ý kiến.

**💬 Kịch bản tư vấn:** "Dạ em đã cập nhật và cài lại ứng dụng cho máy mình rồi ạ, mình thử mở lại xem còn bị thoát đột ngột không nhé."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm ứng dụng thông thường, không cần gửi TTBH.

---

### iPad không đồng bộ dữ liệu qua iCloud với các thiết bị khác
- **ID:** lib-a99
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Kết nối mạng không ổn định, dung lượng iCloud đầy, hoặc cài đặt đồng bộ của ứng dụng cụ thể (Ảnh, Danh bạ, Ghi chú) đang tắt.
- **Từ khóa:** icloud không đồng bộ, ipad đồng bộ dữ liệu, mất đồng bộ icloud

**🔍 Chẩn đoán:** Kiểm tra dung lượng iCloud còn trống không (Cài đặt > Apple ID > iCloud); xác định loại dữ liệu nào không đồng bộ (ảnh, danh bạ, ghi chú...).

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra kết nối Wi-Fi ổn định, đăng nhập đúng Apple ID trên tất cả thiết bị cần đồng bộ.
2. Vào Cài đặt > Apple ID > iCloud, kiểm tra đã bật đúng ứng dụng cần đồng bộ (Ảnh, Danh bạ, Ghi chú...) chưa.
3. Kiểm tra dung lượng iCloud còn đủ trống không — hết dung lượng sẽ dừng đồng bộ mới.
4. Đăng xuất rồi đăng nhập lại Apple ID nếu đã kiểm tra cài đặt mà vẫn không đồng bộ (lưu ý xác nhận khách nhớ mật khẩu trước).
5. Khởi động lại máy sau khi kiểm tra cài đặt.

**🚫 Tuyệt đối không được làm:** Không đăng xuất Apple ID của khách khi chưa xác nhận khách nhớ mật khẩu; không xóa dữ liệu trên iCloud để "giải phóng dung lượng" khi chưa hỏi ý kiến khách.

**💬 Kịch bản tư vấn:** "Dạ em đã kiểm tra cài đặt đồng bộ và dung lượng iCloud cho máy mình rồi ạ, mình đợi thêm chút để dữ liệu đồng bộ lại nhé."

**📦 Lưu ý TTBH:** Đây là lỗi phần mềm/tài khoản/dung lượng, không cần gửi TTBH.

---

### Cổng sạc hoặc loa iPad bị gỉ sét, ăn mòn do từng vào nước
- **ID:** lib-a100
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Nước/hơi ẩm đọng lại lâu ngày gây oxi hóa, ăn mòn tiếp điểm kim loại ở cổng sạc hoặc lỗ loa.
- **Từ khóa:** gỉ sét ipad, cổng sạc ipad ăn mòn, oxi hóa ipad

**🔍 Chẩn đoán:** Soi đèn pin quan sát màu sắc chân tiếp điểm cổng sạc/lỗ loa; hỏi khách máy có từng vào nước/để nơi ẩm ướt không.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách máy có từng vào nước hoặc để nơi ẩm ướt lâu ngày không.
2. Soi đèn pin kiểm tra tình trạng gỉ sét ở cổng sạc và các lỗ loa.
3. Không cắm sạc vào khi đang thấy rõ gỉ sét — có nguy cơ chập mạch.
4. Đề xuất vệ sinh chuyên sâu bằng dung dịch chuyên dụng tại xưởng kỹ thuật.

**🚫 Tuyệt đối không được làm:** Không cắm sạc vào cổng đang gỉ sét rõ để "thử"; không dùng vật kim loại sắc nhọn cạy gỉ.

**💬 Kịch bản tư vấn:** "Dạ cổng sạc của mình đang bị oxi hóa do từng tiếp xúc nước/ẩm ạ, em cần đưa vào xưởng vệ sinh chuyên sâu, không nên tự cắm sạc lúc này."

**📦 Lưu ý TTBH:** Gỉ sét do vào nước không thuộc diện bảo hành — tư vấn dịch vụ vệ sinh/sửa chữa trả phí tại cửa hàng, không gửi TTBH.

---

### Khung viền iPad bị cong/móp do rơi, đóng không khít với bàn phím rời
- **ID:** lib-a101
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Va đập mạnh làm biến dạng khung nhôm, ảnh hưởng độ khít khi ghép nối với Magic Keyboard/Smart Keyboard hoặc bao case.
- **Từ khóa:** khung ipad móp, ipad cong, bàn phím rời không khít

**🔍 Chẩn đoán:** Quan sát vị trí móp cong, kiểm tra độ khít khi gắn bàn phím rời/case chính hãng, hỏi khách thời điểm và độ cao rơi máy.

**🛠️ Hướng dẫn xử lý:**
1. Chụp ảnh lưu lại tình trạng móp cong hiện tại trước khi thao tác thêm.
2. Kiểm tra chân kết nối nam châm/Smart Connector có bị ảnh hưởng bởi vết móp không (liên quan đến lỗi bàn phím rời không kết nối).
3. Đánh giá mức độ ảnh hưởng đến khả năng sử dụng cùng phụ kiện chính hãng.
4. Tư vấn phương án: chấp nhận thẩm mỹ hiện tại, hoặc thay khung/vỏ máy nếu ảnh hưởng nhiều đến trải nghiệm dùng phụ kiện.

**🚫 Tuyệt đối không được làm:** Không dùng lực mạnh cố nắn thẳng khung khi máy còn nguyên linh kiện bên trong nếu chưa tháo đúng quy trình; không cam kết phục hồi độ khít 100% như máy mới.

**💬 Kịch bản tư vấn:** "Dạ khung máy mình bị móp do va đập rồi ạ, điều này có thể ảnh hưởng đến việc gắn bàn phím rời, em tư vấn phương án khắc phục phù hợp cho mình nhé."

**📦 Lưu ý TTBH:** Móp méo do rơi/va đập là lỗi ngoại lực, không thuộc diện bảo hành — không gửi TTBH; tư vấn dịch vụ sửa chữa trả phí tại cửa hàng.

---

### Pin iPad bị phồng, đội màn hình lên
- **ID:** lib-a102
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Pin lithium-ion bị chai/hỏng hóa học sinh khí bên trong sau thời gian sử dụng dài.
- **Từ khóa:** pin ipad phồng, ipad phồng pin, an toàn cháy nổ

**🔍 Chẩn đoán:** Đây là tình huống AN TOÀN CẦN ƯU TIÊN — kiểm tra dấu hiệu phồng bằng mắt (màn hình bị đội lên, hở khe viền), hỏi khách máy có nóng bất thường không.

**🛠️ Hướng dẫn xử lý:**
1. Yêu cầu khách NGỪNG SỬ DỤNG và ngừng sạc máy ngay lập tức.
2. Không ép, đè hoặc cố tháo pin phồng bằng lực — nguy cơ cháy nổ.
3. Đặt máy nơi thoáng, tránh xa vật dễ cháy.
4. Bàn giao ngay cho bộ phận kỹ thuật xử lý theo quy trình pin lỗi.
5. Báo ngay quản lý ca trực nếu pin phồng nặng hoặc rò rỉ dịch.

**🚫 Tuyệt đối không được làm:** Không dùng vật nhọn chọc vào khu vực pin phồng; không sạc lại để "thử"; không để gần nguồn nhiệt.

**💬 Kịch bản tư vấn:** "Dạ pin máy mình đang bị phồng, đây là lỗi cần xử lý ngay vì lý do an toàn ạ, anh/chị vui lòng không sạc hay dùng máy nữa. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Pin phồng luôn cần thay thế — máy còn bảo hành và không có tác động ngoại lực: gửi TTBH; hết bảo hành: tư vấn thay pin chính hãng sớm nhất. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Màn hình iPad bị lưu ảnh mờ (ghosting nhẹ) sau khi hiển thị lâu một nội dung tĩnh
- **ID:** lib-a103
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Hiện tượng lưu ảnh tạm thời (image persistence) trên tấm nền LCD/OLED do hiển thị lâu 1 hình ảnh tĩnh ở độ sáng cao, thường tự hết sau một thời gian.
- **Từ khóa:** ipad lưu ảnh, ghosting màn hình, burn-in ipad

**🔍 Chẩn đoán:** Hỏi khách trước đó có để máy hiển thị lâu 1 nội dung tĩnh (bản đồ, bảng tính, ứng dụng không tự tắt màn hình) ở độ sáng cao không; kiểm tra vết mờ có biến mất khi hiển thị nội dung khác không.

**🛠️ Hướng dẫn xử lý:**
1. Tắt màn hình, để máy nghỉ vài giờ rồi kiểm tra lại.
2. Phát một video/hình ảnh chuyển động nhiều màu sắc để giúp làm mới lại điểm ảnh.
3. Giảm độ sáng màn hình và bật Tự động khóa ở thời gian ngắn hơn (Cài đặt > Màn hình & Độ sáng > Tự khóa) để tránh tái diễn.
4. Nếu vết mờ không biến mất sau vài giờ đến 1 ngày, có thể đã chuyển thành lưu ảnh vĩnh viễn (burn-in) — hiếm gặp trên iPad nhưng vẫn có thể xảy ra.

**🚫 Tuyệt đối không được làm:** Không ấn mạnh lên màn hình để cố "xóa" vết lưu ảnh; không khẳng định ngay là lỗi phần cứng vĩnh viễn khi chưa chờ máy nghỉ đủ thời gian.

**💬 Kịch bản tư vấn:** "Dạ đây là hiện tượng lưu ảnh tạm thời do hiển thị lâu một nội dung ạ, mình để máy nghỉ vài tiếng là sẽ hết, em cũng hướng dẫn mình chỉnh cài đặt để tránh bị lại nhé. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Vết mờ không biến mất sau khi đã để máy nghỉ đủ lâu (dấu hiệu burn-in thật), máy còn bảo hành: gửi TTBH kiểm tra màn hình. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Apple Watch báo không kết nối được iPhone, icon điện thoại có gạch đỏ dù trước đó vẫn dùng bình thường
- **ID:** lib-a104
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Hai máy ở ngoài phạm vi kết nối, một trong hai bật Chế độ máy bay/tắt Bluetooth, hoặc phần mềm kết nối bị treo tạm thời — khác với lỗi ghép nối lần đầu.
- **Từ khóa:** mất kết nối, bluetooth, wifi, icon đỏ, không kết nối iphone, disconnect, watch không kết nối

**🔍 Chẩn đoán:** Biểu tượng iPhone có dấu X đỏ trên Control Center của Apple Watch nghĩa là hai máy đang mất kết nối Bluetooth/Wi-Fi (khác với lỗi ghép nối lần đầu). Nguyên nhân thường gặp: hai máy ở quá xa nhau, một trong hai đang bật Chế độ máy bay, Bluetooth/Wi-Fi bị tắt trên iPhone, hoặc phần mềm kết nối bị treo tạm thời.

**🛠️ Hướng dẫn xử lý:**
1. Đưa Apple Watch và iPhone lại gần nhau (trong bán kính vài mét).
2. Trên iPhone: mở Control Center, kiểm tra tắt Chế độ máy bay, bật lại Wi-Fi và Bluetooth.
3. Khởi động lại cả hai máy: iPhone tắt/bật nguồn, Apple Watch giữ nút bên + Digital Crown 10 giây để khởi động lại cưỡng chế.
4. Nếu vẫn báo đỏ, vào app Apple Watch trên iPhone → tab Watch → kiểm tra trạng thái kết nối.
5. Nếu vẫn không lên, hướng dẫn khách hủy ghép nối (Unpair) rồi ghép nối lại từ đầu (có sao lưu tự động, khôi phục lại được).

**🚫 Tuyệt đối không được làm:** Không tự ý Erase All Content trên Watch khi chưa thử các bước kết nối cơ bản — dễ khiến khách mất dữ liệu Sức khỏe/Hoạt động chưa đồng bộ. Không tháo vỏ máy để "kiểm tra ăng-ten" — đây là lỗi phần mềm/kết nối, không phải phần cứng. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ đây là lỗi mất kết nối tạm thời giữa Watch và iPhone, không phải hư phần cứng ạ. Em sẽ đưa hai máy lại gần nhau, khởi động lại giúp anh/chị, đa số trường hợp sẽ tự kết nối lại sau vài phút."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là lỗi kết nối phần mềm. Chỉ đề xuất gửi TTBH nếu đã thử hủy ghép nối/ghép nối lại mà vẫn không kết nối được (nghi ngờ lỗi phần cứng ăng-ten, hiếm gặp).

---

### Digital Crown xoay rất cứng, không cuộn được màn hình, hoặc bấm không phản hồi
- **ID:** lib-a105
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Bụi bẩn/mồ hôi/dị vật kẹt trong khe Digital Crown, hoặc miếng dán/ốp che khuất — cần vệ sinh trước khi kết luận hỏng phần cứng.
- **Từ khóa:** digital crown, núm vặn kẹt, crown cứng, không xoay được, crown không phản hồi

**🔍 Chẩn đoán:** Digital Crown là bộ phận cơ khí có khe hở nhỏ dễ bám mồ hôi, bụi, cát, mỹ phẩm. Khi kẹt bẩn, Crown xoay cứng hoặc bấm không nhận. Cần phân biệt: nếu vẫn xoay được (dù cứng) → khả năng cao là bẩn, xử lý tại chỗ được; nếu hoàn toàn không xoay/gãy vật lý (rơi, va đập) → lỗi cơ khí, cần chuyển TTBH.

**🛠️ Hướng dẫn xử lý:**
1. Tháo mọi miếng dán màn hình, ốp bảo vệ có thể đang chèn vào Crown.
2. Xả nhẹ Crown dưới vòi nước ấm (nếu là model chống nước từ Series 2 trở lên) trong lúc xoay liên tục để đẩy bụi bẩn ra, sau đó lau khô hoàn toàn.
3. Dùng khăn mềm/tăm bông khô lau nhẹ quanh khe Crown, không dùng vật nhọn hoặc khí nén xịt trực tiếp mạnh.
4. Khởi động lại máy, thử xoay/bấm Crown lại.
5. Nếu vẫn cứng/kẹt sau vệ sinh, hoặc có dấu hiệu móp méo do va đập → lập phiếu chuyển TTBH.

**🚫 Tuyệt đối không được làm:** Không cạy, tháo Digital Crown ra khỏi máy tại quầy — đây là bộ phận kết nối kín nước, tự ý tháo sẽ mất khả năng chống nước và mất bảo hành. Không dùng vật nhọn (kim, tăm nhọn) chọc vào khe Crown.

**💬 Kịch bản tư vấn:** "Anh/chị cho em kiểm tra xem núm Crown có bị dính bụi/mồ hôi bên trong khe không, thường chỉ cần vệ sinh đúng cách là hết. Nếu sau khi vệ sinh vẫn cứng thì mình sẽ gửi trung tâm bảo hành kiểm tra kỹ hơn ạ."

**📦 Lưu ý TTBH:** Nếu do bẩn và xử lý được tại chỗ → không cần TTBH. Nếu Crown kẹt cứng sau vệ sinh hoặc có dấu hiệu móp/gãy do rơi va đập → chuyển TTBH (lưu ý: hư hỏng do va đập thường KHÔNG thuộc diện bảo hành miễn phí, cần báo phí sửa chữa trước cho khách).

---

### Không bấm được nút nhả ở mặt sau để tháo dây đeo, hoặc dây đeo bị kẹt cứng trong rãnh
- **ID:** lib-a106
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Bụi bẩn/gỉ sét tích tụ trong rãnh trượt dây đeo, hoặc dây đeo bên thứ ba sai kích thước chuẩn gây kẹt.
- **Từ khóa:** dây đeo kẹt, band release, không tháo được dây, nút nhả dây kẹt, kẹt dây đeo

**🔍 Chẩn đoán:** Rãnh trượt dây đeo (band slot) hai bên thân máy dễ tích bụi, mồ hôi khô, gỉ kim loại (với dây kim loại) khiến nút bấm nhả lò xo bị kẹt. Trường hợp khác: dây đeo hãng thứ ba không đúng kích thước chuẩn khiến chốt không khớp, phải lực mạnh mới lắp/tháo được.

**🛠️ Hướng dẫn xử lý:**
1. Xác định model dây đeo: chính hãng Apple hay bên thứ ba (thường là nguyên nhân phổ biến gây kẹt nếu là dây thứ ba giá rẻ, sai dung sai kích thước).
2. Dùng tăm bông khô hoặc bàn chải mềm làm sạch bụi bẩn quanh nút bấm và rãnh trượt hai bên thân máy.
3. Ấn giữ nút nhả (band release button) đồng thời nhẹ nhàng trượt dây đeo ra theo phương ngang, không giật mạnh.
4. Nếu là dây kim loại bị gỉ kẹt, có thể nhỏ 1 giọt cồn isopropyl vào khe để làm trơn nhẹ trước khi thử lại (không dùng dầu nhớt/dầu ăn).
5. Nếu vẫn không tháo được, không cố dùng lực — chuyển kỹ thuật viên có dụng cụ chuyên dụng hỗ trợ.

**🚫 Tuyệt đối không được làm:** Không dùng kìm, tua vít hoặc lực mạnh cạy dây đeo — dễ làm cong/gãy chốt lò xo bên trong thân máy, hư hỏng vĩnh viễn phần khung nhôm/thép. Không tự ý bôi dầu nhớt công nghiệp vào khe trượt.

**💬 Kịch bản tư vấn:** "Dạ trường hợp này thường do bụi bẩn kẹt ở rãnh trượt dây đeo, em sẽ vệ sinh nhẹ nhàng trước khi thử tháo, tránh dùng lực mạnh để không ảnh hưởng khung máy ạ."

**📦 Lưu ý TTBH:** Nếu xử lý tại chỗ được (vệ sinh, thao tác đúng) → không cần TTBH. Nếu chốt lò xo bên trong đã bị cong/gãy → chuyển TTBH; lưu ý phí sửa có thể phát sinh nếu nguyên nhân do dây đeo thứ ba không đạt chuẩn.

---

### Mặt kính Apple Watch bị vênh, hở, tách khỏi khung ở một cạnh dù không rơi va đập
- **ID:** lib-a107
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Dấu hiệu điển hình của pin lithium bị phồng do lão hóa — lỗi an toàn cần xử lý ưu tiên, ngưng sử dụng và ngưng sạc ngay.
- **Từ khóa:** pin phồng, mặt kính bung, kính hở, phồng pin, tách khung, an toàn cháy nổ

**🔍 Chẩn đoán:** Khi pin lithium-ion bên trong Apple Watch phồng lên theo thời gian sử dụng, áp lực từ pin đẩy mặt kính (vốn được dán kín bằng keo) bung nhẹ ra khỏi khung, thường thấy rõ nhất ở một cạnh của máy. Đây LÀ vấn đề an toàn (pin phồng có nguy cơ cháy nổ), không phải chỉ là lỗi thẩm mỹ.

**🛠️ Hướng dẫn xử lý:**
1. Ngay khi phát hiện dấu hiệu này, yêu cầu khách NGƯNG sử dụng và ngưng sạc máy ngay lập tức.
2. Không cố ấn mặt kính vào lại vị trí cũ.
3. Đặt máy trong túi/hộp cách nhiệt, khu vực thông thoáng, tránh xa vật dễ cháy trong lúc chờ xử lý.
4. Lập phiếu chuyển TTBH ưu tiên (khẩn), ghi rõ mô tả "nghi pin phồng" để trung tâm xử lý đúng quy trình an toàn.
5. Thông báo khách không tự ý mang ra tiệm sửa ngoài để cạy kính.

**🚫 Tuyệt đối không được làm:** Không sạc pin, không dùng vật nặng đè ép mặt kính xuống, không dùng dao/vật nhọn cạy mặt kính ra — cực kỳ nguy hiểm, có thể gây chập/cháy pin ngay tại quầy. Không để máy trong túi kín hoàn toàn không thoát nhiệt.

**💬 Kịch bản tư vấn:** "Dạ đây là dấu hiệu pin bị phồng theo thời gian sử dụng ạ, vì lý do an toàn mình cần ngưng sạc và ngưng dùng máy ngay, em sẽ chuyển trung tâm bảo hành xử lý ưu tiên cho anh/chị."

**📦 Lưu ý TTBH:** BẮT BUỘC gửi TTBH ngay, đánh dấu ưu tiên/khẩn vì lý do an toàn cháy nổ — không xử lý tại chỗ dưới bất kỳ hình thức nào.

---

### Apple Watch nóng ran khi đang sạc, màn hình hiện icon nhiệt kế đỏ và không dùng được
- **ID:** lib-a108
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Máy tự kích hoạt cơ chế bảo vệ nhiệt độ khi vượt ngưỡng cho phép (0–35°C khi sạc) — cần làm mát trước, không phải lỗi pin ngay.
- **Từ khóa:** nóng khi sạc, quá nhiệt, nhiệt kế đỏ, overheating, máy nóng ran

**🔍 Chẩn đoán:** Apple Watch có cơ chế tự bảo vệ khi nhiệt độ vượt ngưỡng an toàn lúc sạc (khuyến nghị 0–35°C). Khi quá nóng, máy hiện biểu tượng nhiệt kế đỏ kèm thời gian và tạm ngưng hoạt động để bảo vệ pin. Nguyên nhân thường gặp: sạc dưới ánh nắng trực tiếp, để trong xe nóng, sạc khi vẫn đeo tập luyện cường độ cao, hoặc dùng cáp/adapter không chính hãng.

**🛠️ Hướng dẫn xử lý:**
1. Ngắt máy khỏi sạc, tháo khỏi cổ tay (nếu đang đeo).
2. Di chuyển máy đến nơi thoáng mát, tránh ánh nắng trực tiếp, để máy tự nguội (không dùng quạt thổi trực tiếp/đá lạnh áp vào máy).
3. Chờ vài phút đến khi icon nhiệt kế biến mất rồi mới sạc lại.
4. Kiểm tra cáp sạc/adapter đang dùng có phải chính hãng Apple không — nếu không, đề xuất khách đổi sang phụ kiện chính hãng.
5. Nếu máy vẫn báo nóng dù để nơi mát và dùng đúng phụ kiện → nghi lỗi pin/mạch sạc, chuyển TTBH.

**🚫 Tuyệt đối không được làm:** Không để máy trong tủ lạnh/ngăn đá để làm nguội nhanh — chênh lệch nhiệt độ đột ngột gây đọng hơi nước hỏng mạch. Không tiếp tục ép sạc khi máy đang báo nóng.

**💬 Kịch bản tư vấn:** "Dạ máy đang tự bảo vệ khi nhiệt độ lên cao trong lúc sạc, mình để máy nghỉ ở chỗ mát vài phút sẽ sạc lại bình thường được ạ. Anh/chị đang dùng cáp sạc theo máy hay cáp ngoài để em kiểm tra thêm giúp."

**📦 Lưu ý TTBH:** KHÔNG cần TTBH nếu nguyên nhân là môi trường/phụ kiện và đã hết nóng sau khi để nguội. Chỉ chuyển TTBH nếu máy liên tục báo nóng bất thường dù dùng đúng phụ kiện chính hãng ở môi trường mát.

---

### Máy báo hết dung lượng lưu trữ, không tải được app mới hoặc cập nhật watchOS bị lỗi vì thiếu bộ nhớ
- **ID:** lib-a109
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Dung lượng lưu trữ trong bị chiếm dụng bởi nhạc/ảnh đồng bộ, dữ liệu app tích lũy lâu ngày.
- **Từ khóa:** bộ nhớ đầy, hết dung lượng, storage full, không cài được app, không cập nhật được watchOS

**🔍 Chẩn đoán:** Apple Watch có dung lượng lưu trữ giới hạn tùy đời máy. Khi đầy, máy không cài được app mới, không tải được cập nhật watchOS, đôi khi phản hồi chậm. Thường do nhạc/playlist đồng bộ offline, ảnh đồng bộ, hoặc dữ liệu app tích lũy (đặc biệt app tập luyện/bản đồ) qua thời gian dài.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt trên Watch (hoặc app Apple Watch trên iPhone) → General → Storage/Bộ nhớ để xem dung lượng đang chiếm dụng theo từng mục.
2. Xóa bớt nhạc/playlist đã đồng bộ offline không cần thiết.
3. Xóa ảnh đã đồng bộ vào Watch nếu không cần xem trực tiếp trên máy.
4. Gỡ các app ít dùng ngay trên Watch (nhấn giữ icon → Xóa app) hoặc qua app Watch trên iPhone.
5. Khởi động lại máy rồi thử cài app/cập nhật lại.
6. Nếu vẫn không đủ dung lượng để cập nhật (thường gặp ở Watch Series 3, bộ nhớ nhỏ), hướng dẫn khách hủy ghép nối, cài đặt lại như máy mới rồi cập nhật, sau đó khôi phục từ bản sao lưu.

**🚫 Tuyệt đối không được làm:** Không xóa toàn bộ nội dung (Erase All) khi chưa xác nhận khách đã có bản sao lưu gần nhất trên iPhone. Không ép cài đè app/update khi thanh dung lượng còn báo đỏ — dễ gây lỗi cài đặt dở dang. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ máy đang bị đầy bộ nhớ nên không tải thêm được, mình xóa bớt vài mục ít dùng như nhạc hoặc app không cần thiết là sẽ cập nhật/cài đặt lại bình thường ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây thuần túy là vấn đề quản lý dung lượng, xử lý được hoàn toàn tại quầy.

---

### Vòng Hoạt động (Move/Exercise/Stand) hoặc dữ liệu buổi tập trên Apple Watch không cập nhật lên app Sức khỏe/Fitness trên iPhone, hoặc hai máy hiển thị số liệu lệch nhau
- **ID:** lib-a110
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Mất kết nối tạm thời trong lúc tập, quyền truy cập Sức khỏe cho app Watch bị tắt, đồng bộ iCloud Sức khỏe gặp sự cố, hoặc hai máy đang đăng nhập khác Apple ID.
- **Từ khóa:** không đồng bộ sức khỏe, vòng hoạt động không cập nhật, activity rings, health app không đồng bộ, dữ liệu tập luyện mất

**🔍 Chẩn đoán:** Vòng Hoạt động hoặc dữ liệu tập luyện trên Apple Watch không cập nhật lên app Sức khỏe/Fitness trên iPhone, hoặc hai máy hiển thị số liệu lệch nhau. Nguyên nhân thường gặp: Watch và iPhone mất kết nối trong lúc tập nên dữ liệu chưa kịp truyền, quyền truy cập Sức khỏe cho app Watch bị tắt, đồng bộ iCloud (Sức khỏe) đang gặp sự cố tạm thời, hoặc đang đăng nhập 2 Apple ID khác nhau giữa Watch và iPhone.

**🛠️ Hướng dẫn xử lý:**
1. Đảm bảo Apple Watch và iPhone đang ở gần nhau, kết nối Bluetooth/Wi-Fi ổn định, để máy tự đồng bộ lại (có thể mất vài phút sau khi kết thúc buổi tập).
2. Kiểm tra Cài đặt trên iPhone → Quyền riêng tư & Bảo mật → Sức khỏe → xác nhận app Watch đang được cấp đủ quyền đọc/ghi dữ liệu.
3. Vào app Sức khỏe trên iPhone → biểu tượng cá nhân → kéo xuống kiểm tra mục Đồng bộ hóa iCloud có đang bật và ở trạng thái "Đã đồng bộ" không.
4. Xác nhận Apple Watch và iPhone đang đăng nhập cùng một Apple ID.
5. Khởi động lại cả hai máy nếu dữ liệu vẫn lệch sau khi đã kiểm tra các bước trên.
6. Nếu một buổi tập cụ thể bị thiếu hẳn (không chỉ chậm đồng bộ), giải thích với khách đây có thể là dữ liệu không ghi nhận được do mất kết nối trong lúc tập, không phục hồi lại được.

**🚫 Tuyệt đối không được làm:** Không xóa app Sức khỏe hoặc đăng xuất/đăng nhập lại Apple ID của khách để "thử sửa lỗi" khi chưa được khách đồng ý — có rủi ro ảnh hưởng dữ liệu sức khỏe đã lưu trữ.

**💬 Kịch bản tư vấn:** "Dạ dữ liệu tập luyện cần một chút thời gian để đồng bộ giữa hai máy ạ, mình để Watch gần iPhone và kết nối ổn định thêm vài phút xem đã cập nhật chưa nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề đồng bộ phần mềm/tài khoản, không phải lỗi phần cứng.

---

### Apple Watch bản GPS+Cellular không kích hoạt được gói dữ liệu di động, báo lỗi khi thiết lập eSIM
- **ID:** lib-a111
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Lỗi thường ở phía nhà mạng (gói cước/eSIM chưa xử lý xong) hoặc thiết bị chưa cập nhật phần mềm mới nhất, không phải lỗi phần cứng.
- **Từ khóa:** cellular không kích hoạt, esim lỗi, gói dữ liệu watch, không kích hoạt được sim

**🔍 Chẩn đoán:** Apple Watch bản Cellular dùng eSIM để kích hoạt gói dữ liệu di động qua app Watch trên iPhone. Lỗi kích hoạt thường đến từ phía nhà mạng (đang xử lý gói cước, cần thời gian để đồng bộ hệ thống), tài khoản chưa được nhà mạng phê duyệt gói eSIM, hoặc watchOS/iOS chưa cập nhật bản mới nhất.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách đã đăng ký gói cước Cellular cho Apple Watch với nhà mạng và gói đã được kích hoạt thành công phía nhà mạng chưa.
2. Kiểm tra iPhone và Apple Watch đều đã cập nhật phiên bản hệ điều hành mới nhất.
3. Vào app Watch trên iPhone → My Watch → Cellular → thử lại thao tác thiết lập.
4. Khởi động lại cả hai máy rồi thử kích hoạt lại.
5. Nếu vẫn lỗi, hướng dẫn khách liên hệ tổng đài nhà mạng để kiểm tra trạng thái gói eSIM (đây là bước bắt buộc vì lỗi thường nằm ở phía nhà mạng, ngoài phạm vi xử lý của cửa hàng).

**🚫 Tuyệt đối không được làm:** Không tự ý "reset network settings" trên iPhone của khách khi chưa xin phép — có thể xóa mật khẩu Wi-Fi đã lưu. Không đổ lỗi hoàn toàn cho lỗi máy khi chưa xác minh nguyên nhân từ nhà mạng.

**💬 Kịch bản tư vấn:** "Dạ lỗi kích hoạt eSIM này phần lớn nằm ở phía nhà mạng cần thời gian xử lý gói cước, mình thử cập nhật phần mềm và thiết lập lại giúp anh/chị, nếu vẫn không được thì cần liên hệ tổng đài nhà mạng kiểm tra thêm ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là lỗi kích hoạt dịch vụ/tài khoản với nhà mạng, không phải lỗi phần cứng. Hướng dẫn khách làm việc trực tiếp với nhà mạng.

---

### Apple Watch liên tục kích hoạt cảnh báo té ngã/va chạm giả dù khách không gặp sự cố gì
- **ID:** lib-a112
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Tính năng nhạy với chuyển động va đập mạnh (thể thao, va đập tay vào vật cứng) — hiểu nhầm thành cú ngã/va chạm thật, hoạt động đúng thiết kế.
- **Từ khóa:** fall detection báo giả, crash detection, báo động giả, té ngã giả, cảnh báo khẩn cấp giả

**🔍 Chẩn đoán:** Fall Detection (từ Series 4) và Crash Detection (từ Series 8/SE 2/Ultra) dùng cảm biến gia tốc và con quay hồi chuyển để nhận diện cú ngã/va chạm mạnh. Các hoạt động có chuyển động tay mạnh/đột ngột như chơi thể thao đối kháng, nhảy, làm rơi tay đập vào bàn, đi xe địa hình xóc mạnh... dễ khiến máy nhận nhầm là té ngã/tai nạn thật, gây báo động giả liên tục kèm đếm ngược gọi khẩn cấp.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích cho khách đây là tính năng an toàn hoạt động đúng thiết kế, không phải lỗi máy.
2. Hướng dẫn khách cách hủy cảnh báo khi báo giả: nhấn "Tôi ổn" (I'm OK) hoặc Hủy nếu đang đếm ngược.
3. Nếu khách thường xuyên chơi thể thao mạnh/vận động đặc thù gây báo giả nhiều lần, hướng dẫn vào app Watch trên iPhone → Emergency SOS → tùy chỉnh Fall Detection sang "Chỉ khi tập luyện" hoặc tắt hẳn.
4. Với Crash Detection, tính năng này không thể tắt hoàn toàn trên các dòng có tính năng này (theo thiết kế an toàn của Apple).
5. Khuyến khích khách chỉ tắt tạm thời khi thực sự cần, vì tính năng có giá trị cấp cứu thực sự khi cần thiết.

**🚫 Tuyệt đối không được làm:** Không tự ý khuyên khách tắt vĩnh viễn Fall Detection nếu khách thuộc nhóm cao tuổi hoặc có nhu cầu an toàn — nên tư vấn cân nhắc kỹ, tính năng này có thể cứu mạng trong tình huống khẩn cấp thật.

**💬 Kịch bản tư vấn:** "Dạ đây là tính năng an toàn của máy hoạt động đúng chức năng ạ, khi máy nhận chuyển động mạnh giống té ngã thì sẽ cảnh báo, mình chỉ cần bấm 'Tôi ổn' để hủy. Nếu anh/chị hay tập môn thể thao mạnh thì mình có thể chỉnh lại chế độ để đỡ báo giả."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là tính năng hoạt động đúng thiết kế, chỉ cần tư vấn tùy chỉnh cài đặt phù hợp với nhu cầu sử dụng.

---

### Khách phản ánh vùng da dưới đáy máy hoặc dây đeo bị đỏ, ngứa, khó chịu sau một thời gian đeo
- **ID:** lib-a113
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Kích ứng da thường do đeo quá chặt gây bí, nhạy cảm với niken trong khung/dây kim loại hoặc chất kết dính ở dây đeo — không phải lỗi thiết bị.
- **Từ khóa:** kích ứng da, dị ứng dây đeo, ngứa cổ tay, mẩn đỏ, dị ứng niken

**🔍 Chẩn đoán:** Theo Apple, các nguyên nhân phổ biến gây kích ứng da gồm: (1) niken có trong khung thép không gỉ, dây kim loại, nam châm — dù hàm lượng đã dưới ngưỡng an toàn châu Âu nhưng một số người vẫn nhạy cảm; (2) chất kết dính (acrylate) trong vỏ máy/một số dây đeo; (3) đeo quá chặt gây bí da hoặc quá lỏng gây ma sát liên tục. Đây là phản ứng da cá nhân, không phải lỗi sản xuất của máy.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách mức độ khó chịu: đỏ nhẹ/ngứa nhẹ hay sưng/nổi mụn nước rõ rệt.
2. Hướng dẫn khách nới lỏng dây đeo vừa phải — nên vừa khít nhưng không bí, để da "thở" được, tháo máy ra vài giờ mỗi ngày nếu có thể.
3. Vệ sinh mặt sau máy và dây đeo thường xuyên bằng khăn ẩm, lau khô trước khi đeo lại, đặc biệt sau khi ra mồ hôi/tập luyện.
4. Đề xuất khách thử đổi sang dây đeo chất liệu khác ít gây kích ứng hơn (ví dụ dây silicone/fluoroelastomer thay vì dây kim loại/da) nếu nghi ngờ dị ứng niken.
5. Nếu tình trạng đỏ/sưng/ngứa kéo dài hoặc nghiêm trọng, khuyên khách tạm ngưng đeo và tham khảo ý kiến bác sĩ da liễu.

**🚫 Tuyệt đối không được làm:** Không chẩn đoán hay kết luận tình trạng da của khách (viêm da, dị ứng gì cụ thể) — nhân viên bán lẻ không có chuyên môn y tế, chỉ đưa ra hướng dẫn sử dụng đúng cách. Không khẳng định đây là lỗi sản phẩm để đổi trả nếu nguyên nhân rõ ràng là do da nhạy cảm cá nhân.

**💬 Kịch bản tư vấn:** "Dạ trường hợp này khá phổ biến, thường do đeo hơi chặt hoặc da nhạy cảm với chất liệu dây thôi ạ, không phải lỗi máy. Anh/chị thử nới lỏng dây và vệ sinh thường xuyên hơn xem có đỡ không, nếu vẫn khó chịu thì nên đi khám da liễu để được tư vấn kỹ hơn ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây không phải lỗi kỹ thuật thiết bị. Có thể tư vấn khách đổi loại dây đeo khác (bán thêm) nếu phù hợp.

---

### Màn hình Apple Watch tự động mở app, cuộn màn hình, hoặc gọi điện dù không ai chạm vào
- **ID:** lib-a114
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Hiện tượng ghost touch được cộng đồng và Apple ghi nhận trên một số model — có thể do độ ẩm/dán màn hình bên thứ ba (phần mềm) hoặc lớp cảm ứng lỗi (phần cứng), cần phân biệt.
- **Từ khóa:** ghost touch, màn hình tự chạm, tự mở app, cảm ứng ma, màn hình lỗi tự động

**🔍 Chẩn đoán:** Ghost touch là hiện tượng màn hình tự nhận thao tác chạm dù không có tiếp xúc thật, khiến máy tự mở app, cuộn liên tục, hoặc thực hiện thao tác ngoài ý muốn (có trường hợp tự gọi điện SOS). Đây là vấn đề Apple đã ghi nhận trên một số dòng máy đời mới, có thể liên quan đến độ ẩm/mồ hôi trên màn hình, lớp bảo vệ màn hình kém chất lượng, hoặc lỗi phần mềm — cần loại trừ từng nguyên nhân trước khi kết luận lỗi phần cứng.

**🛠️ Hướng dẫn xử lý:**
1. Lau khô hoàn toàn màn hình bằng khăn mềm sạch, kiểm tra không còn giọt nước/mồ hôi đọng.
2. Gỡ bỏ mọi miếng dán màn hình/ốp bảo vệ của bên thứ ba đang dùng — đây là nguyên nhân phổ biến gây ghost touch.
3. Khởi động lại máy cưỡng chế (giữ nút bên + Digital Crown 10 giây).
4. Kiểm tra và cập nhật lên bản watchOS mới nhất — Apple đã phát hành một số bản vá liên quan đến hiện tượng này.
5. Nếu vẫn tái diễn sau khi đã lau khô, gỡ dán màn hình và cập nhật phần mềm → ghi nhận lại tần suất/hoàn cảnh xảy ra, chuyển TTBH kiểm tra phần cứng màn hình.

**🚫 Tuyệt đối không được làm:** Không vội kết luận đây là lỗi phần cứng ngay khi chưa loại trừ nguyên nhân độ ẩm và dán màn hình bên thứ ba — hai nguyên nhân này chiếm phần lớn trường hợp thực tế.

**💬 Kịch bản tư vấn:** "Dạ mình thử lau khô màn hình, gỡ miếng dán đang dùng và cập nhật phần mềm mới nhất trước ạ, phần lớn trường hợp là do độ ẩm hoặc miếng dán không chính hãng. Nếu làm hết các bước mà vẫn còn thì em sẽ chuyển kiểm tra kỹ hơn cho anh/chị."

**📦 Lưu ý TTBH:** Xử lý tại chỗ trước (lau khô, gỡ dán, cập nhật phần mềm). Nếu vẫn tái diễn sau khi loại trừ hết nguyên nhân trên → chuyển TTBH kiểm tra phần cứng màn hình/cảm ứng.

---

### Quãng đường, tốc độ (pace) hiển thị trong app Tập luyện sai lệch nhiều so với thực tế khi chạy/đạp xe ngoài trời
- **ID:** lib-a115
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Máy chưa được hiệu chỉnh (calibrate) đủ dữ liệu vận động cá nhân, hoặc tín hiệu GPS bị che khuất bởi nhà cao tầng/tán cây.
- **Từ khóa:** gps sai, quãng đường sai, pace sai, hiệu chỉnh gps, calibrate, đo sai khoảng cách

**🔍 Chẩn đoán:** Độ chính xác GPS và quãng đường phụ thuộc vào tín hiệu vệ tinh (dễ bị nhiễu ở khu vực nhà cao tầng, đường hầm, rừng cây rậm) và dữ liệu hiệu chỉnh cá nhân (sải chân, tốc độ quen thuộc) mà máy học được qua các buổi tập ngoài trời. Máy mới hoặc ít dùng ngoài trời thường đo sai lệch nhiều hơn do chưa đủ dữ liệu hiệu chỉnh.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Location Services và Motion & Fitness (Cài đặt trên iPhone → Quyền riêng tư) đã bật cho ứng dụng Watch/Tập luyện.
2. Hướng dẫn khách thực hiện hiệu chỉnh: đi bộ hoặc chạy ở tốc độ quen thuộc ngoài trời, khu vực thoáng (không nhà cao tầng che khuất) trong khoảng 20 phút, có thể chia nhiều buổi.
3. Khuyến khích hiệu chỉnh riêng cho từng tốc độ khách hay tập (đi bộ, chạy chậm, chạy nhanh) để dữ liệu chính xác hơn.
4. Đảm bảo thông tin cá nhân (chiều cao, cân nặng, sải chân) trong app Sức khỏe được cập nhật đúng.
5. Nếu vẫn sai lệch nhiều dù đã hiệu chỉnh và tập ở nơi tín hiệu tốt, kiểm tra thêm phiên bản watchOS đã cập nhật mới nhất chưa.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy lỗi GPS ngay khi khách mới hỏi lần đầu — sai số ban đầu là bình thường với máy chưa hiệu chỉnh, cần hướng dẫn hiệu chỉnh trước khi kết luận lỗi phần cứng.

**💬 Kịch bản tư vấn:** "Dạ máy cần một thời gian 'học' để đo chính xác hơn ạ, anh/chị chạy hoặc đi bộ ngoài trời khoảng 20 phút ở khu vực thoáng để máy hiệu chỉnh, sau đó số liệu sẽ chuẩn hơn nhiều."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH ở bước đầu — hướng dẫn hiệu chỉnh trước. Chỉ xem xét TTBH nếu sai số vẫn rất lớn sau khi đã hiệu chỉnh đúng cách và tập ở khu vực tín hiệu tốt.

---

### Khách mang máy cũ đến, khi ghép nối yêu cầu nhập mật khẩu Apple Account của chủ cũ mà khách không có
- **ID:** lib-a116
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Chủ cũ chưa hủy ghép nối (Unpair)/xóa Activation Lock trước khi bán/tặng máy — tính năng chống trộm, không thể bỏ qua nếu không có thông tin chủ cũ.
- **Từ khóa:** activation lock, khóa kích hoạt, máy cũ bị khóa, tài khoản chủ cũ, không unpair được

**🔍 Chẩn đoán:** Activation Lock tự động bật khi Apple Watch được ghép nối với tài khoản Apple Account của chủ sở hữu, nhằm chống trộm/thất lạc. Nếu chủ cũ bán/tặng máy mà không thực hiện Unpair đúng cách (qua app Watch → chọn máy → Unpair Apple Watch, hoặc Erase từ iCloud.com), máy vẫn bị khóa và yêu cầu mật khẩu Apple Account của chủ cũ khi ghép nối với iPhone mới.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách nguồn gốc máy: mua lại từ ai, có giữ liên lạc được với người bán không.
2. Nếu còn liên lạc được với chủ cũ: hướng dẫn chủ cũ đăng nhập iCloud.com → Tìm thiết bị → chọn Apple Watch → Erase Apple Watch để gỡ Activation Lock từ xa, hoặc chủ cũ trực tiếp Unpair qua app Watch trên iPhone của họ.
3. Nếu không liên lạc được với chủ cũ, giải thích rõ với khách: đây là cơ chế bảo mật của Apple, cửa hàng KHÔNG có công cụ hoặc quyền hạn để gỡ khóa thay chủ sở hữu.
4. Khuyên khách yêu cầu người bán cũ hỗ trợ, hoặc liên hệ trực tiếp Apple kèm hóa đơn/chứng từ mua bán hợp lệ để được hỗ trợ xác minh chủ sở hữu.

**🚫 Tuyệt đối không được làm:** Không cam kết hoặc tìm cách "bẻ khóa" Activation Lock dưới bất kỳ hình thức nào — đây là hành vi vi phạm chính sách Apple và có thể liên quan đến máy gian lận/trộm cắp. Không nhận sửa chữa/thu mua máy còn dính Activation Lock chưa rõ nguồn gốc.

**💬 Kịch bản tư vấn:** "Dạ máy này đang bị khóa kích hoạt bởi tài khoản của chủ trước đó ạ, để dùng được thì cần chủ cũ hỗ trợ gỡ khóa từ xa hoặc trực tiếp trên máy của họ, cửa hàng mình không có quyền can thiệp vào bước này vì đây là tính năng bảo mật chống trộm của Apple."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề tài khoản/bảo mật, không phải lỗi phần cứng. Hướng dẫn khách làm việc với chủ cũ hoặc Apple Support trực tiếp kèm chứng từ mua bán.

---

### Âm thanh loa bị rè, nghẹt hoặc rất nhỏ, giọng nói qua micro không rõ sau khi máy bị vào nước/đổ mồ hôi nhiều
- **ID:** lib-a117
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Nước còn đọng trong loa/micro làm cản màng loa rung — thường tự hết sau khi thoát nước đúng cách, không nhất thiết là hỏng linh kiện.
- **Từ khóa:** loa rè, mic nghẹt, âm thanh nhỏ, loa nghẹt nước, âm thanh rè sau khi bơi

**🔍 Chẩn đoán:** Loa và micro của Apple Watch có các lỗ thoát khí nhỏ dễ đọng nước sau khi bơi, tắm hoặc đổ mồ hôi nhiều khi tập luyện. Nước đọng lại cản màng loa rung bình thường, gây ra âm thanh nghẹt, rè hoặc nhỏ bất thường. Đây là hiện tượng tạm thời, khác với hỏng linh kiện loa/mic vĩnh viễn.

**🛠️ Hướng dẫn xử lý:**
1. Dùng chức năng Water Lock (Control Center → biểu tượng giọt nước) rồi giữ Digital Crown đến khi hiện chữ "Unlocked" — máy sẽ phát chuỗi âm thanh đẩy nước ra khỏi loa.
2. Lau khô toàn bộ thân máy bằng khăn không xơ, kiểm tra không còn giọt nước ở các khe loa/mic.
3. Với máy từ Series 10 trở lên, có thể dùng cọ mềm chải nhẹ quanh lỗ loa để hỗ trợ đẩy dị vật/nước ra.
4. Để máy khô tự nhiên qua đêm ở nơi thoáng khí, tránh dùng máy sấy nhiệt cao hoặc để gần nguồn nhiệt.
5. Kiểm tra lại âm lượng trong Cài đặt → Âm thanh & Haptic, đảm bảo không bị để chế độ im lặng/Không làm phiền.
6. Nếu sau khi đã đẩy nước và để khô hoàn toàn (24 giờ) mà âm thanh vẫn rè/nghẹt → chuyển TTBH kiểm tra màng loa.

**🚫 Tuyệt đối không được làm:** Không dùng khí nén xịt trực tiếp mạnh vào loa/mic, không nhét tăm bông hoặc vật nhọn vào lỗ loa, không sấy nhiệt độ cao — đều có thể đẩy nước sâu hơn hoặc làm hỏng màng loa.

**💬 Kịch bản tư vấn:** "Dạ đây là do nước còn đọng lại trong loa sau khi bơi/đổ mồ hôi thôi ạ, em hướng dẫn anh/chị dùng tính năng đẩy nước và để máy khô tự nhiên, thường sẽ hết rè sau vài giờ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH ở bước đầu — hướng dẫn đẩy nước và để khô tự nhiên trước. Chỉ chuyển TTBH nếu âm thanh vẫn rè/nghẹt sau 24 giờ để khô hoàn toàn.

---

### Máy báo đang tải/cài đặt cập nhật watchOS nhưng đứng yên rất lâu ở màn hình "Preparing Update" hoặc "Verifying Update"
- **ID:** lib-a118
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Kết nối mạng chập chờn, pin/lưu trữ không đủ, hoặc máy chủ Apple quá tải trong đợt phát hành. Khác lib-a42 (treo ở logo Apple SAU khi khởi động lại) — đây là treo ở màn hình chữ Preparing/Verifying TRƯỚC khi khởi động lại.
- **Từ khóa:** cập nhật treo, preparing update, verifying update, watchos kẹt cập nhật, update đứng yên

**🔍 Chẩn đoán:** Quá trình cập nhật watchOS qua nhiều bước (tải về, chuẩn bị, xác minh, cài đặt) và cần cả Apple Watch lẫn iPhone kết nối Wi-Fi ổn định, pin đủ (khuyến nghị trên 50%), đủ dung lượng trống. Đứng yên vài phút ở "Preparing"/"Verifying" là bình thường, nhưng nếu kéo dài quá 30–45 phút không nhúc nhích thì cần can thiệp. Khác với treo ở logo Apple (xảy ra SAU khi máy khởi động lại để cài đặt — xem mục lỗi riêng đã có sẵn trong thư viện), đây là giai đoạn TRƯỚC đó, máy chưa khởi động lại.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra cả Apple Watch và iPhone đang kết nối cùng mạng Wi-Fi ổn định, không dùng mạng di động để cập nhật.
2. Đặt Apple Watch lên sạc trong lúc chờ (cập nhật cần pin đủ, máy có thể tự tạm dừng nếu pin thấp).
3. Nếu đã chờ quá 30–45 phút không tiến triển, thử khởi động lại cưỡng chế Apple Watch (giữ nút bên + Digital Crown 10 giây) rồi vào lại app Watch trên iPhone để tiếp tục tải.
4. Kiểm tra dung lượng lưu trữ còn trống trên Watch (xem mục lib-a109 "Bộ nhớ đầy" nếu cần), xóa bớt nếu thiếu chỗ cho gói cập nhật.
5. Nếu máy chủ Apple đang quá tải do vừa phát hành bản cập nhật lớn, đề xuất khách thử lại sau vài giờ.
6. Nếu vẫn treo sau khi đã thử hết các bước trên, hướng dẫn hủy ghép nối và cập nhật lại từ đầu như máy mới (có sao lưu để khôi phục).

**🚫 Tuyệt đối không được làm:** Không rút sạc hoặc tắt nguồn đột ngột giữa lúc máy đang cài đặt cập nhật (khác với giai đoạn "Preparing/Verifying" chưa bắt đầu cài) — có thể làm hỏng phần mềm hệ thống, biến máy thành "gạch". Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ bước chuẩn bị/xác minh cập nhật có thể mất một chút thời gian, mình để máy trên sạc và giữ Wi-Fi ổn định giúp em nhé. Nếu quá lâu không nhúc nhích thì mình sẽ khởi động lại và thử tiếp ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — xử lý được tại quầy bằng các bước trên. Chỉ cân nhắc TTBH nếu sau khi cài lại từ đầu (Unpair + setup as new) vẫn không cập nhật được, nghi ngờ lỗi bộ nhớ trong.

---

### Máy trước đây dùng bơi lội bình thường, gần đây bắt đầu báo lỗi/vào nước dù không thay đổi cách sử dụng
- **ID:** lib-a119
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Gioăng cao su chống nước lão hóa theo thời gian hoặc bị ăn mòn bởi hóa chất (nước hoa, dung môi, xà phòng, kem chống nắng) — khả năng chống nước không phải vĩnh viễn và không thể phục hồi lại.
- **Từ khóa:** chống nước suy giảm, gioăng hỏng, hóa chất ăn mòn, nước hoa làm hỏng chống nước, mất chống nước

**🔍 Chẩn đoán:** Khả năng chống nước của Apple Watch dựa vào các gioăng cao su và lớp phủ tại các khe hở (Digital Crown, nút bên, loa). Theo Apple, khả năng này KHÔNG bền vĩnh viễn — suy giảm dần theo thời gian sử dụng, va đập, hoặc tiếp xúc với hóa chất như nước hoa, dung môi, chất tẩy rửa, xà phòng, kem chống nắng, mồ hôi có độ mặn/axit cao. Apple cũng không có dịch vụ "kiểm tra lại" hoặc "làm kín lại" khả năng chống nước sau khi đã suy giảm.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách về thói quen sử dụng: có thường xuyên xịt nước hoa/dùng kem chống nắng ngay trước khi đeo máy không, máy đã dùng bao lâu, có từng va đập không.
2. Giải thích cho khách đây là hiện tượng lão hóa tự nhiên của gioăng cao su, không phải lỗi sản xuất.
3. Khuyến nghị khách tránh xịt nước hoa/dùng hóa chất trực tiếp lên máy, đợi khô hẳn tay trước khi đeo lại sau khi dùng kem/dung dịch.
4. Với máy đã lâu năm hoặc từng va đập mạnh, khuyên hạn chế các hoạt động dưới nước dù trước đây vẫn dùng bình thường.
5. Nếu nước vào gây ảnh hưởng chức năng (mờ màn hình, chập chờn), hướng dẫn dùng Water Lock đẩy nước và để khô, theo dõi thêm; nếu không cải thiện, chuyển TTBH đánh giá mức độ hư hỏng (lưu ý: hư hỏng do nước thường KHÔNG thuộc diện bảo hành).

**🚫 Tuyệt đối không được làm:** Không cam kết với khách rằng máy "vẫn chống nước tốt như mới" chỉ vì còn trong thời hạn bảo hành — khả năng chống nước suy giảm theo thời gian sử dụng thực tế, không theo thời hạn bảo hành.

**💬 Kịch bản tư vấn:** "Dạ khả năng chống nước của Apple Watch sẽ giảm dần theo thời gian dùng và tiếp xúc hóa chất như nước hoa, kem chống nắng ạ, nên dù máy vẫn còn bảo hành thì mình cũng nên hạn chế cho máy tiếp xúc nước nhiều nếu đã dùng lâu."

**📦 Lưu ý TTBH:** Tùy tình huống: nếu chỉ là tư vấn phòng ngừa → không cần TTBH. Nếu máy đã bị nước vào gây lỗi chức năng thật → chuyển TTBH, LƯU Ý rõ với khách hư hỏng do nước/hóa chất thường KHÔNG được bảo hành miễn phí.

---

### Sau khi bơi xong, màn hình Apple Watch không nhận thao tác chạm, biểu tượng giọt nước vẫn hiện trên màn hình
- **ID:** lib-a120
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Water Lock cần được tắt thủ công bằng thao tác giữ Digital Crown, không tự động tắt khi khô nước — khách chưa biết thao tác này.
- **Từ khóa:** water lock không tắt, màn hình không phản hồi sau khi bơi, khóa cảm ứng, unlock digital crown

**🔍 Chẩn đoán:** Water Lock là chế độ khóa cảm ứng màn hình chủ động (bật tự động khi bắt đầu bài tập Bơi lội, hoặc bật thủ công qua Control Center) nhằm tránh thao tác nhầm khi ở dưới nước. Chế độ này KHÔNG tự tắt khi máy khô — người dùng phải chủ động giữ Digital Crown để tắt và kích hoạt đẩy nước ra khỏi loa. Nhiều khách chưa biết thao tác này nên tưởng máy bị lỗi màn hình cảm ứng.

**🛠️ Hướng dẫn xử lý:**
1. Hướng dẫn khách giữ (nhấn và giữ) Digital Crown cho đến khi màn hình hiện chữ "Unlocked".
2. Máy sẽ phát ra chuỗi âm thanh để đẩy nước khỏi loa — đây là bước bình thường, không phải lỗi.
3. Lưu ý với máy chạy watchOS 8 trở về trước: thao tác là XOAY Digital Crown thay vì giữ, cần hướng dẫn đúng theo phiên bản phần mềm khách đang dùng.
4. Sau khi tắt Water Lock, thử chạm màn hình lại để xác nhận cảm ứng hoạt động bình thường.
5. Nếu đã thực hiện đúng thao tác mà màn hình vẫn không phản hồi cảm ứng → kiểm tra thêm các bước ở mục lib-a114 "ghost touch/màn hình không phản hồi" hoặc chuyển TTBH.

**🚫 Tuyệt đối không được làm:** Không vội kết luận máy hỏng cảm ứng ngay khi khách mô tả "màn hình không bấm được" sau khi bơi — cần hỏi rõ và hướng dẫn tắt Water Lock trước tiên, đây là nguyên nhân phổ biến nhất.

**💬 Kịch bản tư vấn:** "Dạ đây không phải lỗi máy đâu ạ, sau khi bơi máy tự khóa cảm ứng để tránh chạm nhầm dưới nước, mình chỉ cần giữ nút vặn Digital Crown đến khi hiện chữ Unlocked là dùng lại bình thường."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là thao tác sử dụng chưa đúng, không phải lỗi thiết bị. Chỉ xem xét TTBH nếu màn hình vẫn không phản hồi sau khi đã tắt Water Lock đúng cách.

---

### Apple Watch đã kết nối với iPhone (icon xanh) nhưng không rung/hiện thông báo tin nhắn, cuộc gọi, app như bình thường
- **ID:** lib-a121
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Do cài đặt "Mirror my iPhone" bị tắt, Do Not Disturb/Focus đang bật, hoặc app cụ thể bị tắt thông báo trên Watch — hầu hết là lỗi cài đặt, không phải lỗi kết nối.
- **Từ khóa:** không nhận thông báo, notification không hiện, mirror my iphone, không rung thông báo, mất thông báo

**🔍 Chẩn đoán:** Khi Watch đã kết nối tốt (icon iPhone màu xanh) nhưng vẫn không nhận thông báo, nguyên nhân thường KHÔNG liên quan đến kết nối mà nằm ở cài đặt thông báo: chế độ "Mirror my iPhone" (đồng bộ y hệt cài đặt thông báo của iPhone) đang tắt, chế độ Tập trung/Không làm phiền (Focus/Do Not Disturb) đang bật trên một trong hai máy, cổ tay đang không được máy phát hiện (Wrist Detection), hoặc app cụ thể đã bị tắt thông báo riêng trên Watch.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Control Center trên cả Watch và iPhone xem có đang bật Focus/Không làm phiền không, tắt đi nếu khách không chủ ý bật.
2. Vào app Watch trên iPhone → My Watch → Notifications → kiểm tra "Mirror my iPhone" hoặc cài đặt riêng cho từng app đang ở trạng thái đúng như khách mong muốn.
3. Với từng app cụ thể bị thiếu thông báo (ví dụ Tin nhắn, Zalo...), kiểm tra riêng mục thông báo của app đó trong danh sách Notifications.
4. Kiểm tra Wrist Detection đang bật (Cài đặt trên Watch → Mật mã) — nếu tắt, một số tính năng thông báo/khóa màn hình tự động có thể hoạt động khác đi.
5. Khởi động lại cả hai máy nếu đã kiểm tra cài đặt đúng mà vẫn không nhận được thông báo.

**🚫 Tuyệt đối không được làm:** Không vội hướng dẫn hủy ghép nối/ghép nối lại ngay khi chưa kiểm tra hết các cài đặt thông báo cơ bản — phần lớn trường hợp chỉ là do cài đặt, xử lý được nhanh mà không cần thiết lập lại toàn bộ máy.

**💬 Kịch bản tư vấn:** "Dạ máy đang kết nối bình thường ạ, khả năng cao là do cài đặt thông báo hoặc đang bật chế độ Tập trung/Không làm phiền thôi, em kiểm tra lại phần cài đặt Notifications giúp anh/chị nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — hầu như luôn là vấn đề cài đặt, xử lý hoàn toàn được tại quầy.

---

### Khách hỏi vì sao ảnh chụp trên iPhone 18 Pro/Pro Max lúc mờ hậu cảnh nhiều lúc lại rõ hết, hoặc không biết chỉnh khẩu độ camera chính ở đâu
- **ID:** lib-a122
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone 18 Pro là dòng iPhone đầu tiên có camera chính khẩu độ vật lý thay đổi được (f/1.48-f/4.0), mặc định máy tự chọn khẩu độ theo cảnh chụp — không phải lỗi máy.
- **Từ khóa:** khẩu độ thay đổi, variable aperture, camera 18 pro, chụp ảnh mờ hậu cảnh, f/1.48

**🔍 Chẩn đoán:** iPhone 18 Pro/Pro Max là dòng iPhone đầu tiên có camera Fusion chính với khẩu độ vật lý thay đổi được giữa 4 mức: f/1.48, f/1.8, f/2.8, f/4.0 (trước đây khẩu độ camera iPhone luôn cố định). Ở chế độ chụp ảnh thông thường, máy TỰ ĐỘNG chọn khẩu độ phù hợp theo điều kiện ánh sáng và loại chủ thể — khẩu độ càng nhỏ (f/4.0) thì độ sâu trường ảnh càng lớn, hậu cảnh rõ nét hơn thay vì bị xóa phông. Khách có thể hiểu nhầm đây là lỗi lấy nét/chụp không đẹp.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích cho khách đây là tính năng mới của camera 48MP, không phải lỗi lấy nét.
2. Chỉ khách vào chế độ chụp ảnh chuyên nghiệp (Chụp ảnh → biểu tượng điều khiển thủ công) để tự chọn khẩu độ mong muốn thay vì để máy tự động.
3. Hướng dẫn khách thử chụp cùng 1 chủ thể ở khẩu độ f/1.48 (hậu cảnh mờ nhiều, hợp chân dung) và f/4.0 (hậu cảnh rõ hơn, hợp phong cảnh/nhóm đông người) để thấy khác biệt trực quan.
4. Nhắc khách chế độ Chân dung (Portrait) vẫn hoạt động độc lập với việc chỉnh khẩu độ thủ công này.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy bị lỗi camera/lấy nét khi khách mới thấy hậu cảnh rõ hơn hoặc mờ hơn bình thường — đây là hoạt động đúng thiết kế của khẩu độ thay đổi, cần giải thích rõ trước khi nhận định lỗi.

**💬 Kịch bản tư vấn:** "Dạ đây là tính năng camera mới của 18 Pro cho phép tự chỉnh độ mở ống kính như máy ảnh chuyên nghiệp ạ, không phải lỗi máy đâu. Để em chỉ anh/chị cách chỉnh thử để thấy sự khác biệt nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là tính năng camera mới hoạt động đúng thiết kế, chỉ cần hướng dẫn khách sử dụng.

---

### Khách hỏi tính năng 'Apple Reference Image'/'ảnh xác thực' trên iPhone 18 Pro là gì, dùng để làm gì, tại sao ảnh chụp không thấy tính năng này
- **ID:** lib-a123
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Tính năng xác thực ảnh gốc mới (opt-in, chỉ hoạt động với camera chính, tạo thêm 1 bản 'âm bản số' mã hóa) — nhân viên cần hiểu đúng phạm vi để tư vấn không quá lời.
- **Từ khóa:** apple reference image, xác thực ảnh, ảnh thật, âm bản số, chống deepfake, ảnh ai

**🔍 Chẩn đoán:** Apple Reference Image là tính năng MỚI, CHỈ CÓ trên iPhone 18 Pro/Pro Max, dùng để chứng minh một bức ảnh là ảnh thật chụp bằng cảm biến camera chính của máy (không phải AI tạo ra, không bị chỉnh sửa) tại một thời điểm cụ thể. Máy lưu song song bản ảnh thường (chỉnh sửa được) và một "âm bản số" được ký mã hóa ngay lúc chụp. Đây là tính năng OPT-IN (khách phải tự bật), CHỈ hoạt động với camera chính (không áp dụng ống kính góc siêu rộng/tele). Việc xác minh ảnh thật cần gửi âm bản lên máy chủ Apple (Private Cloud Compute) để đối chiếu, không xác minh được ngay tại chỗ trên máy.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích khách đây là tính năng optional, không tự động bật sẵn — cần vào Cài đặt Camera để bật trước khi chụp nếu muốn dùng.
2. Nói rõ tính năng này CHỨNG MINH ảnh chưa bị chỉnh sửa/không phải AI tạo — KHÔNG chứng minh vật/người trong ảnh có thật hay không (ví dụ chụp lại một vật thể do AI tạo ra vẫn cho ra "ảnh thật" theo nghĩa chưa chỉnh sửa).
3. Nếu khách hỏi vì sao ảnh cũ hoặc ảnh chụp bằng ống kính khác không có tính năng này: giải thích rõ giới hạn CHỈ áp dụng camera chính, CHỈ áp dụng ảnh chụp SAU khi đã bật tính năng.
4. Không cần thao tác demo xác minh đầy đủ tại quầy (cần kết nối máy chủ Apple) — chỉ cần demo bước BẬT tính năng trong Cài đặt nếu khách muốn xem.

**🚫 Tuyệt đối không được làm:** Không quảng cáo quá lời rằng tính năng này "chứng minh 100% ảnh không có AI" hay "xác thực được mọi bức ảnh" — dễ gây hiểu lầm, ảnh hưởng uy tín tư vấn khi khách tìm hiểu thêm sau này. Không hướng dẫn khách quy trình xác minh qua máy chủ Apple như một kỹ thuật viên — đây là tính năng phần mềm, ngoài phạm vi tư vấn tại quầy.

**💬 Kịch bản tư vấn:** "Dạ đây là tính năng mới giúp chứng minh ảnh chụp bằng camera chính chưa bị chỉnh sửa hay ghép AI ạ, mình cần bật trong Cài đặt Camera trước khi chụp thì mới áp dụng được cho ảnh đó, chứ không phải mọi ảnh trên máy đều tự động có tính năng này đâu."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là tính năng phần mềm, không liên quan phần cứng.

---

### Dynamic Island trên iPhone 18 Pro hiển thị cùng lúc nhiều thông báo/hoạt động (Live Activities) hơn máy cũ, khách hoặc nhân viên tưởng bị lỗi hiển thị/giật màn hình
- **ID:** lib-a124
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Dynamic Island đã thiết kế lại, thu nhỏ cảm biến Face ID để hiển thị được tối đa 3 Live Activities cùng lúc — là tính năng mới, không phải lỗi phần mềm.
- **Từ khóa:** dynamic island mới, live activities, hiển thị nhiều hoạt động, 18 pro dynamic island

**🔍 Chẩn đoán:** Trên iPhone 18 Pro/Pro Max, Apple thu gọn cụm cảm biến Face ID trong Dynamic Island, tạo thêm không gian để hiển thị tối đa 3 Live Activities cùng lúc: một bên trái, một bên phải, và một hoạt động thứ ba trải dài qua "vùng chết" ở giữa (khu vực cảm biến). Đây là thay đổi giao diện mới, có thể khiến người mới dùng hoặc quen máy cũ (chỉ hiển thị 1 Live Activity) cảm thấy lạ hoặc nghĩ máy bị lỗi hiển thị/chồng chéo icon.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích đây là thiết kế Dynamic Island mới, không phải lỗi hiển thị.
2. Demo cho khách vài Live Activities thực tế cùng lúc (ví dụ: nhạc đang phát + hẹn giờ + điều hướng bản đồ) để thấy 3 khu vực hiển thị tách biệt rõ ràng, không chồng lấn.
3. Nếu khách phàn nàn Dynamic Island "che khuất" nội dung ứng dụng đang mở, hướng dẫn kiểm tra app đó đã cập nhật bản mới nhất hỗ trợ đúng layout Dynamic Island mới chưa.
4. Nếu vẫn thấy chữ/icon bị cắt xén bất thường ở vùng giữa hai bên (khác với việc hiển thị nhiều hoạt động bình thường), ghi nhận lại ứng dụng cụ thể và tình huống — có thể là lỗi hiển thị riêng của ứng dụng đó (chưa tối ưu), không phải lỗi phần cứng máy.

**🚫 Tuyệt đối không được làm:** Không vội kết luận máy lỗi màn hình/phần cứng khi khách mới thấy Dynamic Island hiển thị nhiều nội dung hơn bình thường — đây là thay đổi thiết kế đã công bố chính thức.

**💬 Kịch bản tư vấn:** "Dạ đây là Dynamic Island thiết kế mới trên 18 Pro, có thể hiển thị nhiều hoạt động cùng lúc hơn máy cũ ạ, không phải lỗi hiển thị đâu, để em demo thử cho anh/chị xem nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — là thay đổi giao diện phần mềm/thiết kế mới. Chỉ xem xét TTBH nếu xác nhận rõ là lỗi hiển thị phần cứng thật (ví dụ: điểm ảnh chết, sọc màn hình) không liên quan đến Dynamic Island.

---

### iPhone 18 Pro/Pro Max ấm rõ rệt ở lưng máy khi quay video 4K lâu, chơi game nặng hoặc dùng Reference Image liên tục
- **ID:** lib-a125
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Chip A20 Pro hiệu năng cao hơn kèm hệ thống tản nhiệt vapor chamber diện tích lớn hơn — máy ấm khi tải nặng là bình thường, khác với quá nhiệt bất thường.
- **Từ khóa:** iphone 18 pro nóng, a20 pro nhiệt, vapor chamber, máy ấm khi quay video, nóng khi chơi game

**🔍 Chẩn đoán:** Chip A20 Pro trên iPhone 18 Pro sản xuất tiến trình 2nm, hiệu năng CPU/GPU cao hơn đáng kể so với A19 Pro, đi kèm buồng hơi tản nhiệt (vapor chamber) diện tích tiếp xúc lớn gấp 3 lần để xử lý nhiệt tốt hơn khi chạy tác vụ nặng (quay 4K60 Dolby Vision, chơi game đồ họa cao, chụp liên tục ở chế độ Reference Image). Máy ấm hoặc hơi nóng ở mặt lưng khi làm các tác vụ này là biểu hiện BÌNH THƯỜNG của thiết kế tản nhiệt mới, khác với dấu hiệu quá nhiệt bất thường (máy tự tắt nguồn, treo máy, hiện cảnh báo nhiệt độ).

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách tình huống cụ thể máy ấm/nóng: đang làm tác vụ gì (quay video dài, chơi game, sạc + dùng cùng lúc).
2. Nếu máy chỉ ấm/hơi nóng trong lúc dùng tác vụ nặng và trở lại bình thường sau khi ngừng vài phút — đây là hoạt động bình thường, không cần xử lý gì thêm.
3. Nếu máy nóng bất thường ngay cả khi dùng nhẹ (lướt mạng, nhắn tin), hoặc kèm dấu hiệu như tự sập nguồn, treo máy, cảnh báo nhiệt độ trên màn hình — kiểm tra thêm ốp lưng dày/không thoáng khí, gỡ thử ốp và theo dõi lại.
4. Cập nhật iOS mới nhất nếu chưa cập nhật (Apple có thể tối ưu quản lý nhiệt qua bản cập nhật phần mềm).

**🚫 Tuyệt đối không được làm:** Không khẳng định ngay máy lỗi phần cứng chỉ vì khách phản ánh "máy nóng" khi đang quay video/chơi game nặng — cần phân biệt rõ với dấu hiệu quá nhiệt bất thường trước khi kết luận.

**💬 Kịch bản tư vấn:** "Dạ máy mới có chip mạnh hơn nên khi quay video lâu hay chơi game nặng sẽ ấm hơn một chút, đây là bình thường ạ. Nếu máy tự tắt nguồn hay báo lỗi nhiệt độ thì mình kiểm tra kỹ hơn cho anh/chị nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu chỉ ấm khi tải nặng và tự hết khi nghỉ. Gửi TTBH nếu có dấu hiệu quá nhiệt bất thường thật sự (tự tắt nguồn, treo máy liên tục, báo lỗi nhiệt độ) dù đã dùng bình thường và gỡ ốp lưng.

---

### Khách phàn nàn pin iPhone 18 Pro/Pro Max không được như quảng cáo (24 giờ/30 giờ sử dụng thường xuyên) ngay những ngày đầu mới mua
- **ID:** lib-a126
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Mức pin quảng cáo là thời lượng sử dụng hỗn hợp trung bình trong điều kiện lý tưởng; những ngày đầu, máy còn tối ưu hoá lại chỉ số pin, đồng bộ iCloud, cài đặt app mới — hao pin nhanh hơn bình thường là tạm thời.
- **Từ khóa:** pin không như quảng cáo, 18 pro hao pin, pin ngày đầu, battery mới hao nhanh

**🔍 Chẩn đoán:** Con số pin Apple công bố (24 giờ với 18 Pro, 30 giờ với 18 Pro Max) là thời lượng "sử dụng hỗn hợp" trung bình (video, lướt web, gọi điện xen kẽ) trong điều kiện lý tưởng, không phải mức pin cố định cho mọi kiểu dùng. Trong vài ngày đầu sau khi kích hoạt máy mới, pin thường hao nhanh hơn bình thường do: máy đang đồng bộ dữ liệu/ảnh từ iCloud, cài đặt lại các app đã tải trước đó, lập chỉ mục Spotlight tìm kiếm, và các dịch vụ nền chạy nhiều hơn bình thường trong lần đầu thiết lập.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách máy đã dùng được bao lâu — nếu mới kích hoạt trong 1-3 ngày đầu, giải thích đây là giai đoạn máy tự tối ưu, pin sẽ ổn định hơn sau đó.
2. Kiểm tra Cài đặt → Pin → xem ứng dụng nào đang tiêu hao pin nhiều bất thường trong 24 giờ/10 ngày qua.
3. Xác nhận máy đã cập nhật iOS mới nhất.
4. Nếu khách thường xuyên bật các tính năng hao pin (màn hình luôn bật/Always-On, độ sáng cao, 5G liên tục, định vị nền nhiều app), giải thích đây là các yếu tố ảnh hưởng thời lượng thực tế so với con số quảng cáo lý tưởng.
5. Nếu sau khoảng 1 tuần sử dụng bình thường mà pin vẫn hao rất nhanh so với trải nghiệm thực tế mong đợi, kiểm tra thêm tình trạng pin tại Cài đặt → Pin → Tình trạng pin.

**🚫 Tuyệt đối không được làm:** Không cam kết chắc chắn máy sẽ đạt đúng 24/30 giờ như quảng cáo trong mọi kiểu sử dụng — đây là con số trung bình trong điều kiện thử nghiệm cụ thể của Apple, không phải cam kết cho mọi trường hợp dùng thực tế.

**💬 Kịch bản tư vấn:** "Dạ những ngày đầu mới kích hoạt máy thường hao pin nhanh hơn bình thường do máy đang đồng bộ dữ liệu và tối ưu lại ạ, mình dùng thêm vài ngày thì pin sẽ ổn định hơn. Để em kiểm tra thử xem có ứng dụng nào đang ngốn pin bất thường không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH trong những ngày đầu sử dụng. Nếu sau khoảng 1-2 tuần dùng bình thường mà % Dung lượng tối đa của pin (Cài đặt → Pin → Tình trạng pin) đã thấp bất thường so với máy mới — gửi TTBH kiểm tra.

---

### Màn hình chính bên trong iPhone Duo có bề mặt nhám khác thường so với iPhone thường, khách/nhân viên không biết cách lau chùi đúng cách
- **ID:** lib-a127
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Lớp phủ nano-texture (bề mặt nhám tán sáng) được Apple dùng để che nếp gấp màn hình gập — cần vệ sinh khác với màn hình kính bóng thông thường.
- **Từ khóa:** nano-texture, màn hình nhám, nếp gấp màn hình, iphone duo màn hình, vệ sinh màn hình gập

**🔍 Chẩn đoán:** iPhone Duo dùng lớp phủ nano-texture đặc biệt phủ lên màn hình chính gập bên trong (7.6 inch) để tán xạ ánh sáng, giúp nếp gấp ở giữa màn hình khó nhìn thấy bằng mắt hơn (dù vẫn có thể cảm nhận được bằng tay khi vuốt qua). Đây là bề mặt nhám/mờ, khác hẳn cảm giác kính bóng của các iPhone thông thường — khách có thể tưởng màn hình bị trầy xước hoặc dính bẩn không lau sạch được.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách đây là lớp phủ đặc biệt, bề mặt nhám là thiết kế cố ý, không phải trầy xước hay lỗi.
2. Chỉ dùng khăn microfiber mềm, khô hoặc hơi ẩm nhẹ để lau màn hình chính — đúng như khuyến nghị vệ sinh các màn hình Apple khác.
3. Không cần (và không nên) cố lau mạnh để "làm bóng" bề mặt — lớp phủ nano-texture không đổi được về dạng bóng gương.
4. Nhắc khách dùng miếng dán màn hình hoặc bao da chính hãng nếu có, tránh vật cứng/có cạnh sắc tiếp xúc trực tiếp màn hình gập khi gấp/mở.

**🚫 Tuyệt đối không được làm:** Không dùng cồn, hóa chất tẩy rửa mạnh, hoặc khăn giấy/vải thô ráp để lau màn hình nano-texture — có thể ảnh hưởng lớp phủ đặc biệt này. Không cạy hoặc cố "làm phẳng" nếp gấp bằng vật cứng.

**💬 Kịch bản tư vấn:** "Dạ màn hình chính của Duo có lớp phủ đặc biệt hơi nhám để giúp khó nhìn thấy nếp gấp ạ, đây là thiết kế cố ý chứ không phải trầy xước đâu. Mình chỉ cần lau bằng khăn mềm là được, không cần lau mạnh ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm thiết kế bình thường của màn hình. Chỉ gửi TTBH nếu phát hiện vết trầy/hư hại thật sự khác với cảm giác nhám tự nhiên của lớp phủ.

---

### Khách hỏi cách gập/mở, bảo quản bản lề iPhone Duo đúng cách, hoặc lo ngại bụi lọt vào khe bản lề
- **ID:** lib-a128
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Bản lề máy gập là bộ phận cơ khí phức tạp nhất, dễ tích bụi/cát theo thời gian nếu không vệ sinh và sử dụng đúng cách — đây là đặc thù chung của điện thoại gập, cần tư vấn phòng ngừa ngay từ đầu.
- **Từ khóa:** bản lề iphone duo, hinge gập, vệ sinh máy gập, bụi bản lề, gập mở hai tay

**🔍 Chẩn đoán:** iPhone Duo có bản lề cơ khí cho phép gập ở nhiều góc mở khác nhau, đi kèm màn hình chính nhiều lớp (polymer, OLED, kính, khung titan) dán bằng keo dẻo linh hoạt. Máy đạt chuẩn IP68 chống nước/bụi ngay cả khi gập mở phức tạp, nhưng bản lề vẫn là bộ phận cơ khí có khe hở nhỏ, theo thời gian sử dụng có thể tích tụ bụi mịn/cát nếu khách thường xuyên để máy trong túi quần/túi xách có nhiều bụi vải, cát (đi biển, công trường).

**🛠️ Hướng dẫn xử lý:**
1. Hướng dẫn khách luôn dùng CẢ HAI TAY khi gập/mở máy (không gập bằng một tay/lực một bên) để giữ bản lề hoạt động êm, đúng như trải nghiệm demo tại quầy.
2. Khuyến khích khách dùng bao da/ốp chính hãng có thiết kế che khe bản lề khi không dùng.
3. Nếu đi môi trường nhiều bụi/cát (biển, công trường), khuyên khách lau khô bản lề bằng khăn mềm sau khi dùng, tránh để máy tiếp xúc trực tiếp cát/bụi mịn thời gian dài.
4. Nếu khách nghe/cảm nhận tiếng lạo xạo nhẹ khi gập mở, hỏi rõ có phải mới xảy ra gần đây không — nếu đột ngột xuất hiện, hướng dẫn tạm ngưng gập mở nhiều và chuyển kiểm tra TTBH sớm thay vì tự ý vệ sinh sâu bản lề tại quầy.

**🚫 Tuyệt đối không được làm:** Không tự ý tháo, tra dầu, hoặc dùng vật nhọn vệ sinh sâu bên trong khe bản lề tại quầy — đây là cụm cơ khí phức tạp, chỉ TTBH có công cụ chuyên dụng mới nên can thiệp. Không gập/mở máy demo bằng một tay hoặc dùng lực mạnh đột ngột để "test độ bền" trước mặt khách.

**💬 Kịch bản tư vấn:** "Dạ máy gập nên bản lề là bộ phận mình cần giữ gìn cẩn thận hơn một chút ạ, anh/chị nhớ dùng hai tay khi gập mở và lau khô máy nếu đi biển hay môi trường nhiều bụi cát nhé, máy vẫn đạt chuẩn chống nước bụi IP68 nên dùng hàng ngày bình thường không đáng lo."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH cho việc tư vấn phòng ngừa thông thường. Nếu khách phản ánh bản lề phát ra tiếng lạ, kẹt, hoặc gập mở không còn êm như ban đầu — gửi TTBH kiểm tra, không tự vệ sinh sâu tại quầy.

---

### Khách nhầm lẫn giữa camera màn hình ngoài (Center Stage) và camera màn hình trong khi chụp ảnh/gọi video trên iPhone Duo
- **ID:** lib-a129
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone Duo có 2 màn hình (ngoài 5.4 inch, trong 7.6 inch) với vị trí camera selfie khác nhau — cần hướng dẫn khách chọn đúng màn hình theo nhu cầu sử dụng.
- **Từ khóa:** iphone duo 2 màn hình, center stage, camera màn hình ngoài, gập mở camera, 2 camera selfie

**🔍 Chẩn đoán:** iPhone Duo có màn hình ngoài 5.4 inch (dùng khi gập lại, thao tác nhanh) tích hợp camera Center Stage, và màn hình chính bên trong 7.6 inch (dùng khi mở ra, trải nghiệm đa nhiệm). Khách quen dùng iPhone thường (1 màn hình, 1 vị trí camera selfie cố định) dễ bối rối không biết đang dùng camera nào khi gọi video hoặc chụp ảnh selfie, đặc biệt khi chuyển từ gập sang mở giữa cuộc gọi.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích cho khách: máy gập lại → dùng màn hình ngoài + camera Center Stage cho thao tác nhanh (xem thông báo, chụp nhanh, gọi video ngắn); máy mở ra → chuyển sang trải nghiệm màn hình lớn bên trong.
2. Demo thực tế: gập máy lại, mở app Camera, chỉ camera Center Stage trên màn hình ngoài; sau đó mở máy ra, cho khách thấy giao diện thay đổi sang camera/màn hình trong.
3. Với cuộc gọi video: hướng dẫn khách app hỗ trợ sẽ tự chuyển đổi mượt giữa 2 màn hình khi gập/mở (Apple gọi đây là app handoff mượt giữa 2 màn hình).
4. Nếu khách phản ánh ứng dụng cụ thể không chuyển đổi mượt giữa 2 màn hình, ghi nhận tên ứng dụng — có thể ứng dụng đó chưa cập nhật tối ưu cho máy gập.

**🚫 Tuyệt đối không được làm:** Không để khách rời quầy mà chưa hiểu rõ sự khác biệt 2 camera/2 màn hình — đây là điểm khác biệt lớn nhất so với iPhone thường, dễ gây trải nghiệm xấu nếu khách tự mày mò ở nhà.

**💬 Kịch bản tư vấn:** "Dạ máy mình có 2 màn hình nên sẽ có 2 vị trí camera trước tương ứng ạ, gập lại thì dùng màn hình ngoài, mở ra thì dùng màn hình trong, để em demo thử cho anh/chị thấy sự khác biệt nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là hướng dẫn sử dụng tính năng, không phải lỗi kỹ thuật.

---

### Khách hỏi cách dùng Apple Pencil với iPhone Duo, hoặc Pencil không ghép nối/sạc được với máy
- **ID:** lib-a130
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone Duo là chiếc iPhone đầu tiên hỗ trợ Apple Pencil (USB-C) — tính năng hoàn toàn mới cho dòng iPhone, nhân viên cần nắm cách ghép nối cơ bản để tư vấn/xử lý.
- **Từ khóa:** apple pencil iphone duo, pencil không ghép nối, pencil usb-c, ghép nối bút

**🔍 Chẩn đoán:** iPhone Duo là mẫu iPhone đầu tiên hỗ trợ Apple Pencil (phiên bản USB-C) khi mở máy ở chế độ màn hình lớn bên trong — tính năng này KHÔNG có trên các iPhone khác. Pencil dùng để ghi chú, vẽ trên màn hình lớn tận dụng lợi thế máy gập. Sự cố ghép nối/sạc thường đến từ: Pencil chưa được sạc đủ pin ban đầu (sạc qua cổng USB-C của chính cây Pencil), Bluetooth trên iPhone Duo đang tắt, hoặc khách chưa thao tác ghép nối lần đầu đúng cách.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận Apple Pencil (USB-C) đã được sạc pin trước đó (cắm sạc trực tiếp vào cổng USB-C ở đầu bút, đèn báo sạc sẽ hiện).
2. Kiểm tra Bluetooth trên iPhone Duo đang bật (Cài đặt hoặc Control Center).
3. Mở máy ở chế độ màn hình lớn, đưa đầu Pencil lại gần cạnh máy để kích hoạt ghép nối tự động lần đầu (giống thao tác ghép Pencil với iPad).
4. Xác nhận thông báo ghép nối hiện trên màn hình, chạm "Ghép nối" (Pair) nếu được hỏi.
5. Nếu không hiện thông báo ghép nối, thử khởi động lại iPhone Duo rồi thử lại.

**🚫 Tuyệt đối không được làm:** Không giới thiệu tính năng Pencil hoạt động được ở màn hình ngoài (5.4 inch) khi máy gập lại — Pencil chỉ hoạt động khi máy MỞ RA dùng màn hình chính bên trong.

**💬 Kịch bản tư vấn:** "Dạ đây là chiếc iPhone đầu tiên dùng được với Apple Pencil ạ, mình cần mở máy ra dùng màn hình lớn bên trong thì Pencil mới hoạt động được, để em kiểm tra và ghép nối thử cho anh/chị xem nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu chỉ là chưa ghép nối đúng thao tác/hết pin Pencil. Nếu đã sạc đủ, đã thử ghép nối đúng cách nhiều lần mà Pencil hoàn toàn không nhận — gửi TTBH kiểm tra Bluetooth/phần cứng.

---

### Khách e ngại/hỏi liệu iPhone Duo có chống nước không vì là máy gập, sợ vào nước hỏng ở khe gập
- **ID:** lib-a131
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Nhiều khách mặc định máy gập (thường thấy ở các hãng khác) không chống nước tốt — trong khi iPhone Duo vẫn đạt chuẩn IP68 như các iPhone Pro khác, cần tư vấn đúng để khách tự tin sử dụng.
- **Từ khóa:** iphone duo chống nước, ip68 máy gập, máy gập vào nước, chống nước bụi

**🔍 Chẩn đoán:** Khác với ấn tượng chung về điện thoại gập (nhiều dòng máy gập trên thị trường có chuẩn chống nước thấp hơn hoặc không có), iPhone Duo đạt chuẩn IP68 chống nước và bụi (tương đương các dòng iPhone Pro khác), nhờ thiết kế bản lề và khung kín được tối ưu dù có cấu trúc gập phức tạp. Đây là điểm bán hàng đáng chú ý nhưng khách thường không biết hoặc nghi ngờ vì định kiến chung về máy gập.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách: iPhone Duo đạt chuẩn IP68, chống nước/bụi tương đương các iPhone Pro khác trong cùng điều kiện thử nghiệm của Apple.
2. Giải thích chuẩn IP68 nghĩa là chống chịu được nước ở độ sâu/thời gian nhất định theo thử nghiệm phòng lab, không đồng nghĩa dùng được thoải mái khi bơi lội, tắm, hay lặn — tránh khách hiểu nhầm thành "chống nước tuyệt đối".
3. Nhắc khách hạn chế thao tác gập/mở máy khi tay còn ướt hoặc máy vừa tiếp xúc nước, nên lau khô trước khi gập lại để tránh đọng nước ở khe bản lề lâu ngày.
4. Nhắc chuẩn chống nước có thể suy giảm theo thời gian sử dụng/va đập như mọi thiết bị Apple khác — không phải vĩnh viễn.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy "chống nước tuyệt đối, ngâm nước thoải mái" — chuẩn IP68 có giới hạn theo điều kiện thử nghiệm cụ thể, hư hỏng do nước vẫn không thuộc diện bảo hành miễn phí theo chính sách chung của Apple.

**💬 Kịch bản tư vấn:** "Dạ máy gập này vẫn đạt chuẩn chống nước bụi IP68 như các dòng Pro khác ạ, dùng hàng ngày trời mưa hay rớt nước nhẹ không đáng lo, nhưng mình cũng nên lau khô trước khi gập lại và tránh ngâm nước lâu ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH cho tư vấn thông thường. Nếu máy đã vào nước và có dấu hiệu lỗi chức năng thật (âm thanh rè, màn hình mờ, không lên nguồn) — gửi TTBH, lưu ý hư hỏng do nước có thể không thuộc diện bảo hành miễn phí.

---

### Máy MacBook Air/Pro chip M5 bị kẹt ở màn hình 'Activate Mac' sau khi xóa dữ liệu cài lại (Erase All Content and Settings) hoặc gián đoạn Migration Assistant, không hiện danh sách Wi-Fi để kết nối
- **ID:** lib-a132
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Lỗi phần mềm đã ghi nhận trên các máy M5 (và iPhone chip N1) khi kích hoạt lại sau factory reset — không phải lỗi phần cứng Wi-Fi, có cách khắc phục tạm qua dây mạng.
- **Từ khóa:** activate mac kẹt, không hiện wifi cài đặt lại, m5 kích hoạt lỗi, erase all content wifi mất, migration assistant lỗi

**🔍 Chẩn đoán:** Đây là lỗi phần mềm đã được ghi nhận rộng rãi trên MacBook Air/Pro dùng chip M5 (và một số iPhone dùng chip mạng N1): sau khi xóa toàn bộ dữ liệu cài đặt lại (Erase All Content and Settings) hoặc bị gián đoạn giữa chừng khi dùng Migration Assistant, máy bị kẹt ở màn hình "Activate Mac" (kích hoạt máy) — không hiện danh sách mạng Wi-Fi để chọn kết nối, không có biểu tượng Wi-Fi trên thanh menu. Đây LÀ lỗi phần mềm (Apple xác nhận), không phải hỏng phần cứng Wi-Fi — dùng dây mạng qua cổng chuyển đổi vẫn kết nối được bình thường, chứng tỏ phần cứng Wi-Fi hoạt động tốt.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận đúng tình huống: máy vừa xóa dữ liệu cài lại hoặc vừa dùng Migration Assistant bị gián đoạn, đang kẹt ở màn hình kích hoạt.
2. Nếu cửa hàng có sẵn bộ chuyển đổi USB-C sang Ethernet (dây mạng), cắm thử để kích hoạt máy qua kết nối dây thay vì Wi-Fi.
3. Nếu không có bộ chuyển đổi, thử khởi động lại máy (giữ nút nguồn) rồi thử lại bước kích hoạt qua Wi-Fi thêm 1-2 lần.
4. Thông báo với khách đây là lỗi phần mềm Apple đã xác nhận, dự kiến khắc phục qua bản cập nhật macOS sắp tới — không phải máy khách bị lỗi Wi-Fi vật lý.
5. Nếu đã thử hết cách mà máy vẫn kẹt hoàn toàn không qua được màn hình kích hoạt (kể cả qua dây mạng) — chuyển TTBH.

**🚫 Tuyệt đối không được làm:** Không kết luận ngay máy lỗi phần cứng Wi-Fi và từ chối hỗ trợ khách — đây là lỗi phần mềm đã ghi nhận, có cách khắc phục tạm thời qua dây mạng. Không tự ý cài lại phần mềm hệ thống (reinstall macOS) khi chưa thử cách kết nối qua dây trước. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ đây là một lỗi phần mềm Apple đã ghi nhận trên máy chip M5 khi cài đặt lại từ đầu ạ, không phải máy mình bị hỏng Wi-Fi đâu, mình dùng dây mạng để kích hoạt tạm trước, sau này có bản cập nhật phần mềm sẽ hết ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu khắc phục được qua dây mạng — đây là lỗi phần mềm đã biết, không phải hỏng phần cứng. Chỉ gửi TTBH nếu đã thử cả kết nối dây mạng mà máy vẫn hoàn toàn không kích hoạt được.

---

### MacBook Pro M5 bản cơ bản (single-fan) chạy chậm hẳn hoặc giảm hiệu năng khi làm tác vụ nặng kéo dài (dựng video, render 3D), dù bản Pro/Max chip cùng dòng không bị
- **ID:** lib-a133
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Bản M5 cơ bản (entry) chỉ có 1 quạt tản nhiệt, trong khi bản M5 Pro/M5 Max có 2 quạt — tản nhiệt không theo kịp hiệu năng chip mới khi tải nặng kéo dài, gây giảm xung nhịp để bảo vệ máy (thermal throttling).
- **Từ khóa:** macbook pro m5 chậm, thermal throttling, 1 quạt tản nhiệt, giảm hiệu năng render, m5 nóng chậm máy

**🔍 Chẩn đoán:** MacBook Pro cấu hình chip M5 cơ bản (entry-level, không phải M5 Pro/M5 Max) chỉ trang bị 1 quạt tản nhiệt, trong khi các cấu hình M5 Pro/M5 Max dùng 2 quạt. Khi chạy tác vụ nặng kéo dài (dựng video, render đồ họa 3D, tác vụ máy học), hệ thống 1 quạt không tản nhiệt kịp so với hiệu năng cao hơn của chip M5, khiến máy tự động giảm xung nhịp CPU/GPU (thermal throttling) để bảo vệ phần cứng — thể hiện ra ngoài là máy "chạy chậm hẳn" sau một thời gian dùng nặng, dù mới đầu vẫn nhanh bình thường.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách rõ tình huống: máy chạy chậm ngay từ đầu hay chỉ chậm dần sau một thời gian dài làm tác vụ nặng liên tục (đây là dấu hiệu đặc trưng của throttling, không phải lỗi).
2. Xác nhận đúng cấu hình máy khách đang dùng: M5 cơ bản (1 quạt) hay M5 Pro/M5 Max (2 quạt) — kiểm tra tại Giới thiệu về máy Mac (About This Mac).
3. Nếu đúng là bản M5 cơ bản và khách thường xuyên làm tác vụ dựng video/đồ họa nặng kéo dài, tư vấn đây là giới hạn tản nhiệt của cấu hình 1 quạt, không phải lỗi máy — gợi ý dùng nơi thoáng mát, kê máy trên bề mặt cứng thoáng khí (tránh chăn/gối/đùi) khi làm việc nặng để tối ưu tản nhiệt.
4. Nếu nhu cầu công việc thường xuyên là tác vụ nặng kéo dài, có thể tư vấn khách cân nhắc cấu hình M5 Pro/M5 Max hoặc bản 16-inch (khung máy lớn hơn, tản nhiệt tốt hơn) cho lần nâng cấp sau.

**🚫 Tuyệt đối không được làm:** Không cam kết đây là lỗi phần cứng cần đổi trả/bảo hành — thermal throttling trên bản 1 quạt là giới hạn thiết kế theo cấu hình, đã được ghi nhận rộng rãi, không phải lỗi sản xuất riêng lẻ của từng máy.

**💬 Kịch bản tư vấn:** "Dạ bản M5 cơ bản này có 1 quạt tản nhiệt thôi ạ, nên nếu dùng tác vụ nặng liên tục lâu thì máy sẽ tự giảm hiệu năng một chút để bảo vệ máy, đây không phải lỗi mà là giới hạn của cấu hình. Nếu anh/chị hay làm việc nặng kéo dài thì có thể cân nhắc bản Pro/Max nhiều quạt hơn ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm giới hạn tản nhiệt theo cấu hình phần cứng, không phải lỗi sản xuất. Chỉ gửi TTBH nếu máy giảm hiệu năng ngay cả khi dùng nhẹ/tác vụ thông thường (bất thường so với cấu hình).

---

### MacBook Air/Pro M5 phát ra tiếng kêu cọt kẹt nhẹ ở bản lề hoặc vùng kê tay (palmrest) khi mở máy/gõ phím
- **ID:** lib-a134
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Sai lệch nhỏ trong lắp ráp cơ khí ở một số máy — thường là vấn đề thẩm mỹ/âm thanh, không ảnh hưởng chức năng, Apple thường không xem đây là lỗi thuộc diện bảo hành.
- **Từ khóa:** macbook kêu cọt kẹt, bản lề kêu, palmrest kêu, tiếng kêu bàn phím macbook

**🔍 Chẩn đoán:** Một số máy MacBook Air/Pro M5 phát ra tiếng kêu cọt kẹt nhẹ khi mở/gập màn hình hoặc khi gõ phím/kê tay lên vùng palmrest, do sai lệch nhỏ trong dung sai lắp ráp cơ khí (không phải mọi máy đều gặp). Đây thường là vấn đề âm thanh/thẩm mỹ, không ảnh hưởng đến hiệu năng hay chức năng sử dụng máy.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận tiếng kêu xảy ra ở đâu cụ thể: bản lề (khi mở/gập màn hình) hay palmrest (khi gõ phím, kê tay).
2. Kiểm tra máy có đang dùng kèm ốp/miếng dán bàn phím của bên thứ ba không — đôi khi phụ kiện lắp không khít cũng gây tiếng kêu tương tự, dễ nhầm là lỗi máy.
3. Xác nhận với khách chức năng máy (gõ phím, cảm ứng, bản lề giữ góc màn hình) vẫn hoạt động bình thường, không bị ảnh hưởng bởi tiếng kêu.
4. Nếu khách khó chịu vì tiếng kêu dù chức năng vẫn ổn, ghi nhận và tư vấn khách có thể mang máy đến TTBH kiểm tra — nhưng cần nói rõ trước đây thường được Apple xem là vấn đề thẩm mỹ, không chắc chắn thuộc diện bảo hành.

**🚫 Tuyệt đối không được làm:** Không tự ý tháo máy hoặc dùng lực siết/nắn phần bản lề, palmrest để "hết tiếng kêu" tại quầy. Không cam kết chắc chắn với khách rằng TTBH sẽ xử lý miễn phí — cần nói rõ đây thường được xem là vấn đề thẩm mỹ, kết quả xử lý tùy đánh giá của TTBH.

**💬 Kịch bản tư vấn:** "Dạ tiếng kêu cọt kẹt nhẹ này không ảnh hưởng đến hoạt động của máy đâu ạ, đây là vấn đề khá phổ biến ở một số máy do sai lệch lắp ráp nhỏ. Nếu anh/chị khó chịu, mình có thể mang đến trung tâm bảo hành kiểm tra, nhưng thường trường hợp này được xem là vấn đề thẩm mỹ nên có thể không thuộc diện bảo hành miễn phí ạ. Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."

**📦 Lưu ý TTBH:** Có thể gửi TTBH theo yêu cầu của khách để kiểm tra/đánh giá, nhưng cần nói rõ trước: Apple thường xem tiếng kêu cọt kẹt là vấn đề thẩm mỹ, không chắc chắn được bảo hành miễn phí. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### MacBook Air/Pro M5 mới mua hao pin rất nhanh, quạt chạy nhiều hơn bình thường trong 1-2 ngày đầu sử dụng
- **ID:** lib-a135
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** macOS đang lập chỉ mục tìm kiếm Spotlight cho toàn bộ ổ đĩa lần đầu — tác vụ nền tốn pin/CPU tạm thời, không phải lỗi pin hay phần cứng.
- **Từ khóa:** macbook m5 hao pin ngày đầu, spotlight indexing, quạt chạy nhiều máy mới, pin macbook mới hao nhanh

**🔍 Chẩn đoán:** Khi một máy Mac mới được kích hoạt hoặc vừa khôi phục dữ liệu, macOS tự động chạy Spotlight lập chỉ mục toàn bộ nội dung ổ đĩa để phục vụ tìm kiếm nhanh sau này — quá trình này chạy nền, tốn CPU và pin đáng kể, thường kéo dài 1-2 ngày tùy dung lượng dữ liệu. Đây là nguyên nhân phổ biến khiến máy mới mua có cảm giác hao pin nhanh, quạt chạy nhiều hơn bình thường trong những ngày đầu, dễ khiến khách lo lắng nhầm là lỗi pin/phần cứng.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách máy đã dùng được bao lâu — nếu trong 1-2 ngày đầu sau khi kích hoạt/khôi phục dữ liệu, giải thích đây là giai đoạn lập chỉ mục Spotlight.
2. Mở Activity Monitor (Màn hình hoạt động) → tìm tiến trình "mds"/"mds_stores"/"Spotlight" đang chạy để cho khách thấy trực quan.
3. Khuyên khách để máy cắm sạc và mở máy bình thường thêm 1-2 ngày để quá trình lập chỉ mục hoàn tất tự nhiên, không cần can thiệp.
4. Nếu đã qua vài ngày mà pin vẫn hao bất thường/quạt vẫn chạy nhiều liên tục, kiểm tra thêm Cài đặt → Pin xem ứng dụng nào đang tiêu hao năng lượng nhiều bất thường.

**🚫 Tuyệt đối không được làm:** Không kết luận ngay máy lỗi pin/phần cứng chỉ vì hao pin nhanh trong 1-2 ngày đầu mới mua — đây là hiện tượng tạm thời phổ biến trên mọi Mac mới, không riêng dòng M5.

**💬 Kịch bản tư vấn:** "Dạ máy mới thường sẽ hao pin nhanh hơn bình thường trong 1-2 ngày đầu do đang tự sắp xếp lại dữ liệu để tìm kiếm nhanh hơn sau này ạ, không phải lỗi pin đâu, mình dùng thêm vài ngày là sẽ ổn định lại."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH trong giai đoạn 1-2 ngày đầu. Nếu sau đó pin vẫn hao bất thường liên tục, kiểm tra thêm theo hướng lỗi pin chung (xem mục lib-a33) trước khi cân nhắc TTBH.

---

### Khách mang máy cũ có SIM vật lý muốn chuyển sang iPhone Air, hỏi tháo SIM ra lắp vào máy mới ở đâu
- **ID:** lib-a136
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone Air không có khay SIM vật lý ở bất kỳ thị trường nào (kể cả VN) — chỉ dùng eSIM, khác các iPhone khác cùng thời điểm vẫn còn khay SIM.
- **Từ khóa:** iPhone Air, eSIM, khay SIM, không có SIM vật lý, chuyển SIM, SIM điện tử, Quick Start

**🔍 Chẩn đoán:** iPhone Air là chiếc iPhone đầu tiên bán tại Việt Nam hoàn toàn không có khay SIM vật lý (khung máy chỉ dày 5.64mm, không còn chỗ chứa khay) — khác iPhone 17/17 Pro/17e cùng đời vẫn giữ khay SIM. Máy chỉ hoạt động bằng eSIM, hỗ trợ lưu nhiều eSIM và dùng đồng thời 2 eSIM. Đây là đặc điểm thiết kế, không phải lỗi máy.

**🛠️ Hướng dẫn xử lý:**
1. Nếu máy cũ của khách đã dùng eSIM sẵn: dùng Quick Start (đưa 2 máy gần nhau) để chuyển eSIM tự động sang iPhone Air.
2. Nếu máy cũ dùng SIM vật lý: hướng dẫn khách liên hệ tổng đài/app/quầy giao dịch nhà mạng (Viettel/Mobifone/Vinaphone...) để được cấp eSIM mới trước khi kích hoạt máy.
3. Sau khi có eSIM, vào Cài đặt > Di động trên iPhone Air, quét mã QR nhà mạng cấp để thêm gói.
4. Nếu khách cần 2 số, giải thích máy hỗ trợ 2 eSIM hoạt động cùng lúc, không cần khay SIM thứ hai.

**🚫 Tuyệt đối không được làm:** Không cố tìm/cạy vỏ máy để tìm khay SIM — máy không có khay SIM thật, cố cạy sẽ hỏng khung/mất chống nước. Không tự ý thao tác chuyển eSIM khi chưa xác nhận đúng chủ tài khoản với nhà mạng.

**💬 Kịch bản tư vấn:** "Anh/chị ơi, iPhone Air là mẫu đầu tiên của Apple bán ở Việt Nam không còn khe SIM vật lý, máy chỉ dùng SIM điện tử (eSIM) thôi. Mình chỉ cần gọi tổng đài nhà mạng xin chuyển sang eSIM là dùng được ngay, không mất số, không mất dữ liệu.

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm thiết kế chuẩn của máy. Hướng dẫn khách làm việc với nhà mạng để chuyển eSIM.

---

### Khách hỏi vì sao iPhone Air chỉ có 1 camera sau, không chụp được góc siêu rộng hoặc zoom quang học như bản Pro
- **ID:** lib-a137
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone Air chỉ trang bị 1 cảm biến 48MP Fusion, dùng crop kỹ thuật số để giả lập tele 2x — không có ống kính vật lý riêng cho góc siêu rộng/tele như các bản Pro.
- **Từ khóa:** iPhone Air, 1 camera, camera đơn, không có góc siêu rộng, zoom kỹ thuật số, Fusion camera

**🔍 Chẩn đoán:** Để đạt độ mỏng kỷ lục, Apple chỉ trang bị cho iPhone Air 1 cảm biến camera sau (48MP Fusion). Máy tạo ảnh "tele 2x" bằng cách crop kỹ thuật số từ cảm biến chính, không có ống kính siêu rộng hay tele quang học riêng như iPhone 18 Pro/Pro Max. Vì vậy máy không có chế độ Macro (cần camera siêu rộng) và ảnh zoom xa hơn 2x sẽ giảm chất lượng rõ rệt hơn bản Pro.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách đây là đặc điểm thiết kế của dòng Air (đổi lại máy mỏng, nhẹ hơn), không phải máy lỗi thiếu camera.
2. Nếu khách ưu tiên chụp ảnh đa dạng góc/zoom xa, tư vấn thêm về dòng Pro/Pro Max để khách so sánh trước khi quyết định giữ máy Air.
3. Hướng dẫn khách dùng tính năng zoom số trong app Camera, giải thích rõ đây là crop kỹ thuật số chứ không phải zoom quang học.

**🚫 Tuyệt đối không được làm:** Không khẳng định "sắp có cập nhật phần mềm thêm camera" — đây là giới hạn phần cứng, không thể khắc phục bằng phần mềm.

**💬 Kịch bản tư vấn:** "Anh/chị ơi, để máy mỏng như vậy Apple chỉ làm 1 camera chính cho Air thôi, không có ống kính riêng cho chụp góc rộng hay tele xa như bản Pro. Máy vẫn chụp đẹp cho nhu cầu thường ngày, nhưng nếu anh/chị hay chụp xa hoặc chụp góc siêu rộng thì bản Pro sẽ hợp hơn."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là thông số thiết kế tiêu chuẩn, không phải lỗi.

---

### Khách nghe nhạc/xem video trên iPhone Air thấy âm thanh không có hiệu ứng 2 bên (stereo) như các iPhone khác, nghi ngờ máy lỗi loa
- **ID:** lib-a138
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone Air chỉ có 1 loa chính (không phải thiết kế loa đôi/stereo như phần lớn iPhone khác) do thân máy siêu mỏng — không phải lỗi loa.
- **Từ khóa:** iPhone Air, 1 loa, loa mono, không stereo, âm thanh một bên, loa yếu

**🔍 Chẩn đoán:** Do thiết kế siêu mỏng, iPhone Air chỉ bố trí 1 loa ở đáy máy thay vì cấu hình loa đôi cho hiệu ứng âm thanh stereo như hầu hết iPhone khác. Khi nghe nhạc/xem video, khách sẽ không cảm nhận được âm thanh tách 2 bên rõ như trên các máy khác — đây là đặc điểm phần cứng, không phải lỗi loa hỏng hay rè một bên.

**🛠️ Hướng dẫn xử lý:**
1. Cho khách nghe thử 1 đoạn nhạc/video ngắn để đối chiếu cảm nhận, xác nhận âm lượng và chất lượng âm thanh vẫn bình thường (chỉ thiếu hiệu ứng stereo rộng).
2. Nếu khách vẫn nghi ngờ lỗi, kiểm tra loa có phát âm thanh rõ, không rè/nhỏ bất thường — nếu có mới xử lý như lỗi loa thông thường.
3. Với khách ưu tiên trải nghiệm âm thanh, gợi ý dùng thêm tai nghe/loa ngoài, hoặc tham khảo các dòng iPhone có loa đôi.

**🚫 Tuyệt đối không được làm:** Không vội kết luận "lỗi loa" và tư vấn gửi TTBH chỉ vì thiếu hiệu ứng stereo — cần phân biệt rõ với trường hợp loa thật sự rè/mất tiếng một bên.

**💬 Kịch bản tư vấn:** "Anh/chị yên tâm, máy không lỗi loa đâu. Do thiết kế siêu mỏng nên Air chỉ có 1 loa chính, âm thanh không tách 2 bên rộng như các iPhone khác, nhưng vẫn nghe rõ và đủ to cho nhu cầu bình thường."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu chỉ là cảm nhận thiếu hiệu ứng stereo. CHỈ gửi TTBH nếu kiểm tra thực tế thấy loa rè/mất tiếng/nhỏ bất thường (lỗi phần cứng thật).

---

### Khách mới mua iPhone Air phàn nàn pin hết nhanh hơn các iPhone khác, lo pin yếu
- **ID:** lib-a139
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone Air có dung lượng pin thấp nhất trong dàn máy hiện tại do thân máy siêu mỏng — Apple bù lại bằng chế độ Adaptive Power và phụ kiện pin MagSafe rời hỗ trợ kéo dài thời lượng.
- **Từ khóa:** iPhone Air, pin yếu, hao pin nhanh, Adaptive Power, pin MagSafe, thời lượng pin thấp

**🔍 Chẩn đoán:** Vì thiết kế siêu mỏng, iPhone Air có dung lượng pin thấp nhất trong các mẫu iPhone hiện tại đang bán, thời lượng dùng thực tế thấp hơn các bản Pro/Pro Max. Máy có chế độ Adaptive Power (tự động tối ưu nhẹ hiệu năng/độ sáng để kéo dài pin, thường mặc định bật) và Apple có bán riêng phụ kiện pin gắn ngoài dạng MagSafe thiết kế riêng cho máy để tăng thời lượng sử dụng khi cần.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách đây là đặc điểm của dòng Air (đổi lại máy mỏng, nhẹ), không phải pin lỗi/chai ngay khi mới mua.
2. Kiểm tra Cài đặt > Pin để xem tình trạng sử dụng, xác nhận không có app nào chạy ngầm hao pin bất thường.
3. Hướng dẫn khách bật/kiểm tra chế độ Adaptive Power trong Cài đặt Pin nếu muốn kéo dài thời lượng dùng.
4. Nếu khách có nhu cầu dùng pin lâu (đi công tác, du lịch), tư vấn thêm phụ kiện pin MagSafe rời dành riêng cho Air.

**🚫 Tuyệt đối không được làm:** Không kết luận ngay là "lỗi pin" và tư vấn đổi máy/gửi TTBH chỉ vì pin hết nhanh hơn máy khác — cần đối chiếu với mức pin công bố của dòng Air trước khi phân loại là bất thường.

**💬 Kịch bản tư vấn:** "Anh/chị ơi, dòng Air mỏng nhẹ hơn nên pin cũng nhỏ hơn các bản khác một chút, đây là đặc điểm thiết kế của máy, không phải lỗi. Nếu anh/chị cần dùng pin lâu hơn, có thể bật chế độ tiết kiệm pin thông minh hoặc mình có phụ kiện pin rời gắn nam châm riêng cho máy này."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu mức hao pin phù hợp với thông số công bố của dòng Air. Chỉ gửi TTBH nếu pin hao bất thường so với chính mức chuẩn của dòng Air (ví dụ tụt pin cực nhanh dù không dùng, hoặc pin phồng).

---

### Khách cầm iPhone 17e thấy vẫn có tai thỏ (notch) như máy cũ, hỏi có phải hàng tồn/hàng cũ vì không có Dynamic Island như quảng cáo
- **ID:** lib-a140
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone 17e là bản giá rẻ, giữ thiết kế màn hình notch để giảm chi phí sản xuất — không có Dynamic Island dù ra mắt cùng thời điểm với các máy có tính năng này.
- **Từ khóa:** iPhone 17e, notch, tai thỏ, không có Dynamic Island, bản giá rẻ, hàng cũ

**🔍 Chẩn đoán:** iPhone 17e là bản giá phổ thông trong dòng iPhone hiện tại, được thiết kế giữ màn hình notch (tai thỏ) truyền thống thay vì Dynamic Island để tối ưu chi phí sản xuất — đây là quyết định thiết kế chính thức của Apple cho dòng máy giá rẻ, không phải máy lỗi/hàng tồn cũ hay bị nhầm hàng.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra hộp máy/thông tin máy trong Cài đặt > Giới thiệu để xác nhận đúng là model 17e (không phải máy đời cũ hơn bị nhầm lẫn).
2. Giải thích rõ với khách đây là đặc điểm phân biệt của bản 17e so với các bản 17/17 Pro/Air có Dynamic Island.
3. Nếu khách kỳ vọng có Dynamic Island, tư vấn thêm về sự khác biệt tính năng giữa 17e và các dòng cao hơn để khách chọn đúng nhu cầu.

**🚫 Tuyệt đối không được làm:** Không tư vấn đổi trả với lý do "máy thiếu tính năng Dynamic Island" nếu máy đúng là model 17e chính hãng — đây không phải lỗi, là đặc điểm phân khúc sản phẩm.

**💬 Kịch bản tư vấn:** "Anh/chị ơi, 17e là bản phổ thông trong dòng 17 nên Apple vẫn giữ thiết kế màn hình tai thỏ truyền thống để giảm giá thành, không có khung Dynamic Island như các bản 17/17 Pro/Air. Máy hoàn toàn mới và chính hãng, chỉ là thiết kế khác ở phân khúc giá rẻ hơn thôi."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm thiết kế đúng của model 17e, không phải lỗi.

---

### Khách hỏi vì sao iPhone 17e không có nút Camera Control như iPhone 17/17 Pro/Air
- **ID:** lib-a141
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** iPhone 17e là bản giá rẻ, Apple bỏ nút Camera Control để giảm chi phí — khách dùng Action Button để gọi Visual Intelligence/Camera thay thế.
- **Từ khóa:** iPhone 17e, Camera Control, không có nút chụp, Action Button, bản giá rẻ

**🔍 Chẩn đoán:** Để giảm chi phí sản xuất, Apple không trang bị nút Camera Control (nút cảm ứng áp lực chuyên chụp ảnh/mở Visual Intelligence) trên iPhone 17e — khác với 16/16 Pro/Air/17/17 Pro đều có nút này. Trên 17e, khách dùng Action Button (nút đa năng có thể gán chức năng) để gọi các tính năng tương tự.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách đây là đặc điểm thiết kế của bản 17e, không phải máy thiếu linh kiện/lỗi.
2. Hướng dẫn khách vào Cài đặt > Action Button để gán chức năng mở Camera hoặc Visual Intelligence cho nút này.
3. Nếu khách cần thao tác chụp ảnh nhanh bằng nút vật lý chuyên dụng, tư vấn thêm về các dòng có Camera Control.

**🚫 Tuyệt đối không được làm:** Không tư vấn khách tìm nút Camera Control trên máy 17e — máy không có nút này, tránh gây hiểu lầm là máy lỗi/thiếu linh kiện.

**💬 Kịch bản tư vấn:** "Anh/chị ơi, bản 17e không có nút Camera Control riêng như các bản khác đâu, nhưng mình có thể gán chức năng mở Camera cho nút Action Button ở cạnh máy, dùng cũng tiện không kém."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm thiết kế đúng của model 17e.

---

### Khách phàn nàn nút Camera Control trên iPhone 16/16 Pro/Air/17/17 Pro bị chạm/bấm nhầm liên tục khi cầm máy hoặc lắp ốp, tự mở Camera
- **ID:** lib-a142
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Nút Camera Control là nút cảm ứng áp lực đặt ngay vị trí tay cầm tự nhiên, độ nhạy cao nên dễ vô tình kích hoạt — không phải lỗi phần cứng, có thể chỉnh độ nhạy hoặc tắt trong Cài đặt.
- **Từ khóa:** Camera Control, bấm nhầm, chạm nhầm nút chụp, độ nhạy nút, tự mở camera, iPhone 17

**🔍 Chẩn đoán:** Camera Control là nút cảm ứng áp lực/chạm (không phải nút bấm cơ khí thông thường) nằm ở cạnh phải máy — vị trí tay thường cầm tự nhiên. Do độ nhạy cao, nút dễ bị chạm/bấm nhầm khi cầm máy chặt hoặc khi lắp ốp dày che một phần cạnh máy, khiến Camera tự mở hoặc chụp nhầm. Đây là đặc điểm độ nhạy thiết kế, không phải lỗi phần cứng.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Camera Control, thử giảm độ nhạy của thao tác nhấn nhẹ/chạm.
2. Nếu khách không có nhu cầu dùng nút này, hướng dẫn tắt hẳn chức năng Camera Control trong phần cài đặt trên.
3. Kiểm tra ốp lưng đang dùng có che/đè lên vùng nút không — đổi sang ốp mỏng hơn hoặc có thiết kế né đúng vị trí nút nếu cần.
4. Nếu đã chỉnh độ nhạy và đổi ốp nhưng vẫn bấm nhầm liên tục ngay cả khi không cầm máy, mới xem xét là dấu hiệu lỗi phần cứng thật.

**🚫 Tuyệt đối không được làm:** Không vội tư vấn gửi TTBH ngay khi khách phàn nàn bấm nhầm — đây phần lớn là vấn đề thiết lập độ nhạy/cách cầm máy, cần hướng dẫn chỉnh cài đặt trước.

**💬 Kịch bản tư vấn:** "Đây là nút cảm ứng chụp ảnh mới của Apple, khá nhạy nên nhiều người cầm máy hay vô tình chạm phải. Em chỉnh giảm độ nhạy trong Cài đặt giúp anh/chị nhé, nếu vẫn thấy khó chịu thì tắt hẳn tính năng này cũng được."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cách chỉnh độ nhạy/tắt tính năng. Chỉ xem xét gửi TTBH nếu nút bị kích hoạt liên tục ngay cả khi không có tác động vật lý nào lên máy.

---

### Khách hỏi "Visual Intelligence" là tính năng gì, dùng để làm gì, cách mở ra sao
- **ID:** lib-a143
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Visual Intelligence là tính năng AI mới dùng camera để nhận diện đồ vật, dịch văn bản, tìm địa điểm/nhà hàng, tra thông tin — gọi qua Camera Control hoặc Action Button tùy model.
- **Từ khóa:** Visual Intelligence, AI nhận diện, camera AI, Apple Intelligence, tìm bằng hình ảnh, dịch qua camera

**🔍 Chẩn đoán:** Visual Intelligence là tính năng thuộc Apple Intelligence, dùng camera của máy để nhận diện đồ vật/địa điểm, dịch văn bản trong ảnh, tìm kiếm thông tin liên quan đến những gì camera đang thấy (giống tìm bằng hình ảnh). Trên máy có nút Camera Control (16/16 Pro/Air/17/17 Pro), giữ nút này để mở; trên máy không có nút này (17e, SE, dòng cũ có Action Button), gán chức năng qua Action Button hoặc mở qua Control Center.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận máy khách có hỗ trợ Apple Intelligence hay không (yêu cầu chip từ A17 Pro/A18 trở lên, một số model cần cấu hình RAM đủ).
2. Hướng dẫn khách cách mở tính năng theo đúng model (giữ Camera Control, hoặc Action Button, hoặc từ Control Center).
3. Demo nhanh 1 tình huống thực tế (ví dụ chụp thực đơn để dịch, chụp sản phẩm để tìm thông tin) để khách hiểu rõ công dụng.

**🚫 Tuyệt đối không được làm:** Không khẳng định tính năng hoạt động chính xác 100% trong mọi trường hợp (nhận diện sai/thiếu thông tin vẫn có thể xảy ra, đây là tính năng AI đang phát triển) — tránh hứa hẹn quá mức với khách.

**💬 Kịch bản tư vấn:** "Đây là tính năng AI mới của Apple, mình chỉ cần đưa camera vào vật gì muốn tìm hiểu — ví dụ menu quán ăn, một sản phẩm, hay địa điểm — máy sẽ tự nhận diện và tìm thông tin liên quan giúp mình, kể cả dịch chữ luôn."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng, không phải lỗi.

---

### Khách để iPhone (không phải bản Pro) nằm ngang ở StandBy, thấy màn hình tự tắt đen sau vài giây thay vì sáng liên tục như video quảng cáo
- **ID:** lib-a144
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** StandBy chỉ hiển thị liên tục không cần chạm trên các máy có Always-On Display (chỉ có ở bản Pro/Pro Max) — trên các máy khác màn hình StandBy tự tắt sau khoảng 15-20 giây không tương tác, cần chạm/lắc lại.
- **Từ khóa:** StandBy, màn hình tắt, Always-On Display, không sáng liên tục, chế độ để ngang

**🔍 Chẩn đoán:** StandBy là chế độ hiển thị đồng hồ/widget khi để ngang máy đang sạc. Trên các máy có Always-On Display (dòng Pro/Pro Max với màn hình LTPO ProMotion), StandBy hiển thị liên tục không cần chạm. Trên các máy không có Always-On Display (Air, 17, 17e, 16 thường và các model cũ hơn không hỗ trợ), màn hình StandBy sẽ tự tắt đen sau khoảng 15-20 giây không có tương tác để tiết kiệm pin, và cần chạm màn hình hoặc rung nhẹ máy để hiện lại — đây là giới hạn thiết kế phần cứng, không phải lỗi.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận model máy khách đang dùng có Always-On Display hay không (chỉ bản Pro/Pro Max các đời gần đây).
2. Nếu máy không có Always-On, giải thích đây là hoạt động bình thường — khách chỉ cần chạm nhẹ màn hình hoặc gõ vào mặt bàn để màn hình StandBy sáng lại.
3. Không có cách nào trong Cài đặt để bật StandBy hiển thị liên tục trên máy không có Always-On Display — đây là giới hạn phần cứng.

**🚫 Tuyệt đối không được làm:** Không tìm cách "ép" StandBy hiển thị liên tục bằng phần mềm bên thứ ba không rõ nguồn gốc — có thể ảnh hưởng pin/bảo hành phần mềm.

**💬 Kịch bản tư vấn:** "Máy của anh/chị không có màn hình luôn sáng (Always-On) như bản Pro nên StandBy sẽ tự tắt sau vài giây để tiết kiệm pin, mình chỉ cần chạm nhẹ vào màn hình là nó sáng lại ngay, không phải lỗi máy đâu."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là giới hạn thiết kế đúng theo model máy.

---

### Khách hỏi SOS/nhắn tin qua vệ tinh (Emergency SOS/Messages via Satellite) có dùng được ở Việt Nam không
- **ID:** lib-a145
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Tính năng SOS/nhắn tin qua vệ tinh hiện KHÔNG khả dụng tại Việt Nam hay bất kỳ nước Đông Nam Á nào — Apple mới triển khai tại một số quốc gia được cấp phép tần số vệ tinh.
- **Từ khóa:** SOS qua vệ tinh, Messages via Satellite, vệ tinh Việt Nam, không hỗ trợ vệ tinh, Emergency SOS

**🔍 Chẩn đoán:** Emergency SOS/Messages via Satellite là tính năng cho phép gửi tin nhắn khẩn cấp qua vệ tinh khi không có sóng di động/Wi-Fi, có trên các iPhone hỗ trợ (từ 14 trở lên, gồm Air, 17e, 17, 17 Pro, 18 Pro). Tuy nhiên tính năng này KHÔNG khả dụng tại Việt Nam — Apple chỉ triển khai ở một số quốc gia được cấp phép tần số vệ tinh phù hợp (chủ yếu Mỹ, Canada, một số nước châu Âu, Nhật Bản, Úc...), chưa có quốc gia Đông Nam Á nào.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách máy vẫn có tính năng này về phần cứng, nhưng chưa hoạt động được tại Việt Nam do Apple chưa triển khai dịch vụ vệ tinh ở khu vực.
2. Nếu khách đi công tác/du lịch sang quốc gia đã hỗ trợ, tính năng có thể hoạt động tại đó (tùy chính sách cập nhật của Apple theo thời điểm, nên khuyên khách kiểm tra lại khi đến nơi).
3. Với nhu cầu liên lạc khẩn cấp trong nước, tư vấn khách dùng các tính năng khác như gọi SOS qua sóng di động thông thường.

**🚫 Tuyệt đối không được làm:** Không khẳng định tính năng "sẽ sớm có tại Việt Nam" hoặc đưa ra mốc thời gian cụ thể — Apple chưa công bố lịch triển khai, tránh hứa hẹn sai với khách.

**💬 Kịch bản tư vấn:** "Máy của anh/chị có tính năng nhắn tin qua vệ tinh này, nhưng hiện Apple chưa mở dịch vụ này ở Việt Nam nên chưa dùng được ở đây. Nếu anh/chị đi nước ngoài tới nước đã hỗ trợ thì có thể dùng được, nhưng ở Việt Nam mình vẫn liên lạc khẩn cấp qua sóng điện thoại bình thường nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là giới hạn triển khai dịch vụ theo khu vực của Apple, không phải lỗi máy.

---

### Khách cắm màn hình ngoài vào 1 cổng USB-C của MacBook Neo không nhận, cắm sang cổng còn lại lại được
- **ID:** lib-a146
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** MacBook Neo có 2 cổng USB-C hình dạng giống nhau nhưng chức năng khác hẳn — chỉ 1 cổng (USB 3) hỗ trợ xuất hình, cổng còn lại (USB 2) chỉ để sạc/truyền dữ liệu chậm, máy không có cổng Thunderbolt nào.
- **Từ khóa:** MacBook Neo, cổng USB-C, không nhận màn hình ngoài, không có Thunderbolt, xuất hình

**🔍 Chẩn đoán:** MacBook Neo (dòng MacBook giá phổ thông, chip A18 Pro) có 2 cổng USB-C nhìn giống nhau nhưng băng thông/chức năng khác nhau: 1 cổng USB 3 (10Gb/s, hỗ trợ xuất hình DisplayPort) và 1 cổng USB 2 (480Mb/s, chỉ sạc/truyền dữ liệu chậm, KHÔNG xuất hình). Máy không có cổng Thunderbolt nào như MacBook Air/Pro. Cắm màn hình vào cổng USB 2 sẽ không nhận hình — đây là giới hạn thiết kế, không phải lỗi cổng.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận khách đang dùng đúng máy MacBook Neo (không phải Air/Pro).
2. Hướng dẫn khách cắm cáp màn hình vào cổng có ký hiệu/vị trí hỗ trợ xuất hình (thường ghi rõ trong hộp/hướng dẫn sử dụng đi kèm máy) — thường là cổng gần bản lề hơn, cần đối chiếu đúng theo tài liệu Apple cho từng máy cụ thể.
3. Nếu vẫn không nhận hình ở đúng cổng, kiểm tra cáp/adapter có hỗ trợ DisplayPort qua USB-C không.

**🚫 Tuyệt đối không được làm:** Không kết luận cổng bị lỗi/hỏng ngay khi cắm không nhận hình ở 1 trong 2 cổng — cần xác nhận đúng cổng hỗ trợ xuất hình theo thiết kế máy trước.

**💬 Kịch bản tư vấn:** "Máy MacBook Neo này có 2 cổng USB-C nhưng chỉ 1 cổng xuất được hình ra màn hình ngoài thôi anh/chị, cổng còn lại chỉ để sạc/chép dữ liệu. Mình cắm thử sang cổng kia xem có nhận không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu cắm đúng cổng đã nhận hình bình thường — đây là đặc điểm thiết kế, không phải lỗi.

---

### Khách dùng MacBook Neo để dựng video, code, hoặc Logic Pro nhiều track thấy máy chậm/giật/nóng, hỏi máy có chạy được app nặng không
- **ID:** lib-a147
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** MacBook Neo dùng chip A18 Pro (chip điện thoại), RAM 8GB hàn cố định không nâng cấp, và không có quạt tản nhiệt chủ động — tác vụ nặng kéo dài dễ chậm/giật do giới hạn cấu hình, không phải lỗi máy.
- **Từ khóa:** MacBook Neo, chậm, giật, nóng máy, A18 Pro, RAM 8GB, không quạt, thermal throttling

**🔍 Chẩn đoán:** MacBook Neo là dòng MacBook giá phổ thông, dùng chip A18 Pro (thiết kế cho điện thoại) thay vì chip M-series như các Mac khác, RAM 8GB hàn cố định không có tùy chọn nâng cấp, và tản nhiệt hoàn toàn passive (không quạt). Máy chạy được mọi ứng dụng macOS thông thường, nhưng với tác vụ nặng kéo dài (dựng video, biên dịch code lớn, Logic Pro nhiều track) dễ chậm/giật do RAM hạn chế và máy tự giảm xung nhịp (thermal throttling) để tránh quá nóng khi không có quạt hỗ trợ — đây là giới hạn cấu hình theo đúng phân khúc giá, không phải lỗi phần cứng.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách đây là dòng máy phổ thông, không phải cấu hình dành cho tác vụ nặng chuyên nghiệp.
2. Gợi ý khách giảm số lượng ứng dụng/tab mở đồng thời, đóng các app không cần thiết khi làm việc nặng để giảm tải RAM.
3. Nếu khách có nhu cầu làm việc nặng thường xuyên (dựng video, lập trình, âm thanh chuyên nghiệp), tư vấn chuyển sang dòng MacBook Air/Pro chip M-series phù hợp hơn.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn máy sẽ "chạy mượt như MacBook Pro" sau khi cập nhật phần mềm — đây là giới hạn phần cứng (RAM cố định, không quạt), không thể khắc phục bằng phần mềm.

**💬 Kịch bản tư vấn:** "MacBook Neo là dòng phổ thông, dùng chip giống trên điện thoại và RAM cố định 8GB nên với các tác vụ nặng như dựng video hay lập trình lâu dài sẽ hơi chậm và nóng máy hơn dòng Air/Pro. Nếu anh/chị làm việc này thường xuyên, mình khuyên nên chọn MacBook Air hoặc Pro sẽ hợp hơn."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm cấu hình đúng của dòng máy, không phải lỗi.

---

### Khách hỏi vì sao bàn phím MacBook Neo không có đèn, tối không nhìn thấy chữ
- **ID:** lib-a148
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** MacBook Neo không có đèn bàn phím (backlit keyboard) ở tất cả các cấu hình, kể cả bản có Touch ID — đây là cắt giảm thiết kế để giảm giá, không phải lỗi phần cứng.
- **Từ khóa:** MacBook Neo, không có đèn bàn phím, backlit keyboard, bàn phím tối

**🔍 Chẩn đoán:** Để giữ mức giá phổ thông, MacBook Neo không được trang bị đèn nền bàn phím (backlit keyboard) ở bất kỳ cấu hình nào — khác với MacBook Air/Pro đều có đèn bàn phím tự động điều chỉnh theo ánh sáng môi trường. Đây là đặc điểm thiết kế tiêu chuẩn của dòng máy, không phải lỗi hay thiếu linh kiện.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách đây là đặc điểm thiết kế của MacBook Neo, không có tùy chọn/cài đặt nào để bật đèn bàn phím vì máy không có linh kiện đèn nền.
2. Nếu khách cần làm việc trong điều kiện ánh sáng yếu, gợi ý dùng thêm đèn bàn/đèn kẹp máy hỗ trợ.
3. Với khách ưu tiên tính năng này, tư vấn thêm về MacBook Air/Pro đều có đèn bàn phím.

**🚫 Tuyệt đối không được làm:** Không tìm cách chỉnh trong System Settings hoặc gợi ý phần mềm bên thứ ba để "kích hoạt" đèn bàn phím — máy không có linh kiện đèn nền, không thể khắc phục bằng phần mềm.

**💬 Kịch bản tư vấn:** "Dòng MacBook Neo này để giá tốt hơn nên Apple không làm đèn bàn phím anh/chị ơi, ở mọi phiên bản đều vậy. Nếu anh/chị cần gõ trong phòng tối thường xuyên thì bên mình có dòng Air/Pro có đèn bàn phím đầy đủ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm thiết kế đúng của dòng máy.

---

### Khách bấm trackpad MacBook Neo nghe tiếng cộc cộc, cảm giác khác hẳn MacBook Air/Pro, nghi ngờ lỗi trackpad
- **ID:** lib-a149
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** MacBook Neo dùng trackpad click cơ học thật (không có Force Touch/haptic feedback như Mac dòng M-series) — cảm giác bấm khác biệt là do thiết kế, không phải lỗi.
- **Từ khóa:** MacBook Neo, trackpad cứng, tiếng cộc cộc, không haptic, Force Touch, click cơ học

**🔍 Chẩn đoán:** MacBook Air/Pro dùng trackpad Force Touch với cơ chế haptic feedback (rung giả lập cảm giác bấm, không có bộ phận cơ khí di chuyển thật). MacBook Neo dùng trackpad click cơ học thật (có bộ phận vật lý lún xuống khi bấm) để giảm chi phí — nghe tiếng "cộc cộc" và cảm giác bấm cứng hơn là đặc điểm thiết kế bình thường của loại trackpad này, không phải lỗi.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách đây là loại trackpad khác hẳn về cơ chế so với dòng Air/Pro, không phải trackpad bị lỗi/rơ.
2. Kiểm tra trackpad vẫn di chuyển con trỏ chuột chính xác, click đăng ký đúng thao tác — nếu bình thường thì chỉ là khác cảm giác bấm, không phải lỗi.
3. Nếu khách không thích cảm giác này, tư vấn thêm về trải nghiệm trackpad Force Touch trên dòng Air/Pro.

**🚫 Tuyệt đối không được làm:** Không tư vấn gửi TTBH để "sửa" cảm giác bấm trackpad — đây là đặc điểm cơ chế trackpad đúng thiết kế, không phải lỗi cần sửa.

**💬 Kịch bản tư vấn:** "Trackpad trên MacBook Neo là loại bấm cơ học thật, khác với trackpad cảm ứng rung giả lập trên MacBook Air/Pro, nên cảm giác bấm sẽ cứng và có tiếng cộc hơn một chút, đây là bình thường không phải lỗi đâu anh/chị."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu trackpad vẫn hoạt động đúng chức năng (di chuyển, click chính xác) — chỉ khác cảm giác do thiết kế.

---

### Khách hỏi MacBook Neo có phải chỉ là iPad gắn bàn phím không, có chạy được macOS thật và có Apple Intelligence không khi dùng chip điện thoại
- **ID:** lib-a150
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** MacBook Neo chạy macOS đầy đủ (không giới hạn như iPadOS), hỗ trợ Apple Intelligence dù dùng chip A18 Pro (không phải M-series) vì chip này vẫn đủ Neural Engine theo yêu cầu.
- **Từ khóa:** MacBook Neo, chạy macOS, Apple Intelligence, chip A18 Pro, không phải iPad

**🔍 Chẩn đoán:** MacBook Neo chạy macOS đầy đủ 100% (đa nhiệm không giới hạn số app như iPadOS, có cửa sổ, Terminal, cài phần mềm ngoài App Store...) — khác hoàn toàn iPad dù mức giá tương đương. Về Apple Intelligence: máy vẫn hỗ trợ tính năng này dù dùng chip A18 Pro (thiết kế cho điện thoại) chứ không phải chip M-series như các Mac khác, vì chip A18 Pro vẫn đủ cấu hình Neural Engine theo yêu cầu tối thiểu của Apple Intelligence.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ với khách MacBook Neo là máy Mac thật, chạy macOS đầy đủ, không phải iPad gắn bàn phím.
2. Xác nhận Apple Intelligence có hoạt động trên máy (kiểm tra Cài đặt > Apple Intelligence & Siri để bật/xác nhận trạng thái, một số tính năng có thể ở dạng thử nghiệm/beta tùy thời điểm).
3. Nếu khách so sánh với iPad, nhấn mạnh sự khác biệt về đa nhiệm và khả năng cài đặt phần mềm ngoài App Store trên macOS.

**🚫 Tuyệt đối không được làm:** Không khẳng định tuyệt đối mọi tính năng Apple Intelligence đều đã hoàn thiện 100% trên máy — một số tính năng AI mới có thể đang ở giai đoạn thử nghiệm/beta, cần kiểm tra thực tế theo phiên bản macOS đang chạy.

**💬 Kịch bản tư vấn:** "MacBook Neo là máy Mac thật chạy macOS đầy đủ đó anh/chị, không phải iPad gắn bàn phím đâu — vẫn đa nhiệm, cài phần mềm như Mac bình thường. Máy dùng chip giống điện thoại nhưng vẫn đủ mạnh để chạy các tính năng AI của Apple."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng/định vị sản phẩm, không phải lỗi.

---

### Mac mini/Mac Studio không lên hình dù đã bật nguồn, khách hỏi máy hư nguồn hay do màn hình/cáp rời
- **ID:** lib-a151
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Mac mini/Mac Studio không có màn hình/pin tích hợp nên cần phân biệt: nếu máy có tiếng chime/quạt quay khi bật nguồn, phần nguồn/mainboard vẫn hoạt động, vấn đề nằm ở cáp/màn hình rời; nếu không có dấu hiệu hoạt động nào, mới nghi ngờ lỗi nguồn thật.
- **Từ khóa:** Mac mini, Mac Studio, không lên hình, màn hình đen, lỗi nguồn, không có màn hình tích hợp

**🔍 Chẩn đoán:** Khác với MacBook có màn hình tích hợp để đối chiếu, Mac mini/Mac Studio là máy để bàn cần màn hình rời — khi "không lên hình" cần phân loại rõ nguyên nhân. Nếu bật nguồn mà quạt quay/có tiếng chime khởi động, điều đó cho thấy nguồn và mainboard đang hoạt động bình thường, vấn đề nhiều khả năng nằm ở cáp kết nối/cổng xuất hình/màn hình rời. Nếu bật nguồn hoàn toàn không có dấu hiệu hoạt động (không quạt, không đèn, không tiếng), mới nghi ngờ lỗi nguồn/mainboard thật.

**🛠️ Hướng dẫn xử lý:**
1. Bật nguồn máy, lắng nghe/quan sát quạt có quay, đèn nguồn có sáng không.
2. Nếu máy có dấu hiệu hoạt động: kiểm tra lại cáp màn hình đã cắm đúng cổng xuất hình chưa, thử đổi cáp khác hoặc màn hình khác nếu có.
3. Thử khởi động lại máy trong khi đã cắm màn hình từ đầu (một số trường hợp cần cắm màn hình trước khi bật nguồn).
4. Nếu hoàn toàn không có dấu hiệu hoạt động nào khi bật nguồn, đây là dấu hiệu cần chuyển ASP/TTBH kiểm tra phần nguồn.

**🚫 Tuyệt đối không được làm:** Không mở nắp máy để tự kiểm tra bên trong — việc chẩn đoán chỉ dừng ở mức quan sát bên ngoài (âm thanh, đèn, quạt) để phân loại hướng xử lý.

**💬 Kịch bản tư vấn:** "Mình kiểm tra xem máy có quạt quay hay tiếng kêu khởi động không đã anh/chị — nếu có nghĩa là máy vẫn hoạt động bình thường, chỉ là màn hình hoặc dây cáp có vấn đề thôi, không phải hư máy chính."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xác định được là do cáp/màn hình rời (xử lý bằng cách đổi cáp/màn hình). BẮT BUỘC gửi TTBH nếu máy hoàn toàn không có dấu hiệu hoạt động khi bật nguồn (nghi ngờ lỗi nguồn/mainboard).

---

### Khách nối chuỗi (daisy-chain) nhiều màn hình Studio Display qua Thunderbolt, hỏi có tăng được số màn hình ngoài tối đa không
- **ID:** lib-a152
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Daisy-chain chỉ là cách đấu nối tiết kiệm cổng, KHÔNG làm tăng tổng số màn hình tối đa mà cấu hình chip của máy hỗ trợ — số lượng tối đa vẫn cố định theo đúng chip/đời máy.
- **Từ khóa:** daisy-chain, nối chuỗi màn hình, Mac Studio, Thunderbolt, số màn hình tối đa

**🔍 Chẩn đoán:** Nối chuỗi (daisy-chain) cho phép gắn nhiều màn hình Thunderbolt qua 1 cổng duy nhất (thường tối đa 2 màn hình/cổng), nhưng đây chỉ là cách tiết kiệm số cổng cắm — KHÔNG làm tăng thêm tổng số màn hình ngoài tối đa mà máy hỗ trợ. Số màn hình tối đa luôn cố định theo đúng chip và đời máy cụ thể (khác nhau giữa các cấu hình chip Pro/Max/Ultra, và thay đổi theo từng thế hệ chip mới) — cần tra đúng theo trang hỗ trợ Apple hoặc thông số máy cụ thể của khách tại thời điểm tư vấn, không áp dụng một số cố định chung cho mọi máy.

**🛠️ Hướng dẫn xử lý:**
1. Xác định đúng model và cấu hình chip máy khách đang dùng (Mac mini/Mac Studio, chip gì).
2. Tra đúng số màn hình ngoài tối đa hỗ trợ cho đúng model đó trên trang hỗ trợ chính thức của Apple tại thời điểm tư vấn (số liệu có thể khác nhau giữa các thế hệ chip).
3. Giải thích với khách daisy-chain chỉ giúp tiết kiệm cổng cắm, không "mở khóa" thêm màn hình ngoài dự kiến của máy.

**🚫 Tuyệt đối không được làm:** Không tự đưa ra một số cố định "tối đa X màn hình" mà không tra lại đúng theo model/chip cụ thể của khách — số liệu này thay đổi theo từng thế hệ chip, tư vấn sai số có thể khiến khách mua thừa/thiếu màn hình.

**💬 Kịch bản tư vấn:** "Nối chuỗi qua Thunderbolt chỉ giúp mình đỡ tốn cổng cắm thôi anh/chị, không phải cách để có thêm màn hình ngoài dự kiến của máy đâu. Để em tra đúng số màn hình tối đa theo đúng chip máy anh/chị đang dùng cho chính xác."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng, không phải lỗi.

---

### Khách dùng iPhone làm webcam cho Mac (Continuity Camera) không thấy hiện lên trong app gọi video/Zoom
- **ID:** lib-a153
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Continuity Camera cần đủ điều kiện: cùng Apple Account, Wi-Fi+Bluetooth bật ở cả 2 máy, iPhone đã mở khóa lại sau khởi động lại, không đang dùng làm điểm phát Wi-Fi di động, Mac không đang dùng AirPlay/Sidecar.
- **Từ khóa:** Continuity Camera, iPhone làm webcam, không hiện camera, Mac Zoom, kết nối iPhone Mac

**🔍 Chẩn đoán:** Continuity Camera cho phép dùng iPhone (XR trở lên, iOS 16+) làm webcam chất lượng cao cho Mac (macOS Ventura+) khi để gần nhau. Tính năng cần đồng thời nhiều điều kiện: cùng đăng nhập 1 Apple Account (có xác thực 2 yếu tố) trên cả 2 máy, Wi-Fi và Bluetooth đều bật ở cả 2 máy, hai máy để gần nhau, iPhone không đang dùng làm điểm phát Wi-Fi di động (Personal Hotspot), và Mac không đang dùng AirPlay hoặc Sidecar cùng lúc. Lỗi phổ biến nhất: iPhone chưa mở khóa lại sau khi khởi động lại máy.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra cả 2 máy đã đăng nhập cùng Apple Account, Wi-Fi/Bluetooth đều đã bật.
2. Đảm bảo iPhone đã mở khóa (nhập mã/Face ID) ít nhất 1 lần sau khi khởi động lại gần nhất.
3. Kiểm tra iPhone không đang bật Personal Hotspot, Mac không đang dùng AirPlay/Sidecar cùng lúc.
4. Trong app gọi video (Zoom/FaceTime/Teams), vào phần chọn camera để chọn đúng iPhone làm nguồn camera.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi phần cứng camera Mac/iPhone khi chưa kiểm tra đủ các điều kiện kết nối trên — đây thường chỉ là thiếu điều kiện kích hoạt, không phải hỏng camera.

**💬 Kịch bản tư vấn:** "Để dùng iPhone làm webcam cho Mac cần cả 2 máy cùng tài khoản Apple, cùng bật Wi-Fi và Bluetooth, và iPhone phải đã mở khóa ít nhất 1 lần sau khi khởi động lại. Mình kiểm tra lại các điều kiện này giúp anh/chị nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề thiết lập điều kiện kết nối, không phải lỗi phần cứng.

---

### Khách dùng Universal Control giữa Mac và iPad để dùng chung 1 con chuột/bàn phím nhưng không kết nối được
- **ID:** lib-a154
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Universal Control cần cùng Apple ID, Bluetooth+Wi-Fi bật cả 2 máy trên cùng mạng, Handoff bật, 2 máy trong khoảng cách gần — lỗi phổ biến do xung đột với Personal Hotspot hoặc Sidecar đang bật cùng lúc.
- **Từ khóa:** Universal Control, Mac iPad, dùng chung chuột bàn phím, không kết nối được, Handoff

**🔍 Chẩn đoán:** Universal Control cho phép dùng chung 1 bộ chuột/bàn phím điều khiển qua lại giữa Mac và iPad khi để gần nhau. Tính năng cần: cùng đăng nhập 1 Apple ID trên cả 2 máy, Bluetooth và Wi-Fi bật trên cùng 1 mạng ở cả 2 máy, tính năng Handoff đã bật riêng trên từng máy, và khoảng cách giữa 2 máy trong tầm gần (khoảng vài mét). Lỗi phổ biến: iPad đang chia sẻ mạng di động (Personal Hotspot) cho Mac, hoặc đang bật Sidecar cùng lúc (2 tính năng xung đột nhau), hoặc chưa bật tùy chọn tự động kết nối lại trong Cài đặt màn hình.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra cả 2 máy cùng đăng nhập 1 Apple ID, Bluetooth/Wi-Fi đều đã bật và cùng 1 mạng Wi-Fi.
2. Bật Handoff trên cả Mac (System Settings > General > AirDrop & Handoff) và iPad (Cài đặt > Chung > AirPlay & Handoff).
3. Tắt Personal Hotspot trên iPad nếu đang bật, và không dùng Sidecar cùng lúc với Universal Control.
4. Để 2 máy gần nhau hơn (trong tầm khoảng vài mét) rồi thử lại kết nối.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi phần cứng Bluetooth/Wi-Fi khi chưa kiểm tra đủ các điều kiện thiết lập trên — Universal Control có nhiều điều kiện kích hoạt dễ bị bỏ sót.

**💬 Kịch bản tư vấn:** "Để dùng chung chuột/bàn phím giữa Mac và iPad, mình cần cùng tài khoản Apple, bật Handoff ở cả 2 máy, và để 2 máy gần nhau, đồng thời không bật Personal Hotspot hay Sidecar cùng lúc. Em kiểm tra lại các mục này giúp anh/chị nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề thiết lập điều kiện kết nối, không phải lỗi phần cứng.

---

### Khách lo màn hình iPad Pro (tandem OLED) bị lưu hình mờ sau khi hiển thị lâu 1 nội dung, sợ màn hình sắp hỏng vĩnh viễn
- **ID:** lib-a155
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Cần phân biệt 2 hiện tượng khác nhau trên tandem OLED: 'lưu ảnh tạm thời' (image persistence, tự hết sau vài phút, đã có ở lib-a103) và 'burn-in' thật (chỉ xảy ra khi hiển thị liên tục ảnh tương phản cao/độ sáng cao rất lâu, khó hồi phục).
- **Từ khóa:** iPad Pro, tandem OLED, burn-in, lưu ảnh mờ, màn hình hỏng vĩnh viễn, image persistence

**🔍 Chẩn đoán:** Apple xác nhận chính thức có 2 hiện tượng khác nhau trên màn hình tandem OLED (iPad Pro M4/M5): (1) "Lưu ảnh tạm thời" (image persistence) — hiện tượng mờ nhẹ tự biến mất sau vài phút sử dụng bình thường, đây là hiện tượng đã ghi nhận ở lib-a103; (2) "Burn-in" thật — chỉ xảy ra khi màn hình hiển thị liên tục MỘT hình ảnh tương phản cao ở độ sáng cao trong thời gian rất dài (nhiều giờ liên tục, ví dụ để màn hình khóa cố định không tắt), gần như không hồi phục được. Khách hay lo lắng nhầm "lưu ảnh mờ nghĩa là sắp hỏng vĩnh viễn" — cần giải thích rõ đây là 2 khái niệm khác nhau.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách chi tiết tình huống: hiện tượng có tự hết sau vài phút dùng bình thường không (→ persistence tạm thời, bình thường) hay đã tồn tại cố định nhiều ngày dù đổi nội dung khác (→ cần kiểm tra kỹ hơn, có thể là burn-in thật).
2. Nếu là persistence tạm thời: giải thích đây là hiện tượng bình thường của công nghệ OLED, không cần xử lý.
3. Nếu nghi ngờ burn-in thật (vết mờ cố định không đổi dù chuyển màn hình khác): chuyển kiểm tra kỹ hơn, có thể cần ASP/TTBH đánh giá.
4. Khuyên khách hạn chế để màn hình hiển thị cố định 1 nội dung độ sáng cao trong thời gian rất dài để phòng ngừa.

**🚫 Tuyệt đối không được làm:** Không đồng nhất 2 khái niệm "lưu ảnh tạm thời" và "burn-in" khi tư vấn khách — gây hoang mang không cần thiết nếu chỉ là hiện tượng tạm thời bình thường.

**💬 Kịch bản tư vấn:** "Đây có 2 trường hợp khác nhau anh/chị — nếu vết mờ tự hết sau vài phút mình dùng máy tiếp thì hoàn toàn bình thường, là đặc điểm của màn hình OLED. Còn nếu vết đó cứ ở y một chỗ dù mình đổi qua màn hình khác nhiều ngày rồi vẫn còn, thì mình cần kiểm tra kỹ hơn."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu là hiện tượng lưu ảnh tạm thời tự hết. BẮT BUỘC gửi TTBH nếu xác nhận là burn-in cố định không hồi phục sau nhiều ngày.

---

### Khách bóp (squeeze) cán Apple Pencil Pro nhưng không mở được menu công cụ như quảng cáo
- **ID:** lib-a156
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Thao tác Squeeze không hoạt động thường do toggle Double Tap trong Trợ năng bị tắt, hoặc app đang dùng chưa hỗ trợ đầy đủ Pencil Pro — không áp dụng cho Apple Pencil (USB-C) đời cũ vì bút này không có cảm biến áp lực/squeeze.
- **Từ khóa:** Apple Pencil Pro, squeeze, bóp cán bút, không mở menu, Double Tap, Apple Pencil USB-C

**🔍 Chẩn đoán:** Squeeze (bóp nhẹ cán bút để mở menu công cụ nhanh) là tính năng riêng của Apple Pencil Pro, cần iPad hỗ trợ (Pro M4/M5, Air M2/M3/M4, mini A17 Pro). Nguyên nhân phổ biến khi squeeze không hoạt động: toggle "Double Tap" trong Cài đặt > Trợ năng > Apple Pencil bị tắt (tắt luôn cả squeeze), hoặc ứng dụng đang dùng chưa cập nhật hỗ trợ đầy đủ cử chỉ này. Cần phân biệt rõ với Apple Pencil (USB-C) đời cũ — bút này KHÔNG có cảm biến áp lực/xoay nên hoàn toàn không có chức năng squeeze, không phải lỗi khi khách dùng nhầm loại bút.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận khách đang dùng đúng Apple Pencil Pro (không phải Apple Pencil USB-C hay Pencil 2 đời cũ).
2. Vào Cài đặt > Trợ năng > Apple Pencil, kiểm tra và bật lại tùy chọn liên quan đến cử chỉ Double Tap/Squeeze.
3. Thử squeeze trong app khác (ví dụ app Ghi chú/Notes có sẵn) để xác định là do app cụ thể chưa hỗ trợ hay do cài đặt hệ thống.
4. Nếu dùng app bên thứ ba (như phần mềm vẽ), kiểm tra app đã cập nhật phiên bản mới nhất hỗ trợ Pencil Pro chưa.

**🚫 Tuyệt đối không được làm:** Không kết luận bút lỗi/hỏng cảm biến ngay khi squeeze không hoạt động — cần kiểm tra đúng loại bút và cài đặt trước.

**💬 Kịch bản tư vấn:** "Anh/chị dùng đúng Apple Pencil Pro chứ ạ? Nếu đúng rồi mà bóp không ăn, mình kiểm tra lại phần cài đặt cử chỉ trong Trợ năng giúp anh/chị, với cả app đang dùng có hỗ trợ tính năng này chưa nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cách chỉnh cài đặt/xác nhận đúng loại bút. Chỉ xem xét gửi TTBH nếu đã xác nhận đúng Pencil Pro, đúng cài đặt, đúng app hỗ trợ mà vẫn không squeeze được.

---

### Khách dùng Apple Pencil trên iPad không thấy hiệu ứng xem trước nét vẽ khi bút lơ lửng trên màn hình (Hover)
- **ID:** lib-a157
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Hover chỉ hoạt động khi ghép đúng cặp iPad (Pro M2 trở lên và một số Air/mini đời mới) với Apple Pencil Pro hoặc Apple Pencil (2nd gen) — dùng Apple Pencil (USB-C) hoặc iPad đời cũ hơn thì Hover sẽ không bao giờ hiện dù bút vẫn ghép đôi/sạc bình thường.
- **Từ khóa:** Hover, bút lơ lửng, Apple Pencil, xem trước nét vẽ, không tương thích, iPad Pro

**🔍 Chẩn đoán:** Hover là tính năng cảm biến khoảng cách, hiện xem trước vị trí/nét vẽ khi đưa bút gần màn hình (chưa chạm). Tính năng này chỉ hoạt động khi ghép ĐÚNG cặp thiết bị hỗ trợ: iPad Pro (M2 trở lên), một số iPad Air/mini đời mới, dùng cùng Apple Pencil Pro hoặc Apple Pencil (2nd gen). Nếu khách dùng Apple Pencil (USB-C) hoặc iPad đời cũ hơn không hỗ trợ, Hover sẽ KHÔNG BAO GIỜ hoạt động dù bút vẫn ghép đôi/sạc/vẽ bình thường — đây là giới hạn tương thích phần cứng, không phải lỗi.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận đúng model iPad và loại Apple Pencil khách đang dùng, đối chiếu với danh sách tương thích Hover chính thức của Apple.
2. Nếu cặp thiết bị không hỗ trợ Hover: giải thích đây là giới hạn tương thích, không phải lỗi ghép đôi/sạc.
3. Nếu cặp thiết bị đã hỗ trợ nhưng vẫn không có Hover: kiểm tra bút đã ghép đôi đúng, pin đủ, và thử trong app khác để loại trừ do app cụ thể.

**🚫 Tuyệt đối không được làm:** Không tư vấn gửi TTBH cho bút/máy khi cặp thiết bị không thuộc danh sách hỗ trợ Hover — đây không phải lỗi, chỉ là không tương thích tính năng theo đúng thiết kế.

**💬 Kịch bản tư vấn:** "Tính năng lơ lửng xem trước nét vẽ này chỉ có ở một số cặp iPad và bút cụ thể thôi anh/chị, để em kiểm tra máy và bút của mình có nằm trong danh sách hỗ trợ không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu cặp thiết bị không thuộc danh sách hỗ trợ Hover. Chỉ xem xét gửi TTBH nếu đúng cặp thiết bị hỗ trợ nhưng Hover không hoạt động sau khi đã kiểm tra ghép đôi/pin/app.

---

### Khách xuất màn hình ngoài từ iPad Pro qua cổng Thunderbolt/USB4 nhưng chỉ lên hình ở độ phân giải/tần số quét thấp hơn kỳ vọng
- **ID:** lib-a158
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Cổng Thunderbolt/USB4 trên iPad Pro M4/M5 nhìn giống cổng USB-C thường nhưng băng thông khác hẳn — cần cáp/adapter đạt chuẩn Thunderbolt/USB4 mới đạt độ phân giải/tần số quét cao khi xuất hình ngoài.
- **Từ khóa:** iPad Pro, Thunderbolt, USB4, màn hình ngoài, độ phân giải thấp, cáp không đạt chuẩn

**🔍 Chẩn đoán:** Chỉ iPad Pro (M4, M5 và một số thế hệ Pro trước có Thunderbolt/USB4) có cổng Thunderbolt/USB4 — nhìn bên ngoài giống cổng USB-C thường trên các iPad khác (Air, mini, thường) nhưng băng thông cao hơn nhiều. Khi xuất hình ra màn hình ngoài, nếu dùng cáp USB-C thông thường (không đạt chuẩn Thunderbolt/USB4), máy có thể chỉ lên hình ở độ phân giải/tần số quét thấp hơn khả năng thật của máy và màn hình (ví dụ không đạt 6K/60Hz hoặc 4K/120Hz) — đây là do cáp không đủ chuẩn, không phải máy lỗi.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận iPad khách dùng có đúng là bản có cổng Thunderbolt/USB4 (chỉ dòng Pro) không.
2. Kiểm tra cáp/adapter đang dùng có đạt chuẩn Thunderbolt/USB4 không — cáp USB-C rẻ/không rõ nguồn gốc thường không đạt băng thông cần thiết.
3. Kiểm tra màn hình ngoài có hỗ trợ đúng độ phân giải/tần số quét khách mong muốn không.
4. Thử đổi sang cáp Thunderbolt/USB4 chính hãng hoặc đạt chuẩn để đối chiếu kết quả.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi cổng xuất hình của iPad khi chưa kiểm tra chất lượng/chuẩn cáp đang dùng.

**💬 Kịch bản tư vấn:** "Cổng này nhìn giống cổng USB-C thường nhưng thật ra mạnh hơn nhiều anh/chị, chỉ cần dùng đúng cáp chuẩn Thunderbolt thì mới lên hình đẹp và mượt đúng khả năng của máy. Để em kiểm tra lại cáp đang dùng giúp anh/chị."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xác định do cáp không đạt chuẩn (xử lý bằng cách đổi cáp). Chỉ xem xét gửi TTBH nếu đã dùng đúng cáp/màn hình đạt chuẩn mà vẫn không đạt độ phân giải/tần số quét kỳ vọng.

---

### Khách dùng Stage Manager trên iPad Pro/Air muốn ghép 2 màn hình ngoài để có hệ 3 màn hình như trên Mac nhưng không làm được
- **ID:** lib-a159
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Stage Manager trên iPad chỉ hỗ trợ tối đa 1 màn hình ngoài — không có hỗ trợ 2+ màn hình ngoài đồng thời dù có cổng Thunderbolt/USB4 hay dùng hub chia cổng, đây là giới hạn phần cứng/hệ điều hành.
- **Từ khóa:** Stage Manager, nhiều màn hình ngoài, iPad Pro, chỉ 1 màn hình, đa màn hình

**🔍 Chẩn đoán:** Stage Manager trên iPadOS (kể cả trên iPad Pro có Thunderbolt/USB4) chỉ hỗ trợ mở rộng/mirror ra được 1 màn hình ngoài duy nhất — không có khả năng ghép 2 màn hình ngoài đồng thời để tạo hệ đa màn hình như trên Mac, dù khách có dùng hub chia nhiều cổng xuất hình. Đây là giới hạn của hệ điều hành iPadOS, không phải lỗi cấu hình có thể khắc phục bằng cách đổi hub/cáp.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách iPadOS hiện chỉ hỗ trợ 1 màn hình ngoài, khác với macOS trên Mac có thể hỗ trợ nhiều màn hình cùng lúc.
2. Nếu khách cần làm việc với nhiều màn hình ngoài đồng thời, tư vấn chuyển sang dùng máy Mac (MacBook/Mac mini/Mac Studio) phù hợp hơn cho nhu cầu này.
3. Với 1 màn hình ngoài, hướng dẫn khách cách dùng Stage Manager để mở rộng đúng cách.

**🚫 Tuyệt đối không được làm:** Không tư vấn khách mua thêm hub/adapter chia cổng với kỳ vọng "mở khóa" thêm màn hình ngoài thứ 2 — đây là giới hạn hệ điều hành, không có phụ kiện nào khắc phục được.

**💬 Kịch bản tư vấn:** "iPad hiện chỉ xuất được 1 màn hình ngoài thôi anh/chị, không ghép được 2 màn hình như trên máy Mac đâu, dù mình có dùng hub chia cổng cũng không giúp được. Nếu anh/chị cần làm việc nhiều màn hình thì Mac sẽ phù hợp hơn."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là giới hạn thiết kế hệ điều hành, không phải lỗi.

---

### Khách hỏi vì sao iPad thường (bản rẻ, chip A16) không có các tính năng Apple Intelligence như iPad Pro/Air
- **ID:** lib-a160
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Apple Intelligence yêu cầu chip M-series hoặc iPad mini với chip A17 Pro — iPad thường dùng chip A16 không đạt yêu cầu tối thiểu nên không hỗ trợ dù cùng chạy phiên bản iPadOS mới nhất.
- **Từ khóa:** Apple Intelligence, iPad thường, chip A16, không hỗ trợ AI, yêu cầu chip M1

**🔍 Chẩn đoán:** Apple Intelligence yêu cầu chính thức chip M1 hoặc mới hơn (có ở iPad Pro, iPad Air) hoặc riêng iPad mini dùng chip A17 Pro. iPad thường (bản rẻ nhất, dùng chip A16) KHÔNG đạt yêu cầu cấu hình tối thiểu này nên không có Apple Intelligence dù máy vẫn chạy được phiên bản iPadOS mới nhất — khách hay nhầm "máy chạy hệ điều hành mới là có đầy đủ tính năng AI". Tiếng Việt đã nằm trong danh sách ngôn ngữ được hỗ trợ, nên không phải rào cản riêng ở Việt Nam.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận model/chip iPad khách đang dùng (kiểm tra Cài đặt > Giới thiệu).
2. Nếu là iPad thường (A16): giải thích rõ đây là giới hạn cấu hình chip, không phải do chưa cập nhật phần mềm.
3. Nếu khách cần các tính năng Apple Intelligence, tư vấn thêm về iPad Air/Pro hoặc iPad mini (A17 Pro).

**🚫 Tuyệt đối không được làm:** Không hướng dẫn khách "cập nhật iPadOS để có Apple Intelligence" trên máy chip A16 — đây là giới hạn phần cứng, cập nhật phần mềm không thể khắc phục.

**💬 Kịch bản tư vấn:** "Máy của anh/chị dùng chip A16 nên chưa đủ điều kiện chạy các tính năng AI của Apple Intelligence đâu, phải từ chip M-series như trên iPad Air/Pro, hoặc iPad mini bản mới mới có. Đây không phải do phần mềm cũ mà là do cấu hình chip anh/chị nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là giới hạn cấu hình đúng của model máy, không phải lỗi.

---

### Bàn phím rời (Magic Keyboard/Smart Keyboard) không kết nối được với iPad dù pin đầy, khách nghi lỗi Bluetooth
- **ID:** lib-a161
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Các bàn phím này kết nối qua Smart Connector (chân tiếp điểm từ tính), không qua Bluetooth — bụi/mảnh vụn hoặc trầy tiếp điểm là nguyên nhân phổ biến, khác cơ chế Bluetooth ở lib-a39.
- **Từ khóa:** Magic Keyboard, Smart Keyboard, không kết nối, Smart Connector, tiếp điểm bẩn, không phải Bluetooth

**🔍 Chẩn đoán:** Magic Keyboard, Magic Keyboard Folio, Smart Keyboard, Smart Keyboard Folio kết nối với iPad qua Smart Connector — các chân tiếp điểm kim loại từ tính, KHÔNG qua Bluetooth như phần lớn bàn phím rời khác (khác với trường hợp bàn phím Bluetooth ở lib-a39). Vì vậy pin/trạng thái Bluetooth không liên quan — nguyên nhân phổ biến nhất khi không kết nối được là bụi/mảnh vụn hoặc trầy xước ở các chân tiếp điểm trên iPad hoặc bàn phím.

**🛠️ Hướng dẫn xử lý:**
1. Tháo case/ốp lưng đang dùng (nếu có) — case dày có thể cản tiếp điểm áp sát đúng.
2. Dùng vải mềm không xơ lau sạch khu vực tiếp điểm Smart Connector trên cả iPad và bàn phím.
3. Kiểm tra phiên bản iPadOS đang dùng có tương thích với bàn phím (một số bàn phím đời mới cần iPadOS tối thiểu nhất định).
4. Khởi động lại iPad sau khi vệ sinh và gắn lại bàn phím.

**🚫 Tuyệt đối không được làm:** Không hướng dẫn khách vào Cài đặt Bluetooth để tìm/ghép bàn phím này — bàn phím Smart Connector không hoạt động qua Bluetooth, tìm sai chỗ sẽ không giải quyết được.

**💬 Kịch bản tư vấn:** "Bàn phím này kết nối bằng chân tiếp điểm từ tính, không qua Bluetooth đâu anh/chị, nên không liên quan đến pin. Mình lau sạch chân tiếp điểm ở cả 2 bên xem có kết nối lại được không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cách vệ sinh tiếp điểm. Gửi TTBH nếu đã vệ sinh đúng cách mà vẫn không nhận diện được bàn phím (nghi ngờ hỏng tiếp điểm/mạch).

---

### Khách quay video/ghi âm trên iPad thấy tiếng nghẹt/mờ, nghi ngờ hỏng micro
- **ID:** lib-a162
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Nguyên nhân phổ biến nhất là tay cầm hoặc case che mất lỗ micro, hoặc dán màn hình khoét lỗ không đúng vị trí — không phải lỗi loa (lib-a87) hay hỏng mic vật lý.
- **Từ khóa:** iPad, mic nghẹt, ghi âm mờ, quay video tiếng kém, che micro, case che mic

**🔍 Chẩn đoán:** Khi khách phàn nàn quay video/ghi âm bị nghẹt/mờ tiếng, nguyên nhân phổ biến nhất theo xác nhận của Apple là tay cầm hoặc case đang che mất lỗ micro trên thân máy, hoặc miếng dán màn hình/case khoét lỗ không đúng vị trí micro. Đây khác với lỗi loa phát ra tiếng rè (lib-a87) — ở đây là vấn đề thu âm bị cản vật lý, không phải hỏng linh kiện micro.

**🛠️ Hướng dẫn xử lý:**
1. Cho khách quay thử 1 đoạn video ngắn khi không cầm tay che vùng micro và không lắp case, để đối chiếu.
2. Nếu tiếng rõ trở lại khi không có vật cản, xác nhận nguyên nhân là do tay/case/dán che mic, không phải lỗi máy — hướng dẫn khách cầm máy tránh che vùng micro hoặc đổi case phù hợp.
3. Nếu vẫn nghẹt tiếng dù không có vật cản nào, kiểm tra thêm lỗ micro có bị bụi/dị vật bám không.

**🚫 Tuyệt đối không được làm:** Không kết luận ngay là hỏng micro và tư vấn gửi TTBH khi chưa loại trừ khả năng bị che bởi tay/case/dán.

**💬 Kịch bản tư vấn:** "Mình thử quay video mà không cầm che vùng dưới máy hoặc không lắp case xem tiếng có rõ hơn không nhé anh/chị — nhiều trường hợp là do tay hoặc ốp che mất lỗ mic thôi, không phải hỏng máy."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xác nhận do vật cản (tay/case/dán). Gửi TTBH nếu đã loại trừ hết vật cản mà tiếng vẫn nghẹt/mờ bất thường.

---

### Khách dùng iPad Pro M5 ở nhà thấy tốc độ Wi-Fi không nhanh hơn hẳn như quảng cáo Wi-Fi 7
- **ID:** lib-a163
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** iPad Pro M5 dùng chip mạng N1 hỗ trợ Wi-Fi 7, nhưng tốc độ thực tế chỉ đạt được khi router/modem nhà khách cũng hỗ trợ Wi-Fi 7 và băng tần 6GHz — nếu router chỉ Wi-Fi 5/6, máy tự chạy ở chuẩn cũ, không phải máy lỗi.
- **Từ khóa:** iPad Pro M5, chip N1, Wi-Fi 7, tốc độ mạng không nhanh, router cũ

**🔍 Chẩn đoán:** iPad Pro M5 là thiết bị đầu tiên của Apple dùng chip mạng N1 tự thiết kế, hỗ trợ chuẩn Wi-Fi 7. Tuy nhiên tốc độ Wi-Fi 7 thực tế chỉ đạt được khi router/modem tại nhà khách CŨNG hỗ trợ Wi-Fi 7 và băng tần 6GHz. Nếu router nhà khách chỉ là Wi-Fi 5 hoặc Wi-Fi 6 thông thường, máy sẽ tự động kết nối ở chuẩn cũ tương thích và tốc độ sẽ không khác biệt so với các iPad khác — đây là do hạ tầng mạng tại nhà khách, không phải máy lỗi hoặc chip mạng có vấn đề.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách về loại router/modem đang dùng tại nhà (đời cũ hay đã hỗ trợ Wi-Fi 7/băng tần 6GHz).
2. Giải thích để đạt tốc độ Wi-Fi 7 thật, cả 2 đầu (máy và router) đều cần hỗ trợ chuẩn này.
3. Nếu khách muốn trải nghiệm tốc độ tối đa, gợi ý kiểm tra/nâng cấp router tại nhà hỗ trợ Wi-Fi 7.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi chip mạng N1 của máy khi chưa xác nhận loại router khách đang dùng ở nhà.

**💬 Kịch bản tư vấn:** "Máy này có chip Wi-Fi 7 mới nhất rồi anh/chị, nhưng để chạy nhanh đúng chuẩn thì router ở nhà cũng cần hỗ trợ Wi-Fi 7 nữa. Nếu router nhà mình còn đời cũ thì máy sẽ tự chạy ở tốc độ tương ứng, không phải máy có vấn đề đâu."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là do hạ tầng mạng tại nhà khách, không phải lỗi máy.

---

### Khách hỏi Apple Watch Ultra 3/Ultra 4 nhắn tin/SOS qua vệ tinh có dùng được ở Việt Nam không
- **ID:** lib-a164
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Tính năng nhắn tin/SOS qua vệ tinh trên Apple Watch Ultra hiện KHÔNG khả dụng tại Việt Nam — Apple chỉ triển khai ở một số quốc gia được cấp phép tần số vệ tinh.
- **Từ khóa:** Apple Watch Ultra, vệ tinh, SOS qua vệ tinh, không hỗ trợ Việt Nam, nhắn tin vệ tinh

**🔍 Chẩn đoán:** Apple Watch Ultra 3/Ultra 4 có tính năng nhắn tin/SOS qua vệ tinh (không cần iPhone ở gần) khi ở ngoài vùng phủ sóng di động. Tuy nhiên tính năng này hiện KHÔNG khả dụng tại Việt Nam hay các nước Đông Nam Á — Apple chỉ triển khai dịch vụ vệ tinh ở một số quốc gia được cấp phép tần số phù hợp (chủ yếu Mỹ, Canada, Mexico, Nhật Bản và một số nước khác).

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách máy có tính năng này về phần cứng, nhưng chưa hoạt động được tại Việt Nam.
2. Nếu khách có kế hoạch đi công tác/du lịch sang quốc gia đã hỗ trợ, tính năng có thể hoạt động tại đó — khuyên khách kiểm tra lại tình trạng hỗ trợ khi đến nơi vì có thể thay đổi theo thời gian.
3. Với nhu cầu liên lạc khẩn cấp trong nước, tư vấn khách dùng các tính năng khác qua kết nối với iPhone hoặc sóng di động (bản Cellular).

**🚫 Tuyệt đối không được làm:** Không khẳng định mốc thời gian cụ thể Apple sẽ mở dịch vụ này tại Việt Nam — Apple chưa công bố lịch triển khai.

**💬 Kịch bản tư vấn:** "Đồng hồ Ultra có tính năng nhắn tin qua vệ tinh này, nhưng hiện Apple chưa mở dịch vụ ở Việt Nam nên chưa dùng được ở đây anh/chị, chỉ dùng được khi đi tới các nước đã hỗ trợ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là giới hạn triển khai dịch vụ theo khu vực, không phải lỗi máy.

---

### Khách nhận được cảnh báo tăng huyết áp (Hypertension Notifications) trên Apple Watch, lo lắng hỏi máy có đo được huyết áp không
- **ID:** lib-a165
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Tính năng phân tích mẫu nhịp tim quang học trong 30 ngày để CẢNH BÁO NGUY CƠ tăng huyết áp, KHÔNG hiển thị số huyết áp cụ thể, không phải chẩn đoán y tế — chỉ có ở Series 9+/Ultra 2+, không có ở SE.
- **Từ khóa:** Hypertension Notifications, cảnh báo huyết áp, Apple Watch, không đo huyết áp, không phải chẩn đoán y tế

**🔍 Chẩn đoán:** Hypertension Notifications là tính năng phân tích các mẫu tín hiệu nhịp tim quang học thu thập trong khoảng 30 ngày để đưa ra CẢNH BÁO VỀ NGUY CƠ tăng huyết áp — máy KHÔNG hiển thị số huyết áp cụ thể (như 120/80) và đây KHÔNG phải là chẩn đoán y tế, chỉ là gợi ý khách nên đo huyết áp bằng thiết bị y tế chuyên dụng và trao đổi với bác sĩ. Tính năng chỉ có trên Apple Watch Series 9 trở lên và Ultra 2 trở lên (không có trên bản SE), cần iPhone tương thích và đã cập nhật hệ điều hành mới.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ với khách đây CHỈ LÀ cảnh báo nguy cơ dựa trên mẫu dữ liệu dài hạn, không phải đo huyết áp trực tiếp và không phải chẩn đoán y tế.
2. Khuyên khách nếu nhận được cảnh báo này, nên đo huyết áp bằng máy đo chuyên dụng và tham khảo ý kiến bác sĩ để có kết luận chính xác.
3. Xác nhận model máy khách có hỗ trợ tính năng này không (Series 9+/Ultra 2+, không có ở SE).

**🚫 Tuyệt đối không được làm:** Không đưa ra bất kỳ nhận định/lời khuyên y tế nào về tình trạng huyết áp của khách — nhân viên không phải bác sĩ, chỉ giải thích đúng phạm vi và giới hạn của tính năng, luôn khuyên khách gặp chuyên gia y tế khi có thắc mắc về sức khỏe.

**💬 Kịch bản tư vấn:** "Đây chỉ là tính năng cảnh báo nguy cơ dựa trên theo dõi nhịp tim lâu dài thôi anh/chị, không phải máy đo huyết áp thật và không thay được ý kiến bác sĩ đâu. Nếu nhận cảnh báo này, anh/chị nên đo lại bằng máy đo huyết áp chuyên dụng và hỏi ý kiến bác sĩ để chắc chắn nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng sức khỏe, không phải lỗi. Không tư vấn y tế, luôn hướng khách đến cơ sở y tế khi cần.

---

### Khách nghĩ phải mua Apple Watch Series 11/12 mới có tính năng Điểm ngủ (Sleep Score)
- **ID:** lib-a166
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Sleep Score là tính năng phần mềm của watchOS, chạy được trên nhiều máy cũ hơn (không riêng Series 11/12) miễn có cập nhật hệ điều hành phù hợp và dữ liệu ngủ trong app Sức khỏe.
- **Từ khóa:** Sleep Score, điểm ngủ, Apple Watch, không cần máy mới, cập nhật watchOS

**🔍 Chẩn đoán:** Sleep Score (điểm ngủ) là tính năng phần mềm của watchOS, tổng hợp điểm số dựa trên các chỉ số giấc ngủ đã ghi nhận trong app Sức khỏe. Tính năng này chạy được trên nhiều model Apple Watch cũ hơn (không giới hạn riêng cho Series 11/12) miễn máy đã cập nhật lên phiên bản watchOS hỗ trợ. Khách hay nhầm phải mua máy mới nhất mới có tính năng này.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra model Apple Watch khách đang dùng và phiên bản watchOS hiện tại.
2. Nếu máy đủ điều kiện, hướng dẫn khách cập nhật watchOS lên phiên bản mới nhất để có Sleep Score, không cần đổi máy.
3. Xác nhận khách đã đeo máy khi ngủ đủ dữ liệu để tính điểm ngủ chính xác (cần vài đêm liên tục theo dõi).

**🚫 Tuyệt đối không được làm:** Không tư vấn khách phải nâng cấp máy mới chỉ để có tính năng Sleep Score nếu máy hiện tại đã đủ điều kiện cập nhật phần mềm.

**💬 Kịch bản tư vấn:** "Anh/chị không cần đổi máy mới đâu, chỉ cần cập nhật phần mềm watchOS mới nhất là có tính năng điểm ngủ này rồi, miễn máy mình còn hỗ trợ cập nhật."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng, không phải lỗi.

---

### Khách nghe tin đo oxy trong máu (Blood Oxygen) trên Apple Watch bị Apple tắt vì tranh chấp bằng sáng chế, lo máy mua ở Việt Nam cũng bị ảnh hưởng
- **ID:** lib-a167
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Lệnh cấm liên quan tranh chấp bằng sáng chế Masimo chỉ áp dụng với việc NHẬP KHẨU/bán tại thị trường Mỹ — máy chính hãng bán tại Việt Nam không thuộc phạm vi lệnh cấm này.
- **Từ khóa:** Blood Oxygen, đo oxy máu, Masimo, tranh chấp bằng sáng chế, Apple Watch Mỹ, Việt Nam không ảnh hưởng

**🔍 Chẩn đoán:** Ủy ban Thương mại Quốc tế Mỹ (ITC) từng ra lệnh cấm nhập khẩu khiến Apple phải tắt tính năng đo Oxy trong máu (Blood Oxygen) trên các Apple Watch bán tại thị trường MỸ (từ 2024), sau đó khôi phục lại một phần (8/2025) theo phán quyết Hải quan Mỹ; vụ kiện dân sự liên quan vẫn tiếp diễn. Đây là lệnh cấm chỉ áp dụng cho hàng nhập khẩu/bán tại Mỹ — máy Apple Watch chính hãng bán tại Việt Nam KHÔNG thuộc phạm vi lệnh cấm này, tính năng đo Oxy trong máu vẫn hoạt động bình thường trên máy bán tại VN (từ Series 6 trở lên và các bản Ultra, không có ở bản SE).

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách máy mua chính hãng tại F.Studio/Việt Nam không bị ảnh hưởng bởi lệnh cấm liên quan thị trường Mỹ.
2. Kiểm tra model máy có hỗ trợ tính năng đo Oxy trong máu không (Series 6+, Ultra — không có ở SE).
3. Nếu khách mua máy từ nguồn nước ngoài (đặc biệt từ Mỹ) trong giai đoạn bị ảnh hưởng, tính năng này có thể đã bị tắt trên máy đó — cần kiểm tra thực tế trên máy khách mang đến.

**🚫 Tuyệt đối không được làm:** Không khẳng định chắc chắn 100% mọi máy sẽ không bao giờ bị ảnh hưởng trong tương lai — vụ kiện vẫn đang tiếp diễn, tình huống pháp lý có thể thay đổi, nên chỉ xác nhận tình trạng hiện tại.

**💬 Kịch bản tư vấn:** "Máy mình mua chính hãng ở Việt Nam thì không bị ảnh hưởng bởi vụ tranh chấp đó đâu anh/chị, đó chỉ là lệnh cấm áp dụng riêng cho hàng bán ở Mỹ thôi, tính năng đo Oxy trong máu trên máy mình vẫn hoạt động bình thường."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích bối cảnh pháp lý, không phải lỗi máy tại Việt Nam.

---

### Khách mua Apple Watch SE 3 thấy có màn hình luôn sáng (Always-On) và chip mạnh, tưởng máy có đủ tính năng như Series nhưng không đo được ECG/oxy máu
- **ID:** lib-a168
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** SE 3 có Always-On Display và chip S10 (khác SE đời trước) nhưng vẫn KHÔNG có cảm biến điện tim/oxy máu nên không có ECG, SpO2, cảnh báo huyết áp, ngưng thở khi ngủ.
- **Từ khóa:** Apple Watch SE 3, Always-On, không có ECG, không đo oxy máu, thiếu tính năng sức khỏe

**🔍 Chẩn đoán:** Apple Watch SE 3 là bản nâng cấp so với SE đời trước, lần đầu có màn hình luôn sáng (Always-On Display) và chip S10 mạnh hơn — khiến khách dễ nhầm SE 3 "đủ tính năng như Series". Thực tế SE 3 vẫn KHÔNG có cảm biến điện tim và cảm biến oxy máu như dòng Series/Ultra, nên thiếu hoàn toàn các tính năng phụ thuộc vào 2 cảm biến này: đo điện tim (ECG), đo oxy trong máu (SpO2), cảnh báo tăng huyết áp, cảnh báo ngưng thở khi ngủ.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận đúng model máy khách đang xem/đã mua (SE 3 hay Series).
2. Giải thích rõ sự khác biệt: SE 3 có Always-On + chip mạnh nhưng KHÔNG có cảm biến điện tim/oxy máu.
3. Nếu khách cần các tính năng theo dõi sức khỏe chuyên sâu này, tư vấn thêm về dòng Series/Ultra.

**🚫 Tuyệt đối không được làm:** Không để khách hiểu nhầm SE 3 có đầy đủ tính năng sức khỏe như Series chỉ vì thấy máy có màn hình luôn sáng — cần nói rõ trước khi khách quyết định mua để tránh khiếu nại sau này.

**💬 Kịch bản tư vấn:** "SE 3 có màn hình luôn sáng và chip mạnh hơn bản cũ thật, nhưng máy này không có cảm biến đo điện tim hay oxy trong máu như dòng Series đâu anh/chị, nên sẽ không có các tính năng cảnh báo sức khỏe liên quan đến 2 cảm biến này."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích khác biệt tính năng giữa các model, không phải lỗi.

---

### Khách dùng "Siri AI" hội thoại tự nhiên mới trên Apple Watch nhưng không hoạt động dù máy đủ điều kiện chip
- **ID:** lib-a169
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Siri AI hội thoại mới (khác Siri xử lý trên máy đã có từ chip S9) BẮT BUỘC cần iPhone hỗ trợ Apple Intelligence (15 Pro trở lên) ở gần để xử lý — không hoạt động nếu không có iPhone phù hợp kết nối.
- **Từ khóa:** Siri AI, Apple Watch, hội thoại tự nhiên, cần iPhone Apple Intelligence, Siri không hoạt động

**🔍 Chẩn đoán:** Có 2 lớp Siri khác nhau trên Apple Watch dễ gây nhầm lẫn: (1) Siri xử lý ngay trên máy (đặt hẹn giờ, mở app, các lệnh cơ bản) — có từ chip S9 trở lên, không cần iPhone; (2) "Siri AI" hội thoại tự nhiên mới (trả lời câu hỏi phức tạp, trò chuyện linh hoạt hơn) — có trên Series 9/10/11/12, Ultra 2/3/4, SE 3, nhưng BẮT BUỘC cần iPhone hỗ trợ Apple Intelligence (15 Pro trở lên) ở gần để xử lý. Nếu không có iPhone phù hợp kết nối gần đó, Siri AI hội thoại sẽ không hoạt động dù đồng hồ đủ điều kiện chip.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận model Apple Watch khách dùng có đủ điều kiện chip cho Siri AI hội thoại (Series 9+/Ultra 2+/SE 3).
2. Kiểm tra iPhone đang ghép đôi có hỗ trợ Apple Intelligence không (từ 15 Pro trở lên) — nếu iPhone đời cũ hơn thì Siri AI hội thoại sẽ không hoạt động.
3. Đảm bảo iPhone ở gần đồng hồ, đã bật Bluetooth/Wi-Fi và bật Apple Intelligence trong Cài đặt.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi phần cứng Apple Watch khi Siri AI hội thoại không hoạt động — cần kiểm tra iPhone ghép đôi có đủ điều kiện Apple Intelligence trước.

**💬 Kịch bản tư vấn:** "Tính năng Siri trò chuyện tự nhiên này cần iPhone đời mới hỗ trợ Apple Intelligence ở gần mới chạy được anh/chị, không phải đồng hồ tự xử lý hết được đâu. Mình kiểm tra lại iPhone đang ghép đôi có đủ điều kiện không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là điều kiện tương thích tính năng, không phải lỗi phần cứng đồng hồ.

---

### Dây đeo silicone/thể thao của khách bị bạc màu, ố vàng hoặc xanh sau một thời gian sử dụng
- **ID:** lib-a170
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Hiện tượng phổ biến do mồ hôi, kem chống nắng, mỹ phẩm phản ứng hóa học với chất liệu/màu nhuộm dây đeo — không phải lỗi sản xuất, thường không thuộc diện đổi bảo hành 1-1.
- **Từ khóa:** dây đeo Apple Watch, bạc màu, ố vàng, dây thể thao, Sport Band, không đổi bảo hành

**🔍 Chẩn đoán:** Dây đeo Sport Band/Sport Loop/Solo Loop bị bạc màu, ố vàng hoặc ngả xanh sau thời gian dài sử dụng là hiện tượng phổ biến, thường do mồ hôi, kem chống nắng, hoặc các loại mỹ phẩm khác phản ứng hóa học với chất liệu/màu nhuộm của dây đeo theo thời gian — đây không phải lỗi sản xuất mà là hao mòn tự nhiên do điều kiện sử dụng, nên thường KHÔNG thuộc diện đổi bảo hành 1-1 miễn phí.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra mức độ ố màu, xác nhận dây vẫn còn nguyên vẹn về cấu trúc (không rách/đứt).
2. Hướng dẫn khách cách vệ sinh dây đeo định kỳ (lau bằng nước ấm/xà phòng nhẹ, để khô hoàn toàn trước khi đeo lại) để hạn chế ố màu thêm.
3. Nếu khách muốn thay dây mới, tư vấn các lựa chọn dây đeo phù hợp.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn đổi dây mới miễn phí theo diện bảo hành lỗi sản xuất khi nguyên nhân là do phản ứng hóa học từ mồ hôi/mỹ phẩm theo thời gian sử dụng.

**💬 Kịch bản tư vấn:** "Hiện tượng này thường do mồ hôi hoặc kem chống nắng phản ứng với dây đeo lâu ngày thôi anh/chị, không phải lỗi sản xuất nên khó đổi bảo hành được. Mình vệ sinh dây thường xuyên hơn sẽ hạn chế được phần nào."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là hao mòn tự nhiên do sử dụng, không thuộc diện lỗi sản xuất.

---

### Khách gọi điện trực tiếp qua Apple Watch bản Cellular (không qua iPhone) bị rè/giật/mất tiếng dù máy hoàn toàn khô, không vào nước
- **ID:** lib-a171
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Tình huống khác lib-a117 (chỉ áp dụng khi máy vào nước/đổ mồ hôi) — đây là vấn đề khi gọi Cellular trực tiếp dù máy khô, cần cập nhật watchOS/ghép đôi lại/vệ sinh loa để xử lý.
- **Từ khóa:** Apple Watch Cellular, gọi điện rè, mất tiếng khi gọi, không phải do nước, loa mic Watch

**🔍 Chẩn đoán:** Khi khách gọi điện trực tiếp qua Apple Watch bản Cellular (không qua iPhone) mà bị rè/giật/mất tiếng ngay cả khi máy hoàn toàn khô (không phải do vào nước/mồ hôi như lib-a117), đây có thể do nhiều nguyên nhân: phần mềm watchOS cần cập nhật, cần hủy ghép đôi và ghép lại với iPhone, hoặc bụi bám ở loa/micro dù không liên quan đến nước.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra watchOS đã cập nhật lên phiên bản mới nhất chưa.
2. Kiểm tra Chế độ im lặng/Không làm gián đoạn có đang ảnh hưởng đến cuộc gọi không.
3. Vệ sinh nhẹ khu vực loa/micro bằng vải mềm khô (không dùng nước) để loại bỏ bụi bám.
4. Nếu vẫn còn hiện tượng, hướng dẫn khách hủy ghép đôi và ghép lại đồng hồ với iPhone.

**🚫 Tuyệt đối không được làm:** Không áp dụng cách xử lý dành cho máy vào nước (như thoát nước Water Eject) khi máy khách hoàn toàn khô — 2 tình huống có nguyên nhân khác nhau. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Trường hợp này khác với máy bị vào nước đâu anh/chị, mình thử cập nhật phần mềm và ghép lại đồng hồ với điện thoại xem có cải thiện không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cập nhật/ghép lại/vệ sinh khô. Gửi TTBH nếu đã thử các bước trên mà vẫn rè/mất tiếng khi gọi Cellular trực tiếp.

---

### Khách mới mua Apple Watch Series 12/Ultra 4, hỏi điểm "Readiness" (độ sẵn sàng) hiển thị trên máy là gì, có phải chỉ số y tế chính xác không
- **ID:** lib-a172
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Readiness là điểm số 0-10 từ Health Sensing System mới (đo nhịp tim mỗi 5 giây, HRV, giấc ngủ...), CHỈ LÀ ước tính xu hướng thể trạng để gợi ý tập luyện/nghỉ ngơi, Apple ghi rõ chỉ dùng cho mục đích sức khỏe thông thường, không phải chẩn đoán y tế.
- **Từ khóa:** Readiness, Apple Watch Series 12, Ultra 4, Health Sensing System, độ sẵn sàng, không phải chẩn đoán y tế

**🔍 Chẩn đoán:** Apple Watch Series 12 và Ultra 4 (ra mắt 9/9/2026) có Health Sensing System mới: đo nhịp tim liên tục mỗi 5 giây suốt cả ngày, đo HRV (biến thiên nhịp tim) thường xuyên hơn nhiều so với các đời trước. Từ các chỉ số này, máy đưa ra điểm "Readiness" (độ sẵn sàng) từ 0-10 dựa trên hoạt động gần đây, cường độ tập luyện, sinh hiệu và giấc ngủ, kèm gợi ý: Recover (nghỉ ngơi), Pace Yourself (tập nhẹ), Ready (sẵn sàng), Go For It (có thể tập mạnh). Apple ghi rõ đây CHỈ LÀ ước tính xu hướng thể trạng cho mục đích sức khỏe thông thường, KHÔNG PHẢI chẩn đoán hay thiết bị y tế.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ với khách điểm Readiness chỉ là gợi ý tham khảo để lên kế hoạch tập luyện/nghỉ ngơi, không phải chỉ số y tế chính xác.
2. Hướng dẫn khách xem chi tiết điểm số và gợi ý trong app Vitals/Sức khỏe trên iPhone.
3. Nếu khách có lo ngại về sức khỏe thực sự (mệt mỏi kéo dài, chỉ số bất thường liên tục), khuyên khách tham khảo ý kiến bác sĩ, không dựa hoàn toàn vào điểm số này.

**🚫 Tuyệt đối không được làm:** Không tư vấn hoặc đưa ra nhận định về tình trạng sức khỏe/thể lực cụ thể của khách dựa trên điểm Readiness — chỉ giải thích đúng phạm vi tính năng, luôn hướng khách đến chuyên gia y tế khi có thắc mắc sức khỏe thực sự.

**💬 Kịch bản tư vấn:** "Điểm Readiness này chỉ là gợi ý dựa trên nhịp tim, giấc ngủ với mức độ hoạt động gần đây để mình biết nên tập nhẹ hay tập mạnh hôm nay thôi anh/chị, không phải chỉ số y tế chính xác nên không thay được việc khám bác sĩ khi cần đâu."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng sức khỏe mới, không phải lỗi. Không tư vấn y tế.

---

### Khách hỏi Apple Watch Ultra chống nước 100m có lặn sâu được không, vì thấy quảng cáo chứng nhận lặn EN13319
- **ID:** lib-a173
- **Thiết bị:** Apple Watch
- **Chẩn đoán ngắn:** Apple Watch Ultra chỉ chứng nhận lặn GIẢI TRÍ tới 40m (qua app Oceanic+), không phải máy lặn chuyên nghiệp/kỹ thuật — chống nước vỏ máy 100m khác với khả năng lặn sâu 100m.
- **Từ khóa:** Apple Watch Ultra, lặn, chống nước 100m, Oceanic+, chứng nhận lặn 40m, lặn giải trí

**🔍 Chẩn đoán:** Vỏ máy Apple Watch Ultra có khả năng chống nước tới 100m theo chuẩn ISO 22810 (chịu được áp lực nước ở độ sâu đó trong điều kiện thử nghiệm), nhưng chứng nhận LẶN thực tế (qua app Oceanic+, theo chuẩn EN13319) chỉ áp dụng cho lặn GIẢI TRÍ (recreational scuba) tới độ sâu tối đa 40m. Đây KHÔNG phải máy dành cho lặn chuyên nghiệp/kỹ thuật (technical diving) ở độ sâu lớn hơn — khách hay nhầm "chống nước 100m" nghĩa là lặn sâu 100m được, nhưng đó là 2 thông số khác nhau.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ sự khác biệt giữa "chống nước vỏ máy" (100m) và "chứng nhận lặn thực tế qua app" (40m, chỉ lặn giải trí).
2. Nếu khách có nhu cầu lặn giải trí thông thường, xác nhận Apple Watch Ultra phù hợp trong giới hạn 40m qua app Oceanic+.
3. Nếu khách là thợ lặn chuyên nghiệp/lặn kỹ thuật ở độ sâu lớn hơn, khuyên không dùng Apple Watch Ultra làm thiết bị lặn chính, cần thiết bị lặn chuyên dụng.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy "lặn được tới 100m" chỉ vì thấy thông số chống nước vỏ máy — có thể gây nguy hiểm thực sự nếu khách hiểu sai và lặn quá giới hạn chứng nhận thực tế.

**💬 Kịch bản tư vấn:** "Máy chống nước tới 100m là chỉ số chịu nước của vỏ máy thôi anh/chị, còn lặn thực tế qua app chuyên dụng thì máy chỉ chứng nhận lặn giải trí tới 40m à, không phải máy lặn chuyên nghiệp sâu hơn đâu."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích thông số/an toàn sử dụng, không phải lỗi.

---

### Khách hỏi cảm biến nhịp tim trên AirPods Pro 3 đo lúc tập luyện có chính xác không, có thay được Apple Watch không
- **ID:** lib-a174
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** AirPods Pro 3 có cảm biến quang (PPG) trong tai đo nhịp tim khi tập; độ chính xác gần bằng Apple Watch khi vận động nhưng có thể lệch nếu đeo không khít; không đo ECG/oxy máu, không thay được Watch.
- **Từ khóa:** AirPods Pro 3, cảm biến nhịp tim, đo nhịp tim khi tập, không thay Apple Watch, PPG

**🔍 Chẩn đoán:** AirPods Pro 3 tích hợp cảm biến quang (PPG) trong phần đầu tai để đo nhịp tim khi tập luyện. Theo các nghiên cứu và so sánh thực tế, độ chính xác khi vận động gần tương đương Apple Watch, nhưng có thể bị lệch nếu tai nghe đeo không khít hoặc khi vận động cường độ rất cao. Tính năng này KHÔNG đo được điện tim (ECG) hay oxy trong máu như Apple Watch, và không thể thay thế hoàn toàn đồng hồ để theo dõi sức khỏe toàn diện.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận khách đang dùng đúng AirPods Pro 3 (tính năng này chỉ có ở bản này).
2. Hướng dẫn khách đeo đúng cỡ đầu tai, đeo khít để đo chính xác hơn.
3. Giải thích rõ đây là tính năng bổ sung theo dõi khi tập, không thay thế Apple Watch nếu khách cần theo dõi sức khỏe toàn diện.

**🚫 Tuyệt đối không được làm:** Không tư vấn khách dựa hoàn toàn vào chỉ số nhịp tim từ AirPods để đưa ra quyết định liên quan sức khỏe nghiêm trọng — đây là tính năng hỗ trợ tập luyện, không phải thiết bị y tế.

**💬 Kịch bản tư vấn:** "AirPods Pro 3 có đo nhịp tim khi tập đó anh/chị, độ chính xác khá tốt nếu đeo khít tai, nhưng không đo được điện tim hay oxy máu như Apple Watch nên không thay hẳn được đồng hồ đâu."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng, không phải lỗi.

---

### Khách hỏi tính năng Live Translation (dịch trực tiếp cuộc trò chuyện) trên AirPods dùng thế nào, có cần internet/iPhone không
- **ID:** lib-a175
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Live Translation xử lý trên iPhone (không phải trên tai nghe), cần iPhone 15 Pro trở lên chạy iOS 26+, bật Apple Intelligence, và tải sẵn 2 ngôn ngữ trước khi dùng.
- **Từ khóa:** Live Translation, AirPods, dịch trực tiếp, cần iPhone, Apple Intelligence, tải ngôn ngữ

**🔍 Chẩn đoán:** Live Translation cho phép dịch trực tiếp cuộc trò chuyện khi đang đeo AirPods, nhưng việc xử lý dịch thực chất diễn ra trên iPhone, không phải trên tai nghe. Cần iPhone 15 Pro trở lên chạy iOS 26 trở lên, đã bật Apple Intelligence, và đã tải sẵn (offline) ít nhất 2 ngôn ngữ cần dịch trong app Dịch trước khi sử dụng — không phải cứ đeo AirPods là tự dịch được ngay không cần chuẩn bị.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận iPhone khách dùng có đủ điều kiện (15 Pro+, iOS 26+, đã bật Apple Intelligence).
2. Hướng dẫn khách mở app Dịch, tải sẵn các ngôn ngữ cần dùng trước khi cần dịch trực tiếp.
3. Hướng dẫn cách bật/dùng Live Translation trong lúc trò chuyện qua AirPods.

**🚫 Tuyệt đối không được làm:** Không khẳng định tính năng hoạt động ngay lập tức không cần chuẩn bị gì — khách cần tải sẵn ngôn ngữ trước, nếu không sẽ không dùng được khi cần.

**💬 Kịch bản tư vấn:** "Tính năng dịch trực tiếp này xử lý qua điện thoại chứ không phải tai nghe tự dịch đâu anh/chị, cần iPhone đời mới hỗ trợ Apple Intelligence và mình phải tải sẵn ngôn ngữ cần dùng trước khi dịch nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng, không phải lỗi.

---

### Khách hỏi AirPods Pro có phải là máy trợ thính y tế không, nghe nói FDA công nhận
- **ID:** lib-a176
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** FDA (Mỹ) công nhận AirPods Pro 2/3 hoạt động như máy trợ thính không kê đơn (OTC) cho mất thính lực nhẹ-vừa — là tính năng phần mềm, KHÔNG thay được máy trợ thính chuyên khoa cho ca nặng.
- **Từ khóa:** AirPods Pro, máy trợ thính, Hearing Aid, FDA, mất thính lực, không thay thiết bị y tế

**🔍 Chẩn đoán:** FDA (Mỹ) đã công nhận AirPods Pro 2 và Pro 3 có thể hoạt động như máy trợ thính không kê đơn (OTC hearing aid) dành cho người mất thính lực ở mức NHẸ đến VỪA, thông qua tính năng phần mềm bao gồm đo thính lực và khuếch đại âm thanh. Đây là tính năng phần mềm tích hợp, KHÔNG phải là thiết bị y tế chuyên khoa và KHÔNG thể thay thế máy trợ thính chuyên dụng cho các trường hợp mất thính lực nặng — cần nói rõ giới hạn này khi khách hỏi mua AirPods Pro "để làm máy trợ thính".

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận model khách quan tâm là AirPods Pro 2 hoặc Pro 3 (tính năng chỉ có ở 2 bản này).
2. Giải thích rõ đây phù hợp cho mất thính lực nhẹ-vừa, không phải giải pháp cho mọi trường hợp.
3. Khuyên khách nếu nghi ngờ mất thính lực ở mức nặng hơn, nên đi khám chuyên khoa tai mũi họng để được tư vấn đúng loại thiết bị.

**🚫 Tuyệt đối không được làm:** Không tư vấn hoặc khẳng định AirPods Pro phù hợp thay thế máy trợ thính chuyên khoa cho mọi mức độ mất thính lực — nhân viên không có chuyên môn y tế để đánh giá mức độ mất thính lực của khách.

**💬 Kịch bản tư vấn:** "AirPods Pro có tính năng hỗ trợ như máy trợ thính cho người mất thính lực nhẹ-vừa thôi anh/chị, nếu tình trạng nặng hơn thì nên đi khám tai mũi họng để được tư vấn thiết bị phù hợp hơn."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích tính năng, không phải lỗi. Không tư vấn y tế.

---

### Khách nghe nhạc bằng AirPods thấy nhạc tự động giảm nhỏ khi có người nói chuyện, tưởng tai nghe lỗi tự đổi chế độ
- **ID:** lib-a177
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Adaptive Audio/Conversation Awareness là tính năng chủ động dùng micro+gia tốc kế phát hiện khi người dùng nói, tự giảm âm lượng và bật Transparency tạm thời — không phải lỗi.
- **Từ khóa:** Adaptive Audio, Conversation Awareness, AirPods, tự giảm nhạc, tự đổi chế độ

**🔍 Chẩn đoán:** Adaptive Audio/Conversation Awareness là tính năng chủ động của AirPods (có chip H2: AirPods 4/5, Pro 2/3, Max/Max 2) — dùng micro và gia tốc kế để phát hiện khi người đang đeo tai nghe bắt đầu nói chuyện, từ đó tự động giảm âm lượng nhạc và tạm bật chế độ Transparency (nghe được âm thanh xung quanh) để dễ trò chuyện, rồi tự khôi phục khi nói xong. Đây là tính năng thiết kế có chủ đích, không phải lỗi tự đổi chế độ ngoài ý muốn.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách đây là tính năng Conversation Awareness đang hoạt động đúng thiết kế.
2. Nếu khách không muốn dùng tính năng này, hướng dẫn vào Cài đặt AirPods để tắt Conversation Awareness riêng.
3. Xác nhận model AirPods khách dùng có chip H2 hỗ trợ tính năng này không.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi tai nghe khi nhạc tự giảm lúc khách nói chuyện — đây là tính năng hoạt động đúng, chỉ cần hướng dẫn tắt nếu khách không muốn dùng.

**💬 Kịch bản tư vấn:** "Đó là tính năng tự nhận biết khi mình nói chuyện để giảm nhạc nghe rõ hơn thôi anh/chị, không phải lỗi đâu. Nếu không muốn dùng, mình tắt trong Cài đặt AirPods là được."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là tính năng hoạt động đúng thiết kế, không phải lỗi.

---

### Nhạc tự dừng khi khách tháo 1 bên AirPods ra, dù chỉ định để tạm trong tay, tưởng tai nghe lỗi tự ngắt
- **ID:** lib-a178
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** In-ear detection là cảm biến quang phát hiện tai nghe không còn trong tai, tự dừng phát để tiết kiệm pin — không phải lỗi phần cứng, có thể tắt trong Cài đặt.
- **Từ khóa:** In-ear detection, AirPods tự dừng nhạc, cảm biến tai nghe, tháo tai nghe tự ngắt

**🔍 Chẩn đoán:** In-ear detection là cảm biến quang trên AirPods phát hiện khi tai nghe không còn nằm trong tai, tự động dừng phát nhạc để tiết kiệm pin và tránh phát ra âm thanh không kiểm soát khi không đeo. Nhiều khách hay hiểu nhầm đây là "lỗi tự ngắt" khi thực ra chỉ đang tháo tai nghe tạm thời hoặc đeo lệch khiến cảm biến nhận sai là đã tháo ra.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách đây là tính năng tự động dừng khi tháo tai nghe, không phải lỗi.
2. Kiểm tra khách đeo tai nghe đúng cách, đủ khít — đeo lệch có thể khiến cảm biến nhận sai là đã tháo ra dù vẫn đang đeo.
3. Nếu khách không muốn dùng tính năng này, hướng dẫn vào Cài đặt AirPods để tắt tính năng tự dừng khi tháo tai nghe.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi cảm biến/phần cứng ngay khi nhạc tự dừng lúc tháo tai nghe — đây là hoạt động đúng thiết kế trong hầu hết trường hợp.

**💬 Kịch bản tư vấn:** "Đó là tính năng tự dừng nhạc khi mình tháo tai nghe ra thôi anh/chị, để tiết kiệm pin và tránh phát nhạc ra ngoài không cần thiết. Nếu không muốn dùng, mình tắt trong Cài đặt được."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xác nhận đúng là tính năng hoạt động bình thường. Gửi TTBH nếu tắt tính năng này mà nhạc vẫn tự dừng bất thường dù đang đeo đúng cách.

---

### Khách làm mất AirPods, dùng Find My để tìm nhưng chỉ thấy vị trí cũ, không cập nhật vị trí hiện tại theo thời gian thực
- **ID:** lib-a179
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Find My AirPods dùng vị trí cuối cùng ghi nhận qua iCloud/mạng Tìm khi còn kết nối, không phải GPS thời gian thực liên tục — khác lib-a18 (lỗi kết nối khi đang đeo).
- **Từ khóa:** Find My AirPods, tìm tai nghe mất, vị trí cũ, không GPS thời gian thực, mạng Tìm

**🔍 Chẩn đoán:** Tính năng Find My AirPods dùng vị trí CUỐI CÙNG được ghi nhận qua iCloud/mạng Tìm (Find My network) khi tai nghe còn kết nối với thiết bị Apple đã đăng nhập — AirPods không có GPS riêng nên không thể cập nhật vị trí thời gian thực liên tục như iPhone/Apple Watch. Nếu tai nghe đã hết pin hoặc ra khỏi phạm vi mạng Tìm từ lâu, vị trí hiển thị sẽ là vị trí cũ nhất ghi nhận được, không phải vị trí hiện tại. (Khác với lib-a18 — đó là lỗi kết nối/âm thanh khi ĐANG đeo, còn đây là tìm máy khi đã thất lạc.)

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách vị trí hiển thị là vị trí cuối cùng ghi nhận được, không phải theo dõi thời gian thực.
2. Hướng dẫn khách dùng chức năng phát âm thanh tìm (Play Sound) nếu nghi ngờ tai nghe đang ở gần khu vực hiển thị.
3. Xác nhận khách đã đăng nhập iCloud và bật tính năng Tìm (Find My) cho AirPods trước đó.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn định vị chính xác thời gian thực như định vị GPS xe/điện thoại — AirPods không có GPS riêng, chỉ dựa vào mạng Tìm khi có kết nối.

**💬 Kịch bản tư vấn:** "Vị trí này là lần cuối tai nghe còn kết nối được ghi nhận thôi anh/chị, không phải theo dõi trực tiếp liên tục như định vị điện thoại đâu, vì AirPods không có GPS riêng."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích cơ chế tính năng, không phải lỗi.

---

### Khách hỏi làm sao cập nhật firmware AirPods vì thấy máy chưa lên bản mới nhất, tìm không thấy nút cập nhật nào
- **ID:** lib-a180
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Firmware AirPods không có tùy chọn cập nhật thủ công như iOS — tự cập nhật ngầm khi tai nghe trong hộp, cắm sạc, gần iPhone đã mở khóa, có Wi-Fi, không đang phát nhạc.
- **Từ khóa:** cập nhật firmware AirPods, không tự cập nhật, không có nút update, firmware AirPods treo

**🔍 Chẩn đoán:** Khác với iOS/iPadOS có mục cập nhật rõ ràng trong Cài đặt, firmware của AirPods KHÔNG có nút/tùy chọn cập nhật thủ công. Máy tự cập nhật ngầm khi đủ điều kiện: tai nghe đang trong hộp sạc, hộp đang cắm sạc hoặc còn đủ pin, để gần iPhone đã mở khóa, iPhone có kết nối Wi-Fi/Internet, và không đang phát nhạc/gọi điện qua tai nghe. Nhiều trường hợp khách nghĩ "không cập nhật được" chỉ vì chưa đủ điều kiện nền để máy tự cập nhật, không phải lỗi.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách không có cách cập nhật thủ công, chỉ có thể tạo điều kiện để máy tự cập nhật ngầm.
2. Hướng dẫn khách: đặt AirPods vào hộp, cắm sạc hộp, để gần iPhone đã mở khóa và có Wi-Fi, để qua đêm không dùng để máy có thời gian tự cập nhật.
3. Kiểm tra phiên bản firmware hiện tại trong Cài đặt > Chung > Giới thiệu > AirPods trên iPhone để xác nhận đã lên bản mới hay chưa.

**🚫 Tuyệt đối không được làm:** Không tìm cách ép cập nhật qua công cụ/phần mềm bên thứ ba không rõ nguồn gốc — không có cách chính thức nào để cập nhật thủ công firmware AirPods.

**💬 Kịch bản tư vấn:** "AirPods không có nút bấm cập nhật như điện thoại đâu anh/chị, máy tự lên bản mới khi để trong hộp, cắm sạc và để gần điện thoại có mạng thôi. Mình để qua đêm như vậy thử xem nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là cơ chế cập nhật đúng thiết kế, không phải lỗi.

---

### Khách phàn nàn AirPods Pro giảm khử ồn (ANC) yếu, không hỏi thử đổi cỡ đầu tai — thực chất do đeo sai cỡ
- **ID:** lib-a181
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Ear Tip Fit Test đo độ kín hơi giữa đầu tai và ống tai, gợi ý đổi cỡ S/M/L; ảnh hưởng trực tiếp hiệu quả ANC/bass — khác lib-a22 (ANC giảm do lỗi thật/bám bẩn).
- **Từ khóa:** Ear Tip Fit Test, AirPods Pro, khử ồn yếu, đổi cỡ đầu tai, ANC giảm

**🔍 Chẩn đoán:** Ear Tip Fit Test là tính năng trong Cài đặt AirPods, phát âm thanh thử để đo độ kín hơi giữa đầu tai (ear tip) và ống tai của người dùng, từ đó gợi ý cỡ đầu tai phù hợp (S/M/L). Nếu đeo sai cỡ, hiệu quả khử ồn (ANC) và âm bass sẽ giảm rõ rệt — nhiều khách nghĩ đây là lỗi máy trong khi chỉ cần đổi đúng cỡ đầu tai. (Khác với lib-a22 — đó là ANC giảm do bám bẩn/lỗi phần cứng thật, còn đây là chưa chọn đúng cỡ đầu tai từ đầu.)

**🛠️ Hướng dẫn xử lý:**
1. Hướng dẫn khách vào Cài đặt AirPods > chạy Ear Tip Fit Test để kiểm tra độ kín hiện tại.
2. Nếu kết quả báo không kín, hướng dẫn khách thử đổi sang cỡ đầu tai khác (đầu tai đi kèm hộp có 3 cỡ S/M/L).
3. Sau khi đổi cỡ, chạy lại Fit Test để xác nhận đã đạt độ kín tốt.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi ANC/phần cứng khi chưa hướng dẫn khách chạy Ear Tip Fit Test và thử đổi cỡ đầu tai trước.

**💬 Kịch bản tư vấn:** "Nhiều khi khử ồn yếu là do đầu tai chưa đúng cỡ với tai mình thôi anh/chị, để em hướng dẫn chạy bài kiểm tra độ kín trong Cài đặt xem có cần đổi cỡ đầu tai không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cách đổi đúng cỡ đầu tai. Gửi TTBH nếu đã đổi đúng cỡ, Fit Test báo kín tốt mà ANC vẫn yếu bất thường.

---

### Khách dùng AirPods trên nhiều thiết bị Apple (iPhone, Mac, iPad) nhưng không tự chuyển kết nối được, phải ngắt/nối lại thủ công
- **ID:** lib-a182
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Cơ chế tự chuyển thiết bị dựa vào cùng tài khoản iCloud + Bluetooth/Wi-Fi bật trên mọi máy, không phải chuẩn Bluetooth multipoint thông thường — khác lib-a30 (lần ghép nối đầu tiên).
- **Từ khóa:** AirPods chuyển thiết bị, auto-switch, không tự chuyển, đa thiết bị Apple, iCloud Bluetooth

**🔍 Chẩn đoán:** AirPods có thể tự động chuyển kết nối giữa các thiết bị Apple (iPhone, iPad, Mac) đã ghép đôi trước đó, dựa trên cơ chế đăng nhập cùng iCloud và trạng thái phát âm thanh trên từng máy — không phải theo chuẩn Bluetooth multipoint thông thường như một số tai nghe khác. Việc tự chuyển dễ chập chờn khi: một máy khác đang phát âm thanh cùng lúc, Wi-Fi bị tắt ở 1 trong các máy, hoặc Bluetooth bị tắt ở máy đích. (Khác với lib-a30 — đó là lần ghép nối ĐẦU TIÊN không hiện popup, còn đây là đã ghép nối rồi nhưng không tự chuyển giữa các máy.)

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra tất cả các máy khách dùng đã đăng nhập cùng 1 tài khoản iCloud.
2. Đảm bảo Wi-Fi và Bluetooth đều đã bật trên toàn bộ các máy (không chỉ bật Bluetooth).
3. Nếu muốn chuyển tay sang máy khác ngay, có thể chọn AirPods trong menu âm thanh/Control Center của máy đích để chuyển chủ động.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi phần cứng AirPods khi việc tự chuyển thiết bị chập chờn — đây phụ thuộc nhiều vào trạng thái Wi-Fi/iCloud của các máy liên quan.

**💬 Kịch bản tư vấn:** "Để AirPods tự chuyển qua các máy mượt thì cần các máy cùng tài khoản Apple và đều bật Wi-Fi với Bluetooth đó anh/chị, không chỉ Bluetooth thôi đâu. Mình kiểm tra lại giúp anh/chị nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề thiết lập điều kiện kết nối giữa các máy, không phải lỗi phần cứng.

---

### Khách dùng AirPods lâu năm thấy pin tụt nhanh hơn trước, hỏi cách kiểm tra tình trạng pin như % Battery Health trên iPhone
- **ID:** lib-a183
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Pin AirPods chai theo thời gian là hao mòn tự nhiên; AirPods KHÔNG có % Battery Health chi tiết như iPhone, chỉ hiện % pin hiện tại; Pro 3 có thêm Optimized Charge Limit giúp chậm chai pin hơn.
- **Từ khóa:** pin AirPods chai, Battery Health AirPods, không có % pin chi tiết, Optimized Charge Limit

**🔍 Chẩn đoán:** Giống mọi pin lithium-ion, pin AirPods sẽ suy giảm dung lượng theo thời gian và số lần sạc, thường rõ rệt sau khoảng 1.5-2 năm sử dụng thường xuyên — đây là hao mòn tự nhiên, không phải lỗi. Khác với iPhone, AirPods KHÔNG có mục hiển thị % Battery Health chi tiết (chỉ hiện % pin hiện tại tại thời điểm xem trong Cài đặt/widget). AirPods Pro 3 có thêm tùy chọn "Optimized Charge Limit" giúp làm chậm quá trình chai pin theo thời gian.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách đây là hao mòn pin tự nhiên theo thời gian sử dụng, không có cách xem % tình trạng pin chi tiết như iPhone.
2. Nếu là AirPods Pro 3, hướng dẫn khách kiểm tra/bật tùy chọn Optimized Charge Limit trong Cài đặt để giúp pin bền hơn về sau.
3. Nếu pin tụt bất thường (ví dụ chỉ dùng được vài phút dù sạc đầy), đây có thể là dấu hiệu pin chai nặng, cần đánh giá thêm.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn hiển thị % tình trạng pin chi tiết cho khách — AirPods không có tính năng này, tránh hướng dẫn sai vị trí trong Cài đặt.

**💬 Kịch bản tư vấn:** "AirPods dùng lâu pin sẽ chai dần theo thời gian là bình thường anh/chị, máy không hiện được % tình trạng pin chi tiết như điện thoại đâu, chỉ có bao nhiêu phần trăm pin hiện tại thôi."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu pin hao mòn theo mức hợp lý với thời gian sử dụng. Gửi TTBH nếu pin tụt bất thường nghiêm trọng dù máy còn khá mới.

---

### Khách sạc hộp AirPods qua đế sạc không dây MagSafe/Qi không nhận hoặc sạc rất chậm
- **ID:** lib-a184
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Sạc không dây dễ không nhận/chậm nếu đặt lệch tâm cuộn sạc, dùng đế sạc không chính hãng/công suất thấp, hoặc case quá nóng — khác lỗi sạc dây thông thường (lib-a19).
- **Từ khóa:** sạc không dây AirPods, MagSafe không nhận, sạc chậm, hộp sạc AirPods Pro

**🔍 Chẩn đoán:** Hộp sạc của AirPods Pro 2/3, AirPods Max/Max 2, và AirPods 5 (bản có hộp sạc không dây) hỗ trợ sạc không dây kiểu Qi/MagSafe. Việc không nhận sạc hoặc sạc chậm hơn bình thường thường do: đặt hộp lệch tâm so với cuộn sạc trong đế, dùng đế sạc không chính hãng hoặc công suất thấp, hoặc case đang quá nóng (do vừa dùng/sạc dây trước đó) khiến máy tự giảm công suất sạc để bảo vệ pin. Đây khác với lỗi sạc dây/đèn không sáng đã có trong thư viện (lib-a19).

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra hộp sạc có đúng model hỗ trợ sạc không dây không.
2. Đặt lại hộp sạc đúng vị trí giữa đế sạc, đảm bảo áp sát mặt đế.
3. Thử đổi sang đế sạc/cáp sạc chính hãng hoặc đạt công suất phù hợp.
4. Để hộp sạc nguội bớt nếu vừa dùng/sạc trước đó rồi thử sạc lại.

**🚫 Tuyệt đối không được làm:** Không kết luận hỏng mạch sạc ngay khi sạc không dây chậm — cần loại trừ nguyên nhân đế sạc/vị trí đặt/nhiệt độ trước.

**💬 Kịch bản tư vấn:** "Mình kiểm tra lại vị trí đặt hộp trên đế sạc cho đúng giữa xem sao anh/chị, với cả đế sạc mình đang dùng có phải chính hãng/đủ công suất không, sạc không dây khá nhạy với những yếu tố này."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cách đổi đế sạc/chỉnh vị trí. Gửi TTBH nếu đã dùng đúng đế sạc chính hãng, đặt đúng vị trí mà vẫn không sạc được qua sạc không dây (sạc dây vẫn bình thường).

---

### Khách xem video/chơi game bằng AirPods thấy âm thanh trễ so với hình ảnh (audio lag)
- **ID:** lib-a185
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Độ trễ Bluetooth vốn có (vài chục-hàng trăm ms tùy codec/ứng dụng); Apple có Game Mode (từ iOS 18) giảm trễ khi chơi game, nhưng khi xem phim/video thông thường độ trễ nhỏ vẫn có thể nhận ra ở một số máy/ứng dụng.
- **Từ khóa:** audio lag, AirPods trễ tiếng, âm thanh không đồng bộ video, Game Mode, Bluetooth trễ

**🔍 Chẩn đoán:** Kết nối Bluetooth (dù đã cải tiến nhiều qua các đời chip AirPods) vẫn có độ trễ nhất định khi truyền âm thanh không dây, dao động từ vài chục đến hàng trăm milli giây tùy loại nội dung/ứng dụng — đây là đặc điểm công nghệ Bluetooth nói chung, không phải lỗi riêng của một chiếc AirPods cụ thể. Apple có tính năng Game Mode (từ iOS 18) giúp giảm độ trễ đáng kể khi chơi game trên các ứng dụng/thiết bị hỗ trợ, nhưng khi xem phim/video bằng ứng dụng thông thường, độ trễ nhỏ đôi khi vẫn có thể nhận thấy.

**🛠️ Hướng dẫn xử lý:**
1. Nếu khách chơi game, hướng dẫn kiểm tra/bật Game Mode (nếu game và thiết bị hỗ trợ) để giảm độ trễ.
2. Nếu là xem video/phim, kiểm tra độ trễ có ở mức nhận thấy rõ rệt hay chỉ rất nhỏ khó nhận ra trong điều kiện dùng thông thường.
3. Thử kết nối AirPods với thiết bị khác để đối chiếu, xác định có phải chỉ xảy ra ở 1 thiết bị/app cụ thể không.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn AirPods đạt độ trễ "bằng 0" như tai nghe có dây — đây là hạn chế công nghệ Bluetooth chung, không thể loại bỏ hoàn toàn.

**💬 Kịch bản tư vấn:** "Tai nghe không dây nói chung sẽ có 1 chút độ trễ nhỏ so với có dây anh/chị, nếu chơi game thì mình bật Game Mode lên sẽ giảm trễ đáng kể, còn xem phim thông thường thì độ trễ này thường không đáng để nhận ra."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm công nghệ Bluetooth chung, không phải lỗi máy đơn lẻ.

---

### Khách hỏi đệm tai AirPods Max bị bẩn/hỏng có thay được không, dây đeo đầu (headband) cũng vậy
- **ID:** lib-a186
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Apple bán chính hãng đệm tai (ear cushion) rời để thay; riêng dây đeo đầu (headband) KHÔNG có phụ tùng chính hãng, chỉ có hàng thay thế của bên thứ ba.
- **Từ khóa:** AirPods Max, đệm tai, ear cushion, headband, thay dây đeo đầu, tiếng ù rít

**🔍 Chẩn đoán:** Apple có bán chính hãng đệm tai (ear cushion) rời cho AirPods Max/Max 2 với nhiều màu để khách tự thay khi bẩn hoặc hỏng, gắn bằng nam châm khá dễ thao tác. Tuy nhiên dây đeo đầu (headband) KHÔNG có phụ tùng thay thế chính hãng từ Apple — trên thị trường chỉ có hàng thay thế từ bên thứ ba, không qua Apple bán/bảo hành. Tiếng ù/rít lạ khi đeo thường do đệm tai không áp kín hơn là do lỗi driver loa.

**🛠️ Hướng dẫn xử lý:**
1. Nếu khách cần thay đệm tai, hướng dẫn/tư vấn mua đệm tai chính hãng của Apple, hướng dẫn cách gắn/tháo bằng nam châm.
2. Nếu khách hỏi thay headband, giải thích rõ Apple không bán phụ tùng này, chỉ có hàng bên thứ ba không chính hãng.
3. Nếu khách phàn nàn tiếng ù/rít, kiểm tra đệm tai có áp kín vào tai không, thử thay đệm tai mới nếu đệm cũ đã cũ/biến dạng.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn Apple có bán/đổi headband chính hãng — hiện Apple không cung cấp phụ tùng này, tránh hứa sai với khách.

**💬 Kịch bản tư vấn:** "Đệm tai thì Apple có bán chính hãng để thay được đó anh/chị, còn dây đeo đầu thì Apple chưa bán phụ tùng chính hãng, chỉ có hàng ngoài thôi. Tiếng ù rít nhiều khi do đệm tai không áp kín, mình thay đệm mới thử xem có hết không."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cách thay đệm tai chính hãng. Gửi TTBH nếu đã thay đệm tai mới mà tiếng ù/rít vẫn còn (nghi ngờ lỗi driver loa).

---

### Khách bật Spatial Audio/head tracking trên AirPods thấy chóng mặt hoặc âm thanh không xoay theo đầu như mong đợi
- **ID:** lib-a187
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Spatial Audio/head tracking chỉ hoạt động với nội dung hỗ trợ (Dolby Atmos, một số app/video); có thể gây chóng mặt ở một số người, có thể tắt riêng head tracking mà giữ Spatial Audio cố định.
- **Từ khóa:** Spatial Audio, head tracking, AirPods chóng mặt, âm thanh không gian, không xoay theo đầu

**🔍 Chẩn đoán:** Âm thanh không gian (Spatial Audio) với hiệu ứng xoay theo hướng đầu (head tracking) chỉ hoạt động khi nội dung đang phát có hỗ trợ (ví dụ Dolby Atmos, một số ứng dụng/video/nhạc được mix riêng cho Spatial Audio) — với nội dung stereo thông thường không hỗ trợ, hiệu ứng xoay theo đầu sẽ không xảy ra, không phải lỗi. Một số người dùng có thể cảm thấy chóng mặt/khó chịu khi bật head tracking do cảm giác âm thanh di chuyển theo chuyển động đầu.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra nội dung khách đang nghe/xem có hỗ trợ Spatial Audio không — nếu không, hiệu ứng xoay theo đầu sẽ không có, đây là bình thường.
2. Nếu khách cảm thấy chóng mặt/khó chịu, hướng dẫn vào Cài đặt Âm thanh không gian để tắt riêng head tracking mà vẫn giữ Spatial Audio cố định (không xoay theo đầu).
3. Nếu khách muốn tắt hoàn toàn, hướng dẫn chuyển về chế độ Stereo thông thường.

**🚫 Tuyệt đối không được làm:** Không ép khách tiếp tục dùng head tracking nếu cảm thấy chóng mặt/khó chịu — nên hướng dẫn tắt ngay khi khách phản ánh triệu chứng này.

**💬 Kịch bản tư vấn:** "Hiệu ứng âm thanh xoay theo đầu chỉ có ở những nội dung được làm riêng cho Spatial Audio thôi anh/chị, nội dung thường sẽ không có hiệu ứng này. Nếu anh/chị thấy chóng mặt khi dùng, mình tắt phần xoay theo đầu trong Cài đặt là hết ngay."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là mục giải thích/điều chỉnh tính năng, không phải lỗi.

---

### Khách mới mua AirPods 5 (ra mắt 18/09/2026), nghe nhạc vẫn nghe rõ tiếng ồn xung quanh, hỏi có phải ANC không hoạt động
- **ID:** lib-a188
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** AirPods 5 dùng ANC kiểu 'open-ear' lần đầu — không bịt kín tai như AirPods Pro 3, giảm ồn tới 50% so với AirPods 4 ANC nhưng KHÔNG triệt tiêu tiếng ồn hoàn toàn như Pro; khách dễ nhầm với ANC của Pro 3.
- **Từ khóa:** AirPods 5, open-ear ANC, khử ồn hở tai, vẫn nghe tiếng ồn, khác AirPods Pro

**🔍 Chẩn đoán:** AirPods 5 (ra mắt 18/09/2026) là mẫu AirPods đầu tiên dùng thiết kế "open-ear" (không bịt kín tai như dòng Pro) có khử ồn chủ động (ANC) — dùng kiến trúc âm học đa cổng và thuật toán tính toán âm thanh để giảm ồn ngay trên thiết kế hở, giảm tới 50% tiếng ồn so với AirPods 4 bản ANC. Đây là công nghệ khác hẳn ANC "bịt kín" của dòng AirPods Pro — do thiết kế hở, AirPods 5 sẽ KHÔNG triệt tiêu tiếng ồn hoàn toàn như Pro, khách vẫn nghe được một phần âm thanh xung quanh dù ANC đang hoạt động đúng. Shop đã có máy demo thật để nhân viên trải nghiệm/đối chiếu trực tiếp.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận khách đang dùng AirPods 5 (không phải AirPods Pro 3) — 2 dòng có công nghệ ANC khác hẳn nhau.
2. Giải thích rõ AirPods 5 là thiết kế hở, ANC chỉ giảm một phần tiếng ồn, không bịt kín như Pro.
3. Cho khách nghe thử/so sánh trực tiếp với AirPods Pro 3 (nếu có sẵn tại shop) để thấy rõ sự khác biệt về mức độ cách âm.
4. Nếu khách cần khử ồn tối đa, tư vấn chuyển sang AirPods Pro 3 (thiết kế bịt kín tai).

**🚫 Tuyệt đối không được làm:** Không khẳng định AirPods 5 khử ồn tương đương AirPods Pro 3 — đây là 2 công nghệ và mức độ khử ồn khác nhau rõ rệt do khác thiết kế (hở vs bịt kín).

**💬 Kịch bản tư vấn:** "AirPods 5 là loại thiết kế hở, không nhét sâu vào tai như Pro nên khử ồn sẽ nhẹ hơn, chủ yếu giảm tiếng ồn chứ không triệt tiêu hoàn toàn như Pro đâu anh/chị. Nếu cần khử ồn mạnh hơn thì mình có thể xem AirPods Pro 3."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm công nghệ đúng của model, không phải lỗi.

---

### Khách không biết cách bấm/vuốt trên cần điều khiển của AirPods Pro, bấm sai vị trí tưởng nút bị liệt
- **ID:** lib-a189
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** AirPods Pro dùng force sensor (cảm biến lực, không phải nút bấm cơ khí) trên thân cần — nhấn để play/pause, nhấn giữ đổi chế độ, vuốt dọc (Pro 2/3) chỉnh âm lượng — bấm sai vị trí/lực dễ tưởng liệt nút.
- **Từ khóa:** force sensor, AirPods Pro, cần điều khiển, nút liệt, vuốt chỉnh âm lượng, cách bấm AirPods

**🔍 Chẩn đoán:** AirPods Pro dùng "force sensor" (cảm biến lực, không phải nút bấm cơ khí thật) đặt trên thân cần tai nghe (không phải phần đầu tai) để điều khiển: nhấn 1 lần để play/pause hoặc trả lời gọi, nhấn giữ để đổi chế độ nghe (ANC/Transparency/Tắt), và trên Pro 2/3 còn hỗ trợ vuốt dọc trên thân cần để chỉnh âm lượng. Khách bấm sai vị trí (ví dụ bấm vào phần đầu tai) hoặc bấm quá nhẹ/quá mạnh thường tưởng "nút bị liệt" trong khi chỉ cần bấm đúng vị trí thân cần với lực vừa phải.

**🛠️ Hướng dẫn xử lý:**
1. Hướng dẫn khách vị trí đúng của force sensor (thân cần tai nghe, có thể sờ thấy hơi lõm nhẹ) và cách bấm với lực vừa phải.
2. Demo trực tiếp các cử chỉ: nhấn 1 lần, nhấn giữ, vuốt dọc (với Pro 2/3) để khách thực hành theo.
3. Nếu khách muốn đổi cách gán chức năng cho các cử chỉ, hướng dẫn vào Cài đặt AirPods để tùy chỉnh.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi cảm biến/phần cứng khi chưa hướng dẫn khách bấm đúng vị trí và lực — đây phần lớn là do chưa quen cách dùng.

**💬 Kịch bản tư vấn:** "Đây không phải nút bấm cơ khí đâu anh/chị, mình chỉ cần bấm nhẹ vào đúng thân cần tai nghe thôi, để em hướng dẫn thử trực tiếp cho anh/chị quen tay nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng hướng dẫn cách dùng đúng. Gửi TTBH nếu đã bấm đúng vị trí/lực nhiều lần mà cảm biến vẫn không phản hồi.

---

### Khách đội AirPods đi tắm/bơi vì thấy có chuẩn kháng nước IP54/IP57, tai nghe hỏng sau đó
- **ID:** lib-a190
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Apple ghi rõ các chuẩn IP54/IP57 trên AirPods chỉ chống bụi/mồ hôi/nước bắn nhẹ, KHÔNG dành cho thể thao dưới nước — không được bơi, tắm vòi sen, xông hơi, giặt máy.
- **Từ khóa:** AirPods chống nước, IP54, IP57, bơi, tắm, kháng nước hiểu lầm

**🔍 Chẩn đoán:** Các model AirPods hiện tại có mức kháng nước khác nhau: AirPods Pro 3 và AirPods 5 đạt IP57 (chống bụi và nước ở mức nhất định, tối đa khoảng 1m trong 30 phút trong điều kiện thử nghiệm), AirPods 4 đạt IP54, AirPods 3 đạt IPX4. Tuy nhiên Apple ghi rõ TẤT CẢ các chuẩn này đều KHÔNG dành cho hoạt động dưới nước/thể thao dưới nước — không được bơi, tắm vòi sen, xông hơi, hoặc giặt máy. Khách thường hiểu nhầm "có chỉ số IP là chống nước hoàn toàn, bơi/tắm được".

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ với khách các chuẩn IP này chỉ chống mồ hôi/nước bắn nhẹ khi tập luyện, không phải để bơi/tắm.
2. Nếu tai nghe đã bị vào nước do bơi/tắm, hướng dẫn lau khô bên ngoài, để khô tự nhiên hoàn toàn (không sấy nóng trực tiếp) trước khi dùng lại.
3. Nếu sau khi khô mà tai nghe không hoạt động/âm thanh bất thường, đây là dấu hiệu cần đánh giá thêm.

**🚫 Tuyệt đối không được làm:** Không khẳng định AirPods "chống nước, bơi được" với khách chỉ vì máy có chỉ số IP — đây có thể dẫn đến hỏng máy ngoài phạm vi bảo hành nếu khách hiểu sai và dùng khi bơi/tắm.

**💬 Kịch bản tư vấn:** "Chỉ số chống nước này chỉ để chống mồ hôi khi tập luyện hoặc mưa nhẹ thôi anh/chị, không phải để đi bơi hay tắm được đâu, Apple ghi rõ không dành cho hoạt động dưới nước."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu chỉ là giải thích trước khi hỏng. BẮT BUỘC gửi TTBH nếu máy đã vào nước do bơi/tắm và có dấu hiệu hư hỏng — lưu ý đây thường không thuộc diện bảo hành vì đã dùng sai mục đích chuẩn chống nước.

---

### Khách gọi "Hey Siri" khi đang đeo AirPods nhưng Siri không phản hồi
- **ID:** lib-a191
- **Thiết bị:** AirPods
- **Chẩn đoán ngắn:** Cần bật "Nghe Hey Siri" trong Cài đặt Siri trên iPhone (không phải cài trên AirPods); nhiều ca thực chất do tắt tùy chọn này, Siri chính trên iPhone đang lỗi, hoặc đang ở chế độ Không làm gián đoạn — không phải lỗi tai nghe.
- **Từ khóa:** Hey Siri không phản hồi, AirPods Siri, Nghe Hey Siri, Siri không hoạt động, cài đặt Siri iPhone

**🔍 Chẩn đoán:** Lệnh gọi giọng nói "Hey Siri" qua AirPods phụ thuộc vào cài đặt Siri trên thiết bị đang ghép đôi (thường là iPhone), không phải cài đặt riêng trên AirPods. Nếu tùy chọn "Nghe Hey Siri" (Listen for "Hey Siri") trong Cài đặt Siri trên iPhone bị tắt, AirPods sẽ không phản hồi khi gọi. Ngoài ra, Siri không phản hồi cũng có thể do Siri chính trên iPhone đang gặp lỗi, hoặc do chế độ Không làm gián đoạn/Tập trung đang bật chặn phản hồi.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Cài đặt > Siri & Tìm kiếm trên iPhone, xác nhận "Nghe Hey Siri" đã được bật.
2. Kiểm tra chế độ Không làm gián đoạn/Tập trung trên iPhone có đang chặn Siri không.
3. Thử gọi Siri trực tiếp trên iPhone (không qua AirPods) để xác định Siri có hoạt động bình thường trên máy không.
4. Nếu Siri hoạt động tốt trên iPhone nhưng vẫn không nghe qua AirPods, kiểm tra lại kết nối Bluetooth giữa 2 máy.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi micro AirPods ngay khi Siri không phản hồi — cần kiểm tra cài đặt Siri trên iPhone trước, vì đây là nguyên nhân phổ biến nhất.

**💬 Kịch bản tư vấn:** "Siri hoạt động qua tai nghe phụ thuộc vào cài đặt trên điện thoại chứ không phải trên AirPods đâu anh/chị, để em kiểm tra lại phần Cài đặt Siri trên máy xem có bị tắt tùy chọn nghe Hey Siri không nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH nếu xử lý được bằng cách chỉnh cài đặt Siri trên iPhone. Gửi TTBH nếu đã xác nhận Siri hoạt động tốt trên iPhone, cài đặt đúng mà vẫn không phản hồi qua AirPods (nghi ngờ lỗi micro).

---

### Quick Start bị treo hoặc gián đoạn giữa chừng khi chuyển dữ liệu sang iPhone/iPad mới
- **ID:** lib-a192
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Quick Start cần 2 máy ở gần nhau, cắm sạc, bật Bluetooth/Wi-Fi và không khóa màn hình suốt quá trình; mất kết nối hoặc khóa màn hình giữa chừng làm quá trình treo/báo lỗi. Khác lib-a57 (lỗi khôi phục TỪ BẢN SAO LƯU iCloud/máy tính).
- **Từ khóa:** quick start treo, chuyển dữ liệu máy mới bị lỗi, thiết lập iphone mới bị đứng, chuyển dữ liệu không xong

**🔍 Chẩn đoán:** Quick Start cần 2 máy ở gần nhau, đủ pin/cắm sạc, Wi-Fi và Bluetooth bật liên tục trong suốt quá trình; nếu 1 trong 2 máy khóa màn hình hoặc mất kết nối giữa chừng, quá trình treo hoặc báo lỗi. Khác với lỗi khôi phục từ bản sao lưu iCloud/máy tính (xem mục riêng) — đây là lỗi ngay ở bước chuyển TRỰC TIẾP giữa 2 máy.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra cả 2 máy đều cắm sạc, để sát cạnh nhau, không khóa màn hình trong lúc chuyển.
2. Xác nhận Wi-Fi và Bluetooth đều bật trên cả 2 máy, máy cũ đang kết nối 1 mạng Wi-Fi ổn định.
3. Nếu chuyển không dây liên tục lỗi: có thể chuyển có dây bằng cáp nối trực tiếp 2 máy (cáp phù hợp cổng của 2 máy) — thường ổn định hơn với dữ liệu lớn.
4. Nếu máy thuộc diện quản lý của trường học/doanh nghiệp (Apple School Manager/Apple Business Manager): báo khách Quick Start có thể không dùng được, cần chuyển bằng bản sao lưu iCloud/máy tính.
5. Nếu bị treo giữa chừng: khởi động lại cả 2 máy, thử lại từ đầu (máy mới đã lỡ thiết lập dở thì Xóa hết Nội dung và Cài đặt để về màn hình thiết lập).
6. Với dữ liệu lớn (nhiều ảnh/video): báo trước cho khách quá trình có thể mất nhiều thời gian, nên để máy yên và chờ.

**🚫 Tuyệt đối không được làm:** Không kết nối máy khách với máy tính/thiết bị không rõ nguồn gốc để "chuyển nhanh"; không xóa dữ liệu máy cũ khi máy mới chưa xác nhận chuyển xong đầy đủ. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ mình để 2 máy sát nhau, cắm sạc và đừng khóa màn hình trong lúc chuyển nhé, dữ liệu càng nhiều thì thời gian chuyển càng lâu ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là thao tác thiết lập máy, không phải lỗi phần cứng.

---

### Chuyển dữ liệu từ Android sang iPhone bằng Move to iOS bị lỗi hoặc không nhận mã xác nhận
- **ID:** lib-a193
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Move to iOS chỉ dùng được khi iPhone đang ở màn hình thiết lập ban đầu; máy Android phải giữ kết nối với mạng Wi-Fi tạm do iPhone tạo — Android tự chuyển Wi-Fi khác hoặc sang dữ liệu di động sẽ làm quá trình lỗi.
- **Từ khóa:** move to ios lỗi, chuyển từ android sang iphone, không nhận mã chuyển dữ liệu, chuyển dữ liệu android iphone

**🔍 Chẩn đoán:** Move to iOS cần 2 máy cùng cắm sạc, ở gần nhau, và trong lúc chuyển máy Android phải giữ kết nối vào mạng Wi-Fi TẠM mà iPhone tạo ra — nếu Android tự chuyển sang Wi-Fi khác hoặc dùng dữ liệu di động, quá trình sẽ lỗi.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra iPhone mới chưa thiết lập dở — nếu đã lỡ vào màn hình Home, phải Xóa hết Nội dung và Cài đặt để về màn hình thiết lập ban đầu, vì Move to iOS chỉ dùng được khi thiết lập lần đầu.
2. Cài/cập nhật app Move to iOS trên máy Android lên bản mới nhất trước khi bắt đầu.
3. Trên Android: tắt tạm dữ liệu di động và tắt tính năng tự chuyển mạng (Chuyển đổi mạng thông minh/Smart Network Switch hoặc tên tương đương theo hãng) để máy không tự nhảy khỏi Wi-Fi tạm của iPhone.
4. Không để máy Android tự khóa màn hình, nhận cuộc gọi hoặc thoát app Move to iOS giữa chừng.
5. Kiểm tra iPhone mới còn đủ dung lượng chứa dữ liệu chuyển sang (kể cả dữ liệu trên thẻ nhớ microSD của Android).
6. Báo trước với khách: dữ liệu bên trong app (Zalo, ngân hàng, mạng xã hội...) không tự chuyển — sau khi có iPhone khách cần tải app và đăng nhập lại.

**🚫 Tuyệt đối không được làm:** Không cam kết mọi ứng dụng/dữ liệu Android sẽ sang y hệt iPhone; không thao tác trên tài khoản Google/mật khẩu của khách. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ máy Android mình để đúng mạng Wi-Fi tạm mà iPhone tạo ra, tắt 4G trong lúc chuyển nhé, mấy app như Zalo/ngân hàng thì sau này mình tải và đăng nhập lại bình thường ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Thiết lập Chia sẻ trong gia đình (Family Sharing) bị lỗi, không mời/thêm được thành viên
- **ID:** lib-a194
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Mỗi người chỉ thuộc 1 nhóm Gia đình tại một thời điểm và chỉ được đổi sang nhóm khác 1 lần/năm; nhóm tối đa 6 người; người tổ chức cần phương thức thanh toán hợp lệ để chia sẻ mục mua.
- **Từ khóa:** family sharing lỗi, chia sẻ trong gia đình không thêm được, mời thành viên gia đình apple, gia đình apple id, tài khoản apple

**🔍 Chẩn đoán:** Family Sharing giới hạn 1 người chỉ thuộc 1 nhóm Gia đình tại một thời điểm, chỉ được chuyển sang nhóm khác 1 lần mỗi năm, và nhóm tối đa 6 thành viên. Người tổ chức (Organizer) cần phương thức thanh toán hợp lệ để chia sẻ mục mua. Lỗi thường do người được mời đang ở nhóm khác/vừa đổi nhóm trong năm, nhóm đã đủ người, hoặc Apple ID chưa bật xác thực 2 yếu tố.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận Apple ID của người tổ chức đã bật Xác thực hai yếu tố (2FA) và có phương thức thanh toán hợp lệ.
2. Kiểm tra nhóm hiện có bao nhiêu thành viên — tối đa 6 người kể cả người tổ chức.
3. Hỏi người được mời có đang ở một nhóm Gia đình khác không — nếu có, cần rời nhóm cũ trước; nếu họ đã đổi nhóm trong vòng 1 năm qua thì phải chờ đủ thời hạn.
4. Gửi lời mời qua Cài đặt > Tên của bạn > Gia đình, kiểm tra người nhận đã nhận và chấp nhận lời mời chưa.
5. Với trẻ em chưa có Apple ID riêng: tạo Tài khoản Trẻ em ngay trong mục Gia đình của người tổ chức.

**🚫 Tuyệt đối không được làm:** Không tự ý đăng nhập hoặc thao tác trên Apple ID cá nhân của khách; không hứa hẹn có thể gộp giao dịch mua cũ giữa 2 Apple ID khác nhau.

**💬 Kịch bản tư vấn:** "Dạ để mời được thì Apple ID người mời phải bật xác thực 2 yếu tố, nhóm chưa đủ 6 người, còn người được mời không được đang ở nhóm gia đình khác ạ — mỗi người chỉ đổi nhóm được 1 lần mỗi năm thôi, mình kiểm tra lại giúp em nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Ask to Buy — phụ huynh không nhận được thông báo để phê duyệt khi con xin mua/tải ứng dụng
- **ID:** lib-a195
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Yêu cầu Ask to Buy chỉ gửi tới thiết bị của phụ huynh đang đăng nhập đúng Apple ID trong mục Phương tiện & Mục mua; hay gặp nhất là phụ huynh dùng Apple ID mua hàng khác với Apple ID iCloud, hoặc tắt thông báo.
- **Từ khóa:** ask to buy không nhận thông báo, phê duyệt mua app cho con, family sharing trẻ em, yêu cầu mua ứng dụng

**🔍 Chẩn đoán:** Ask to Buy gửi yêu cầu tới người tổ chức (và phụ huynh/người giám hộ được chỉ định) — nhưng chỉ tới thiết bị đang đăng nhập đúng Apple ID đó ở mục Phương tiện & Mục mua. Nguyên nhân hay gặp: phụ huynh dùng một Apple ID cho iCloud và Apple ID KHÁC để mua hàng, tắt thông báo, hoặc tài khoản của con không phải Tài khoản Trẻ em trong nhóm.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra trên máy phụ huynh: Cài đặt > Tên > Phương tiện & Mục mua — Apple ID ở đây phải trùng với Apple ID người tổ chức/phụ huynh trong nhóm Gia đình.
2. Kiểm tra thông báo đang bật cho App Store và phụ huynh có đang ở chế độ Tập trung/Không làm phiền chặn thông báo không.
3. Xác nhận con dùng Tài khoản Trẻ em nằm trong nhóm Gia đình và Ask to Buy đang bật cho đúng thành viên đó (Cài đặt > Gia đình > tên con > Ask to Buy).
4. Nhờ con gửi lại yêu cầu sau khi đã kiểm tra các bước trên; yêu cầu cũ bị bỏ lỡ có thể đã hết hạn.
5. Nếu vẫn không nhận được: đăng xuất rồi đăng nhập lại Apple ID Phương tiện & Mục mua trên máy phụ huynh, khởi động lại máy.

**🚫 Tuyệt đối không được làm:** Không hướng dẫn tắt Ask to Buy như cách "sửa lỗi" nếu phụ huynh chưa chủ động muốn tắt tính năng giám sát này.

**💬 Kịch bản tư vấn:** "Dạ anh/chị kiểm tra giúp em tài khoản trong mục Phương tiện & Mục mua có đúng tài khoản phụ huynh trong nhóm gia đình không, nhiều nhà dùng 2 Apple ID khác nhau nên yêu cầu của bé không tới máy mình ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách bị trừ tiền dù nghĩ đã hủy, hoặc gói đăng ký (Apple Music/iCloud+/app bên thứ ba) tự động gia hạn ngoài ý muốn
- **ID:** lib-a196
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Xóa app KHÔNG hủy gói đăng ký; hủy trong Cài đặt chỉ ngừng gia hạn từ chu kỳ tiếp theo, không hoàn tiền chu kỳ đã trả. Gói đăng ký qua web/nhà mạng không hiện trong Cài đặt, phải hủy ở nơi đã đăng ký.
- **Từ khóa:** bị trừ tiền đăng ký, hủy gói vẫn bị trừ tiền, gia hạn ngoài ý muốn, xóa app vẫn bị trừ tiền, hủy đăng ký

**🔍 Chẩn đoán:** Hiểu lầm phổ biến nhất: khách tưởng XÓA APP là hủy đăng ký — thực tế gói vẫn tiếp tục gia hạn. Ngoài ra, hủy đăng ký chỉ NGỪNG gia hạn ở chu kỳ tiếp theo, không hoàn tiền chu kỳ đã thanh toán. Nếu gói không có trong danh sách Đăng ký của Apple, khả năng khách đã đăng ký trực tiếp qua web của nhà cung cấp hoặc qua nhà mạng.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Tên khách > Đăng ký (Subscriptions), kiểm tra cùng khách trạng thái từng gói: còn hoạt động, đã hủy (còn dùng tới hết chu kỳ), hay đã hết hạn.
2. Nếu khách chưa hủy: hướng dẫn khách tự bấm vào đúng gói > Hủy đăng ký. Giải thích rõ xóa app không thay thế được bước này.
3. Giải thích: hủy có hiệu lực từ chu kỳ tiếp theo, tiền chu kỳ hiện tại đã thanh toán không tự hoàn.
4. Nếu không thấy gói trong danh sách: kiểm tra khách có đang dùng Apple ID khác không, hoặc gói được đăng ký qua website/nhà mạng — khi đó phải hủy tại chính nơi đã đăng ký.
5. Nếu gói do thành viên khác trong nhóm Gia đình đăng ký: chỉ người đó mới hủy được.
6. Nếu khách muốn xin hoàn tiền: hướng dẫn khách tự gửi yêu cầu tại reportaproblem.apple.com (xem mục mua nhầm/muốn hoàn tiền) — cửa hàng không có quyền hoàn tiền các giao dịch này.

**🚫 Tuyệt đối không được làm:** Không cam kết khách chắc chắn được hoàn tiền; không thao tác hủy đăng ký hộ khách trên tài khoản của họ.

**💬 Kịch bản tư vấn:** "Dạ xóa app thì gói vẫn gia hạn đó ạ, mình phải vào Cài đặt > Đăng ký để hủy. Hủy xong mình vẫn dùng được tới hết chu kỳ đã trả tiền, phần tiền này Apple không tự hoàn, muốn xin hoàn thì mình gửi yêu cầu trực tiếp cho Apple ở reportaproblem.apple.com nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề thanh toán/đăng ký dịch vụ, không phải lỗi phần cứng.

---

### iCloud báo hết dung lượng lưu trữ, không backup được máy hoặc ảnh không tải lên iCloud
- **ID:** lib-a197
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Dung lượng iCloud miễn phí chỉ 5GB, dễ đầy khi có nhiều ảnh/video hoặc backup của nhiều thiết bị dùng chung 1 Apple ID. Khác lib-a14 (bộ nhớ TRÊN MÁY đầy) và lib-a43 (iCloud không đồng bộ).
- **Từ khóa:** icloud đầy dung lượng, không backup được icloud, ảnh không tải lên icloud, hết dung lượng icloud

**🔍 Chẩn đoán:** Dung lượng iCloud miễn phí mặc định chỉ 5GB, dễ đầy khi có nhiều ảnh/video hoặc backup của nhiều thiết bị dùng chung 1 Apple ID. Lưu ý phân biệt: đây là dung lượng TRÊN iCLOUD, khác với bộ nhớ trên máy đầy (xem mục riêng) — hai loại dung lượng này độc lập nhau.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Tên khách > iCloud > Quản lý dung lượng tài khoản, xem cùng khách phần nào chiếm nhiều nhất (ảnh, bản sao lưu, tin nhắn, iCloud Drive...).
2. Nếu có bản sao lưu của máy cũ không còn dùng: hướng dẫn khách tự xóa bản sao lưu thiết bị cũ (không phải máy đang dùng) để giải phóng dung lượng.
3. Kiểm tra các ứng dụng đang sao lưu lên iCloud, tắt sao lưu cho app không cần thiết.
4. Nếu khách muốn giữ nguyên dữ liệu: giới thiệu có thể nâng cấp gói iCloud+ ngay trong mục này (không tư vấn số tiền cụ thể).
5. Giải thích: tùy chọn "Tối ưu hóa dung lượng iPhone" trong Ảnh chỉ tiết kiệm bộ nhớ TRÊN MÁY, không giải phóng dung lượng iCloud.

**🚫 Tuyệt đối không được làm:** Không tự ý xóa ảnh/dữ liệu của khách khi chưa xác nhận rõ đó là bản sao lưu dư thừa hay dữ liệu gốc duy nhất; không tư vấn hoặc chốt giá gói iCloud+ cụ thể.

**💬 Kịch bản tư vấn:** "Dạ dung lượng iCloud miễn phí chỉ có 5GB nên dễ đầy lắm ạ, mình xem cùng em phần nào đang chiếm nhiều nhất, xóa bớt bản sao lưu máy cũ không dùng hoặc nâng cấp thêm dung lượng đều được ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách mua nhầm hoặc mua trùng ứng dụng/gói trong app qua App Store, muốn xin hoàn tiền
- **ID:** lib-a198
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Hoàn tiền giao dịch App Store chỉ Apple xử lý được qua reportaproblem.apple.com, cửa hàng không có quyền can thiệp hay hoàn tiền trực tiếp.
- **Từ khóa:** hoàn tiền app store, mua nhầm ứng dụng, report a problem apple, mua trùng gói app

**🔍 Chẩn đoán:** Yêu cầu hoàn tiền giao dịch App Store/Apple chỉ Apple mới xử lý được (qua reportaproblem.apple.com); cửa hàng không có quyền can thiệp hay hoàn tiền trực tiếp. Nhiệm vụ của nhân viên là giúp khách xác định đúng giao dịch và đúng Apple ID đã mua.

**🛠️ Hướng dẫn xử lý:**
1. Xác định giao dịch trên máy: Cài đặt > Tên khách > Phương tiện & Mục mua > Xem tài khoản > Lịch sử mua hàng — kiểm tra đúng Apple ID đã mua và đúng khoản bị trừ.
2. Hướng dẫn khách vào reportaproblem.apple.com, đăng nhập đúng Apple ID đã mua, chọn yêu cầu hoàn tiền và chọn đúng giao dịch, lý do phù hợp (mua nhầm, mua trùng, không dùng được...).
3. Giải thích: Apple xem xét và phản hồi qua email, thời gian xử lý không cố định, cửa hàng không thể thúc kết quả nhanh hơn.
4. Nếu không thấy giao dịch trong Lịch sử mua hàng: có thể khách mua bằng Apple ID khác, hoặc khoản trừ đến từ thành viên nhóm Gia đình dùng chung phương thức thanh toán.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn tỷ lệ/khả năng được hoàn tiền; không thay khách gửi yêu cầu hoàn tiền bằng tài khoản của cửa hàng hay của nhân viên; không dựa vào email "hóa đơn" khách nhận được để xác minh (email giả mạo Apple rất phổ biến) — luôn kiểm tra trong Lịch sử mua hàng trên máy.

**💬 Kịch bản tư vấn:** "Dạ khoản này chỉ Apple xử lý hoàn tiền được thôi ạ, mình vào trang reportaproblem.apple.com đăng nhập đúng tài khoản đã mua rồi chọn đúng giao dịch để gửi yêu cầu, Apple sẽ phản hồi qua email nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Apple ID báo "Tài khoản đã bị khóa/vô hiệu hóa vì lý do bảo mật" (locked/disabled for security reasons)
- **ID:** lib-a199
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Thường do nhập sai mật khẩu nhiều lần liên tiếp; khách tự mở khóa được bằng cách xác minh danh tính/đặt lại mật khẩu qua iforgot.apple.com. Khác lib-a48 (mất hẳn quyền truy cập 2FA, phải khôi phục tài khoản vài ngày) và khác thông báo "tài khoản không hoạt động" (phải liên hệ Apple Support).
- **Từ khóa:** apple id vô hiệu hóa, tài khoản bị khóa bảo mật, disabled for security reasons, apple id bị khóa, tài khoản apple bị khóa

**🔍 Chẩn đoán:** Thông báo "bị khóa/vô hiệu hóa vì lý do bảo mật" thường do nhập sai mật khẩu hoặc câu hỏi bảo mật nhiều lần liên tiếp (của chính khách hoặc người khác thử đăng nhập). Đây là khóa bảo vệ — khách TỰ MỞ được bằng cách xác minh danh tính và đặt lại mật khẩu. Phân biệt 2 trường hợp khác: (1) khách không còn thiết bị tin cậy/số điện thoại để nhận mã 2FA → phải qua quy trình Khôi phục tài khoản mất vài ngày (xem mục mất quyền truy cập Apple ID); (2) thông báo "Tài khoản Apple này không hoạt động" (not active) → khách không tự mở được, cần liên hệ Apple Support.

**🛠️ Hướng dẫn xử lý:**
1. Đọc kỹ đúng câu thông báo cùng khách để xác định thuộc trường hợp nào (bị khóa/vô hiệu hóa vì bảo mật, hay không hoạt động).
2. Trấn an khách: khóa vì lý do bảo mật là cơ chế bảo vệ, không phải tài khoản đã mất hay bị xóa dữ liệu.
3. Hướng dẫn khách tự vào iforgot.apple.com (hoặc làm theo nút mở khóa ngay trên thông báo) để xác minh và đặt lại mật khẩu.
4. Nếu khách còn thiết bị Apple khác đang đăng nhập sẵn Apple ID này: có thể đổi mật khẩu trực tiếp từ thiết bị đó, nhanh hơn.
5. Nếu khách không nhận được mã xác minh (không còn thiết bị/số điện thoại tin cậy): chuyển sang hướng dẫn quy trình Khôi phục tài khoản (mất vài ngày, cửa hàng không rút ngắn được).
6. Nếu thông báo là "không hoạt động": hướng dẫn khách liên hệ Apple Support qua kênh chính thức.

**🚫 Tuyệt đối không được làm:** Không yêu cầu khách đọc mật khẩu hoặc mã xác thực 2 yếu tố cho nhân viên; không tự ý bấm thử nhiều mật khẩu đoán trên máy khách (sẽ làm khóa lâu hơn).

**💬 Kịch bản tư vấn:** "Dạ đây là khóa để bảo vệ tài khoản do nhập sai mật khẩu nhiều lần thôi ạ, không phải mất tài khoản đâu, mình vào iforgot.apple.com xác minh rồi đặt lại mật khẩu là mở lại được ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách nhận tin nhắn/cuộc gọi tự xưng Apple báo "Apple ID bị khóa/bị xâm phạm", yêu cầu bấm link hoặc đọc mã xác thực
- **ID:** lib-a200
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Lừa đảo giả mạo Apple (phishing) để lấy mật khẩu/mã 2FA; Apple không bao giờ gọi điện/nhắn tin yêu cầu đọc mật khẩu hay mã xác thực.
- **Từ khóa:** tin nhắn giả mạo apple, lừa đảo apple id, phishing apple, cuộc gọi giả danh apple

**🔍 Chẩn đoán:** Đây là hình thức lừa đảo phổ biến (phishing) giả mạo thông báo Apple để lấy mật khẩu hoặc mã 2FA; Apple không bao giờ gọi điện/nhắn tin yêu cầu đọc mật khẩu hay mã xác thực. Việc cần xác định: khách đã nhập/đọc thông tin gì cho kẻ gian chưa.

**🛠️ Hướng dẫn xử lý:**
1. Khẳng định rõ với khách: Apple KHÔNG BAO GIỜ gọi điện, nhắn tin, hay yêu cầu khách đọc mật khẩu, mã xác thực 2 yếu tố, hoặc đăng nhập vào một trang web gửi kèm.
2. Hướng dẫn khách KHÔNG bấm vào link trong tin nhắn đó, không gọi lại số điện thoại kèm theo.
3. Nếu khách đã lỡ bấm link nhưng CHƯA nhập thông tin gì: đóng trang ngay, không cần làm gì thêm.
4. Nếu khách đã lỡ nhập/đọc mật khẩu hoặc mã xác thực: hướng dẫn khách đổi mật khẩu Apple ID ngay (Cài đặt > Tên > Đăng nhập & Bảo mật, hoặc iforgot.apple.com), sau đó kiểm tra danh sách thiết bị đang đăng nhập và thông tin khôi phục.
5. Hướng dẫn khách báo cáo: với iMessage dùng nút "Báo cáo rác" ngay trong Tin nhắn; có thể gửi ảnh chụp tin nhắn tới reportphishing@apple.com.

**🚫 Tuyệt đối không được làm:** Không tự ý bấm vào link trong tin nhắn khách đưa xem; không đọc hộ hoặc yêu cầu khách đọc mật khẩu/mã xác thực để nhân viên "kiểm tra giúp".

**💬 Kịch bản tư vấn:** "Dạ đây là tin nhắn giả mạo Apple để lừa lấy mật khẩu thôi ạ, Apple không bao giờ gọi điện hay nhắn tin đòi đọc mật khẩu hay mã xác thực đâu, mình đừng bấm vào link đó, nếu lỡ nhập thông tin rồi thì đổi mật khẩu Apple ID ngay giúp em nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề an toàn tài khoản/lừa đảo, không phải lỗi thiết bị.

---

### Khách nhận cảnh báo có thiết bị lạ vừa đăng nhập/yêu cầu đăng nhập Apple ID, lo tài khoản bị chiếm
- **ID:** lib-a201
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Thông báo đăng nhập là tính năng bảo mật hợp lệ khi có thiết bị yêu cầu đăng nhập Apple ID; vị trí hiện kèm thường chỉ ước lượng theo mạng nên hay sai. Cần xác định có phải chính khách/người thân đăng nhập không.
- **Từ khóa:** cảnh báo đăng nhập apple id lạ, tài khoản apple id bị xâm phạm, thiết bị lạ đăng nhập, bảo mật apple id, yêu cầu đăng nhập apple id

**🔍 Chẩn đoán:** Thông báo "yêu cầu đăng nhập"/"đăng nhập mới" là tính năng bảo mật hợp lệ của Apple. Vị trí hiển thị kèm theo chỉ là ước lượng dựa trên mạng của thiết bị kia (thường lệch sang tỉnh/thành khác), nên dễ khiến khách hoảng dù thực tế là chính mình vừa đăng nhập. Cần xác định đó là khách/người thân hay người lạ thật sự.

**🛠️ Hướng dẫn xử lý:**
1. Nếu thông báo đang hiện yêu cầu Cho phép/Không cho phép mà khách không chủ động đăng nhập: bấm "Không cho phép" và TUYỆT ĐỐI không đọc mã xác minh cho ai.
2. Hỏi khách gần đây có tự đăng nhập Apple ID trên thiết bị mới, hoặc cho người thân dùng chung tài khoản không.
3. Nếu KHÔNG phải khách: hướng dẫn khách đổi mật khẩu Apple ID ngay (Cài đặt > Tên > Đăng nhập & Bảo mật > Đổi mật khẩu) trên thiết bị đang tin cậy.
4. Kiểm tra cùng khách danh sách thiết bị đang đăng nhập (cuối trang Cài đặt > Tên) và gỡ thiết bị lạ.
5. Kiểm tra lại số điện thoại/email khôi phục có bị thay đổi không; khuyên khách bật Xác thực hai yếu tố nếu chưa có.

**🚫 Tuyệt đối không được làm:** Không khẳng định chắc chắn tài khoản đã bị hack khi chưa xác nhận với khách; không thao tác đổi mật khẩu Apple ID thay khách.

**💬 Kịch bản tư vấn:** "Dạ vị trí hiện trên thông báo chỉ là ước lượng nên hay bị lệch ạ, mình xác nhận lại xem có phải chính mình hoặc người thân vừa đăng nhập không nhé, nếu không phải thì bấm Không cho phép, đổi mật khẩu ngay và kiểm tra danh sách thiết bị đang đăng nhập ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Máy (iPhone/iPad/Mac) mua lại/cũ, khi cài đặt hiện màn hình "Remote Management" do một tổ chức quản lý, không thể bỏ qua để vào máy
- **ID:** lib-a202
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Máy từng được trường học/doanh nghiệp đăng ký quản lý (MDM qua Apple Business/School Manager) và chưa được gỡ trước khi bán lại; KHÁC Activation Lock, không có cách gỡ hợp lệ tại cửa hàng — chỉ tổ chức sở hữu gỡ được.
- **Từ khóa:** remote management, máy dính mdm, quản lý từ xa không vào được máy, máy cũ bị khóa tổ chức

**🔍 Chẩn đoán:** Đây là tính năng Quản lý thiết bị từ xa (MDM) qua Apple Business Manager/Apple School Manager — máy từng được một trường học/doanh nghiệp đăng ký quản lý và CHƯA được gỡ khỏi hệ thống đó trước khi bán lại. KHÔNG liên quan đến Activation Lock (khóa Apple ID, xem mục riêng) và không có cách gỡ hợp lệ tại cửa hàng.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận đúng là màn hình "Remote Management"/máy do tổ chức quản lý (KHÔNG phải màn hình Activation Lock yêu cầu Apple ID) — hai loại khóa này khác nhau và xử lý khác nhau.
2. Hỏi rõ nguồn gốc máy: mua ở đâu, có phải máy thanh lý từ công ty/trường học, hay máy xách tay không rõ nguồn gốc.
3. Giải thích với khách: chỉ tổ chức đã đăng ký quản lý thiết bị mới gỡ được, cửa hàng không có quyền can thiệp.
4. Khuyên khách liên hệ nơi bán/đơn vị từng sở hữu máy để yêu cầu gỡ thiết bị khỏi hệ thống quản lý trước khi tiếp tục sử dụng.
5. Nếu máy được mang tới để thu cũ/đổi mới: KHÔNG nhận thu máy đang ở tình trạng này.

**🚫 Tuyệt đối không được làm:** Không sử dụng bất kỳ công cụ/dịch vụ bên thứ ba nào để "bẻ khóa" hoặc gỡ Remote Management; không hướng dẫn khách bỏ qua màn hình này bằng thủ thuật.

**💬 Kịch bản tư vấn:** "Dạ máy này đang bị một tổ chức (công ty/trường học) quản lý từ xa, khác với khóa Apple ID thông thường ạ, chỉ đúng tổ chức đó gỡ ra được thôi, mình liên hệ lại nơi bán để họ hỗ trợ gỡ trước khi dùng tiếp nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây không phải lỗi phần cứng và cửa hàng không có thẩm quyền xử lý, chỉ tư vấn hướng đúng cho khách.

---

### CarPlay không kết nối được với xe, hoặc đang dùng thì bị ngắt kết nối liên tục
- **ID:** lib-a203
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** CarPlay cần Siri đang bật, không bị Thời gian sử dụng chặn, cáp/Bluetooth ổn định và xe hỗ trợ CarPlay; hay gặp do cáp kém chất lượng, Siri tắt hoặc xung đột kết nối cũ của xe.
- **Từ khóa:** carplay không kết nối, carplay bị ngắt liên tục, carplay không dây lỗi, kết nối carplay xe hơi

**🔍 Chẩn đoán:** CarPlay cần Siri đang bật, không bị giới hạn trong Thời gian sử dụng, cáp/Bluetooth ổn định (tùy có dây hay không dây), và xe thực sự hỗ trợ CarPlay; lỗi hay gặp do cáp kém chất lượng, Siri bị tắt, hoặc xung đột kết nối cũ của xe.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận Siri đang BẬT trên iPhone (Cài đặt > Siri) — CarPlay cần Siri để hoạt động.
2. Kiểm tra Cài đặt > Thời gian sử dụng > Bị hạn chế nội dung & quyền riêng tư > Ứng dụng được phép — CarPlay phải đang được cho phép.
3. Với CarPlay có dây: thử đổi cáp khác (ưu tiên cáp chính hãng/MFi), thử cổng USB khác trên xe.
4. Với CarPlay không dây: kiểm tra Wi-Fi và Bluetooth đều bật trên iPhone, xóa kết nối Bluetooth cũ của xe rồi ghép đôi lại từ đầu.
5. Vào Cài đặt > Cài đặt chung > CarPlay, chọn xe > Quên xe này, rồi kết nối lại.
6. Khởi động lại cả iPhone và hệ thống giải trí trên xe.
7. Nếu vẫn lỗi: có thể hệ thống giải trí của xe cần cập nhật phần mềm của hãng xe — ngoài phạm vi xử lý của cửa hàng.

**🚫 Tuyệt đối không được làm:** Không khẳng định lỗi do iPhone khi chưa loại trừ khả năng do xe/hệ thống giải trí của xe; không tháo lắp hệ thống trên xe của khách.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra giúp em Siri đã bật chưa, với thử đổi cáp hoặc quên xe rồi kết nối lại CarPlay từ đầu nhé, nếu vẫn không được thì có thể cần cập nhật phần mềm hệ thống giải trí của xe, phần đó ngoài khả năng hỗ trợ của bên em ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — nếu đã loại trừ hết nguyên nhân phía iPhone mà vẫn lỗi, hướng khách liên hệ hãng xe/đại lý kiểm tra hệ thống CarPlay trên xe.

---

### Điểm truy cập cá nhân (Personal Hotspot) không hiện trên thiết bị khác hoặc không phát được Wi-Fi
- **ID:** lib-a204
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Personal Hotspot cần gói cước nhà mạng hỗ trợ chia sẻ dữ liệu và dữ liệu di động đang bật; thiết bị đời cũ/không phải Apple có thể cần bật "Tối đa hóa khả năng tương thích" trên iPhone 12 trở lên.
- **Từ khóa:** personal hotspot không hoạt động, điểm truy cập cá nhân không hiện, phát wifi từ iphone lỗi, chia sẻ internet iphone không được

**🔍 Chẩn đoán:** Personal Hotspot cần gói cước di động hỗ trợ chia sẻ dữ liệu (phụ thuộc nhà mạng), dữ liệu di động đang bật, và máy kết nối phải chọn đúng tên mạng/mật khẩu; từ iPhone 12 trở lên, thiết bị đời cũ hoặc không phải Apple có thể cần bật "Tối đa hóa khả năng tương thích" mới thấy được sóng.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Điểm truy cập cá nhân, xác nhận đã bật "Cho phép người khác kết nối". Nếu không thấy mục Điểm truy cập cá nhân: kiểm tra Cài đặt > Di động > Mạng dữ liệu di động, thiếu cấu hình từ nhà mạng thì liên hệ nhà mạng.
2. Kiểm tra máy phát còn sóng, dữ liệu di động đang bật và gói cước có hỗ trợ chia sẻ kết nối.
3. Giữ màn hình Điểm truy cập cá nhân đang mở trên iPhone trong lúc máy kia dò mạng.
4. Trên máy cần kết nối: tắt/bật lại Wi-Fi, chọn đúng tên mạng và nhập đúng mật khẩu hiển thị trên iPhone.
5. Với iPhone 12 trở lên: bật "Tối đa hóa khả năng tương thích" nếu máy kết nối là máy đời cũ hoặc không phải Apple.
6. Nếu vẫn lỗi: xin phép khách Đặt lại cài đặt mạng — báo trước thao tác này xóa mật khẩu Wi-Fi đã lưu. Khởi động lại cả hai máy sau khi thử.

**🚫 Tuyệt đối không được làm:** Không Đặt lại cài đặt mạng khi chưa xin phép khách; không đổ lỗi cho máy khi chưa loại trừ khả năng gói cước nhà mạng không hỗ trợ chia sẻ dữ liệu.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra giúp em đã bật điểm truy cập cá nhân và còn dữ liệu di động chưa, với thử bật tối đa hóa khả năng tương thích nếu máy kia là máy đời cũ nhé, nếu vẫn không lên thì mình xin phép đặt lại cài đặt mạng, thao tác này sẽ mất mật khẩu Wi-Fi đã lưu ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — nếu đã loại trừ hết các bước trên vẫn không được, khả năng do gói cước nhà mạng, hướng khách liên hệ tổng đài nhà mạng.

---

### Khách muốn xóa sạch máy (Xóa hết Nội dung và Cài đặt) trước khi bán/tặng/thu cũ, hỏi có xóa hết dữ liệu không và người mua sau có bị dính Activation Lock không
- **ID:** lib-a205
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Xóa ngay trên máy bằng "Xóa hết Nội dung và Cài đặt" sẽ yêu cầu mật khẩu Apple ID để tắt Tìm, nên máy không còn dính khóa; rủi ro dính Activation Lock chủ yếu khi xóa qua Recovery/DFU hoặc xóa từ xa mà chưa gỡ máy khỏi tài khoản.
- **Từ khóa:** xóa hết nội dung và cài đặt, erase all content, bán máy cũ xóa dữ liệu, activation lock sau khi xóa máy, thu cũ đổi mới xóa máy

**🔍 Chẩn đoán:** "Xóa hết Nội dung và Cài đặt" thực hiện NGAY TRÊN MÁY sẽ yêu cầu mật khẩu Apple ID để tắt Tìm và đăng xuất — làm đúng thì người mua sau không bị dính khóa. Rủi ro dính Activation Lock chủ yếu xảy ra khi máy bị xóa qua Recovery/DFU hoặc xóa từ xa mà chưa gỡ máy khỏi tài khoản. Mục này là hướng dẫn PHÒNG TRÁNH; nếu máy đã dính khóa thì xem mục Activation Lock riêng, và với Mac chip M5 kẹt ở màn hình "Activate Mac" sau khi xóa thì xem mục riêng về lỗi kích hoạt.

**🛠️ Hướng dẫn xử lý:**
1. Nhắc khách sao lưu dữ liệu cần giữ TRƯỚC khi xóa — thao tác xóa không thể hoàn tác.
2. Nếu khách có Apple Watch ghép đôi: hủy ghép đôi Watch trước. Nhắc khách giữ lại máy cũ tới khi máy mới đã chuyển xong dữ liệu.
3. Với iPhone/iPad: Cài đặt > Cài đặt chung > Chuyển hoặc Đặt lại iPhone > Xóa hết Nội dung và Cài đặt, khách tự nhập mật khẩu Apple ID khi được hỏi để tắt Tìm.
4. Với Mac (macOS Ventura trở lên): Cài đặt hệ thống > Cài đặt chung > Chuyển hoặc Đặt lại > Xóa hết Nội dung và Cài đặt; nhắc khách đăng xuất Tin nhắn/iCloud trước. Máy không có tính năng này thì xóa qua Recovery SAU KHI đã đăng xuất iCloud.
5. Nếu máy đã bị xóa trước đó mà quên tắt Tìm: hướng dẫn khách tự gỡ máy khỏi tài khoản tại iCloud.com/find hoặc ứng dụng Tìm trên thiết bị khác (Xóa khỏi tài khoản).
6. Sau khi xóa xong, kiểm tra máy đã về màn hình thiết lập ban đầu, không còn yêu cầu Apple ID cũ.

**🚫 Tuyệt đối không được làm:** Không thực hiện xóa máy khi khách CHƯA xác nhận đã sao lưu dữ liệu cần giữ; không yêu cầu khách đọc mật khẩu Apple ID để nhân viên nhập hộ — khách tự nhập. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ trước khi xóa máy mình nhớ backup dữ liệu cần giữ nhé, khi xóa máy sẽ hỏi mật khẩu Apple ID để tắt Tìm, mình tự nhập là máy sạch hoàn toàn, người mua sau không bị dính khóa kích hoạt ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là thao tác thiết lập máy do khách chủ động thực hiện.

---

### Mac báo lỗi hoặc không tải được khi cài lại macOS qua chế độ Recovery
- **ID:** lib-a206
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Cài lại macOS qua Recovery cần mạng ổn định để tải hệ điều hành từ Apple, và máy có Activation Lock (Apple silicon/chip T2) sẽ yêu cầu Apple ID chủ sở hữu; máy không vào được bất kỳ chế độ Recovery nào mới nghi phần cứng.
- **Từ khóa:** cài lại macos lỗi, macos recovery không tải được, internet recovery mac, cài macos qua recovery

**🔍 Chẩn đoán:** Cài lại macOS qua Recovery cần kết nối mạng ổn định để tải hệ điều hành từ máy chủ Apple. Máy Apple silicon hoặc Intel có chip T2 đã bật Tìm sẽ yêu cầu Apple ID chủ sở hữu (Activation Lock) — đây là bước bảo mật bình thường. Nếu máy không vào được BẤT KỲ chế độ Recovery nào mới nghi lỗi phần cứng/ổ lưu trữ.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận Mac đang kết nối Wi-Fi ổn định, tránh mạng công cộng/mạng có trang đăng nhập (captive portal) chặn kết nối máy chủ Apple.
2. Nếu máy yêu cầu Apple ID để xác minh chủ sở hữu: khách tự nhập đúng Apple ID/mật khẩu đã dùng trên máy.
3. Nếu tải bị treo/lỗi giữa chừng: khởi động lại vào Recovery và tải lại từ đầu trên mạng ổn định.
4. Mac Apple silicon: nếu Recovery thường lỗi, thử fallback recoveryOS (tắt máy, nhấn nút nguồn nhanh 2 lần rồi giữ). Mac Intel: có thể thử Internet Recovery (Option-Command-R khi khởi động).
5. Nếu máy không vào được bất kỳ chế độ Recovery nào: cần DFU (khôi phục bằng một máy Mac khác) — chuyển TTBH/kỹ thuật được đào tạo xử lý.

**🚫 Tuyệt đối không được làm:** Không thử nhập nhiều Apple ID/mật khẩu đoán mò khi máy yêu cầu xác minh chủ sở hữu; không cam kết chắc chắn cài lại được nếu chưa xác nhận máy vào được Recovery; không xóa ổ đĩa khi khách chưa xác nhận đã có bản sao lưu. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ để cài lại macOS mình cần Wi-Fi ổn định để tải hệ điều hành từ Apple, nếu máy hỏi Apple ID thì mình nhập đúng tài khoản đã dùng trên máy để xác minh nhé, còn nếu máy không vào được chế độ khôi phục nào cả thì khả năng liên quan phần cứng, cần chuyển trung tâm bảo hành kiểm tra thêm ạ." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu máy KHÔNG vào được bất kỳ chế độ Recovery nào (nghi phần cứng/ổ lưu trữ) → đề xuất khách nhận bảo hành, gửi TTBH kiểm tra. Nếu chỉ là lỗi mạng/xác minh tài khoản → KHÔNG gửi TTBH. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Không nhận thông báo từ ứng dụng bên thứ ba (Zalo, app ngân hàng, mạng xã hội...) trên iPhone/iPad dù app vẫn mở và dùng bình thường
- **ID:** lib-a207
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Thường do cài đặt thông báo của riêng app, chế độ Tập trung, Tóm tắt theo lịch, Chế độ nguồn điện thấp hoặc cài đặt thông báo BÊN TRONG app; khác lib-a27/lib-a98 (app treo/crash) và lib-a121 (Apple Watch không rung thông báo).
- **Từ khóa:** không nhận thông báo zalo, app ngân hàng không báo, mất thông báo ứng dụng, thông báo app bên thứ ba, không hiện thông báo iphone

**🔍 Chẩn đoán:** App vẫn mở và dùng bình thường nhưng không hiện thông báo — gần như luôn do cài đặt: thông báo của riêng app bị tắt, chế độ Tập trung/Không làm phiền, Tóm tắt theo lịch gom thông báo lại, Chế độ nguồn điện thấp hạn chế làm mới nền, hoặc cài đặt thông báo BÊN TRONG app (VD app chỉ đẩy thông báo tới thiết bị đăng nhập sau cùng). Khác với trường hợp app bị treo/crash (xem mục riêng theo iPhone/iPad) và Apple Watch không rung thông báo (xem mục Apple Watch).

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Cài đặt > Thông báo > đúng tên app: Cho phép thông báo đang bật, có chọn hiển thị ở Màn hình khóa/Trung tâm thông báo/Biểu ngữ.
2. Kiểm tra chế độ Tập trung (Không làm phiền, Ngủ, Làm việc...) có đang bật và chặn app này không.
3. Kiểm tra Cài đặt > Thông báo > Tóm tắt theo lịch — app có nằm trong danh sách bị gom vào bản tóm tắt không.
4. Tắt Chế độ nguồn điện thấp nếu đang bật; bật Làm mới ứng dụng nền cho app (Cài đặt > Cài đặt chung > Làm mới ứng dụng nền).
5. Mở cài đặt thông báo BÊN TRONG app (VD mục Cài đặt/Thông báo của Zalo, app ngân hàng) kiểm tra còn bật không; hỏi khách có đăng nhập cùng tài khoản trên máy khác không.
6. Cập nhật app và hệ điều hành lên bản mới nhất; vẫn lỗi thì xóa và cài lại app (báo trước khách có thể phải đăng nhập lại, một số app mất dữ liệu chưa sao lưu). Chỉ riêng app này lỗi sau tất cả các bước: hướng khách liên hệ bộ phận hỗ trợ của app.

**🚫 Tuyệt đối không được làm:** Không đăng nhập vào tài khoản ngân hàng/mạng xã hội của khách để "kiểm tra giúp"; không cam kết sửa được lỗi bên trong ứng dụng của bên thứ ba; không xóa app khi khách chưa xác nhận dữ liệu đã được sao lưu.

**💬 Kịch bản tư vấn:** "Dạ app vẫn chạy bình thường mà không báo thì đa phần do cài đặt thông báo hoặc chế độ Tập trung thôi ạ, em kiểm tra cùng mình cả cài đặt trên máy lẫn cài đặt bên trong app nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — trừ khi MỌI ứng dụng (kể cả app của Apple như Tin nhắn, Điện thoại) đều không có thông báo sau khi đã kiểm tra hết cài đặt.

---

### Bộ ứng dụng văn phòng (Word/Excel) hoặc Adobe trên Mac/iPad bị treo, không mở được file, khách nghi máy lỗi
- **ID:** lib-a208
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Thường do phiên bản ứng dụng, file bị hỏng/không tương thích hoặc tài khoản/bản quyền hết hạn — không phải lỗi phần cứng. Khác lib-a77 (app trên Mac treo "Không phản hồi" nói chung): mục này tập trung vào lỗi MỞ FILE và bản quyền.
- **Từ khóa:** word excel bị treo trên mac, adobe không mở được file, office lỗi trên ipad, app văn phòng crash, không mở được file word

**🔍 Chẩn đoán:** Đây thường là lỗi phiên bản ứng dụng, file bị hỏng/không tương thích định dạng, hoặc tài khoản/bản quyền (Microsoft 365, Adobe) hết hạn — không phải lỗi phần cứng. Khác mục app treo "Không phản hồi" nói chung trên Mac: mục này tập trung vào việc KHÔNG MỞ ĐƯỢC FILE và vấn đề bản quyền của ứng dụng văn phòng/đồ họa.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra ứng dụng đã cập nhật bản mới nhất (App Store hoặc trình cập nhật của Microsoft/Adobe) và tương thích phiên bản macOS/iPadOS đang dùng.
2. Thử mở một file KHÁC bằng cùng ứng dụng — nếu file khác mở bình thường, khả năng cao file gốc bị lỗi/không tương thích.
3. Thử mở file đó bằng app khác tương thích (VD file Word mở bằng Pages, file PDF mở bằng Xem trước) để xác nhận file còn đọc được.
4. Kiểm tra tài khoản đăng nhập trong app còn hiệu lực, không hết hạn dùng thử/bản quyền (app hết bản quyền thường chỉ cho xem, không cho sửa).
5. Nếu file nằm trên iCloud Drive/OneDrive: kiểm tra file đã tải về máy hoàn toàn chưa.
6. Nếu app liên tục treo dù đã cập nhật và thử file khác: hướng dẫn gỡ và cài lại ứng dụng, hoặc liên hệ hỗ trợ của Microsoft/Adobe.

**🚫 Tuyệt đối không được làm:** Không cam kết khôi phục được file bị hỏng dữ liệu; không tự ý xóa file của khách khi chưa xác nhận đã có bản sao lưu; không cài phần mềm bẻ khóa bản quyền.

**💬 Kịch bản tư vấn:** "Dạ mình thử mở file khác bằng app này xem có bị tương tự không nhé, nếu chỉ riêng file đó lỗi thì khả năng do file chứ không phải máy, còn nếu app cứ treo liên tục thì mình cập nhật hoặc cài lại ứng dụng, kiểm tra luôn bản quyền còn hạn không ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề phần mềm ứng dụng văn phòng bên thứ ba, không phải lỗi phần cứng Apple.

---

### Tin nhắn với máy Android báo lỗi hoặc không gửi được, dù đã bật RCS trong Cài đặt
- **ID:** lib-a209
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** RCS cần cả 2 máy có dữ liệu di động để xác thực lần đầu và nhà mạng/app phía Android phải hỗ trợ RCS Universal Profile; thiếu điều kiện thì tin nhắn rơi về SMS/MMS hoặc lỗi. Khác lib-a56 (iMessage giữa 2 máy Apple).
- **Từ khóa:** rcs không gửi được, tin nhắn android lỗi, rcs bị kẹt sms, nhắn tin iphone android không được

**🔍 Chẩn đoán:** RCS cần cả 2 máy có dữ liệu di động hoạt động (không chỉ Wi-Fi) để xác thực lần đầu, và nhà mạng phía Android phải hỗ trợ RCS Universal Profile; tin nhắn có thể tạm thời rơi về SMS/MMS khi mất điều kiện trên.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Ứng dụng > Tin nhắn > RCS Messaging, xác nhận đã bật.
2. Kiểm tra máy đang có dữ liệu di động hoạt động (không chỉ Wi-Fi) — RCS cần xác thực qua mạng di động.
3. Hỏi khách phía người nhận Android dùng app nhắn tin nào — cần app hỗ trợ RCS chuẩn (ví dụ Google Messages bản mới), app khác hoặc máy cũ có thể không hỗ trợ.
4. Nếu RCS đã bật nhưng vẫn gửi dạng SMS: tắt rồi bật lại RCS Messaging, khởi động lại máy.
5. Kiểm tra gói cước nhà mạng của khách có hỗ trợ RCS không (một số gói trả trước giới hạn tính năng).

**🚫 Tuyệt đối không được làm:** Không khẳng định RCS lỗi do máy khi chưa xác nhận app/nhà mạng bên Android có hỗ trợ; không tắt iMessage để "ép" dùng RCS.

**💬 Kịch bản tư vấn:** "Dạ RCS cần cả 2 máy có dữ liệu di động và bên Android phải dùng app hỗ trợ RCS chuẩn, như Google Messages mới nhất, mình kiểm tra lại các điều kiện này giúp em nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Cuộc gọi nhỡ không hiện Live Voicemail chép lời theo thời gian thực, hoặc tính năng không hoạt động
- **ID:** lib-a210
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Live Voicemail cần Hộp thư thoại trực quan từ nhà mạng hoạt động trước, không tương thích một số cuộc gọi quốc tế/VoIP, và chép lời chưa hỗ trợ đầy đủ mọi ngôn ngữ.
- **Từ khóa:** live voicemail không hoạt động, hộp thư thoại trực tiếp lỗi, không chép lời cuộc gọi nhỡ, live voicemail không hiện

**🔍 Chẩn đoán:** Live Voicemail cần bật Hộp thư thoại trực quan (Visual Voicemail) từ nhà mạng trước, không tương thích với cuộc gọi quốc tế/VoIP một số app thứ 3, và chép lời chưa hỗ trợ đầy đủ mọi ngôn ngữ.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Điện thoại > Live Voicemail, xác nhận đã bật.
2. Kiểm tra khách đã thiết lập Hộp thư thoại trực quan với nhà mạng chưa — Live Voicemail cần tính năng này hoạt động trước.
3. Live Voicemail có thể chưa hỗ trợ chép lời cho một số ngôn ngữ — hỏi khách người gọi nói tiếng gì.
4. Số bị khách chặn trước đó có thể không kích hoạt Live Voicemail — kiểm tra lại danh sách chặn trong Cài đặt > Điện thoại.
5. Khởi động lại máy nếu đã xác nhận đủ điều kiện trên mà vẫn không hiện bản chép lời.

**🚫 Tuyệt đối không được làm:** Không cam kết Live Voicemail chép đúng 100% nội dung (xử lý bằng AI, có thể sai sót với giọng không rõ); không tắt tính năng chặn cuộc gọi lạ của khách khi chưa xin phép.

**💬 Kịch bản tư vấn:** "Dạ Live Voicemail cần mình bật hộp thư thoại trực quan với nhà mạng trước đã, với tính năng chép lời đôi khi chưa hỗ trợ hết ngôn ngữ nên có thể chưa hiện chữ ngay, mình kiểm tra từng bước giúp em nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Đưa 2 iPhone gần nhau để chia sẻ số điện thoại/liên hệ (NameDrop) không hiện bảng chia sẻ
- **ID:** lib-a211
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** NameDrop cần cả 2 máy mở khóa, đặt sát đầu trên vào nhau, bật Bluetooth + Wi-Fi, và có thể bị tổ chức/trường học tắt qua MDM. Khác lib-a44 (AirDrop gửi file).
- **Từ khóa:** namedrop không hoạt động, chia sẻ số điện thoại 2 iphone, namedrop lỗi, đưa máy gần nhau chia sẻ liên hệ

**🔍 Chẩn đoán:** NameDrop cần cả 2 máy mở khóa, màn hình sáng, để thật gần (cạnh trên 2 máy chạm/gần nhau), bật Bluetooth + Wi-Fi, và có thể bị tổ chức/trường học tắt qua quản lý thiết bị (MDM).

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận cả 2 iPhone đã MỞ KHÓA (không chỉ sáng màn hình) và chạm/đưa thật gần đầu trên của 2 máy.
2. Kiểm tra Bluetooth, Wi-Fi đều bật trên cả 2 máy (vào Cài đặt > Tổng quát > AirDrop để chắc AirDrop không bị tắt hoàn toàn).
3. Giữ 2 máy gần nhau ổn định vài giây, không di chuyển liên tục, chờ bảng chia sẻ hiện lên.
4. Nếu 1 trong 2 máy thuộc diện quản lý bởi tổ chức/trường học (MDM): tính năng có thể bị quản trị viên tắt, không có cách bật lại tại cửa hàng.
5. Thử khởi động lại cả 2 máy nếu đã loại trừ các nguyên nhân trên.

**🚫 Tuyệt đối không được làm:** Không thao tác đổi cài đặt AirDrop/quyền riêng tư trên máy khách khi chưa xin phép; không khẳng định máy lỗi phần cứng khi chưa loại trừ hết nguyên nhân cài đặt.

**💬 Kịch bản tư vấn:** "Dạ mình mở khóa cả 2 máy rồi để đầu trên của 2 điện thoại chạm/gần sát nhau nhé, nhớ bật Bluetooth và Wi-Fi trên cả 2 máy nữa ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Tính năng Tìm chính xác (mũi tên + khoảng cách) trong Find My không hiện hoặc chỉ sai hướng
- **ID:** lib-a212
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Precision Finding cần cả 2 thiết bị có chip Ultra Wideband, bật Bluetooth + Dịch vụ định vị, và chỉ chính xác ở khoảng cách gần, ít vật cản. Khác lib-a45 (Find My không có vị trí).
- **Từ khóa:** precision finding không hoạt động, tìm chính xác lỗi, mũi tên tìm airtag không hiện, find my không chỉ hướng

**🔍 Chẩn đoán:** Precision Finding cần cả 2 thiết bị có chip Ultra Wideband (từ iPhone 11, TRỪ dòng SE và dòng "e" như iPhone 16e), cả 2 bật Bluetooth + Dịch vụ định vị, và không chính xác ngoài khoảng cách vài chục mét hoặc có vật cản kim loại dày.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận cả 2 máy đều có chip Ultra Wideband (iPhone 11 trở lên, trừ dòng SE và dòng "e") — máy không có chip này chỉ hiện khoảng cách gần đúng trên bản đồ, không có mũi tên chỉ hướng.
2. Kiểm tra Bluetooth và Dịch vụ định vị đều bật (Cài đặt > Quyền riêng tư & Bảo mật > Dịch vụ định vị > Tìm của tôi).
3. Đưa 2 máy lại gần hơn (dưới 9m) vì Precision Finding chỉ chính xác ở khoảng cách gần.
4. Tránh vật cản kim loại/tường dày giữa 2 máy — thử di chuyển sang khu vực mở hơn.
5. Với AirTag: kiểm tra pin còn tốt, đã ghép đôi đúng Apple ID của khách.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy lỗi phần cứng chip UWB khi chưa xác nhận đúng model có hỗ trợ; không dùng tính năng này để tìm người/thiết bị chưa được chủ sở hữu đồng ý chia sẻ vị trí.

**💬 Kịch bản tư vấn:** "Dạ mình kiểm tra cả 2 máy đều là đời có hỗ trợ tìm chính xác (từ iPhone 11, trừ dòng SE và dòng e) và bật đủ Bluetooth với Dịch vụ định vị nhé, tính năng này cũng chỉ chính xác khi 2 máy ở gần nhau thôi ạ." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu đã xác nhận đúng model có chip UWB, đủ điều kiện cài đặt mà vẫn không hoạt động → gửi TTBH kiểm tra. Nếu do máy không hỗ trợ chip này hoặc sai điều kiện cài đặt → KHÔNG gửi TTBH. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Nút Hành động (Action Button) không phản hồi hoặc tự đổi về chức năng khác sau khi khách đã tùy chỉnh
- **ID:** lib-a213
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Action Button có thể reset về mặc định sau cập nhật iOS lớn hoặc lỗi do Phím tắt gán vào bị hỏng; chỉ nghi phần cứng khi bấm không rung phản hồi. Khác lib-a142 (Camera Control bấm nhầm) và lib-a52 (nút nguồn/âm lượng kẹt).
- **Từ khóa:** action button không hoạt động, nút hành động mất tùy chỉnh, nút action tự đổi chức năng, action button lỗi phím tắt

**🔍 Chẩn đoán:** Khác mục "Camera Control bấm nhầm" (nút chụp ảnh riêng) — đây là nút Hành động ở cạnh trái máy. Action Button có thể reset về mặc định sau khi cập nhật iOS lớn, hoặc xung đột khi gán Phím tắt (Shortcut) bị lỗi logic.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Nút Hành động, kiểm tra chức năng đang gán có đúng như khách mong muốn không — gán lại nếu bị reset về mặc định.
2. Nếu gán Phím tắt: mở app Phím tắt kiểm tra shortcut đó còn chạy đúng không (test chạy thử ngay trong app), lỗi thường do shortcut hỏng, không phải nút vật lý.
3. Giữ nút Hành động vài giây xem máy có rung nhẹ phản hồi không — nếu không rung, kiểm tra nguyên nhân phần cứng.
4. Khởi động lại máy, kiểm tra lại sau khi cập nhật iOS (bản cập nhật lớn có thể reset cài đặt này).
5. Nếu nút không rung phản hồi hoặc bấm vật lý bị kẹt/lún: đây là dấu hiệu phần cứng.

**🚫 Tuyệt đối không được làm:** Không tháo nút Hành động hoặc can thiệp phần cứng tại cửa hàng; không tự ý xóa shortcut của khách khi chưa xác nhận khách đồng ý.

**💬 Kịch bản tư vấn:** "Dạ mình xem lại nút Hành động đang gán chức năng gì trong Cài đặt nhé, nếu có gán phím tắt riêng thì kiểm tra giúp em phím tắt đó có đang lỗi không, còn nếu bấm nút mà máy không rung phản hồi gì cả thì khả năng liên quan phần cứng ạ." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu nút không rung phản hồi khi bấm (nghi phần cứng) → gửi TTBH. Nếu chỉ là lỗi cài đặt/shortcut → KHÔNG gửi TTBH. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Tính năng tự hỏi tên người gọi lạ trước khi đổ chuông không hoạt động
- **ID:** lib-a214
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Live Call Screening cần chọn đúng chế độ trong Cài đặt Điện thoại, chỉ áp dụng với số KHÔNG có trong Danh bạ, và phụ thuộc ngôn ngữ/khu vực Siri – Apple Intelligence hỗ trợ.
- **Từ khóa:** call screening không hoạt động, chặn cuộc gọi lạ không được, màn hình chặn cuộc gọi lỗi, cuộc gọi không xác định spam

**🔍 Chẩn đoán:** Live Call Screening cần bật đúng mục trong Cài đặt Điện thoại, chỉ hoạt động với số KHÔNG có trong Danh bạ, và cần Siri + Apple Intelligence khả dụng theo ngôn ngữ/khu vực máy đang cài.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Điện thoại > Cuộc gọi không xác định & Spam, kiểm tra đã chọn đúng chế độ (Im lặng cuộc gọi không xác định / Cảnh báo cuộc gọi spam đã biết / Màn hình chặn cuộc gọi lạ).
2. Xác nhận ngôn ngữ Siri đang dùng có hỗ trợ tính năng này (một số ngôn ngữ/khu vực chưa hỗ trợ đầy đủ Apple Intelligence).
3. Tính năng chỉ áp dụng với số KHÔNG có trong Danh bạ — số đã lưu sẽ đổ chuông bình thường, giải thích rõ để khách không hiểu nhầm là lỗi.
4. Kiểm tra máy đã cập nhật iOS mới nhất — tính năng này liên tục được Apple điều chỉnh qua các bản cập nhật.
5. Khởi động lại máy nếu đã xác nhận đủ điều kiện mà vẫn không hoạt động.

**🚫 Tuyệt đối không được làm:** Không cam kết tính năng chặn được 100% cuộc gọi spam/lừa đảo; không tắt hoàn toàn chuông cuộc gọi của khách khi chưa giải thích rõ hậu quả.

**💬 Kịch bản tư vấn:** "Dạ tính năng này chỉ áp dụng cho số lạ chưa lưu trong danh bạ thôi ạ, mình vào đúng mục Cài đặt > Điện thoại > Cuộc gọi không xác định & Spam để chọn lại chế độ phù hợp nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khi thiết lập iPhone mới, chuyển eSIM từ máy cũ báo lỗi hoặc không hoàn tất
- **ID:** lib-a215
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Chuyển eSIM cần cả 2 máy cập nhật iOS, Wi-Fi ổn định, Bluetooth bật nếu chuyển qua Quick Start; một số nhà mạng tại Việt Nam yêu cầu chuyển qua app/tổng đài. Khác lib-a136 (đổi SIM vật lý sang eSIM cho iPhone Air).
- **Từ khóa:** chuyển esim lỗi, esim không chuyển được máy mới, thiết lập esim iphone mới, esim transfer failed

**🔍 Chẩn đoán:** Chuyển eSIM cần cả 2 máy cập nhật iOS mới, Wi-Fi ổn định, Bluetooth bật nếu chuyển qua Quick Start; một số nhà mạng tại Việt Nam yêu cầu chuyển qua app/tổng đài riêng thay vì chuyển tự động trên máy.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận cả 2 máy đã cập nhật iOS mới nhất trước khi chuyển.
2. Nếu chuyển qua Quick Start lúc thiết lập máy mới: giữ 2 máy gần nhau, Bluetooth + Wi-Fi bật liên tục, không khóa màn hình máy cũ giữa chừng.
3. Hỏi khách đang dùng nhà mạng nào — một số nhà mạng yêu cầu chuyển eSIM qua app riêng hoặc gọi tổng đài, không tự chuyển trực tiếp trên máy được.
4. Nếu báo lỗi giữa chừng: thử thêm eSIM bằng mã QR hoặc thủ công do nhà mạng cung cấp (Cài đặt > Di động), thay vì chuyển tự động.
5. Nhắc khách KHÔNG xóa eSIM máy cũ trước khi xác nhận máy mới đã nhận sóng thành công, tránh mất liên lạc cả 2 máy.

**🚫 Tuyệt đối không được làm:** Không tự ý xóa eSIM máy cũ khi máy mới chưa xác nhận có sóng; không thao tác trên app/tài khoản nhà mạng của khách khi chưa được yêu cầu.

**💬 Kịch bản tư vấn:** "Dạ mình để 2 máy cập nhật phần mềm mới nhất rồi để gần nhau trong lúc chuyển nhé, nếu vẫn lỗi thì có thể nhà mạng mình đang dùng cần chuyển qua app riêng hoặc gọi tổng đài, mình đừng xóa SIM máy cũ khi máy mới chưa có sóng ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Máy báo "Sạc đã tạm dừng do nhiệt độ" hoặc không sạc thêm khi đang sạc không dây MagSafe
- **ID:** lib-a216
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Cơ chế bảo vệ tự dừng sạc khi máy/sạc/môi trường quá nóng — thường do ốp dày/kim loại, vừa sạc không dây vừa dùng nặng; máy tự sạc lại khi nguội. Khác lib-a3 (hao pin, nóng máy nói chung) và lib-a51 (pin phồng).
- **Từ khóa:** sạc không dây bị nóng, magsafe dừng sạc, sạc đã tạm dừng do nhiệt độ, iphone nóng khi sạc không dây

**🔍 Chẩn đoán:** Đây là cơ chế bảo vệ chủ động của Apple (Thermally Limited Charging) khi máy/sạc hoặc môi trường quá nóng, khác với lỗi pin phồng/hỏng — máy tự sạc lại khi nhiệt độ giảm. (Khác với hiện tượng máy ấm khi dùng tác vụ nặng do chip xử lý mạnh: đây là tình huống tăng nhiệt cụ thể khi SẠC không dây, có cơ chế tự dừng sạc riêng.)

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách đây là cơ chế bảo vệ máy tự động khi quá nhiệt, không phải lỗi hỏng sạc hay hỏng pin.
2. Kiểm tra khách có đang dùng ốp lưng dày/kim loại/chứa thẻ từ khi sạc không dây — nguyên nhân phổ biến nhất, hướng dẫn gỡ ốp khi sạc.
3. Hỏi khách có đang dùng máy nặng (chơi game, gọi video, định vị GPS liên tục) trong lúc sạc không dây không — vừa dùng nặng vừa sạc không dây dễ nóng hơn sạc dây.
4. Kiểm tra môi trường xung quanh (trời nóng, để trong xe dưới nắng) — di chuyển máy đến nơi mát hơn.
5. Nếu máy nóng bất thường ngay cả khi không ốp, không dùng nặng, môi trường bình thường: cần kiểm tra thêm pin/bo mạch.

**🚫 Tuyệt đối không được làm:** Không tháo pin hoặc can thiệp phần cứng khi chưa xác định rõ nguyên nhân; không khẳng định máy hỏng pin ngay khi mới gặp hiện tượng nóng lúc sạc không dây lần đầu.

**💬 Kịch bản tư vấn:** "Dạ đây là máy tự bảo vệ khi nóng quá thôi ạ, không phải hỏng pin đâu, mình gỡ ốp lưng ra khi sạc không dây và tránh vừa sạc vừa chơi game/dùng nặng nhé, máy nguội lại sẽ tự sạc tiếp." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu máy nóng bất thường ngay cả khi đã loại trừ hết nguyên nhân thường gặp (ốp, dùng nặng, môi trường) → gửi TTBH kiểm tra pin/bo mạch. Nếu do nguyên nhân thường gặp → KHÔNG gửi TTBH. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Máy hiện cảnh báo pin xuống cấp đáng kể trong Cài đặt > Pin, dù % Dung lượng pin tối đa hiển thị vẫn còn khá cao
- **ID:** lib-a217
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Cảnh báo dựa trên tình trạng hóa học/chu kỳ sạc thực tế của pin (% Dung lượng tối đa chỉ là ước tính) — hao mòn tự nhiên, không phải máy sắp hỏng. Khác lib-a62 (cảnh báo linh kiện thay thế không xác minh) và lib-a3 (hao pin nói chung).
- **Từ khóa:** pin xuống cấp đáng kể, cảnh báo sức khỏe pin, tình trạng pin iphone, pin hao nhanh dù phần trăm cao

**🔍 Chẩn đoán:** Cảnh báo dựa trên chu kỳ sạc/tình trạng hoá học thực tế của pin (khác % Dung lượng tối đa chỉ là ước tính), khác với "pin ngày đầu" hao nhanh tạm thời của máy mới mua, và khác cảnh báo "Bộ phận không rõ nguồn gốc" (liên quan linh kiện đã từng thay thế, xem mục riêng).

**🛠️ Hướng dẫn xử lý:**
1. Phân biệt rõ với khách: đây là cảnh báo về TÌNH TRẠNG SỨC KHỎE pin hao mòn tự nhiên theo thời gian/chu kỳ sạc, khác với cảnh báo "Bộ phận không rõ nguồn gốc" (liên quan linh kiện thay thế) — hỏi đúng khách đang thấy thông báo nào.
2. Vào Cài đặt > Pin > Tình trạng pin, xem % Dung lượng pin tối đa và số chu kỳ sạc hiện tại.
3. Giải thích pin là linh kiện tiêu hao, cảnh báo này báo trước hiệu suất có thể giảm, không phải máy sắp hỏng ngay.
4. Hỏi khách gần đây có xả cạn pin về 0% nhiều lần, hoặc sạc trong môi trường quá nóng/lạnh thường xuyên không — nguyên nhân khiến pin xuống cấp nhanh hơn.
5. Nếu khách cảm thấy ảnh hưởng rõ đến trải nghiệm (sụt pin nhanh bất thường, tự tắt máy đột ngột): cân nhắc kiểm tra/thay pin tại TTBH.

**🚫 Tuyệt đối không được làm:** Không khẳng định chắc chắn máy sắp hỏng hoàn toàn chỉ vì thấy cảnh báo này; không tự ý đề xuất thay pin ngay khi khách chưa gặp ảnh hưởng thực tế rõ ràng.

**💬 Kịch bản tư vấn:** "Dạ đây là cảnh báo về sức khỏe pin theo thời gian dùng thôi ạ, pin là linh kiện tiêu hao nên sẽ có lúc xuống cấp, không phải máy hỏng ngay đâu, nếu mình thấy sụt pin nhanh hoặc tự tắt máy thì mình kiểm tra thay pin tại trung tâm bảo hành nhé." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu khách có ảnh hưởng thực tế rõ ràng đến trải nghiệm (sụt pin nhanh, tự tắt máy) → gửi TTBH kiểm tra/thay pin. Nếu chỉ là cảnh báo thông thường, không ảnh hưởng thực tế → KHÔNG gửi TTBH, chỉ giải thích. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Tính năng tạo Genmoji hoặc Image Playground (Apple Intelligence) báo lỗi, treo khi tạo, hoặc không có trên máy
- **ID:** lib-a218
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Cần máy thuộc dòng hỗ trợ Apple Intelligence, đã bật và tải xong mô hình xử lý trên máy, đủ dung lượng, ngôn ngữ/khu vực được hỗ trợ; một số mô tả nhạy cảm bị chặn theo chính sách.
- **Từ khóa:** genmoji không tạo được, image playground lỗi, apple intelligence không tạo ảnh, genmoji báo lỗi

**🔍 Chẩn đoán:** Cần máy thuộc dòng hỗ trợ Apple Intelligence (iPhone 15 Pro/Pro Max trở lên hoặc dòng mới hơn), đã bật Apple Intelligence trong Cài đặt, tải xong mô hình xử lý trên máy (cần Wi-Fi, có thể mất thời gian/dung lượng), và chỉ khả dụng ở một số ngôn ngữ/khu vực.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận máy khách có thuộc dòng hỗ trợ Apple Intelligence không — máy không hỗ trợ sẽ không có tính năng này, không phải lỗi.
2. Vào Cài đặt > Apple Intelligence & Siri, xác nhận đã bật và đã tải xong mô hình xử lý.
3. Kiểm tra ngôn ngữ Siri/hệ thống đang dùng có hỗ trợ Apple Intelligence đầy đủ chưa — một số ngôn ngữ/khu vực hỗ trợ sau, chưa đầy đủ ngay từ đầu.
4. Kiểm tra dung lượng lưu trữ còn trống đủ (mô hình AI cần vài GB để tải).
5. Thử tạo lại với mô tả đơn giản hơn nếu máy báo "không thể tạo hình ảnh với mô tả này" — một số từ khóa nhạy cảm bị chặn theo chính sách của Apple.

**🚫 Tuyệt đối không được làm:** Không hướng dẫn khách dùng mô tả/từ khóa nhằm lách bộ lọc nội dung của Apple Intelligence; không cam kết tính năng chắc chắn khả dụng khi máy khách không thuộc dòng hỗ trợ.

**💬 Kịch bản tư vấn:** "Dạ tính năng này cần máy mình thuộc dòng hỗ trợ Apple Intelligence và đã tải xong mô hình xử lý trong Cài đặt nhé, một số mô tả nhạy cảm hệ thống sẽ tự chặn không tạo được, đây là theo chính sách của Apple ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Đã cài Back Tap để mở chức năng nhanh bằng gõ mặt sau máy, nhưng máy không nhận cử chỉ
- **ID:** lib-a219
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Back Tap dùng cảm biến gia tốc nhận rung động gõ, dễ bị ốp lưng dày/đệm chống sốc, cách gõ sai lực/vị trí hoặc AssistiveTouch ảnh hưởng — hiếm khi do lỗi cảm biến.
- **Từ khóa:** back tap không hoạt động, gõ mặt sau iphone không nhận, chạm mặt sau lỗi, back tap không nhận cử chỉ

**🔍 Chẩn đoán:** Back Tap dùng cảm biến gia tốc nhận rung động gõ, dễ bị ảnh hưởng bởi ốp lưng dày/đệm chống sốc, cách gõ không đúng lực/vị trí, hoặc xung đột khi đang bật AssistiveTouch.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Trợ năng > Chạm > Chạm mặt sau, xác nhận đã gán đúng chức năng cho chạm 2 lần/3 lần.
2. Hướng dẫn khách gõ đúng cách: gõ nhẹ nhưng rõ vào giữa mặt sau máy (không phải cạnh/góc máy), tốc độ đều.
3. Nếu khách dùng ốp lưng dày, đệm chống sốc hoặc kickstand: thử gỡ ốp để test, vì ốp dày cản cảm biến nhận đúng rung động.
4. Kiểm tra AssistiveTouch có đang bật không — thử tắt để test lại Back Tap, vì 2 tính năng trợ năng có thể xung đột nhẹ.
5. Khởi động lại máy nếu đã xác nhận cài đặt đúng và cách gõ đúng mà vẫn không nhận.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy lỗi cảm biến gia tốc ngay khi mới gặp (thường do ốp lưng/cách gõ); không tháo máy kiểm tra cảm biến tại cửa hàng.

**💬 Kịch bản tư vấn:** "Dạ mình gõ nhẹ và rõ vào giữa mặt sau máy thử lại xem, nếu đang dùng ốp dày thì mình gỡ ốp ra test thử nhé, ốp dày nhiều khi cản máy nhận được rung động gõ ạ." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu đã thử đúng cách, gỡ ốp, kiểm tra cài đặt mà vẫn hoàn toàn không nhận → gửi TTBH kiểm tra cảm biến. Nếu do ốp/cách gõ → KHÔNG gửi TTBH. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Bật chế độ Tập trung (ví dụ Không làm phiền) trên iPhone nhưng iPad/Mac vẫn đổ chuông thông báo bình thường
- **ID:** lib-a220
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Đồng bộ Tập trung cần bật "Chia sẻ trên các thiết bị" trên TẤT CẢ máy và cùng 1 Apple ID; máy tắt mục này hoặc khác Apple ID sẽ tính riêng, không phải lỗi.
- **Từ khóa:** focus không đồng bộ, tập trung không giống nhau các máy, không làm phiền không đồng bộ ipad mac, share across devices focus

**🔍 Chẩn đoán:** Đồng bộ Focus giữa các thiết bị cần "Chia sẻ trên các thiết bị" bật trên TẤT CẢ máy, cùng đăng nhập 1 Apple ID; máy tắt riêng tính năng này sẽ tự tách cài đặt Tập trung.

**🛠️ Hướng dẫn xử lý:**
1. Vào Cài đặt > Tập trung trên từng máy, kiểm tra "Chia sẻ trên các thiết bị" có đang BẬT trên TẤT CẢ máy khách muốn đồng bộ không.
2. Xác nhận các máy đều đăng nhập cùng 1 Apple ID — nếu khác Apple ID, mỗi máy tính riêng, không phải lỗi.
3. Nếu khách chỉ muốn 1 vài máy KHÔNG đồng bộ theo (ví dụ Mac công ty không muốn ảnh hưởng theo iPhone cá nhân): hướng dẫn tắt riêng mục chia sẻ trên máy đó — đây là tùy chọn chủ động, không phải lỗi.
4. Kiểm tra các máy đều cập nhật hệ điều hành mới, vì tính năng này cần các máy cùng hỗ trợ phiên bản tương thích.
5. Thử tắt rồi bật lại chế độ Tập trung đang dùng để làm mới trạng thái đồng bộ.

**🚫 Tuyệt đối không được làm:** Không tự ý đổi Apple ID đăng nhập trên máy khách để "test" đồng bộ; không tắt tất cả thông báo của khách khi chưa xác nhận khách thực sự muốn vậy.

**💬 Kịch bản tư vấn:** "Dạ để đồng bộ Tập trung giữa các máy thì mình cần bật Chia sẻ trên các thiết bị ở TẤT CẢ máy và đăng nhập cùng 1 Apple ID nhé, nếu máy nào mình không muốn bị ảnh hưởng theo thì tắt riêng mục này ở máy đó thôi ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### App gọi xe/giao đồ ăn/theo dõi thể thao của bên thứ 3 không hiện trạng thái trên Dynamic Island
- **ID:** lib-a221
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Hoạt động trực tiếp (Live Activities) cần chính nhà phát triển app tích hợp và khách bật quyền cho đúng app — không phải mọi app đều hỗ trợ. Khác lib-a124 (Dynamic Island iPhone 18 Pro hiện nhiều hoạt động cùng lúc).
- **Từ khóa:** dynamic island không hiện app, live activities không hoạt động, hoạt động trực tiếp không hiện, dynamic island app bên thứ 3

**🔍 Chẩn đoán:** Hoạt động trực tiếp (Live Activities) trên Dynamic Island cần chính nhà phát triển app tích hợp tính năng này và khách bật quyền cho đúng app — không phải mọi app đều hỗ trợ.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận app khách đang dùng CÓ hỗ trợ Hoạt động trực tiếp không (xem mô tả app trên App Store hoặc hỏi app có từng hiện Dynamic Island trước không) — không phải app nào cũng có tính năng này.
2. Vào Cài đặt > Thông báo > chọn đúng app, kiểm tra mục "Hoạt động trực tiếp" đã bật.
3. Kiểm tra mục Hoạt động trực tiếp ở cấp hệ thống (Cài đặt > Tổng quát) không bị tắt.
4. Cập nhật app đó lên bản mới nhất trên App Store — tính năng này hay được nhà phát triển bổ sung/sửa qua các bản cập nhật.
5. Khởi động lại máy nếu đã xác nhận app hỗ trợ và đã bật đủ quyền mà vẫn không hiện.

**🚫 Tuyệt đối không được làm:** Không cam kết mọi app sẽ hiện được Dynamic Island nếu nhà phát triển chưa tích hợp tính năng; không can thiệp cài đặt hệ thống sâu để "ép" app hiện Live Activity.

**💬 Kịch bản tư vấn:** "Dạ tính năng này cần đúng app đó hỗ trợ Hoạt động trực tiếp và mình bật quyền cho app trong Cài đặt Thông báo nữa ạ, không phải app nào cũng có tính năng hiện lên Dynamic Island đâu nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách thả tim/thích vào tin nhắn gửi cho người dùng Android, bên Android nhận được dòng chữ "Đã thích tin..." thay vì hình trái tim
- **ID:** lib-a222
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Tapback qua RCS chỉ hiện đúng biểu tượng khi cả 2 bên dùng app nhắn tin hỗ trợ RCS bản mới; bên Android dùng app cũ hoặc rớt về SMS/MMS thì hiện thành chữ — không phải lỗi iPhone. Khác lib-a209 (RCS không gửi/nhận được).
- **Từ khóa:** tapback hiện chữ lạ, thả tim tin nhắn thành chữ, đã thích tin nhắn android, hiệu ứng tin nhắn rcs android

**🔍 Chẩn đoán:** Khác mục "RCS không gửi/nhận được" (đó là tin nhắn không gửi được, đây là tin nhắn đã gửi/nhận bình thường nhưng hiệu ứng hiển thị sai). Tapback qua RCS chỉ hiện đúng biểu tượng khi CẢ 2 bên dùng app nhắn tin đã hỗ trợ RCS bản mới; nếu bên Android dùng app cũ/khác hoặc rớt về SMS/MMS, Tapback sẽ hiện thành dòng chữ.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận cả 2 bên đang nhắn qua RCS (không phải SMS/MMS) — kiểm tra màu bong bóng tin nhắn hoặc icon RCS.
2. Hỏi khách bên Android dùng app nhắn tin gì — khuyên bên đó cập nhật app nhắn tin lên bản mới nhất.
3. Giải thích đây là do bên nhận chưa hỗ trợ hiển thị hiệu ứng theo chuẩn RCS mới, không phải lỗi từ phía iPhone của khách.
4. Nếu dòng chữ gây khó hiểu/phiền cho khách: gợi ý tạm trả lời bằng emoji trong tin nhắn thường thay vì Tapback khi nhắn với Android.
5. Không có cách chỉnh trên iPhone để ép hiện đúng icon nếu bên nhận chưa cập nhật — đây là giới hạn tương thích giữa 2 nền tảng/phiên bản app.

**🚫 Tuyệt đối không được làm:** Không khẳng định đây là lỗi của iPhone khách khi nguyên nhân thực tế nằm ở app/phiên bản phía người nhận Android; không hướng dẫn khách gỡ cài đặt iMessage để "sửa" lỗi này.

**💬 Kịch bản tư vấn:** "Dạ đây không phải lỗi máy mình đâu ạ, do bên nhận dùng Android chưa cập nhật app nhắn tin lên bản mới nhất nên chưa hiện đúng được biểu tượng, mình có thể nhắn trực tiếp bằng icon thay vì thả Tapback khi nhắn với máy Android nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Máy báo hết dung lượng lưu trữ rất nhanh khi chụp ảnh ProRAW hoặc quay video ProRes, dù vừa xóa bớt ảnh cũ
- **ID:** lib-a223
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** File ProRAW/ProRes nặng hơn rất nhiều so với ảnh/video thường và khách thường vô tình bật mặc định trong Cài đặt Camera — không phải lỗi máy. Khác lib-a14 (đầy bộ nhớ do cache/tin nhắn/ảnh chưa đồng bộ).
- **Từ khóa:** proraw đầy dung lượng, prores quay video nặng, chụp ảnh raw hết dung lượng nhanh, định dạng camera chiếm nhiều bộ nhớ

**🔍 Chẩn đoán:** File ProRAW/ProRes nặng hơn rất nhiều so với ảnh/video thường (có thể 25-100MB/ảnh ProRAW, hàng GB/phút với ProRes); khách thường không nhận ra đã vô tình bật các chế độ này trong Cài đặt Camera.

**🛠️ Hướng dẫn xử lý:**
1. Kiểm tra Cài đặt > Camera > Định dạng, xem khách có đang bật ProRAW/ProRes mặc định không — nếu không chủ ý dùng thường xuyên, hướng dẫn tắt để chụp/quay định dạng thường (HEIF/HEVC) nhẹ hơn.
2. Giải thích rõ: 1 ảnh ProRAW có thể nặng gấp 10-20 lần ảnh thường, 1 phút video ProRes có thể nặng vài GB — đặc tính định dạng chuyên nghiệp, không phải lỗi máy.
3. Nếu khách cần dùng cho công việc: khuyên chụp/quay xong chuyển ngay sang máy tính/ổ cứng ngoài hoặc iCloud, không lưu lâu trên máy.
4. Hướng dẫn kiểm tra Cài đặt > Cài đặt chung > Dung lượng máy/iCloud, xem đúng phần Ảnh/Video đang chiếm bao nhiêu.
5. Nếu khách chỉ cần chất lượng ảnh cao mà không cần chỉnh sâu: gợi ý dùng HEIF thường (vẫn chất lượng tốt) thay vì ProRAW để tiết kiệm dung lượng.

**🚫 Tuyệt đối không được làm:** Không tự ý xóa ảnh/video ProRAW/ProRes của khách khi chưa xác nhận đã sao lưu; không khẳng định máy lỗi dung lượng khi nguyên nhân là do định dạng chụp đang bật.

**💬 Kịch bản tư vấn:** "Dạ định dạng ProRAW với ProRes này file sẽ nặng hơn ảnh thường rất nhiều ạ, không phải máy lỗi đâu, nếu mình không cần chỉnh sâu thì tắt bớt trong Cài đặt Camera để file nhẹ lại, còn cần dùng thì nên chuyển ra máy tính hoặc iCloud ngay sau khi chụp nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Hỏi Siri câu phức tạp, Siri trả lời chậm, treo khi đang nghĩ, hoặc trả lời không liên quan câu hỏi
- **ID:** lib-a224
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Câu hỏi vượt khả năng Siri được chuyển sang ChatGPT (nếu khách đã bật tích hợp), cần internet ổn định và có bước xin xác nhận; câu trả lời AI có thể chưa chính xác — không phải lỗi phần cứng.
- **Từ khóa:** siri chatgpt chậm, siri trả lời sai, tích hợp chatgpt siri lỗi, apple intelligence siri treo

**🔍 Chẩn đoán:** Khi câu hỏi vượt khả năng Siri thông thường, máy có tùy chọn chuyển sang ChatGPT (cần khách đã bật tích hợp) — bước này cần internet ổn định để gửi câu hỏi ra ngoài xử lý, khác hoàn toàn với Siri xử lý cục bộ trên máy.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách có bật Tích hợp ChatGPT trong Cài đặt > Apple Intelligence & Siri không — nếu chưa bật, Siri sẽ không chuyển câu hỏi phức tạp ra ngoài mà chỉ báo "không hiểu".
2. Nếu đã bật: kiểm tra máy có đang kết nối Wi-Fi/dữ liệu di động ổn định không — xử lý qua ChatGPT cần gửi dữ liệu ra ngoài, mạng yếu làm Siri trả lời chậm hoặc treo.
3. Giải thích: mỗi lần Siri cần xin xác nhận trước khi gửi câu hỏi cho ChatGPT xử lý (có thông báo hỏi đồng ý) — đây là cơ chế bảo vệ quyền riêng tư của Apple, không phải máy treo.
4. Nếu câu trả lời sai/không liên quan: đây là hạn chế chung của công nghệ AI tạo sinh, không phải lỗi phần cứng — hướng dẫn khách hỏi lại rõ ràng hơn hoặc thử lại.
5. Kiểm tra ngôn ngữ Siri đang dùng có hỗ trợ đầy đủ Apple Intelligence không, vì một số ngôn ngữ chỉ hỗ trợ Siri cơ bản, chưa hỗ trợ chuyển qua ChatGPT.

**🚫 Tuyệt đối không được làm:** Không khẳng định Siri/ChatGPT luôn trả lời đúng 100%; không tự ý bật tích hợp ChatGPT trên máy khách khi chưa hỏi ý kiến khách trước (liên quan đến việc gửi dữ liệu ra bên thứ 3).

**💬 Kịch bản tư vấn:** "Dạ câu hỏi khó Siri sẽ hỏi mình có đồng ý chuyển qua ChatGPT xử lý không, lúc đó cần mạng ổn định nên có thể hơi chậm hơn bình thường ạ, với công nghệ AI thì đôi khi câu trả lời cũng chưa chính xác hoàn toàn, mình hỏi lại rõ hơn thử xem nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách hỏi có thể "nâng RAM" cho Mac Studio/Mac mini sau khi mua không, hoặc máy chạy chậm/đứng khi mở nhiều app nặng dù đã chọn cấu hình bộ nhớ cao lúc mua.
- **ID:** lib-a225
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Bộ nhớ hợp nhất (Unified Memory) trên Mac Apple Silicon nằm liền trên chip từ nhà máy, không có khe RAM rời — dung lượng chọn lúc mua là cố định, không có dịch vụ nâng cấp sau bán hàng.
- **Từ khóa:** nâng ram mac studio, nâng cấp bộ nhớ mac mini, unified memory là gì, mac chạy chậm đầy ram

**🔍 Chẩn đoán:** Bộ nhớ hợp nhất (Unified Memory) trên toàn bộ dòng Mac dùng chip Apple Silicon (M-series) được hàn liền trực tiếp trên chip ngay từ nhà máy — không có khe RAM rời để tự nâng cấp hoặc thay thế sau này, khác hẳn RAM rời có thể cắm thêm trên PC Windows truyền thống. Cấu hình dung lượng bộ nhớ chọn lúc mua là CỐ ĐỊNH suốt đời sử dụng máy, không có dịch vụ nâng cấp bộ nhớ sau bán hàng.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ với khách trước khi chốt mua: bộ nhớ hợp nhất không nâng cấp được sau này, cần chọn đúng dung lượng dự tính dùng lâu dài ngay từ đầu (đặc biệt với máy dựng phim/AI/máy chủ dùng Mac Studio M5 Ultra).
2. Nếu khách đã mua và thấy máy chậm: kiểm tra cùng khách qua Activity Monitor (Màn hình Hoạt động) xem bộ nhớ có đang bị dùng gần hết (Memory Pressure màu vàng/đỏ) không.
3. Nếu bộ nhớ đang quá tải: hướng dẫn khách đóng bớt app/tab không dùng, hoặc đây là giới hạn thật của cấu hình đã chọn — không phải lỗi máy.
4. Với khách cần xử lý dữ liệu lớn (dựng phim 8K, AI/Machine Learning): tư vấn nâng cấp sang máy có cấu hình bộ nhớ cao hơn ngay từ đầu, vì không thể bổ sung sau.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn hoặc gợi ý có cách "mở máy nâng RAM" cho Mac Apple Silicon dưới bất kỳ hình thức nào — không có linh kiện RAM rời để thay.

**💬 Kịch bản tư vấn:** "Dạ bộ nhớ trên các Mac chip Apple Silicon được hàn liền trên chip từ nhà máy, không nâng cấp thêm được sau khi mua đâu ạ, nên mình cần chọn đúng dung lượng dự tính dùng lâu dài ngay từ đầu nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm thiết kế của chip, không phải lỗi phần cứng.

---

### Sau khi cập nhật lên macOS 27, khách phàn nàn menu/thanh công cụ/cửa sổ "trong suốt quá", chữ và icon khó nhìn trên nền sáng hoặc nền tối.
- **ID:** lib-a226
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Giao diện Liquid Glass có hiệu ứng trong suốt/phản chiếu mạnh — là thay đổi chủ đích, không phải lỗi hiển thị; giảm được bằng Giảm trong suốt và Tăng độ tương phản trong Trợ năng.
- **Từ khóa:** macos 27 trong suốt khó đọc, liquid glass khó nhìn, giao diện macos mới chói mắt, giảm trong suốt mac

**🔍 Chẩn đoán:** macOS 27 "Golden Gate" đổi toàn bộ giao diện sang phong cách "Liquid Glass" — các thanh menu, Dock, cửa sổ có hiệu ứng trong suốt/phản chiếu ánh sáng mạnh hơn các phiên bản macOS trước, khiến một số khách (đặc biệt lớn tuổi hoặc dùng màn hình độ sáng cao) thấy khó đọc chữ.

**🛠️ Hướng dẫn xử lý:**
1. Trấn an khách: đây là thay đổi giao diện chủ đích của Apple, không phải lỗi hiển thị, và có thể điều chỉnh giảm hiệu ứng được.
2. Vào Cài đặt > Trợ năng (Accessibility) > Màn hình (Display), bật "Giảm trong suốt" (Reduce Transparency).
3. Cùng mục này, bật thêm "Tăng độ tương phản" (Increase Contrast) nếu khách vẫn thấy khó đọc chữ sau bước 2.
4. Nếu khách muốn giữ hiệu ứng Liquid Glass nhưng chỉ giảm độ chói: gợi ý thử đổi giao diện Sáng/Tối (Light/Dark) ở mục Màn hình để xem bản nào khách thấy dễ nhìn hơn.

**🚫 Tuyệt đối không được làm:** Không tư vấn khách hạ cấp (downgrade) về lại macOS cũ chỉ vì không thích giao diện mới — việc hạ cấp cần xóa trắng máy, mất toàn bộ dữ liệu nếu chưa backup đúng cách (xem mục riêng về downgrade).

**💬 Kịch bản tư vấn:** "Dạ đây là giao diện kính trong suốt mới của macOS 27 thôi ạ, không phải lỗi màn hình đâu, mình vào Trợ năng > Màn hình bật Giảm trong suốt và Tăng độ tương phản là chữ sẽ rõ hơn nhiều ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách thấy dung lượng trống trên Mac giảm rõ rệt (có thể 20-30GB) ngay sau khi cập nhật lên macOS 27, dù không cài thêm gì.
- **ID:** lib-a227
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Apple Intelligence tải mô hình AI xử lý trên máy và hệ thống tạm giữ dữ liệu cập nhật — không phải lỗi hay virus. Khác lib-a73 (đĩa khởi động gần đầy do cache/dữ liệu "Khác").
- **Từ khóa:** macos 27 mất dung lượng, cập nhật macos đầy ổ cứng, apple intelligence chiếm dung lượng, ổ cứng mac đầy sau update

**🔍 Chẩn đoán:** Các tính năng Apple Intelligence trong macOS 27 tải về và lưu các mô hình AI xử lý trên máy (on-device model), có thể chiếm khoảng 20-30GB dung lượng tùy theo tính năng bật; một phần dung lượng khác là bản cập nhật cũ tạm giữ lại để phòng trường hợp cần khôi phục.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách đây là dung lượng Apple Intelligence + dữ liệu cập nhật hệ thống, không phải lỗi hay virus chiếm dụng.
2. Vào Cài đặt > Tổng quát > Dung lượng lưu trữ (Storage), xem cùng khách các mục đang chiếm dung lượng.
3. Nếu khách không cần dùng Apple Intelligence: hướng dẫn vào Cài đặt > Apple Intelligence & Siri, tắt các tính năng không cần để giải phóng phần dung lượng mô hình AI đã tải.
4. Chờ khoảng 24-48 giờ sau cập nhật — hệ thống thường tự xóa file tạm của quá trình cập nhật, dung lượng trống sẽ tăng lại phần nào.
5. Nếu khách cần thêm dung lượng ngay: hướng dẫn xóa bớt file lớn không cần thiết hoặc chuyển dữ liệu lên iCloud Drive/ổ cứng ngoài.

**🚫 Tuyệt đối không được làm:** Không tự ý xóa file hệ thống hoặc chạy phần mềm "dọn rác" của bên thứ ba khi chưa rõ nguồn gốc — có thể xóa nhầm dữ liệu cần cho Apple Intelligence hoạt động đúng.

**💬 Kịch bản tư vấn:** "Dạ phần dung lượng mất đó là do các tính năng AI của macOS 27 tải mô hình xử lý về máy thôi ạ, không phải lỗi đâu, nếu mình không cần dùng AI thì có thể tắt trong Cài đặt để lấy lại dung lượng nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### MacBook đang dùng bình thường, sau khi CẬP NHẬT lên macOS 27 thì pin tụt nhanh hơn, quạt chạy ồn hơn trong vài ngày đầu.
- **ID:** lib-a228
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Sau bản cập nhật lớn, hệ thống chạy ngầm đánh chỉ mục Spotlight, tối ưu Ảnh, tải mô hình Apple Intelligence nên hao pin/quạt nhiều hơn trong 24-48 giờ đầu. Khác lib-a135 (máy MỚI MUA hao pin ngày đầu) và lib-a33 (pin hao nhanh kéo dài).
- **Từ khóa:** macos 27 hao pin, cập nhật macos quạt kêu to, macbook nóng sau update, pin tụt nhanh sau cập nhật macos

**🔍 Chẩn đoán:** Khác với lib-a135 (máy MỚI MUA lần đầu hao pin ngày đầu do Spotlight index lần đầu tiên) — đây là trường hợp máy ĐANG DÙNG bình thường, hao pin SAU KHI CẬP NHẬT hệ điều hành lên macOS 27. Sau một bản cập nhật lớn, hệ thống chạy ngầm nhiều tiến trình: đánh chỉ mục lại Spotlight, tối ưu hóa ảnh/Photos, tải mô hình Apple Intelligence — khiến CPU hoạt động nhiều hơn bình thường trong 24-48 giờ đầu.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích với khách đây là hiện tượng tạm thời, thường tự hết sau 1-2 ngày khi các tiến trình nền hoàn tất.
2. Khuyên khách để máy cắm sạc, mở máy (không gập nắp/ngủ) trong vài giờ để các tiến trình nền chạy xong nhanh hơn.
3. Nếu quá 48 giờ vẫn còn hao pin nhanh/quạt ồn: mở Màn hình Hoạt động (Activity Monitor), kiểm tra cùng khách tiến trình nào đang chiếm CPU cao nhất.
4. Cập nhật thêm các app đang dùng lên bản mới nhất (app cũ chưa tương thích macOS 27 dễ gây hao pin/treo).

**🚫 Tuyệt đối không được làm:** Không vội kết luận máy lỗi pin/quạt và chuyển TTBH ngay trong 1-2 ngày đầu sau cập nhật — cần đợi hệ thống ổn định lại trước.

**💬 Kịch bản tư vấn:** "Dạ mới cập nhật macOS 27 thì máy chạy ngầm nhiều việc nên hao pin/quạt kêu hơn bình thường vài ngày đầu ạ, mình cứ cắm sạc để máy chạy thông thoáng, sau 1-2 ngày sẽ ổn lại nhé." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH trong 48 giờ đầu sau cập nhật. Nếu sau đó vẫn hao pin bất thường kéo dài → cân nhắc kiểm tra Battery Health, có thể gửi TTBH nếu nghi pin chai thật. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Mac đang dùng bình thường với màn hình ngoài, sau khi cập nhật macOS 27 thì màn hình ngoài không được nhận diện, hiện sai độ phân giải, hoặc bị chớp/nhòe.
- **ID:** lib-a229
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Màn hình/dock/hub đời cũ hoặc chưa cập nhật firmware cần thời gian để tương thích lại với bản macOS mới — thường không phải lỗi cổng xuất hình trên Mac. Khác lib-a49 (Mac không nhận màn hình ngoài nói chung).
- **Từ khóa:** màn hình ngoài không lên sau update macos, mac không nhận màn hình sau cập nhật, màn hình chớp sau macos 27, lỗi độ phân giải mac

**🔍 Chẩn đoán:** Một số driver hiển thị cần thời gian để tương thích lại với bản macOS mới; lỗi thường gặp ở màn hình/dock/hub đời cũ hoặc chưa cập nhật firmware, không phải lỗi cổng xuất hình trên Mac.

**🛠️ Hướng dẫn xử lý:**
1. Rút và cắm lại cáp/adapter kết nối màn hình, khởi động lại cả Mac và màn hình ngoài.
2. Nếu đang qua dock/hub: thử cắm trực tiếp cáp từ Mac vào màn hình (bỏ qua dock) để loại trừ nguyên nhân từ dock/hub.
3. Kiểm tra và cập nhật firmware của màn hình/dock nếu nhà sản xuất có bản mới.
4. Vào Cài đặt > Màn hình (Displays), kiểm tra lại đúng độ phân giải và tần số quét, thử sắp xếp lại vị trí màn hình nếu đang dùng nhiều màn hình.
5. Thử đổi sang cổng Thunderbolt/USB-C khác trên Mac nếu máy có nhiều cổng.

**🚫 Tuyệt đối không được làm:** Không kết luận lỗi cổng xuất hình của Mac khi chưa thử đổi cáp/cổng khác và chưa loại trừ màn hình/dock của khách là nguyên nhân.

**💬 Kịch bản tư vấn:** "Dạ mình thử rút cắm lại cáp, bỏ qua dock cắm trực tiếp vào màn hình, với cập nhật firmware màn hình xem đã hết lỗi chưa nhé, nhiều khi do màn hình/dock chưa tương thích bản macOS mới thôi ạ." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu đã loại trừ hết nguyên nhân từ cáp/màn hình/dock mà cổng Thunderbolt/USB-C trên Mac vẫn không xuất hình được bất kỳ màn hình nào → gửi TTBH kiểm tra cổng. Nếu chỉ lỗi với 1 màn hình/dock cụ thể → KHÔNG gửi TTBH. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Sau khi lên macOS 27, một số app cụ thể (VPN, phần mềm bảo mật/diệt virus, máy ảo hóa, phần mềm dựng phim/thiết kế chuyên dụng) bị crash khi mở hoặc không mở được nữa.
- **ID:** lib-a230
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** App truy cập sâu vào hệ thống (VPN, bảo mật, ảo hóa, driver) cần nhà phát triển cập nhật riêng để tương thích macOS mới; chỉ 1-2 app lỗi thì nguyên nhân ở app. Khác lib-a77 (app treo "Không phản hồi" nói chung) và lib-a208 (Office/Adobe không mở được file).
- **Từ khóa:** app crash sau macos 27, phần mềm không mở được sau update mac, vpn lỗi macos 27, ứng dụng không tương thích macos mới

**🔍 Chẩn đoán:** Các app truy cập sâu vào hệ thống (VPN, bảo mật, ảo hóa, driver phần cứng) thường cần nhà phát triển cập nhật riêng để tương thích với bản macOS mới; nếu chỉ 1-2 app cụ thể lỗi còn lại vẫn chạy bình thường, nguyên nhân nằm ở app đó chứ không phải hệ điều hành hay máy.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận với khách app nào bị lỗi cụ thể, kiểm tra App Store hoặc trang chủ nhà phát triển đã có bản cập nhật tương thích macOS 27 chưa.
2. Hướng dẫn khách cập nhật app lên bản mới nhất, sau đó khởi động lại máy.
3. Nếu chưa có bản cập nhật: gỡ và cài lại app, hoặc tạm chờ nhà phát triển phát hành bản vá (một số hãng lớn thường ra bản vá trong vài tuần sau khi Apple phát hành macOS mới).
4. Với app công ty/doanh nghiệp (VPN công ty, phần mềm quản lý nội bộ): hướng khách liên hệ bộ phận IT của công ty, vì bên ngoài không có quyền chỉnh sửa các app này.

**🚫 Tuyệt đối không được làm:** Không tư vấn khách hạ cấp (downgrade) macOS chỉ vì 1 app chưa tương thích — việc downgrade cần xóa trắng máy; không tự ý gỡ cài đặt lại phần mềm bảo mật/VPN của công ty khi chưa được phép.

**💬 Kịch bản tư vấn:** "Dạ app đó chắc chưa ra bản cập nhật tương thích macOS 27 thôi ạ, mình kiểm tra App Store xem có bản mới chưa, nếu chưa thì mình chờ nhà phát triển ra bản vá nhé, phần mềm khác trên máy vẫn chạy bình thường mà."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là vấn đề tương thích phần mềm bên thứ ba, không phải lỗi phần cứng/hệ điều hành của Apple.

---

### Khách muốn quay lại macOS cũ (Tahoe) sau khi đã cập nhật lên 27 vì không thích giao diện mới hoặc gặp lỗi, hoặc backup Time Machine làm trên macOS 27 không khôi phục được khi dùng lại máy chạy macOS cũ.
- **ID:** lib-a231
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Apple không hỗ trợ hạ cấp trực tiếp từ macOS 27 — muốn quay lại phải xóa trắng máy và cài lại bản cũ; backup Time Machine tạo trên macOS 27 không khôi phục được cho máy chạy bản cũ hơn. Khác lib-a74 (Time Machine sao lưu lỗi).
- **Từ khóa:** hạ cấp macos 27 về tahoe, downgrade macos, backup time machine không khôi phục được, quay lại macos cũ

**🔍 Chẩn đoán:** Apple không hỗ trợ hạ cấp trực tiếp từ macOS 27 về bản cũ hơn (Tahoe) — muốn quay lại bắt buộc phải XÓA TRẮNG máy và cài lại từ đầu bằng bộ cài macOS cũ (nếu còn tìm được), mất toàn bộ thiết lập hiện tại. Tương tự, bản sao lưu Time Machine được tạo khi máy đang chạy macOS 27 KHÔNG thể dùng để khôi phục cho một máy khác đang chạy macOS cũ hơn.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi rõ lý do khách muốn hạ cấp — nếu chỉ vì chưa quen giao diện mới, ưu tiên hướng dẫn các mục chỉnh giao diện (xem mục Liquid Glass ở trên) trước khi tính đến hạ cấp.
2. Nếu khách vẫn muốn hạ cấp: giải thích rõ quy trình bắt buộc xóa trắng máy, cần backup đầy đủ dữ liệu cần giữ trước (lưu ý: KHÔNG dùng bản backup Time Machine tạo trên macOS 27 để khôi phục trực tiếp dữ liệu Mac sang máy chạy bản cũ).
3. Với dữ liệu cần giữ (ảnh, file, ghi chú...): hướng dẫn khách sao lưu riêng các file quan trọng ra ổ cứng ngoài/iCloud trước khi xóa máy, không phụ thuộc hoàn toàn vào Time Machine trong trường hợp hạ cấp.
4. Nếu khách cần máy thứ 2 vẫn chạy macOS cũ để tương thích phần mềm công việc: tư vấn đây là lựa chọn hợp lý hơn thay vì hạ cấp máy đang dùng.

**🚫 Tuyệt đối không được làm:** Không thực hiện xóa máy để hạ cấp khi khách CHƯA xác nhận đã backup đầy đủ dữ liệu cần giữ; không cam kết chắc chắn tìm được bộ cài macOS cũ hợp lệ để hạ cấp. Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Kịch bản tư vấn:** "Dạ macOS không cho hạ cấp trực tiếp về bản cũ đâu ạ, muốn quay lại phải xóa trắng máy cài lại từ đầu, với lại backup Time Machine làm trên macOS 27 cũng không dùng khôi phục cho máy chạy bản cũ được, nên mình cân nhắc kỹ trước khi làm nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách hoặc nhân viên bấm Spotlight (Cmd+Space) thấy giao diện khác lạ so với trước, có thêm các nút thực hiện hành động trực tiếp (gửi email, tạo sự kiện, chạy phím tắt...) không chỉ để tìm file/app như trước.
- **ID:** lib-a232
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Spotlight trên macOS 27 có thêm Hành động (Actions) thực hiện trực tiếp như gửi email, tạo lịch, chạy Shortcuts — là tính năng mới, tìm kiếm file/app vẫn dùng bình thường.
- **Từ khóa:** spotlight macos 27 khác lạ, spotlight có hành động mới, spotlight actions là gì, giao diện spotlight thay đổi

**🔍 Chẩn đoán:** macOS 27 nâng cấp Spotlight thành công cụ thực hiện HÀNH ĐỘNG trực tiếp (Actions) chứ không chỉ tìm kiếm — có thể gửi email, tạo lịch, chạy Shortcuts, điều khiển vài cài đặt hệ thống ngay trong khung Spotlight mà không cần mở app riêng. Đây là tính năng mới, không phải lỗi hiển thị.

**🛠️ Hướng dẫn xử lý:**
1. Trấn an khách/đồng nghiệp đây là tính năng mới hữu ích, không phải lỗi.
2. Hướng dẫn thử gõ trực tiếp 1 yêu cầu vào Spotlight (ví dụ "gửi email cho...", "tạo sự kiện...") để thấy các nút hành động xuất hiện ngay trong kết quả.
3. Nếu khách không muốn dùng tính năng này và chỉ muốn tìm kiếm như cũ: vẫn gõ từ khóa tìm app/file bình thường, Spotlight vẫn hiển thị kết quả tìm kiếm thông thường song song với gợi ý hành động.
4. Giới thiệu thêm cho khách thích công nghệ: có thể tạo Shortcuts riêng và gọi trực tiếp qua Spotlight.

**🚫 Tuyệt đối không được làm:** Không tư vấn tắt hẳn Spotlight hoặc khôi phục giao diện cũ khi chưa có nhu cầu thật — Spotlight vẫn tìm kiếm bình thường song song tính năng mới.

**💬 Kịch bản tư vấn:** "Dạ Spotlight ở macOS 27 làm được nhiều việc hơn chứ không chỉ tìm kiếm thôi ạ, mình gõ thử 1 yêu cầu xem, nó sẽ gợi ý hành động làm luôn trong đó, còn tìm app/file như cũ vẫn dùng được bình thường nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### Khách hỏi về việc thay pin MacBook Pro M5 (14"), nghe nói Apple đã làm quy trình thay pin dễ hơn qua chương trình Tự sửa chữa (Self Service Repair).
- **ID:** lib-a233
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Pin thay thế mới của MacBook Pro 14" M5 lắp dạng 1 khối nên dễ hơn trước, nhưng vẫn cần dụng cụ chuyên dụng và quy trình an toàn pin Lithium — khuyến nghị thay tại ASP/TTBH, không tự làm tại shop.
- **Từ khóa:** thay pin macbook pro m5, self service repair macbook, pin macbook pro 14 inch m5, tự thay pin macbook được không

**🔍 Chẩn đoán:** Từ 16/12/2025, Apple phát hành bộ linh kiện thay pin mới cho MacBook Pro 14" chip M5 — pin mới lắp dạng 1 khối duy nhất (lột màng dán, đặt nguyên khối), không cần tháo rời từng cell như thiết kế cũ (iFixit từng đánh giá quy trình cũ là "một trong những ca sửa khó nhất"). Tuy đơn giản hơn so với trước, quy trình này vẫn YÊU CẦU dụng cụ chuyên dụng của chương trình Self Service Repair và kiến thức tháo máy đúng chuẩn — không phải thao tác tự làm tại nhà hay tại shop không có giấy phép ASP.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận đúng model khách hỏi: chương trình này hiện áp dụng cho MacBook Pro 14" chip M5 — không áp dụng cho các model Mac khác.
2. Giải thích với khách: dù pin mới dễ lắp hơn, việc thay pin đúng chuẩn vẫn cần mở đáy máy, dụng cụ chuyên dụng và tuân thủ quy trình an toàn pin Lithium — khuyến nghị thực hiện tại ASP/TTBH chính hãng để đảm bảo bảo hành các linh kiện khác không bị ảnh hưởng.
3. Nếu khách muốn tự mua linh kiện qua Self Service Repair Store của Apple: giải thích đây là lựa chọn của khách tự chịu trách nhiệm, cửa hàng không hỗ trợ thực hiện hộ và không chịu trách nhiệm nếu khách tự thao tác gây lỗi khác.
4. Hướng khách kiểm tra Battery Health (Dung lượng pin tối đa) trong Cài đặt trước khi quyết định có cần thay pin không.

**🚫 Tuyệt đối không được làm:** Không tự thực hiện thay pin tại cửa hàng nếu không phải ASP được Apple cấp phép; không tháo máy thử nghiệm bằng dụng cụ thông thường không đúng chuẩn Self Service Repair.

**💬 Kịch bản tư vấn:** "Dạ Apple có làm quy trình thay pin MacBook Pro M5 14 inch dễ hơn trước rồi ạ, nhưng vẫn cần dụng cụ chuyên dụng và tháo máy đúng chuẩn, nên em khuyên mình mang ra trung tâm bảo hành chính hãng để thay cho an toàn và không ảnh hưởng bảo hành các phần khác nhé." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Gửi TTBH nếu khách xác nhận cần thay pin thật (Battery Health xuống thấp) — đây là dịch vụ phần cứng cần thực hiện đúng chuẩn. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Khách mua máy mới có cổng Thunderbolt 5 nhưng tốc độ truyền dữ liệu/xuất hình không nhanh hơn rõ rệt so với máy cũ.
- **ID:** lib-a234
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Tốc độ Thunderbolt 5 chỉ đạt khi CẢ cáp và thiết bị ngoại vi đều đạt chuẩn Thunderbolt 5; dùng lại cáp/ổ/dock đời cũ thì tốc độ giảm về mức thiết bị yếu nhất. Khác lib-a152 (daisy-chain không tăng số màn hình).
- **Từ khóa:** thunderbolt 5 không nhanh hơn, cổng thunderbolt mac mới chậm, tốc độ thunderbolt 5 thực tế, cáp thunderbolt 5 là gì

**🔍 Chẩn đoán:** Khác với lib-a152 (nối chuỗi daisy-chain không tăng SỐ LƯỢNG màn hình) — đây là vấn đề về TỐC ĐỘ. Tốc độ Thunderbolt 5 (tối đa về lý thuyết cao hơn hẳn Thunderbolt 4) chỉ đạt được khi CẢ cáp và thiết bị ngoại vi (ổ cứng ngoài, dock, màn hình) đều hỗ trợ chuẩn Thunderbolt 5 — nếu dùng lại cáp/ổ cứng/dock đời cũ (Thunderbolt 3/4 hoặc USB-C thường), tốc độ sẽ tự động giảm về mức thiết bị yếu nhất trong chuỗi kết nối.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi khách đang dùng cáp và thiết bị ngoại vi đời nào — nếu là phụ kiện cũ mua từ trước, giải thích đây là nguyên nhân giới hạn tốc độ.
2. Kiểm tra cáp có đúng chuẩn Thunderbolt 5 không (cáp Thunderbolt thường có in logo hoặc mã chuẩn trên đầu cắm, không phải mọi cáp USB-C đều đạt chuẩn này).
3. Với ổ cứng/SSD ngoài: xác nhận bản thân ổ đó có hỗ trợ tốc độ đọc/ghi tương ứng chuẩn Thunderbolt 5 không — nhiều ổ cứng dù cắm cổng Thunderbolt 5 nhưng tốc độ phần cứng bên trong vẫn thấp hơn.
4. Gợi ý khách nếu muốn tận dụng đúng tốc độ tối đa, cần đầu tư đồng bộ cả cáp và thiết bị ngoại vi đạt chuẩn Thunderbolt 5.

**🚫 Tuyệt đối không được làm:** Không khẳng định máy lỗi cổng Thunderbolt khi chưa kiểm tra chuẩn của cáp/phụ kiện khách đang dùng.

**💬 Kịch bản tư vấn:** "Dạ cổng Thunderbolt 5 chỉ đạt tốc độ tối đa khi cả cáp và thiết bị ngoài cũng đạt chuẩn đó ạ, nếu mình dùng lại cáp hoặc ổ cứng đời cũ thì tốc độ sẽ giảm theo thiết bị yếu nhất trong chuỗi, không phải lỗi cổng trên máy đâu." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — nếu đã xác nhận cáp/phụ kiện đúng chuẩn Thunderbolt 5 mà tốc độ vẫn không đạt, mới cân nhắc gửi TTBH kiểm tra cổng. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Khách chọn màn hình tùy chọn nano-texture (chống chói) trên MacBook Pro/Studio Display, sau một thời gian dùng khăn lau thông thường hoặc dung dịch vệ sinh thì màn hình bị trầy/mờ vĩnh viễn.
- **ID:** lib-a235
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** Lớp xử lý bề mặt nano-texture nhạy hơn kính bóng thường, chỉ được lau bằng khăn chuyên dụng đi kèm; khăn/dung dịch thông thường có thể làm trầy hoặc mờ lớp này vĩnh viễn — hư hỏng do sử dụng.
- **Từ khóa:** màn hình nano texture bị trầy, lau màn hình macbook chống chói, nano texture là gì, màn hình mờ sau khi lau

**🔍 Chẩn đoán:** Màn hình nano-texture có lớp xử lý bề mặt đặc biệt giúp giảm chói/phản chiếu — lớp này NHẠY CẢM hơn hẳn màn hình kính bóng (glossy) thông thường, chỉ được lau bằng đúng khăn lau chuyên dụng khô, mềm, đi kèm máy; dùng khăn microfiber thông thường, giấy ăn, hoặc dung dịch vệ sinh (kể cả dung dịch vệ sinh màn hình thông thường) có thể làm trầy hoặc bong lớp xử lý này VĨNH VIỄN, không khôi phục được.

**🛠️ Hướng dẫn xử lý:**
1. Hỏi ngay khách đã dùng loại khăn/dung dịch gì để lau — xác định mức độ rủi ro trước khi tư vấn tiếp.
2. Nhắc khách TUYỆT ĐỐI chỉ dùng khăn lau chuyên dụng đi kèm máy (hoặc mua đúng loại khăn Apple bán riêng cho màn hình nano-texture) để lau, lau khô nhẹ tay, không chà mạnh.
3. Nếu màn hình dính vết bẩn khó lau: hướng dẫn hơi ẩm nhẹ bằng nước sạch trên khăn chuyên dụng (không dùng dung dịch hóa chất), lau nhẹ theo 1 chiều.
4. Nếu đã bị trầy/mờ do lau sai cách: giải thích đây là hư hỏng do sử dụng, không phải lỗi sản xuất, và lớp nano-texture không thể phục hồi lại như ban đầu — chỉ có thể thay nguyên cụm màn hình.

**🚫 Tuyệt đối không được làm:** Không dùng khăn microfiber thông thường, giấy ăn, cồn, hoặc bất kỳ dung dịch vệ sinh màn hình thông thường nào để lau màn hình nano-texture khi demo máy tại shop; không tự ý lau thử màn hình nano-texture của khách bằng khăn có sẵn tại quầy.

**💬 Kịch bản tư vấn:** "Dạ màn hình chống chói nano-texture này nhạy hơn màn hình bóng thường nhiều ạ, chỉ lau bằng đúng khăn chuyên dụng đi kèm máy thôi, dùng khăn hay dung dịch thường dễ làm trầy lớp chống chói, mà trầy rồi thì không khôi phục lại được đâu ạ." Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ.

**📦 Lưu ý TTBH:** Nếu màn hình đã bị trầy/mờ do lau sai cách → đây là lỗi do người dùng, thường KHÔNG được bảo hành miễn phí, cần báo khách rõ trước khi gửi TTBH định giá sửa/thay cụm màn hình. Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi shop mời khách đến nhận lại máy — quá hạn máy sẽ vào danh sách thanh lý.

---

### Khách hỏi có thể mang Mac ra ngoài nâng cấp/tăng dung lượng ổ cứng sau khi mua không, hoặc máy báo đầy dung lượng và khách muốn "thêm ổ cứng" như trên PC.
- **ID:** lib-a236
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** SSD trên các Mac Apple Silicon hiện tại được hàn trên bo mạch từ nhà máy (trừ Mac Pro dùng khay SSD riêng của Apple) — dung lượng chọn lúc mua là cố định, mở rộng bằng ổ cứng ngoài. Khác lib-a73 (đĩa khởi động gần đầy do cache).
- **Từ khóa:** nâng cấp ổ cứng mac, ssd hàn chết macbook, mac đầy dung lượng nâng cấp được không, thêm ổ cứng trong cho mac

**🔍 Chẩn đoán:** Trên toàn bộ dòng Mac dùng chip Apple Silicon hiện tại (MacBook Air/Pro, Mac mini, Mac Studio, iMac — trừ một số dòng Mac Pro dùng khay SSD module riêng của Apple), bộ nhớ lưu trữ (SSD) được hàn trực tiếp lên bo mạch chủ ngay từ nhà máy — không phải ổ SSD rời có thể tháo ra thay như trên nhiều PC Windows. Dung lượng chọn lúc mua là cố định, không có dịch vụ "gắn thêm ổ cứng trong" sau bán hàng.

**🛠️ Hướng dẫn xử lý:**
1. Giải thích rõ với khách trước khi chốt mua: dung lượng lưu trữ trong không nâng cấp được sau này (trừ dòng Mac Pro có khay SSD riêng — cần xác nhận đúng model), cần chọn dư dung lượng dự tính dùng lâu dài.
2. Với khách đã mua và bị đầy dung lượng: hướng dẫn kiểm tra Cài đặt > Dung lượng lưu trữ, dọn bớt file lớn, chuyển dữ liệu lên iCloud Drive hoặc ổ cứng ngoài.
3. Gợi ý dùng ổ cứng/SSD ngoài gắn qua cổng Thunderbolt/USB-C như giải pháp mở rộng dung lượng, thay vì tìm cách mở máy nâng cấp ổ trong.
4. Nếu khách đang có nhu cầu công việc cần dung lượng lớn: tư vấn chọn lại cấu hình dung lượng cao hơn ngay từ đầu khi mua máy mới.

**🚫 Tuyệt đối không được làm:** Không hứa hẹn hoặc gợi ý có dịch vụ mở máy thay/nâng cấp SSD hàn chết cho các dòng Mac không hỗ trợ — rủi ro hỏng máy và chắc chắn không còn bảo hành chính hãng.

**💬 Kịch bản tư vấn:** "Dạ ổ cứng trong các Mac chip Apple Silicon hiện tại được hàn liền trên bo mạch, không nâng cấp dung lượng sau khi mua được ạ, nên mình nên chọn dư dung lượng ngay từ đầu, còn nếu đã mua rồi thì mình dùng ổ cứng ngoài gắn thêm cho tiện nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là đặc điểm thiết kế, không phải lỗi phần cứng.

---

### Khách hỏi Mac mini chip M6 mới có gì khác biệt thực sự so với bản M5/M4 trước, có cần đổi ngay không.
- **ID:** lib-a237
- **Thiết bị:** Mac
- **Chẩn đoán ngắn:** M6 dùng tiến trình 2nm tối ưu hiệu năng/điện năng hơn, nhưng với tác vụ phổ thông khác biệt so với M5/M4 không rõ rệt — tư vấn theo nhu cầu thực tế, không cường điệu.
- **Từ khóa:** mac mini m6 khác gì m5, chip 2nm là gì, có nên lên mac mini m6, m6 so với m5 hiệu năng

**🔍 Chẩn đoán:** Chip M6 trên Mac mini là chip đầu tiên của Apple sản xuất trên tiến trình 2 nanomet (trước đó M4/M5 dùng tiến trình 3nm) — tiến trình nhỏ hơn giúp hiệu năng/điện năng tối ưu hơn, nhưng mức tăng hiệu năng thực tế trong sử dụng hàng ngày (lướt web, Office, chỉnh ảnh nhẹ) không chênh lệch rõ rệt như khi nâng cấp giữa các dòng M-series cách nhau nhiều thế hệ hơn (ví dụ M1 lên M4).

**🛠️ Hướng dẫn xử lý:**
1. Hỏi rõ nhu cầu sử dụng của khách trước khi tư vấn — nếu chỉ dùng tác vụ cơ bản, máy M4/M5 cũ (nếu còn bán) vẫn đáp ứng tốt, không cần thiết phải lên M6 ngay.
2. Với khách làm công việc nặng (dựng phim, render 3D, AI/machine learning): giải thích M6 tối ưu điện năng và hiệu năng Neural Engine tốt hơn, phù hợp nếu cần máy chạy liên tục hoặc xử lý khối lượng công việc lớn.
3. Nhấn mạnh với khách: nâng cấp chip không đi kèm nâng cấp bộ nhớ hợp nhất được sau này (xem mục Unified Memory ở trên) — cần chọn đúng cấu hình RAM/dung lượng ngay khi mua dù là chip M6 mới nhất.
4. Nếu khách so sánh để quyết định mua máy nào, tư vấn trung thực theo đúng nhu cầu, không cường điệu mức tăng hiệu năng thực tế trong tác vụ phổ thông.

**🚫 Tuyệt đối không được làm:** Không cường điệu hoặc so sánh thiếu căn cứ mức tăng hiệu năng giữa M6 và M5/M4 nhằm thúc đẩy khách mua máy mới hơn khi chưa phù hợp nhu cầu thực tế.

**💬 Kịch bản tư vấn:** "Dạ chip M6 dùng tiến trình sản xuất mới nhỏ hơn nên tối ưu điện năng/hiệu năng hơn ạ, nhưng nếu mình chỉ dùng tác vụ nhẹ nhàng hàng ngày thì sẽ không thấy khác biệt rõ rệt như đổi từ máy rất cũ đâu, mình cho em biết nhu cầu dùng để tư vấn đúng máy nhé."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH — đây là câu hỏi tư vấn sản phẩm, không phải lỗi.

---

### Quên mật mã Screen Time (Thời gian sử dụng), hoặc Giới hạn Nội dung & Quyền riêng tư chặn nhầm khiến không tải/xóa được app, hoặc báo cáo thời gian sử dụng không khớp giữa các máy của khách
- **ID:** lib-a238
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Mật mã Screen Time khác mật mã mở khóa máy và chỉ đặt lại được bằng đúng Apple ID dùng lúc thiết lập; Giới hạn Nội dung bật nhầm có thể chặn tải/xóa/mua app; số liệu chỉ khớp giữa các máy khi bật Share Across Devices và cùng 1 Apple ID. Khác lib-a93 (iPad không tải được app do dung lượng/mạng/thanh toán).
- **Từ khóa:** quên mật mã screen time, thời gian sử dụng bị khóa, giới hạn nội dung chặn app, báo cáo thời gian sử dụng không khớp

**🔍 Chẩn đoán:** Mật mã Screen Time KHÁC mật mã mở khóa máy — chỉ đặt lại được bằng đúng Apple ID đã dùng lúc thiết lập ban đầu. Giới hạn Nội dung & Quyền riêng tư có thể vô tình chặn tải/xóa/mua app nếu bật nhầm mục khi thiết lập. Báo cáo thời gian sử dụng chỉ đồng bộ giữa các máy khi bật "Share Across Devices" và cùng đăng nhập 1 Apple ID — tắt hoặc dùng Apple ID khác nhau thì mỗi máy tự tính riêng, không phải lỗi đo sai.

**🛠️ Hướng dẫn xử lý:**
1. Xác nhận rõ khách đang gặp trường hợp nào trong 3 tình huống sau, vì cách xử lý khác nhau hoàn toàn: (a) quên mật mã Screen Time, (b) bị chặn nhầm khi tải/xóa app, hay (c) số liệu thời gian sử dụng không khớp giữa các máy.
2. Quên mật mã Screen Time: vào Cài đặt > Screen Time > Thay đổi mật mã Screen Time > "Quên mật mã?", nhập đúng Apple ID và mật khẩu ĐÃ DÙNG lúc thiết lập mật mã này (không phải Apple ID bất kỳ) để đặt lại.
3. Bị chặn nhầm khi tải/xóa app: kiểm tra Cài đặt > Screen Time > Giới hạn Nội dung & Quyền riêng tư > Mua hàng trên iTunes & App Store, xem mục Cài đặt Ứng dụng/Xóa Ứng dụng/Mua hàng trong Ứng dụng đang để "Không cho phép" hay không, đổi lại nếu cần (cần đúng mật mã Screen Time để sửa).
4. Số liệu không khớp giữa các máy: kiểm tra cùng khách Cài đặt > Screen Time > có bật "Share Across Devices" không, và các máy có đang đăng nhập CÙNG 1 Apple ID không — nếu tắt hoặc khác Apple ID, mỗi máy tự tính riêng, đây không phải lỗi đo sai.
5. Nếu khách hoàn toàn không nhớ Apple ID đã dùng để đặt mật mã Screen Time: đây là giới hạn bảo mật của Apple, cửa hàng không có cách bỏ qua; hướng khách thử các Apple ID quen dùng hoặc liên hệ Apple Support.

**🚫 Tuyệt đối không được làm:** Không hướng dẫn xóa máy (Erase All Content) như cách "phá" mật mã Screen Time khi chưa xác nhận khách đồng ý mất hết dữ liệu; không tự ý tắt Giới hạn Nội dung & Quyền riêng tư của phụ huynh khi chưa xác nhận đúng là tài khoản phụ huynh yêu cầu.

**💬 Kịch bản tư vấn:** "Dạ mật mã Thời gian sử dụng khác mật mã mở khóa máy nha, mình vào đúng mục Cài đặt > Screen Time > Đổi mật mã > Quên mật mã, nhập đúng Apple ID lúc thiết lập để đặt lại nhé, còn số liệu thời gian sử dụng thì phải bật Share Across Devices và cùng 1 Apple ID mới khớp giữa các máy được ạ."

**📦 Lưu ý TTBH:** KHÔNG gửi TTBH.

---

### iCloud / Apple ID bị khóa đột ngột, khách tạo tài khoản mới rồi đăng nhập lại không được
- **ID:** lib-a239
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Máy vẫn đang đăng nhập tài khoản cũ đã bị khóa nên tài khoản mới không vào được; cần khôi phục tài khoản cũ, không tạo tài khoản mới thay thế.
- **Từ khóa:** icloud bị khóa, apple id bị khóa, tài khoản apple bị vô hiệu hóa, tạo tài khoản mới không đăng nhập được, tổng đài apple

**⏱️ Kiểm tra nhanh 30 giây:**
- Nhìn màn hình máy đang báo gì: "Khóa kích hoạt / Activation Lock", "Tài khoản bị khóa vì lý do bảo mật", hay chỉ sai mật khẩu?
- Hỏi khách: đây là máy của khách từ đầu hay mua lại / được cho? Apple ID đang khóa trên máy có phải của khách không?
- Hỏi khách có hóa đơn mua hàng của máy không.

Phân biệt 2 trường hợp, xử lý khác nhau:
| Màn hình báo | Bản chất |
|---|---|
| Khóa kích hoạt, yêu cầu Apple ID cũ | Máy gắn với tài khoản cũ, tài khoản mới không vào thay được |
| Tài khoản bị khóa / bị vô hiệu hóa | Chính tài khoản của khách bị Apple khóa bảo mật |

**🛠️ Các bước làm:**
Bước 1 — Nếu là Khóa kích hoạt bằng tài khoản cũ
1. Giải thích: máy vẫn gắn với Apple ID cũ, đăng nhập tài khoản mới bao nhiêu lần cũng không qua được bước này.
2. Nếu khách biết tài khoản cũ: khách tự nhập Apple ID và mật khẩu cũ trên máy. Shop không nhập thay, không giữ mật khẩu của khách.
3. Nếu khách quên mật khẩu cũ: khách tự làm trên điện thoại khác hoặc máy tính tại iforgot.apple.com, dùng số điện thoại / email tin cậy của chính tài khoản đó để đặt lại.
4. Nhập đúng tài khoản cũ xong máy mới cho thiết lập tiếp và đăng nhập tài khoản mới.
Bước 2 — Nếu tài khoản của khách bị khóa vì bảo mật
1. Khách tự vào iforgot.apple.com, nhập Apple ID của mình và làm theo hướng dẫn mở khóa / đặt lại mật khẩu.
2. Nếu Apple báo đang chờ khôi phục tài khoản: ghi lại thời gian Apple hẹn, báo khách chờ đúng hẹn. Thời gian chờ có thể là vài ngày, shop không rút ngắn được.
3. Trong lúc chờ, không xóa máy, không cố đăng nhập lặp lại nhiều lần vì sẽ kéo dài thời gian khóa.
Bước 3 — Nếu khách không còn truy cập được tài khoản cũ
1. Chuẩn bị hóa đơn mua hàng hợp lệ của đúng máy này (đúng số seri / IMEI).
2. Khách tự gọi Apple qua hotline 18001127 để yêu cầu hỗ trợ gỡ Khóa kích hoạt, làm theo hướng dẫn gửi hóa đơn của Apple.
3. Shop chỉ hướng dẫn và để khách tự làm việc với Apple, không gửi hóa đơn thay khách qua kênh khác.

**🔁 Nếu vẫn lỗi:**
1. Đặt lại mật khẩu thành công nhưng máy vẫn yêu cầu tài khoản khác: tài khoản đang khóa trên máy không phải tài khoản khách vừa đặt lại. Quay lại Bước 1, xác định đúng chủ tài khoản cũ.
2. Không có hóa đơn, không nhớ tài khoản cũ, không còn số điện thoại tin cậy: dừng ở đây, shop không có cách mở.

**📦 Dừng và gửi hãng:**
- Mọi trường hợp gỡ Khóa kích hoạt đều do Apple quyết định. Shop không gửi TTBH để "mở iCloud" — TTBH không làm việc này.
- Chỉ gửi TTBH khi máy có lỗi phần cứng riêng, không liên quan tới khóa tài khoản.

**🚫 Không được làm:**
- Không xóa máy với hy vọng xóa xong sẽ hết khóa — xóa xong máy vẫn yêu cầu tài khoản cũ.
- Không giới thiệu, không dùng dịch vụ mở khóa iCloud bên ngoài.
- Không hứa mở được trong ngày, không thu tiền mở khóa.
- Không yêu cầu khách đọc mật khẩu cho nhân viên nhập thay.

**💬 Câu nói với khách:** "Máy đang khóa bằng tài khoản cũ nên tài khoản mới không đăng nhập thay vào được ạ, đây là tính năng chống trộm của Apple. Chỉ chủ tài khoản cũ đăng nhập, hoặc chủ máy có hóa đơn gọi Apple qua 18001127 mới gỡ được. Bên em không mở khóa iCloud và cũng không có dịch vụ nào mở thay được, em hướng dẫn anh/chị tự làm các bước với Apple ạ."

---

### Cập nhật phần mềm iPhone báo lỗi, hoặc báo không đủ dung lượng để cập nhật
- **ID:** lib-a240
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Quy tắc F.Studio: để trống tối thiểu 30% dung lượng máy; dưới 25GB trống thường cập nhật không được.
- **Từ khóa:** cập nhật ios báo lỗi, không đủ dung lượng cập nhật, update ios không được, đầy bộ nhớ không cập nhật được, cập nhật qua finder

**⏱️ Kiểm tra nhanh 30 giây:**
1. Vào Cài đặt > Cài đặt chung > Dung lượng iPhone, xem còn trống bao nhiêu GB.
2. Vào Cài đặt > Cài đặt chung > Cập nhật phần mềm, xem máy có hỗ trợ bản iOS mới không và máy báo lỗi gì.
3. Kiểm tra pin còn trên 50% hoặc đã cắm sạc chưa, Wi-Fi có ổn định không.

Áp quy tắc nội bộ: luôn giữ tối thiểu 30% dung lượng trống. Dung lượng trống dưới 25GB thường cập nhật lỗi — gặp trường hợp này dọn dung lượng trước, đừng bấm cập nhật lại.

**🛠️ Các bước làm:**
Bước 1 — Sao lưu trước khi cập nhật
1. Vào Cài đặt > [Tên khách] > iCloud > Sao lưu iCloud, bấm Sao lưu bây giờ, chờ sao lưu xong và ghi lại giờ sao lưu.
2. Nếu iCloud không đủ dung lượng sao lưu, cắm máy vào máy tính và sao lưu bằng Finder / iTunes / Apple Devices.
3. Chưa sao lưu xong thì chưa cập nhật.
Bước 2 — Dọn dung lượng theo đúng thứ tự này
Làm trong Cài đặt > Cài đặt chung > Dung lượng iPhone, từ trên xuống:
1. Xem mục Đề xuất ở đầu màn hình, bật "Gỡ bỏ ứng dụng không dùng" nếu khách đồng ý — cách này xóa app nhưng giữ lại dữ liệu app.
2. Mở từng app chiếm dung lượng lớn nhất: với app nhắn tin / mạng xã hội, xóa bộ nhớ đệm và video đã tải trong chính app đó.
3. Mở Ảnh: xóa video dài và ảnh chụp liên tục thừa trong album Đã xóa gần đây (Ảnh > Album > Đã xóa gần đây > Xóa tất cả) — chỉ xóa khi khách đã xác nhận ảnh đã có trên iCloud / máy tính.
4. Với app ít dùng nhưng còn cần dữ liệu: bấm vào app > Gỡ bỏ ứng dụng. Không bấm Xóa ứng dụng khi khách chưa xác nhận mất dữ liệu cũng được.
5. Kiểm tra lại dung lượng trống sau mỗi nhóm, dừng dọn khi đã đạt tối thiểu 30% trống và trên 25GB trống nếu máy cho phép.
Bước 3 — Cập nhật lại đúng cách
1. Kết nối Wi-Fi ổn định của shop, cắm sạc.
2. Vào Cài đặt > Cài đặt chung > Cập nhật phần mềm > Tải về và Cài đặt.
3. Để máy yên trong lúc cập nhật, không dùng máy, không chuyển Wi-Fi.
Bước 4 — Nếu cập nhật trên máy vẫn lỗi, cập nhật qua máy tính
1. Cắm máy vào máy tính bằng cáp tốt, mở Finder (Mac) hoặc iTunes / Apple Devices (Windows).
2. Chọn iPhone > Kiểm tra bản cập nhật > Tải về và Cập nhật. Chọn Cập nhật, không chọn Khôi phục.
3. Nếu máy treo logo Apple: giữ tổ hợp phím ép khởi động lại theo đúng dòng máy, sau đó cắm máy tính và chọn Cập nhật lại.

**🔁 Nếu vẫn lỗi:**
1. Vẫn báo lỗi sau khi đã đủ dung lượng, Wi-Fi ổn định và cập nhật qua máy tính 1 lần: ghi lại nguyên văn mã lỗi / dòng báo lỗi trên màn hình, chụp ảnh màn hình lỗi.
2. Máy không hỗ trợ bản iOS mới: dừng ở bản iOS cao nhất máy hỗ trợ, giải thích cho khách, không tìm cách cài bản không hỗ trợ.

**📦 Dừng và gửi hãng:**
- Máy treo logo, tự khởi động lại liên tục, hoặc máy tính không nhận máy sau khi đã đổi cáp và đổi cổng: lập phiếu gửi TTBH kèm ảnh / mã lỗi đã ghi.
- Máy báo lỗi phần cứng trong lúc cập nhật qua máy tính: dừng cập nhật, gửi TTBH, không bấm Khôi phục.

**🚫 Không được làm:**
- Không bấm Khôi phục / Restore khi khách chưa sao lưu — khôi phục sẽ xóa máy.
- Không xóa ảnh, video, app của khách khi khách chưa đồng ý từng nhóm.
- Không cập nhật khi pin yếu và không cắm sạc, không cập nhật bằng 4G/5G chập chờn.
- Không hứa cập nhật xong dữ liệu vẫn nguyên vẹn 100% khi chưa sao lưu.
- Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Câu nói với khách:** "Máy báo lỗi chủ yếu do dung lượng trống còn ít ạ, dưới 25GB là hay lỗi cập nhật. Em sao lưu cho anh/chị trước, rồi dọn dung lượng tới mức an toàn mới cập nhật, để tránh mất dữ liệu. Em sẽ hỏi ý anh/chị trước khi xóa bất cứ mục nào."

---

### Chuyển dữ liệu / Quick Start bị nhảy về màn hình đầu, kẹt màn hình, hoặc khôi phục bản sao lưu báo lỗi
- **ID:** lib-a241
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Quá trình chuyển dữ liệu sang máy mới bị gián đoạn; quan trọng nhất là không xóa máy cũ trước khi máy mới chạy ổn và đã kiểm tra đủ dữ liệu.
- **Từ khóa:** quick start bị lỗi, chuyển dữ liệu iphone kẹt, nhảy về màn hình đầu, khôi phục bản sao lưu lỗi, chuyển dữ liệu sang máy mới

**⏱️ Kiểm tra nhanh 30 giây:**
- Hỏi khách ngay 2 câu: máy cũ còn giữ không, đã xóa / đặt lại máy cũ chưa?
- Hỏi khách có sao lưu iCloud hoặc sao lưu trên máy tính không, và sao lưu gần nhất là ngày nào.
- Nhìn máy mới: đang ở màn hình Hello / chọn quốc gia, hay đã vào màn hình chính?

Chốt ngay trường hợp trước khi làm tiếp:
| Tình trạng máy cũ | Hướng xử lý |
|---|---|
| Chưa xóa | Làm lại Quick Start từ đầu |
| Đã xóa, còn sao lưu | Khôi phục từ sao lưu |
| Đã xóa, không có sao lưu | Dữ liệu đã mất, xem mục Dừng |

**🛠️ Các bước làm:**
Bước 1 — Nếu máy cũ chưa xóa, làm lại Quick Start đúng cách
1. Đặt 2 máy cạnh nhau, cắm sạc cả 2 máy.
2. Bật Wi-Fi và Bluetooth trên cả 2 máy: Cài đặt > Wi-Fi, Cài đặt > Bluetooth.
3. Trên máy mới, đi tới màn hình Quick Start, đưa máy cũ lại gần để hiện thông báo thiết lập máy mới.
4. Quét hình động trên máy mới bằng camera máy cũ, nhập mật mã máy cũ trên máy mới.
5. Chờ chuyển xong, không cầm máy di chuyển xa, không tắt màn hình, không chuyển Wi-Fi giữa chừng.
Bước 2 — Kiểm tra dung lượng máy mới trước khi chuyển lại
1. Nếu máy mới đã vào được màn hình chính: Cài đặt > Cài đặt chung > Dung lượng iPhone.
2. Dung lượng trống phải lớn hơn dung lượng dữ liệu máy cũ. Nếu không đủ, dừng lại và báo khách chọn lọc dữ liệu hoặc đổi máy dung lượng cao hơn, không cố chuyển tiếp.
Bước 3 — Nếu máy cũ đã xóa, kiểm tra sao lưu trước khi khôi phục
1. Trên máy mới ở bước thiết lập, chọn Khôi phục từ bản sao lưu iCloud.
2. Đăng nhập đúng Apple ID của khách, xem ngày và dung lượng của bản sao lưu gần nhất hiện trên màn hình.
3. Chỉ bấm khôi phục khi ngày sao lưu đó đúng là trước lúc xóa máy cũ. Nếu không có bản sao lưu nào, không bấm thử các tài khoản khác.
4. Nếu khách từng sao lưu bằng máy tính, cắm máy mới vào đúng máy tính đó, mở Finder (Mac) hoặc iTunes / Apple Devices (Windows) và chọn bản sao lưu để khôi phục.
Bước 4 — Sau khi khôi phục xong, kiểm tra trước khi giao máy
1. Mở Ảnh, Danh bạ, Tin nhắn và kiểm tra số lượng có khớp với lời khách nói không.
2. Mở Zalo và các app ngân hàng, nhắc khách tự đăng nhập lại và kiểm tra, shop không nhập mật khẩu thay khách.
3. Chỉ giao máy khi khách đã tự kiểm tra và xác nhận.

**🔁 Nếu vẫn lỗi:**
1. Quick Start nhảy về đầu 2 lần liên tiếp dù đã cắm sạc, để gần nhau và Wi-Fi ổn định: không thử lại lần thứ 3. Chuyển sang khôi phục bằng sao lưu iCloud hoặc bằng máy tính.
2. Không có sao lưu trên iCloud và trên máy tính: dừng ở đây, không còn nguồn dữ liệu để khôi phục.

**📦 Dừng và gửi hãng:**
- Máy cũ đã xóa và không có sao lưu: nói thẳng dữ liệu đã mất. Đây không phải lỗi phần cứng, không gửi Trung tâm bảo hành (TTBH) để khôi phục dữ liệu.
- Máy mới không nhận Wi-Fi, không quét được Quick Start dù máy khác quét được: kiểm tra thêm 1 máy khác để loại trừ, nếu vẫn lỗi thì lập phiếu gửi TTBH kiểm tra phần cứng.

**🚫 Không được làm:**
- Không xóa / đặt lại máy mới rồi thử lại nhiều lần khi chưa rõ còn sao lưu hay không.
- Không xóa máy cũ khi chưa kiểm tra ngày sao lưu trên máy mới.
- Không hứa khôi phục được 100% dữ liệu, không hứa lấy lại được ảnh / Zalo khi không có sao lưu.
- Không dùng phần mềm khôi phục dữ liệu không rõ nguồn gốc, không nhận khôi phục dữ liệu qua dịch vụ bên ngoài.
- Không cài đặt lại máy (khôi phục/Restore, xóa tất cả nội dung và cài đặt, DFU, cài lại hệ điều hành/firmware, đặt lại cài đặt gốc) khi nhân viên và khách chưa ký Biên bản cài đặt thiết bị.

**💬 Câu nói với khách:** "Trường hợp này em kiểm tra sao lưu trước ạ. Nếu máy cũ đã xóa mà không có bản sao lưu iCloud hay trên máy tính thì dữ liệu không còn nguồn để lấy lại, em nói thẳng từ đầu để anh/chị không chờ ạ. Nếu còn sao lưu, em khôi phục từ bản sao lưu gần nhất và anh/chị kiểm tra lại ảnh, danh bạ cùng em trước khi nhận máy."

---

### Màn hình iPhone vỡ kính, cảm ứng vẫn dùng được — shop làm hay gửi hãng
- **ID:** lib-a242
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Chỉ vỡ kính ngoài, cảm ứng và hiển thị bình thường thì kiểm tra bảo hành rồi shop thay cụm màn hình; có sọc, đốm đen, chảy mực, liệt cảm ứng, mất Face ID hoặc True Tone thì gửi TTBH.
- **Từ khóa:** màn hình bị sọc, kính nứt, màn hình chảy mực, cảm ứng chết điểm, gửi hãng thẩm định màn hình, vỡ kính, thay màn hình

**⏱️ Kiểm tra nhanh 30 giây:**
1. Nhìn vết vỡ: chỉ nứt kính ngoài, hay có sọc / đốm đen / chảy mực trên phần hiển thị?
2. Vuốt thử: mở app Ghi chú, vẽ nguệch ngoạc phủ kín 4 góc và giữa màn hình, xem có đoạn nào đứt nét không.
3. Kiểm tra Face ID (mở khóa bằng khuôn mặt) và True Tone (Cài đặt > Màn hình & Độ sáng > True Tone) còn hoạt động không.

Quyết định trong 1 bảng:
| Kết quả kiểm tra | Hướng xử lý |
|---|---|
| Chỉ vỡ kính ngoài, cảm ứng mượt toàn màn, hiển thị không sọc / không đốm, Face ID và True Tone bình thường | Kiểm tra bảo hành ở Bước 1, sau đó shop thay cụm màn hình theo Bước 2 |
| Có sọc, đốm đen, chảy mực, liệt cảm ứng 1 vùng, Face ID mất, True Tone mất | Gửi TTBH |
| Máy còn bảo hành / còn AppleCare+ và lỗi không do rơi vỡ | Gửi TTBH để xét bảo hành |
| Máy rơi vỡ, hết bảo hành, khách đồng ý thay có phí tại shop | Shop thay cụm màn hình có phí |

**🛠️ Các bước làm:**
Bước 1 — Kiểm tra bảo hành / AppleCare+ trước khi báo khách
1. Vào Cài đặt > Cài đặt chung > Giới thiệu, ghi lại số seri.
2. Kiểm tra tình trạng bảo hành và AppleCare+ của máy, báo khách rõ: còn bảo hành hay không, trường hợp rơi vỡ này có được bảo hành miễn phí hay không.
3. Chỉ khi đã rõ bảo hành mới tư vấn phương án và chi phí. Không báo giá thay thế trước bước này.
Bước 2 — Nếu shop thay cụm màn hình
1. Nói rõ với khách: shop thay cả cụm màn hình chính hãng, thay cụm giúp giữ True Tone. Shop không ép kính riêng.
2. Sao lưu / nhắc khách sao lưu dữ liệu trước khi tháo máy.
3. Sau khi thay: test lại cảm ứng toàn màn bằng cách vẽ trong Ghi chú như lúc kiểm tra, test Face ID, True Tone, độ sáng và loa thoại trước khi giao.
Bước 3 — Nếu gửi TTBH
1. Ghi rõ tình trạng lúc nhận: vỡ ở đâu, cảm ứng / hiển thị / Face ID / True Tone đang thế nào, kèm ảnh chụp máy.
2. Nhắc khách sao lưu và tắt Tìm iPhone theo hướng dẫn tiếp nhận, lập phiếu gửi TTBH.

**🔁 Nếu vẫn lỗi:**
1. Sau khi thay cụm tại shop mà cảm ứng vẫn liệt / True Tone vẫn mất: không thay thêm cụm khác để thử, lập phiếu gửi TTBH kiểm tra bo mạch và cụm cảm biến.

**📦 Dừng và gửi hãng:**
Dừng xử lý tại shop và gửi TTBH ngay khi có bất kỳ dấu hiệu nào sau đây: sọc / đốm / chảy mực, liệt cảm ứng, mất Face ID hoặc True Tone, máy cong khung, vỡ kính kèm vào nước, hoặc máy còn bảo hành mà lỗi không do tác động của khách.

**🚫 Không được làm:**
- Không ép kính riêng tại shop trong mọi trường hợp.
- Không hứa bảo hành miễn phí cho trường hợp rơi vỡ khi chưa kiểm tra điều kiện bảo hành.
- Không tháo máy kiểm tra khi khách chưa đồng ý phương án xử lý.
- Không báo thay màn hình là xong khi chưa test Face ID và True Tone sau thay.

**💬 Câu nói với khách:** "Máy của anh/chị vỡ kính ngoài nhưng cảm ứng còn tốt ạ. Em kiểm tra bảo hành trước rồi mới báo phương án. Bên em thay là thay cả cụm màn hình chính hãng để giữ True Tone, bên em không ép kính riêng vì dễ lỗi lại cảm ứng và hiển thị. Nếu máy còn bảo hành hoặc có dấu hiệu lỗi bên trong, em sẽ gửi hãng kiểm tra cho anh/chị thay vì tự làm tại shop."

---

### FaceID không nhận khi dán miếng chống nhìn trộm, camera trước mở lên đen thui
- **ID:** lib-a243
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Miếng dán chống nhìn trộm có thể che cảm biến TrueDepth; luôn bóc miếng dán ra test lại trước khi xét nguyên nhân khác.
- **Từ khóa:** faceid không nhận, dán chống nhìn trộm, camera trước bị đen, truedepth, face id lỗi sau khi dán kính

**⏱️ Kiểm tra nhanh 30 giây:**
1. Nhìn miếng dán: có che lên vùng tai thỏ / Dynamic Island và cụm cảm biến TrueDepth ở cạnh trên màn hình không?
2. Mở app Camera, chuyển sang camera trước: thấy hình, thấy mờ, hay đen hoàn toàn?
3. Hỏi khách: lỗi xuất hiện ngay sau khi dán kính, hay trước đó đã từng rơi / vào nước / thay màn hình?

**🛠️ Các bước làm:**
Bước 1 — Lau sạch vùng cảm biến trước
1. Lau sạch vùng cảm biến TrueDepth ở cạnh trên màn hình bằng khăn mềm khô, gỡ ốp nếu ốp che lên cảm biến.
2. Thử mở khóa bằng Face ID lại 1 lần. Nếu nhận: xong, hướng dẫn khách giữ vùng cảm biến sạch và không để ốp / dán che.
Bước 2 — Bóc miếng dán chống nhìn trộm ra test lại
1. Xin phép khách bóc miếng dán ra — nói trước miếng dán bóc ra thường không dán lại dùng tốt được.
2. Bóc dán, lau lại vùng cảm biến, thử Face ID và camera trước.
3. Nếu Face ID nhận lại và camera trước có hình: nguyên nhân là miếng dán. Tư vấn khách dùng kính cường lực thường, trong suốt, không che cụm cảm biến. Không dán lại miếng chống nhìn trộm cũ.
Bước 3 — Nếu bóc dán rồi vẫn lỗi, đặt lại Face ID
1. Vào Cài đặt > Face ID & Mật mã > Đặt lại Face ID.
2. Chọn Thiết lập Face ID và cho khách tự quét lại khuôn mặt trong điều kiện đủ sáng, không đeo kính râm / khẩu trang.
3. Nếu máy báo không thiết lập được Face ID, hoặc camera trước vẫn đen: dừng ở đây, chuyển sang mục gửi hãng.
Bước 4 — Kiểm tra camera trước lần cuối trước khi kết luận
1. Mở Camera > camera trước, thử chụp 1 tấm và quay 1 đoạn ngắn.
2. Thử gọi video bằng FaceTime xem camera trước có lên hình không.
3. Cả 2 cách đều đen: kết luận nghi lỗi phần cứng cụm TrueDepth / camera trước.

**🔁 Nếu vẫn lỗi:**
1. Face ID lúc nhận lúc không sau khi đã bóc dán và đặt lại: ghi rõ tình trạng lúc nhận, kiểm tra bảo hành rồi gửi TTBH, không cố đặt lại nhiều lần.

**📦 Dừng và gửi hãng:**
- Camera trước vẫn đen sau khi bóc dán và lau cảm biến.
- Máy báo lỗi Face ID / TrueDepth, không thiết lập lại được Face ID.
- Máy từng rơi mạnh, vào nước hoặc từng thay màn hình ngoài trước khi mất Face ID.

Kiểm tra bảo hành / AppleCare+ (Cài đặt > Cài đặt chung > Giới thiệu, ghi số seri) rồi lập phiếu gửi TTBH.

**🚫 Không được làm:**
- Không tháo máy tại shop để kiểm tra cụm TrueDepth / camera trước.
- Không hứa sửa Face ID tại shop, không hứa thay linh kiện ngoài sẽ có lại Face ID.
- Không kết luận lỗi phần cứng khi chưa bóc miếng dán ra test.
- Không dán lại miếng dán che cảm biến rồi giao máy khi Face ID chưa nhận ổn định.

**💬 Câu nói với khách:** "Kính chống nhìn trộm thường che đúng cụm cảm biến Face ID nên máy không nhận mặt ạ. Em lau cảm biến và bóc miếng dán ra test trước — miếng dán bóc ra sẽ không dùng lại tốt được, em báo trước ạ. Nếu bóc ra mà camera trước vẫn đen thì là lỗi phần cứng cụm Face ID, trường hợp này phải gửi hãng, bên em không tháo máy sửa tại shop."

---

### Khách gửi máy Apple bảo hành: điều khoản phiếu biên nhận bảo hành (BBBH), nhận lại máy, bị từ chối bảo hành, tra cứu
- **ID:** lib-a244
- **Thiết bị:** Dịch vụ & Tài khoản Apple
- **Chẩn đoán ngắn:** Điều khoản phiếu biên nhận bảo hành áp dụng mọi máy Apple: khách tự sao lưu/xóa dữ liệu và thoát tài khoản; shop chuyển Hãng trong 1–2 ngày làm việc; Hãng quyết định bảo hành; phiếu có giá trị 30 ngày.
- **Từ khóa:** điều khoản bảo hành, phiếu biên nhận bảo hành, bị từ chối bảo hành, nhận lại máy bảo hành, mất phiếu bảo hành, tra cứu bảo hành, tổng đài apple

**🔍 Chẩn đoán:** Shop chỉ ghi nhận ngoại quan và lỗi bằng mắt thường; Hãng mới quyết định chấp nhận hay từ chối bảo hành sau khi mở máy kiểm tra. Với iPhone / iPad, chạy Phone Doctor Biz trước theo mục tiếp nhận bảo hành riêng của từng máy.

**🛠️ Hướng dẫn xử lý:**
1. Trước khi giao máy, khách xác nhận: tự sao lưu và xóa dữ liệu; gỡ mật khẩu và thoát Apple ID / iCloud cùng các tài khoản cá nhân khác. Shop không chịu trách nhiệm về mất / lộ dữ liệu khi khách không làm các bước này.
2. Tiếp nhận tại shop: shop chỉ ghi nhận ngoại quan và lỗi bằng mắt thường, đóng gói niêm phong, và chuyển máy lên Trung tâm bảo hành của Hãng trong 1–2 ngày làm việc.
3. Báo khách: Hãng mới quyết định chấp nhận hay từ chối bảo hành sau khi mở máy kiểm tra.
4. Bị từ chối bảo hành: khách có thể chọn sửa chữa dịch vụ — chỉ sửa sau khi shop báo phí, khách đồng ý và đóng phí tại shop.
5. Nhận lại máy: khách mang theo phiếu biên nhận; mất phiếu hoặc nhờ người lấy hộ phải mang giấy tờ tùy thân. Phiếu có giá trị 30 ngày kể từ ngày báo nhận máy — quá 30 ngày, máy lên danh sách thanh lý hủy.
6. Tra cứu và liên hệ: tra cứu bảo hành tại fptshop.com.vn/kiem-tra-bao-hanh; tổng đài Apple 18001127; tổng đài FPTShop 18006616.

**🚫 Tuyệt đối không được làm:** Không cam kết kết quả bảo hành thay Hãng; không cam kết trả máy nguyên trạng nếu máy không đủ điều kiện bảo hành; không sửa chữa dịch vụ khi chưa báo phí, khách chưa đồng ý và chưa đóng phí tại shop.

**💬 Kịch bản tư vấn:** "Dạ anh/chị giúp em sao lưu, xóa dữ liệu, gỡ mật khẩu và thoát Apple ID / iCloud trước khi giao máy nha. Bên em chuyển máy lên Trung tâm bảo hành của Hãng trong 1–2 ngày làm việc, Hãng kiểm tra và quyết định bảo hành ạ; anh/chị giữ phiếu biên nhận, phiếu có giá trị 30 ngày kể từ ngày báo nhận máy nhé."

**📦 Lưu ý TTBH:** Phiếu biên nhận có giá trị 30 ngày kể từ ngày báo nhận máy — quá 30 ngày, máy lên danh sách thanh lý hủy. Tra cứu tại fptshop.com.vn/kiem-tra-bao-hanh; tổng đài Apple 18001127; tổng đài FPTShop 18006616.

---

### Tiếp nhận iPhone bảo hành: chạy Phone Doctor Biz trước, rồi làm theo điều khoản phiếu biên nhận bảo hành
- **ID:** lib-a245
- **Thiết bị:** iPhone
- **Chẩn đoán ngắn:** Với iPhone, chạy Phone Doctor Biz ngay sau khi ghi nhận ngoại quan, trước khi khách thoát tài khoản / xóa dữ liệu và trước khi lập phiếu; kết quả chỉ là kiểm tra ban đầu tại shop.
- **Từ khóa:** bảo hành iphone, phone doctor biz, tiếp nhận bảo hành, phiếu biên nhận bảo hành, kiểm tra máy trước khi bảo hành, gửi hãng bảo hành

**🔍 Chẩn đoán:** Kết quả Phone Doctor Biz chỉ là kiểm tra ban đầu tại shop, không thay thế kiểm tra và quyết định của Hãng / Trung tâm bảo hành. Shop chỉ ghi nhận ngoại quan và lỗi bằng mắt thường; Hãng mới quyết định chấp nhận hay từ chối bảo hành sau khi mở máy kiểm tra.

**🛠️ Hướng dẫn xử lý:**
1. Nghe khách mô tả lỗi, ghi nhận ngoại quan và lỗi bằng mắt thường.
2. Chạy "Phone Doctor Biz" (bản dành cho shop / doanh nghiệp của iDea Mobile Tech) — TRƯỚC khi hướng dẫn khách thoát tài khoản / xóa dữ liệu và TRƯỚC khi lập phiếu biên nhận bảo hành. Chỉ chạy khi máy còn mở và thao tác được.
3. Chạy kiểm tra toàn diện, đọc kết quả Đạt / Không đạt theo từng hạng mục: màn hình / cảm ứng, loa / mic, camera, pin / sạc, kết nối, cảm biến.
4. Đạt: vẫn tiếp nhận bình thường, không kết luận máy không có lỗi. Không đạt: ghi rõ từng hạng mục không đạt vào hồ sơ, đối chiếu với lỗi khách báo; không tự kết luận được bảo hành hay phải trả phí dựa trên kết quả này.
5. Không chạy được (máy không lên nguồn, không mở khóa được…): ghi rõ lý do vào hồ sơ, KHÔNG ghi là "Không đạt", vẫn tiếp nhận và chuyển Hãng kiểm tra chuyên sâu.
6. Lưu kèm ảnh chụp màn hình kết quả hoặc báo cáo app xuất ra (nếu có) vào hồ sơ bảo hành.
7. Trước khi giao máy, khách xác nhận: tự sao lưu và xóa dữ liệu; gỡ mật khẩu và thoát Apple ID / iCloud cùng các tài khoản cá nhân khác. Shop không chịu trách nhiệm về mất / lộ dữ liệu khi khách không làm các bước này.
8. Tiếp nhận tại shop: shop chỉ ghi nhận ngoại quan và lỗi bằng mắt thường, đóng gói niêm phong, và chuyển máy lên Trung tâm bảo hành của Hãng trong 1–2 ngày làm việc.
9. Báo khách: Hãng mới quyết định chấp nhận hay từ chối bảo hành sau khi mở máy kiểm tra.
10. Bị từ chối bảo hành: khách có thể chọn sửa chữa dịch vụ — chỉ sửa sau khi shop báo phí, khách đồng ý và đóng phí tại shop.
11. Nhận lại máy: khách mang theo phiếu biên nhận; mất phiếu hoặc nhờ người lấy hộ phải mang giấy tờ tùy thân. Phiếu có giá trị 30 ngày kể từ ngày báo nhận máy — quá 30 ngày, máy lên danh sách thanh lý hủy.
12. Tra cứu và liên hệ: tra cứu bảo hành tại fptshop.com.vn/kiem-tra-bao-hanh; tổng đài Apple 18001127; tổng đài FPTShop 18006616.

**🚫 Tuyệt đối không được làm:** Không ghi "Phone Doctor Plus" và không dùng bản cá nhân thay cho Phone Doctor Biz; không ghi "Không đạt" khi app không chạy được; không tự kết luận được bảo hành hay phải trả phí dựa trên kết quả Phone Doctor Biz; không cam kết kết quả bảo hành thay Hãng; không cam kết trả máy nguyên trạng nếu máy không đủ điều kiện bảo hành; không sửa chữa dịch vụ khi chưa báo phí, khách chưa đồng ý và chưa đóng phí tại shop.

**💬 Kịch bản tư vấn:** "Dạ em chạy kiểm tra máy bằng phần mềm của cửa hàng trước nha anh/chị, kết quả này chỉ là kiểm tra ban đầu, còn bảo hành hay không là do Hãng kiểm tra và quyết định ạ. Anh/chị giúp em sao lưu, xóa dữ liệu và thoát Apple ID / iCloud trước khi giao máy nhé."

**📦 Lưu ý TTBH:** Phiếu biên nhận có giá trị 30 ngày kể từ ngày báo nhận máy — quá 30 ngày, máy lên danh sách thanh lý hủy. Tra cứu tại fptshop.com.vn/kiem-tra-bao-hanh; tổng đài Apple 18001127; tổng đài FPTShop 18006616.

---

### Tiếp nhận iPad bảo hành: chạy Phone Doctor Biz trước, rồi làm theo điều khoản phiếu biên nhận bảo hành
- **ID:** lib-a246
- **Thiết bị:** iPad
- **Chẩn đoán ngắn:** Với iPad, chạy Phone Doctor Biz ngay sau khi ghi nhận ngoại quan, trước khi khách thoát tài khoản / xóa dữ liệu và trước khi lập phiếu; kết quả chỉ là kiểm tra ban đầu tại shop.
- **Từ khóa:** bảo hành ipad, phone doctor biz, tiếp nhận bảo hành, phiếu biên nhận bảo hành, kiểm tra máy trước khi bảo hành, gửi hãng bảo hành

**🔍 Chẩn đoán:** Kết quả Phone Doctor Biz chỉ là kiểm tra ban đầu tại shop, không thay thế kiểm tra và quyết định của Hãng / Trung tâm bảo hành. Shop chỉ ghi nhận ngoại quan và lỗi bằng mắt thường; Hãng mới quyết định chấp nhận hay từ chối bảo hành sau khi mở máy kiểm tra.

**🛠️ Hướng dẫn xử lý:**
1. Nghe khách mô tả lỗi, ghi nhận ngoại quan và lỗi bằng mắt thường.
2. Chạy "Phone Doctor Biz" (bản dành cho shop / doanh nghiệp của iDea Mobile Tech) — TRƯỚC khi hướng dẫn khách thoát tài khoản / xóa dữ liệu và TRƯỚC khi lập phiếu biên nhận bảo hành. Chỉ chạy khi máy còn mở và thao tác được.
3. Chạy kiểm tra toàn diện, đọc kết quả Đạt / Không đạt theo từng hạng mục: màn hình / cảm ứng, loa / mic, camera, pin / sạc, kết nối, cảm biến.
4. Đạt: vẫn tiếp nhận bình thường, không kết luận máy không có lỗi. Không đạt: ghi rõ từng hạng mục không đạt vào hồ sơ, đối chiếu với lỗi khách báo; không tự kết luận được bảo hành hay phải trả phí dựa trên kết quả này.
5. Không chạy được (máy không lên nguồn, không mở khóa được…): ghi rõ lý do vào hồ sơ, KHÔNG ghi là "Không đạt", vẫn tiếp nhận và chuyển Hãng kiểm tra chuyên sâu.
6. Lưu kèm ảnh chụp màn hình kết quả hoặc báo cáo app xuất ra (nếu có) vào hồ sơ bảo hành.
7. Trước khi giao máy, khách xác nhận: tự sao lưu và xóa dữ liệu; gỡ mật khẩu và thoát Apple ID / iCloud cùng các tài khoản cá nhân khác. Shop không chịu trách nhiệm về mất / lộ dữ liệu khi khách không làm các bước này.
8. Tiếp nhận tại shop: shop chỉ ghi nhận ngoại quan và lỗi bằng mắt thường, đóng gói niêm phong, và chuyển máy lên Trung tâm bảo hành của Hãng trong 1–2 ngày làm việc.
9. Báo khách: Hãng mới quyết định chấp nhận hay từ chối bảo hành sau khi mở máy kiểm tra.
10. Bị từ chối bảo hành: khách có thể chọn sửa chữa dịch vụ — chỉ sửa sau khi shop báo phí, khách đồng ý và đóng phí tại shop.
11. Nhận lại máy: khách mang theo phiếu biên nhận; mất phiếu hoặc nhờ người lấy hộ phải mang giấy tờ tùy thân. Phiếu có giá trị 30 ngày kể từ ngày báo nhận máy — quá 30 ngày, máy lên danh sách thanh lý hủy.
12. Tra cứu và liên hệ: tra cứu bảo hành tại fptshop.com.vn/kiem-tra-bao-hanh; tổng đài Apple 18001127; tổng đài FPTShop 18006616.

**🚫 Tuyệt đối không được làm:** Không ghi "Phone Doctor Plus" và không dùng bản cá nhân thay cho Phone Doctor Biz; không ghi "Không đạt" khi app không chạy được; không tự kết luận được bảo hành hay phải trả phí dựa trên kết quả Phone Doctor Biz; không cam kết kết quả bảo hành thay Hãng; không cam kết trả máy nguyên trạng nếu máy không đủ điều kiện bảo hành; không sửa chữa dịch vụ khi chưa báo phí, khách chưa đồng ý và chưa đóng phí tại shop.

**💬 Kịch bản tư vấn:** "Dạ em chạy kiểm tra máy bằng phần mềm của cửa hàng trước nha anh/chị, kết quả này chỉ là kiểm tra ban đầu, còn bảo hành hay không là do Hãng kiểm tra và quyết định ạ. Anh/chị giúp em sao lưu, xóa dữ liệu và thoát Apple ID / iCloud trước khi giao máy nhé."

**📦 Lưu ý TTBH:** Phiếu biên nhận có giá trị 30 ngày kể từ ngày báo nhận máy — quá 30 ngày, máy lên danh sách thanh lý hủy. Tra cứu tại fptshop.com.vn/kiem-tra-bao-hanh; tổng đài Apple 18001127; tổng đài FPTShop 18006616.

---
