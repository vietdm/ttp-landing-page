# Định hướng landing page Trông Trẻ Pro — Bảo mẫu Giáo dục sớm

- Ngày soạn: 2026-11-30
- Trạng thái: **bản nháp, đã dựng bản đầu để so sánh** (React + Vite, build ra `dist/`, ngày 2026-11-30). Chưa được người ra quyết định duyệt câu chữ.
- Trang hiện tại: https://trongtrepro.edu.vn/ (WordPress, dùng làm nguồn nội dung và để so sánh)
- Nguồn dữ liệu: trang chủ, /ve-chung-toi/, /bao-mau-giao-duc-som/, /giao-duc-som-ca-nhan-hoa/, /chuong-trinh-dao-tao-chuyen-mon/, /lien-he/ (đọc ngày 2026-11-30)

Nhãn dùng trong tài liệu:

- `[CẦN XÁC NHẬN]`: giả định, người ra quyết định cần chốt.
- `[TẠM CHỐT]`: chấp nhận tạm như đang viết, số liệu chốt sau (ghi ngày).

---

## 1. Học được gì từ trang hiện tại

Trang hiện tại là **trang giới thiệu thương hiệu**, không phải trang bán hàng. Nó nói nhiều về "chúng tôi" (tiên phong, chuẩn quốc tế, INA) nhưng gần như không nói về nỗi lo của ba mẹ, và không có một hành động chính: các nút chủ yếu là "TÌM HIỂU THÊM" / "XEM THÊM" dẫn sang trang khác.

### 1.1. Giữ lại gì

| Có sẵn trên trang cũ | Vì sao đáng giữ | Đi vào phần nào |
|---|---|---|
| Định vị "Bảo mẫu **Giáo dục sớm**" | Khác biệt thật so với giúp việc / trông trẻ thông thường | Hero, phần 5 "các lớp" |
| Hồ sơ nhân thân minh bạch, Ban điều hành giám sát, báo cáo định kỳ, kiểm tra trực tiếp | Trả lời thẳng nỗi lo lớn nhất: "giao con cho người lạ" | Phần 7, 15 |
| Thẻ thông tin của cô trước buổi khảo sát + **khảo sát miễn phí cho ca trên 5 buổi** | Đây là "bước thử rủi ro thấp" có thật, dùng làm CTA | Hero, 8, 15, form |
| Ca linh hoạt: 4h sáng/chiều, cả ngày, tối, 24/24 | Con số cụ thể, ba mẹ tự đối chiếu với lịch nhà mình | Hero, 14 |
| 3 gói: sơ sinh (0–3 tháng), trẻ nhỏ (3 tháng–6 tuổi), 24/24h | Khung bảng giá có sẵn | Phần 14 |
| Đội ngũ chuyên gia có ảnh thật, thành viên INA, 3 địa chỉ | Bằng chứng "có người thật đứng sau" | Phần 16 |
| Số liệu 2.500+ gia đình, 95% hài lòng, 800+ GV/bảo mẫu | Bằng chứng xã hội do thương hiệu công bố | Phần 6 |
| 2 video YouTube, app phụ huynh trên App Store/Google Play | Thứ ba mẹ tự bấm kiểm chứng được | Phần 6 |
| Giọng ấm áp, xưng "Trông Trẻ Pro / chúng tôi", gọi "ba mẹ", "anh/chị", "cô" | Giọng thương hiệu sẵn có | Toàn trang |

### 1.2. Khác biệt về loại hàng

| | Trang cũ | Trang mới |
|---|---|---|
| Sản phẩm trọng tâm | Cả 3 mảng ngang nhau (bảo mẫu, GDS 1-1, đào tạo) | **Bảo mẫu Giáo dục sớm tại nhà** cho phụ huynh. GDS 1-1 là lựa chọn phụ trong form. Đào tạo dời xuống một dải nhỏ cuối trang |
| Giá | Không công bố | Dịch vụ định kỳ, giá theo ca/khu vực → hiện "Báo giá theo ca" cho tới khi có giá "từ…" `[CẦN XÁC NHẬN]` |
| Kiểu quyết định | — | Giá trị lớn, cần tin tưởng (giao con) → **CTA miễn phí, cá nhân hoá** |
| Hành động cuối | Xem thêm / gọi / nhắn | **"Nhận tư vấn chọn cô miễn phí"**: để lại SĐT + tuổi của con → được gọi lại, nhận thẻ thông tin cô phù hợp |

