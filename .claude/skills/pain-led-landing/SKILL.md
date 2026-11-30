---
name: pain-led-landing
description: Quy trình làm landing page bán hàng dạng dài, "đánh vào nỗi đau" (pain-led, long-form sales page) cho một ý tưởng/sản phẩm/dịch vụ — đi từ hiểu ý tưởng → bản định hướng (brief) có câu chữ nháp → dựng song song để so sánh → kiểm tra → thay trang chính. Dùng skill này bất cứ khi nào người dùng muốn làm mới, "cải tạo lại", viết lại hoặc tạo landing page / trang bán hàng / trang giới thiệu sản phẩm hay dịch vụ để chốt đơn hoặc thu lead, muốn câu chữ "dẫn dắt người đọc tới chốt đơn", đưa một trang tham khảo và bảo "làm theo cách này", hoặc nói "làm landing cho ý tưởng X" — kể cả khi họ không dùng chữ "pain-led" hay "long-form". Không dùng cho việc chỉ sửa vài dòng chữ, đổi màu, hay sửa lỗi trên một landing đã có.
---

# Landing page bán hàng dạng dài, đánh vào nỗi đau

Mục tiêu: biến một ý tưởng thành một trang bán hàng dạng dài. Trang nói đúng nỗi đau của người đọc rồi dẫn họ tới **một** hành động có rủi ro thấp (mua, giữ chỗ, đặt lịch, nhận bản dùng thử hoặc demo…).

Ý tưởng cốt lõi: **mỗi phần của trang trả lời một câu hỏi trong đầu người đọc, theo đúng thứ tự họ nghĩ**. Trang tham khảo (nếu có) chỉ dùng để học cấu trúc và cách nghĩ, không chép câu chữ hay hình ảnh.

Trước khi làm, đọc quy ước của dự án (CLAUDE.md, AGENTS.md, README, tài liệu nội bộ). Quy ước của dự án luôn được ưu tiên hơn skill này về cách đặt tên file, nơi lưu tài liệu, nhãn đánh dấu, giọng văn, stack và quy trình git.

## Khi nào làm gì

| Tình huống | Làm |
|---|---|
| Ý tưởng còn mơ hồ (chưa rõ bán cho ai, giá bao nhiêu, khác đối thủ ở đâu) | Bước 1, có thể kèm kế hoạch kinh doanh |
| Đã rõ sản phẩm, có hoặc không có trang tham khảo | Bước 2 → 3 |
| Brief đã được người ra quyết định duyệt | Bước 4 → 5 |
| Bản mới được duyệt để thay trang hiện tại | Bước 6 |

Chỉ viết code khi người dùng yêu cầu. Buổi làm việc có thể chỉ để trao đổi ý tưởng, và tự ý sửa code lúc đó là vượt quá yêu cầu.

## Bước 1 — Hiểu ý tưởng

Đọc tài liệu có sẵn trước, rồi mới hỏi. Cần nắm:

- **Bán gì, cho ai:** người mua cụ thể (nghề, quy mô, mức hiểu biết, kênh họ đang dùng, thiết bị họ dùng để đọc trang).
- **Lợi thế thật:** điều đối thủ không làm hoặc làm kém. Lợi thế phải chứng minh được.
- **Kiểu quyết định mua:** hàng rẻ, mua ngay; hay giá cao, cần tin tưởng và hỏi han. Câu trả lời quyết định CTA (xem phần "Một CTA").
- **Con số được phép công bố:** giá, thời gian, cam kết, giới hạn.
- **Ngôn ngữ:** ngôn ngữ chính, và các ngôn ngữ phụ phục vụ ai.
- **Phương án thay thế:** khách hiện đang giải quyết vấn đề bằng cách nào (tự làm, dùng AI, thuê người, dùng nền tảng có sẵn, chưa làm gì).

Thiếu thông tin thì **không chặn công việc**. Viết theo giả định hợp lý nhất, đánh dấu rõ (theo quy ước của dự án, hoặc dùng `[CẦN XÁC NHẬN]`), rồi đi tiếp. Khi người ra quyết định chấp nhận tạm một giả định, đổi nhãn để phân biệt (ví dụ `[TẠM CHỐT]`) và ghi ngày. Mọi người nhìn vào là biết chỗ nào còn phải quyết.