→ Mục tiêu duy nhất của trang: khiến **ba mẹ có con 0–6 tuổi ở Hà Nội/TP.HCM** bấm **"Nhận tư vấn chọn cô miễn phí"**.

### 1.3. Những thứ không làm

- **Không bịa lời khen của phụ huynh.** Trang cũ chưa có lời khen thật nào; trang mới cũng không đặt. Việc còn mở: xin 3–5 câu chuyện thật có đồng ý.
- **Không tạo khan hiếm giả** ("chỉ còn 3 cô!"). Không có giới hạn thật nào được công bố → bỏ dải thông báo trên cùng.
- **Không hứa điều chưa có trong quy trình**: thời gian gọi lại, thời gian ghép cô, chính sách đổi cô/cô thay khi nghỉ, hoàn tiền. Chỉ đưa lên trang khi được xác nhận.
- **Không dùng lịch khai giảng tháng 10/2025** của trang đào tạo (đã quá hạn).
- **Không dùng menu nhiều tầng**: trang dài đọc từ trên xuống, menu làm người đọc rẽ ngang.

## 2. Người đọc và nỗi đau

- **Ai:** ba mẹ 25–40 tuổi, đi làm văn phòng hoặc kinh doanh, ở Hà Nội / TP.HCM, con từ sơ sinh tới 6 tuổi. `[CẦN XÁC NHẬN]` tỷ lệ khách HN/HCM và độ tuổi con phổ biến nhất.
- **Đang dùng gì:** ông bà trông; giúp việc tìm qua người quen, hội nhóm Facebook; trung tâm giúp việc; gửi nhà trẻ sớm; mẹ nghỉ việc ở nhà.
- **Đọc trên gì, đến từ đâu:** điện thoại, từ Facebook / Zalo / tìm kiếm Google `[CẦN XÁC NHẬN]` → thiết kế điện thoại trước, có thanh CTA cố định đáy màn hình.
- **Câu than (giả định từ nỗi lo phổ biến của phụ huynh, chưa phải trích nguyên văn khách)** `[CẦN XÁC NHẬN]` — nên thay bằng câu thật lấy từ tin nhắn fanpage/Zalo và cuộc gọi tư vấn:
  1. "Hết 6 tháng nghỉ sinh rồi, tuần sau đi làm mà vẫn chưa biết gửi con cho ai."
  2. "Tìm người qua hội nhóm, gặp đúng một lần rồi giao con cả ngày. Đi làm mà cứ mở camera ra xem."
  3. "Ông bà thương cháu nhưng đã mệt. Mà góp ý cách chăm thì lại thành chuyện."
  4. "Cô trông được, nhưng cả ngày con chỉ xem điện thoại cho ngoan."
  5. "Vừa quen cô thì cô nghỉ ngang, cả nhà lại xoay như chong chóng."
  6. "Con hơn 2 tuổi mà nói chưa nhiều. Không biết do con, hay do mình không có thời gian chơi với con."

## 3. Nguyên tắc viết

1. Đi theo thứ tự câu hỏi của ba mẹ: "Có cho nhà mình không?" → "Họ có hiểu nỗi lo của mình không?" → "Có thật không?" → "Nhà mình được gì?" → "Bao nhiêu tiền?" → "Lỡ không hợp thì sao?" → "Liên hệ thế nào?".
2. Nói về một ngày của con và của ba mẹ, không nói "chúng tôi tiên phong".
3. Lời đời thường: "chơi để học", "nếp ăn ngủ", "cô", không dùng "đa trí tuệ", "lấy trẻ làm trung tâm" ở các chỗ quan trọng.
4. Con số cụ thể: giờ ca (7:30–11:30…), tuổi (0–3 tháng), "trên 5 buổi", số liệu thương hiệu.
5. Câu ngắn, mỗi câu một ý.
6. Giọng Trông Trẻ Pro: ấm, tôn trọng; xưng "Trông Trẻ Pro"/"chúng tôi", gọi "ba mẹ" trong nội dung và "anh/chị" ở form, lời cảm ơn.
7. Điện thoại trước; thanh đáy: [Zalo] [Nhận tư vấn miễn phí].

## 4. Cấu trúc trang (bản nháp câu chữ)

Câu chữ dưới đây là bản đã đưa vào code (`src/content/vi.js`). Sửa ở đó là trang đổi theo.

### 0. Dải thông báo — bỏ

Không có giới hạn thật để công bố.

### 1. Header

> Logo · "Hotline 0963 459 888" (ẩn trên điện thoại nhỏ) · nút **"Tư vấn miễn phí"**. Không menu.

### 2. Hero — "Có cho nhà mình không?"

> **Eyebrow:** Cho ba mẹ có con 0–6 tuổi · Hà Nội & TP.HCM
>
> **H1:** Ba mẹ yên tâm đi làm. Ở nhà, con có cô vừa chăm, vừa dạy.
>
> **Câu phụ:** Bảo mẫu được đào tạo giáo dục sớm, hồ sơ minh bạch, có Ban điều hành theo dõi từng ca. Mỗi ngày con được ăn, ngủ đúng nếp và chơi đúng thứ con cần ở tuổi đó — không phải "trông cho khỏi khóc".
>
> **CTA:** Nhận tư vấn chọn cô miễn phí
> **Ghi chú dưới nút:** Gặp cô trước, ưng rồi mới bắt đầu. Khảo sát miễn phí với ca trên 5 buổi.
> **Nút phụ:** Gọi 0963 459 888
>
> **4 sự thật ngắn:** Từ sơ sinh tới 6 tuổi · Ca 4 giờ, cả ngày, buổi tối hoặc 24/24 · Hồ sơ nhân thân minh bạch · Thành viên Hiệp hội Bảo mẫu Quốc tế INA
>
> **Hình:** ảnh thật cô bảo mẫu chơi với bé (ảnh OG của trang cũ), kèm thẻ nổi "Ghi chú cuối ca (minh hoạ): Ăn hết bát cháo · Ngủ trưa 1 giờ 40 phút · Hôm nay con xếp được 3 vòng màu".
> Ghi chú: thẻ ghi rõ "minh hoạ". `[CẦN XÁC NHẬN]` app phụ huynh có gửi ghi chú/báo cáo hằng ngày không; nếu chỉ "báo cáo định kỳ" thì đổi chữ thẻ thành "Báo cáo tuần".

### 3. Nghe quen không — "Họ có hiểu mình không?"

> **Tiêu đề:** Có câu nào giống nhà mình không?
>
> 6 câu than ở mục 2.
>
> **Câu chốt:** Ba mẹ không thiếu người trông con. Ba mẹ thiếu **một người mình dám giao con** — và biết rõ cả ngày con đã làm gì.

### 4. Một ngày sau khi có — "Có rồi thì khác thế nào?"

> **Tiêu đề:** Một ngày thứ Ba, ba tuần sau khi có cô
>
> - **07:30** — Cô đến. Ba mẹ dặn hai câu rồi đi làm. Nếp ăn ngủ của con đã thống nhất từ buổi khảo sát, không cần tờ giấy dặn dò dài một trang.
> - **10:00** — Con xếp cốc theo màu, nghe cô kể chuyện bằng tranh. Đó là bài trong kế hoạch tuần của con, không phải "chơi cho hết giờ".
> - **12:30** — Con ngủ trưa đúng giờ. Ba mẹ ăn trưa mà không cần mở camera.
> - **17:30** — Ba mẹ về. Cô kể hôm nay con làm được gì mới rồi bàn giao. Con đang lật sách, không cầm điện thoại.
>
> **Chi tiết chốt:** Câu đầu tiên ba mẹ hỏi không còn là "hôm nay con có khóc không?", mà là "hôm nay con học được gì?".
>
> Ghi chú: minh hoạ theo ca cả ngày 7:30–17:30 (ca thật). Hình: ảnh cô chơi vỗ tay với bé.

### 5. Vì sao tìm người trông con khó vậy — mô hình "5 lớp"