Nếu chưa rõ định vị, gói sản phẩm và giá, đề xuất viết một kế hoạch kinh doanh ngắn trước (khung gợi ý trong `references/brief-template.md`). Landing chỉ thuyết phục được khi lời hứa và giá đã rõ.

## Bước 2 — Học từ trang tham khảo (nếu có)

Lập ba bảng ngắn, đưa vào đầu brief:

1. **Vì sao trang đó thuyết phục:** kỹ thuật → trang đó làm thế nào → bài học cho mình.
2. **Khác biệt về loại hàng:** giá, kiểu quyết định, hành động cuối, khách tự làm hay được làm hộ. Sản phẩm 1 triệu mua ngay và dịch vụ 30 triệu cần tư vấn không dùng chung một CTA.
3. **Những thứ không bắt chước:** khan hiếm giả, lời khen giả, bảng "tổng giá trị" thổi phồng, câu chữ và hình ảnh của họ.

## Bước 3 — Viết bản định hướng (brief)

Viết brief theo `references/brief-template.md`, đặt tên và vị trí theo quy ước của dự án. Brief gồm:

- bài học từ trang tham khảo;
- nguyên tắc viết;
- **cấu trúc trang kèm câu chữ nháp cho từng phần**;
- cách chuyển từ trang hiện tại (nếu có);
- các việc nền tảng làm cùng lúc (SEO, ngôn ngữ, đo lường);
- các bước triển khai.

Phải viết câu chữ nháp thật trong brief, không ghi kiểu "Hero: tiêu đề hấp dẫn". Người ra quyết định duyệt **câu chữ**, không duyệt khung trống. Có câu chữ thật thì bước dựng gần như chỉ còn là chép vào.

Cấu trúc chuẩn có khoảng 18 phần. Mỗi phần trả lời câu hỏi gì, viết thế nào, và khi nào bỏ hoặc gộp: xem `references/section-blueprint.md`. Đọc file đó trước khi viết brief.

## Nguyên tắc viết

1. **Đi theo thứ tự câu hỏi của người đọc:** "Cái này cho mình à?" → "Họ hiểu mình không?" → "Có thật không?" → "Mình được gì?" → "Bao nhiêu tiền?" → "Lỡ không được thì sao?" → "Liên hệ thế nào?". Phần nào không trả lời câu hỏi nào thì bỏ.
2. **Nói về đời sống người đọc, không nói về sản phẩm.** Tiêu đề là thứ họ *nhận được*, trong *thời gian cụ thể*, ví dụ "30 ngày, bạn nói tiếng Anh trong buổi họp đầu tiên".
3. **Dùng ngôn ngữ của khách, không dùng thuật ngữ của người làm nghề.** Mô tả cơ chế bằng việc khách thấy và làm, không bằng tên công nghệ.
4. **Con số cụ thể ở mọi chỗ có thể:** thời gian, thời gian phản hồi, giá "từ…", tỷ lệ.
5. **Câu ngắn, mỗi câu một ý,** đọc thành tiếng thấy tự nhiên. Ví dụ phải cụ thể (nghề, tình huống thật), không viết "doanh nghiệp của bạn".
6. **Giữ giọng thương hiệu sẵn có** (cách xưng hô, độ trang trọng). Không mượn giọng của trang tham khảo.
7. **Ưu tiên kênh khách đến:** nếu khách chủ yếu đến từ mạng xã hội trên điện thoại, thiết kế cho điện thoại trước và có thanh CTA cố định ở đáy màn hình.

## Một CTA, rủi ro thấp, lặp lại

Chọn **một** hành động chính. Lặp lại nó sau mỗi cụm thuyết phục: hero, sau phần giải thích vấn đề, sau phần ưu đãi, ở bảng giá, ở form và trên thanh cố định ở đáy điện thoại. Các kênh phụ (nhắn tin, gọi điện) chỉ đứng cạnh, không cạnh tranh với CTA chính.