> **Tiêu đề:** Tìm người trông con khó, vì cần đủ 5 điều cùng lúc
>
> 1. **Người tử tế, rõ lai lịch** — Hồ sơ nhân thân được kiểm tra, không chỉ "người quen giới thiệu".
> 2. **Chăm đúng cách** — Ăn, ngủ, vệ sinh theo khoa học và theo đúng nếp nhà mình.
> 3. **Biết chơi để dạy** — 0–6 tuổi là giai đoạn con lớn nhanh nhất. Cô biết con cần gì ở từng tháng tuổi.
> 4. **Có người kiểm tra cô** — Có ai đó ngoài ba mẹ theo dõi, đánh giá và hướng dẫn cô.
> 5. **Có chỗ dựa khi có chuyện** — Cô ốm, hai bên chưa hợp, con có thay đổi: ba mẹ có Ban điều hành để báo, không phải tự xoay một mình.
>
> **Câu chốt:** Tìm qua người quen hay hội nhóm thường mới chắc được lớp đầu tiên — mà nhiều khi cũng chưa chắc. Trông Trẻ Pro làm đủ cả năm lớp. → CTA.
>
> `[CẦN XÁC NHẬN]` lớp 5: Trông Trẻ Pro có sắp xếp cô thay khi cô nghỉ/đổi cô khi không hợp không, trong bao lâu. Nếu có, ghi cụ thể vào đây và vào FAQ.

### 6. Bằng chứng — "Có thật không?"

> **Tiêu đề:** Đừng chỉ nghe chúng tôi nói. Tự xem.
>
> - 4 số liệu: **2.500+** gia đình đã dùng dịch vụ · **95%** phụ huynh hài lòng và quay lại · **800+** giáo viên, bảo mẫu đã ký hợp đồng và được đào tạo giáo dục sớm · Thành viên **INA**. Chú thích: "Số liệu do Trông Trẻ Pro công bố." `[CẦN XÁC NHẬN]` số liệu cập nhật tới ngày nào, cách tính 95%.
> - Video VTV "Chuyển động 24h" đưa tin về dự án Trông Trẻ Pro (bấm mới tải, để trang nhẹ). Trang cũ còn nhúng video thứ hai (`f3Hh_qSkpaA`) nhưng đó là video mẫu "How to use the UX Builder" của theme Flatsome — **không dùng, và nên gỡ khỏi trang cũ**.
> - App phụ huynh "Trông Trẻ Pro" trên App Store / Google Play.

### 7. Nhà mình nhận được gì — "Mình được gì?"

> **Tiêu đề:** Nhà mình nhận được gì
>
> **Một cô bảo mẫu hợp với con** — Chọn theo tuổi của con, ca cần và khu vực · Nhận thẻ thông tin của cô trước buổi gặp · Hồ sơ nhân thân theo quy định của Luật Lao động · Cô được đào tạo về chăm sóc trẻ và giáo dục sớm, đào tạo lại định kỳ.
>
> **Chăm sóc mỗi ngày** — Thời gian biểu và kế hoạch công việc thống nhất với gia đình · Ăn, ngủ, vệ sinh theo khoa học · Giữ nếp sinh hoạt của nhà mình · Chuẩn mực giao tiếp và đạo đức nghề.
>
> **Giáo dục sớm ngay tại nhà** — Chương trình cho trẻ 0–6 tuổi, 5 lĩnh vực: vận động, ngôn ngữ, nhận thức, tình cảm – xã hội, thẩm mỹ · Học qua chơi, theo đúng độ tuổi · Kế hoạch riêng cho con, không dùng chung một giáo án · Gợi ý cách sắp góc chơi, đồ chơi ngay trong nhà.
>
> **Ban điều hành đứng sau** — Kênh trao đổi 3 bên: gia đình – cô – Ban điều hành · Báo cáo định kỳ kèm đánh giá chất lượng · Kiểm tra trực tiếp tại nhà định kỳ · Cô được đào tạo nâng cao riêng cho ca nhà mình.

### 8. Các bước — "Bao lâu, và mình kiểm tra thế nào?"

> **Tiêu đề:** Từ cuộc gọi đầu tiên đến ngày cô bắt đầu
>
> 1. **Kể về con** — Ba mẹ để lại số điện thoại, gọi hotline hoặc đặt trên app. Tư vấn viên hỏi về tuổi, nếp sinh hoạt của con và ca nhà mình cần.
> 2. **Nhận thẻ thông tin của cô, hẹn khảo sát** — Ba mẹ biết trước cô là ai. Ca trên 5 buổi được khảo sát miễn phí.
> 3. **Cô bắt đầu theo kế hoạch đã thống nhất** — Thời gian biểu, kế hoạch chăm sóc và chơi – học của con.
> 4. **Theo dõi và điều chỉnh** — Báo cáo, kiểm tra định kỳ, điều chỉnh kế hoạch theo sự tiến bộ của con.
>
> `[CẦN XÁC NHẬN]` thời gian thực tế: gọi lại sau bao lâu, từ lúc gọi tới lúc có cô thường mấy ngày. Có số thì thêm vào từng bước (ví dụ "trong 2 giờ làm việc", "thường 2–3 ngày").

### 9. Hỗ trợ khi có chuyện — gộp vào lớp 5 và FAQ

Chưa có cam kết thời gian phản hồi được công bố, nên không làm phần riêng.

### 10. Quyền sở hữu — bỏ

Không áp dụng với dịch vụ trông trẻ.

### 11. So sánh — "Sao không chọn cách khác?"

> **Tiêu đề:** Mỗi cách đều có chỗ hợp. Đây là khác biệt.
>
> | | Ông bà trông | Người quen, hội nhóm giới thiệu | Gửi nhà trẻ sớm | **Bảo mẫu Trông Trẻ Pro** |
> |---|---|---|---|---|
> | Con ở đâu | Ở nhà | Ở nhà | Ở lớp, nhiều bạn | **Ở nhà** |
> | Lai lịch người trông | Người nhà | Ba mẹ tự hỏi han | Nhà trường lo | **Hồ sơ được kiểm tra** |
> | Chơi – học theo tuổi | Tuỳ sức ông bà | Ít khi | Có, theo giáo án chung | **Có, theo kế hoạch riêng của con** |
> | Ai kiểm tra cách chăm | Khó góp ý | Ba mẹ tự xem | Nhà trường | **Ban điều hành, báo cáo định kỳ** |
> | Khi người trông bận, nghỉ | Cả nhà xoay | Tìm lại từ đầu | Theo lịch trường | **Báo Ban điều hành** |
> | Chi phí | Thấp nhất | Thường thấp hơn | Theo học phí | **Theo ca, cao hơn tự tìm** |
>
> **Ghi chú dưới bảng:** Ông bà là lựa chọn ấm áp nhất nếu sức khoẻ cho phép. Nhà trẻ hợp khi con đã sẵn sàng đi lớp. Bảo mẫu Trông Trẻ Pro hợp khi ba mẹ muốn con ở nhà mà vẫn có người làm chuyên môn.
>
> Trên điện thoại: bảng cuộn ngang trong khung riêng, cột Trông Trẻ Pro nổi bật.

### 12. Câu chuyện khách thật — chưa có, chưa đặt

Không có lời khen thật để dùng. Việc còn mở: xin 3–5 phụ huynh đồng ý kể chuyện (ảnh, tên, tuổi con, ca dùng). Khi có, thêm phần này giữa phần 11 và 13.

### 13. Hợp với ai — "Có đúng là cho mình không?"

> **Hợp nếu:**
> - Ba mẹ đi làm lại và muốn con ở nhà thêm một thời gian.
> - Nhà có em bé sơ sinh, cần người có chuyên môn những tháng đầu.
> - Ba mẹ muốn con được chơi có chủ đích, không chỉ "trông cho khỏi khóc".
>
> **Chưa hợp nếu:**
> - Cần một người kiêm toàn bộ việc nhà cho cả gia đình. Cô tập trung vào con. `[CẦN XÁC NHẬN]` phạm vi việc nhà cô có làm (giặt đồ, nấu đồ ăn cho bé…).
> - Cần người ngay trong vài giờ tới. Ghép cô cần thời gian gặp và khảo sát.
> - Nhà ở ngoài Hà Nội và TP.HCM. Vẫn gọi hỏi được, tuỳ khu vực.

### 14. Bảng giá — "Bao nhiêu tiền?"