- **Hàng rẻ, quyết nhanh:** CTA là mua hoặc giữ chỗ, kèm cam kết hoàn tiền.
- **Hàng đắt, cần tin tưởng:** CTA là thứ **miễn phí và cá nhân hoá**, ví dụ bản demo, bản đánh giá hoặc buổi tư vấn có kết quả cụ thể. Kèm thời hạn nhận và câu xoá rủi ro, kiểu "không ưng thì thôi, không mất gì".

Form càng ngắn càng tốt: tên, cách liên lạc, và một trường giúp cá nhân hoá (link, quy mô, nhu cầu). Các câu hỏi khác để lúc liên hệ lại.

## Trung thực là điều kiện bắt buộc

Một chi tiết bị phát hiện là giả có thể mất khách mãi mãi, và còn rủi ro pháp lý về quảng cáo gian dối. Vì vậy:

- **Khan hiếm và hạn chót:** chỉ dùng khi là giới hạn thật, có lý do thật. Đặt con số ở **một chỗ dữ liệu duy nhất**, ghi chú "phải đúng trước khi đăng".
- **Lời khen, số khách, logo đối tác, báo chí:** chưa có thì không đặt. Thay bằng ưu đãi công khai cho nhóm khách đầu tiên, và nói thẳng là chưa có lời khen.
- **Giá và cam kết:** ghi "từ…" khi chưa chốt. Cam kết nào cũng phải làm được và ghi vào hợp đồng hoặc điều khoản.
- Khi bàn giao, liệt kê lại những con số cần kiểm tra trước khi đăng.

## Bước 4 — Dựng trang

Đọc `references/build.md`. Tóm tắt:

- **Đã có trang đang chạy:** dựng bản mới ở **một đường dẫn thử nghiệm riêng** để người ra quyết định so sánh hai bản. Bản thử nghiệm chặn lập chỉ mục, tải tách riêng, và lead từ đó được gắn nhãn nguồn. Trang hiện tại giữ nguyên.
- **Chưa có trang:** dựng thẳng ở trang chính.
- Theo quy ước của dự án: chữ tách khỏi code (nhất là khi đa ngôn ngữ), dữ liệu không phải chữ để riêng, lưu lựa chọn bằng key, thông báo lead gửi bằng ngôn ngữ của người nhận.
- Tái sử dụng những phần trang cũ đã làm tốt, và không làm vỡ trang cũ khi còn chạy song song.

## Bước 5 — Kiểm tra trước khi báo xong

- Chạy test và build của dự án.
- Xem trang ở khổ máy tính và khổ điện thoại (cuộn hết trang để hiệu ứng hiện ra). Không có cuộn ngang.
- Mở trang ở mọi ngôn ngữ: tiêu đề đúng, không có lỗi console.
- Đi thử luồng lead: bấm từng nút CTA → form ghi nhận đúng nhu cầu → dữ liệu gửi đi đúng.
- Báo cáo kèm danh sách việc còn mở: con số tạm chốt, bản dịch chưa được duyệt, phần còn thiếu nội dung thật, chỗ code đang lệch với file thiết kế.

## Bước 6 — Thay trang chính khi được duyệt

Làm theo danh sách "Thay trang chính" trong `references/build.md`. Tóm tắt:

- Gỡ mọi thứ chỉ dùng cho giai đoạn so sánh: route riêng, chặn lập chỉ mục, tải tách riêng, nhãn nguồn của lead.
- Đưa phần mới về vị trí chính thức, xoá code và chữ chỉ trang cũ dùng.
- Cập nhật meta tĩnh (title, description, OG), test và tài liệu dự án.
- Build lại và kiểm tra như bước 5.

Commit, push và deploy theo quy trình của dự án, và chỉ làm khi được yêu cầu.

## Sản phẩm của từng bước

| Bước | Sản phẩm |
|---|---|
| 1 | (tuỳ chọn) kế hoạch kinh doanh ngắn |
| 2–3 | Brief có câu chữ nháp và nhãn giả định |
| 4 | Trang ở đường dẫn thử nghiệm (hoặc trang chính), test, ghi chú kế hoạch |
| 5 | Ảnh chụp kiểm tra, danh sách việc còn mở |
| 6 | Trang chính mới, tài liệu cập nhật |