> **Tiêu đề:** Chọn ca phù hợp với nhà mình
> **Câu dẫn:** Giá tính theo ca và khu vực. Tư vấn viên báo giá cụ thể sau khi hiểu nhu cầu của nhà mình.
>
> **Bảo mẫu sơ sinh** · 0–3 tháng — Đồng hành từ những ngày đầu đời. · Chăm sóc sơ sinh theo khoa học · Giúp con vào nếp ăn, ngủ · Ca ngày hoặc 24/24. → Nút "Chọn gói sơ sinh"
>
> **Bảo mẫu trẻ nhỏ** · 3 tháng – 6 tuổi · *Được chọn nhiều nhất* `[CẦN XÁC NHẬN]` — Chăm và dạy trong suốt những năm đầu. · Ca 4 giờ: 7:30–11:30 hoặc 13:30–17:30 · Cả ngày: 7:30–17:30 · Ca tối: 17:30–20:30 · Kế hoạch giáo dục sớm riêng cho con. → "Chọn gói trẻ nhỏ"
>
> **Bảo mẫu 24/24h** · 3 tháng – 6 tuổi — Có người đồng hành cả ngày lẫn đêm. · Ở cùng gia đình · Chăm sóc và giáo dục sớm trọn ngày · Hợp nhà có lịch làm việc dày. → "Chọn gói 24/24h"
>
> **Giá mỗi gói:** "Báo giá theo ca" `[CẦN XÁC NHẬN]` — nếu công bố được giá "từ…/ca" thì điền vào `src/data/site.js` (một chỗ duy nhất), trang tự hiện.
> Gói "Ca 4h/cả ngày" và "chương trình giáo dục sớm riêng" của gói sơ sinh/24h `[CẦN XÁC NHẬN]` có đúng không.
>
> **Dòng phụ dưới bảng:** Chỉ cần giáo viên giáo dục sớm 1-1 theo buổi? → nút "Hỏi về giáo dục sớm 1-1".

### 15. Cam kết — "Lỡ không hợp thì sao?"

> **Tiêu đề:** Để ba mẹ quyết định mà không phải đoán
>
> - **Biết cô trước khi gặp** — Thẻ thông tin của cô được gửi trước buổi khảo sát.
> - **Khảo sát miễn phí** — Với mọi ca trên 5 buổi.
> - **Hồ sơ minh bạch** — Hồ sơ nhân thân được cung cấp và kiểm tra theo quy định của Luật Lao động.
> - **Theo dõi đến cùng** — Báo cáo định kỳ, kiểm tra trực tiếp tại nhà, điều chỉnh kế hoạch khi cần.
>
> Đề xuất thêm nếu làm được `[CẦN XÁC NHẬN]`: "Không hợp thì đổi cô trong N ngày, không tính phí"; "Hợp đồng ghi rõ ca, giá, quyền lợi".

### 16. Người đứng sau — "Ai làm, có đáng tin không?"

> **Tiêu đề:** Bắt đầu từ chính nỗi lo của cha mẹ
> **Đoạn:** Trông Trẻ Pro ra đời từ một câu hỏi rất quen: giao con cho ai thì mình mới yên tâm? Chúng tôi muốn người chăm con là người bạn đồng hành của cả nhà, và muốn nghề bảo mẫu ở Việt Nam có một chuẩn mực mới. Phương châm của chúng tôi: **Tận tâm trong từng tương tác**.
>
> - **TS. Vũ Thị Thúy** — Sáng lập Trông Trẻ Pro và Học viện Vườn Ươm. Tiến sĩ Đo lường & Đánh giá Giáo dục, Thạc sĩ Văn học và Quản lý Giáo dục.
> - **ThS. Hoàng Thị Hiền** — Trưởng phòng Đào tạo. Thạc sĩ Giáo dục đặc biệt, phụ trách xây dựng chương trình và giám sát chất lượng giáo dục sớm.
> - **Trần Diệu Anh** — Quản lý chương trình đào tạo. Từng là bảo mẫu chuyên nghiệp tại Pháp, huấn luyện viên phương pháp EASY với hơn 5.000 giờ thực hành.
>
> Thành viên International Nanny Association (INA). Địa chỉ Hà Nội (2) và TP.HCM (1).

### 17. Hỏi đáp

> **Mở đầu:** Còn băn khoăn? Hỏi nhanh qua Zalo 0963 459 888.
>
> 1. *(mở sẵn)* **Tìm người qua hội nhóm rẻ hơn, sao phải qua Trông Trẻ Pro?** — Tìm qua hội nhóm có thể rẻ hơn, và nhiều nhà vẫn gặp được người tốt. Khác biệt nằm ở phần sau buổi gặp đầu: hồ sơ được kiểm tra, cô được đào tạo giáo dục sớm, có Ban điều hành theo dõi và báo cáo định kỳ. Ba mẹ trả cho việc không phải tự kiểm tra, tự kèm cô và tự xoay khi có chuyện.
> 2. **Bảo mẫu khác giúp việc thế nào? Cô có làm việc nhà không?** — Cô tập trung chăm sóc và chơi – học cùng con: ăn, ngủ, vệ sinh, hoạt động theo tuổi. Những việc liên quan tới con sẽ thống nhất trong buổi khảo sát. `[CẦN XÁC NHẬN]` phạm vi cụ thể.
> 3. **Làm sao tôi biết cô đáng tin?** — Hồ sơ nhân thân được cung cấp và kiểm tra theo quy định của Luật Lao động. Ba mẹ nhận thẻ thông tin của cô trước khi gặp, và gặp cô trong buổi khảo sát trước khi bắt đầu.
> 4. **Giá bao nhiêu?** — Tính theo ca (4 giờ, cả ngày, tối, 24/24) và khu vực. Tư vấn viên báo giá cụ thể sau cuộc gọi đầu, trước khi ba mẹ quyết định.
> 5. **Cô ốm hoặc nghỉ thì sao?** — Ba mẹ báo qua kênh trao đổi 3 bên để Ban điều hành hỗ trợ sắp xếp. `[CẦN XÁC NHẬN]` có cô thay không, trong bao lâu.
> 6. **Con mới vài tuần tuổi được không?** — Được. Gói Bảo mẫu sơ sinh dành cho bé 0–3 tháng.
> 7. **Ca làm linh hoạt thế nào?** — Ca 4 giờ sáng (7:30–11:30) hoặc chiều (13:30–17:30), cả ngày (7:30–17:30), ca tối (17:30–20:30), hoặc 24/24.
> 8. **"Giáo dục sớm" tại nhà là con học gì?** — Con học qua chơi, theo 5 lĩnh vực: vận động, ngôn ngữ, nhận thức, tình cảm – xã hội, thẩm mỹ. Kế hoạch dựa trên buổi khảo sát và được đánh giá lại định kỳ.
> 9. **Tôi theo dõi con thế nào khi đi làm?** — Qua kênh trao đổi 3 bên, báo cáo định kỳ và app phụ huynh Trông Trẻ Pro.
> 10. **Trông Trẻ Pro có ở khu vực của tôi không?** — Hiện có văn phòng tại Hà Nội (Ba Đình, Tây Hồ) và TP.HCM (Gò Vấp). Ở khu vực khác, ba mẹ cứ để lại số, chúng tôi báo lại khả năng sắp xếp.

### 18. Lời mời cuối + form

> **Tiêu đề:** Kể cho chúng tôi nghe về con
> **Câu dẫn:** Để lại số điện thoại, Trông Trẻ Pro gọi lại tư vấn và gửi thẻ thông tin của cô hợp với nhà mình. Miễn phí, chưa cần quyết định gì.
>
> **Form:** Họ tên ba/mẹ* · Số điện thoại (có Zalo)* · Con bao nhiêu tuổi* (Đang mang bầu / 0–3 tháng / 3–12 tháng / 1–3 tuổi / 3–6 tuổi) · Khu vực* (Hà Nội / TP.HCM / Tỉnh, thành khác) · Ghi chú (không bắt buộc: ca cần, quận, điều ba mẹ lo nhất).
> **Chip nhu cầu:** hiện gói đã chọn, có nút bỏ chọn → về "Tư vấn chung".
> **Nút:** Gửi — nhận tư vấn miễn phí · **Ghi chú:** Thông tin chỉ dùng để tư vấn, không chia sẻ cho bên thứ ba.
> **Kênh khác:** Ngại điền form? Gọi 0963 459 888 (HN) · 086 705 5585 (HCM) hoặc nhắn Zalo.
> **Đang gửi:** "Đang gửi…"
> **Lỗi:** "Chưa gửi được. Anh/chị thử lại, hoặc gọi ngay 0963 459 888 — thông tin vừa nhập vẫn còn nguyên."
> **Cảm ơn:** "Đã nhận thông tin của anh/chị. Tư vấn viên Trông Trẻ Pro sẽ gọi lại trong giờ làm việc để hỏi thêm về con, rồi gửi thẻ thông tin của cô phù hợp." `[CẦN XÁC NHẬN]` giờ làm việc và thời gian gọi lại cụ thể.

### Footer + thanh đáy điện thoại

> Logo, tên pháp lý "Công ty Cổ phần Đầu tư và Phát triển Giáo dục Vườn Ươm — 0110793714", 3 địa chỉ, hotline HN/HCM, email bandieuhanh@trongtrepro.edu.vn, Facebook, YouTube, link app.
> Dải nhỏ cho người làm nghề: "Anh/chị là bảo mẫu, giáo viên mầm non? Xem chương trình đào tạo · Cơ hội nghề nghiệp" (link sang trang cũ).
> Thanh đáy điện thoại: [Zalo] [Nhận tư vấn miễn phí]. Thanh ẩn khi form đang hiện trên màn hình.

## 5. Chuyển từ trang hiện tại

| Phần trang cũ | Giữ / sửa / bỏ | Vào phần nào |
|---|---|---|
| Hero "Tiên phong cung cấp dịch vụ…" | Sửa: đổi sang lợi ích cho ba mẹ | 2 |
| Slider phương châm "Tận tâm trong từng tương tác" | Giữ câu phương châm | 16 |
| Về chúng tôi | Rút gọn thành câu chuyện ngắn | 16 |
| Khối số liệu | Giữ 3 số + INA, ghi nguồn | 6 |
| 3 thẻ dịch vụ | Bảo mẫu → trọng tâm; GDS 1-1 → lựa chọn phụ; Đào tạo → dải footer | 14, footer |
| 5 giá trị học thuật | Viết lại bằng lời đời thường | 5, 7 |
| Quy trình dịch vụ, hồ sơ bảo mẫu, quy trình đặt (trang con) | Đưa lên trang chính | 7, 8, 15 |
| Đội ngũ chuyên gia | Giữ, ảnh thật | 16 |
| Tin tức nổi bật | Bỏ khỏi landing (vẫn ở trang cũ) | — |
| Khối app | Giữ link store | 6, footer |
| Form liên hệ (Email bắt buộc) | Bỏ email, thêm tuổi con + khu vực | 18 |
| Nút nổi Phone/Zalo/Messenger | Thay bằng thanh đáy [Zalo][CTA] | thanh đáy |

## 6. Việc nền tảng làm cùng lúc

- **SEO/meta:** title "Bảo mẫu Giáo dục sớm tại nhà cho bé 0–6 tuổi | Trông Trẻ Pro", description mới, OG image `og.jpg` (1200×630). Giai đoạn so sánh: **`noindex`** để không trùng nội dung với trang đang chạy. Gỡ khi thay trang chính.
- **Ngôn ngữ:** chỉ tiếng Việt. Toàn bộ chữ nằm trong `src/content/vi.js` để thêm tiếng Anh sau (trang cũ có /en/). `[CẦN XÁC NHẬN]` có cần bản tiếng Anh cho landing không.
- **Tốc độ:** ảnh WebP đã nén (~45 KB/ảnh), font tự host (chỉ bộ chữ Việt + Latin), video YouTube chỉ tải khi bấm.
- **Nơi nhận lead:** form gửi JSON tới `VITE_LEAD_ENDPOINT` (Google Apps Script, webhook CRM, Zapier/Make…). Lead gắn `source: "landing-v2"`, kèm UTM. `[CẦN XÁC NHẬN]` endpoint thật. **Chưa có endpoint thì bản build không nhận được lead** — form báo lỗi và đưa hotline.
- **Đo lường:** `[CẦN XÁC NHẬN]` Facebook Pixel / GA4 / Google Tag Manager ID. Code đã phát sự kiện `window.dataLayer.push({event: 'lead_submit' | 'cta_click'})` để gắn vào GTM.

## 7. Các bước triển khai

1. Người ra quyết định đọc brief + xem bản dựng, chốt câu chữ và mọi nhãn `[CẦN XÁC NHẬN]`.
2. Điền số liệu chốt vào `src/data/site.js` (giá, hotline, link), chữ vào `src/content/vi.js`.
3. Cấu hình `VITE_LEAD_ENDPOINT`, mã đo lường; build; deploy `dist/` ở tên miền phụ (ví dụ `moi.trongtrepro.edu.vn`) để so sánh với trang cũ.
4. Khi duyệt thay trang chính: gỡ `noindex`, đổi `source` nếu không còn A/B, cập nhật canonical/OG URL, trỏ tên miền chính.
