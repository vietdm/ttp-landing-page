# Dựng trang và thay trang chính

File này nói về ý đồ của từng bước, không gắn với framework nào. Cách làm cụ thể (route, i18n, CSS, test, deploy) theo stack và quy ước của dự án.

## Trước khi viết code

1. Đọc tài liệu quy ước của dự án và tìm hiểu trang hiện tại: thành phần nào dùng lại được, chữ và dữ liệu đang để ở đâu, lead được gửi đi đâu.
2. Ghi một kế hoạch ngắn theo chỗ dự án thường lưu kế hoạch. Kế hoạch nêu các quyết định: đường dẫn, chỗ đặt code, chữ, phần dùng lại, form, cách xử lý lead, SEO, kích thước bundle, chỗ đặt các con số ưu đãi. Nếu người dùng muốn bạn tự làm hết, chọn phương án khuyến nghị và ghi lý do thay vì hỏi.

## Dựng song song với trang hiện tại

Mục đích là để người ra quyết định mở hai bản cạnh nhau, và trang đang chạy không bị ảnh hưởng.

- **Đường dẫn thử nghiệm riêng** (ví dụ `/v2`, `/preview`). Máy chủ phải trả trang cho đường dẫn này.
- **Tải tách riêng** nếu stack cho phép, để người vào trang chính không phải tải bản thử.
- **Chữ của bản thử để riêng,** để không làm phình phần tải của trang chính. Khi gộp lại thì cũng dễ.
- **Chặn lập chỉ mục** (`<meta name="robots" content="noindex">` hoặc cách tương đương), để công cụ tìm kiếm không thấy hai trang nội dung trùng nhau.
- **Gắn nhãn nguồn cho lead.** Gửi kèm trường nguồn, máy chủ chỉ chấp nhận các giá trị đã liệt kê, và thông báo lead ghi rõ đến từ bản nào. Nhờ vậy so sánh được hai bản bằng số liệu thật.
- **Title và meta riêng cho bản thử.** Kiểm tra thứ tự cập nhật title giữa các component để bản thử không bị trang chính ghi đè.
- **Dùng lại thành phần tốt của trang cũ** qua tham số tuỳ chọn. Giá trị mặc định giữ trang cũ y nguyên.

## Quy ước nên giữ (nếu dự án chưa có quy ước riêng)

- Mỗi phần của trang là một thành phần riêng, style theo hệ thống token hoặc biến của dự án. Không thêm mã màu rời rạc.
- Chữ hiển thị tách khỏi code, nhất là khi đa ngôn ngữ. Icon, thứ tự và dữ liệu mock để trong file dữ liệu.
- Các con số ưu đãi hoặc khan hiếm để ở **một hằng số duy nhất**, kèm ghi chú "phải đúng sự thật trước khi đăng".
- Lựa chọn của khách (gói, mẫu, nhu cầu) lưu bằng **key**, nhãn hiển thị lấy theo ngôn ngữ hiện tại. Thông báo lead gửi nhãn bằng ngôn ngữ của người nhận, kèm ngôn ngữ khách đã dùng.
- Mọi nút "chọn" đi qua **một hàm duy nhất**: ghi nhận nhu cầu, đặt lại trạng thái "đã gửi", cuộn tới form.
- Hiệu ứng chỉ dùng transform và opacity, và tắt khi người dùng bật `prefers-reduced-motion`.
- Không đặt tên thành phần trùng với tên có sẵn của ngôn ngữ hay thư viện. Kiểm tra tên icon có thật trước khi dùng.
- Comment chỉ viết cho chỗ dễ hiểu sai (quy tắc nghiệp vụ ẩn, cách làm tạm).

## Đa ngôn ngữ

Dịch đủ mọi ngôn ngữ trong cùng một đợt. Giữ nguyên cấu trúc: key, độ dài danh sách, tham số. Nếu dự án chưa có test so sánh cấu trúc giữa các file ngôn ngữ, nên thêm. Ghi lại phần nào do máy hoặc AI dịch và cần người bản ngữ đọc lại.

## Test tối thiểu

- Trang hiển thị: có h1, title đúng, trạng thái chặn lập chỉ mục đúng với giai đoạn.
- Mỗi kiểu nút CTA → form ghi nhận đúng nhu cầu → bỏ chọn thì quay về nhu cầu mặc định.
- Gửi form: dữ liệu gửi đi đúng, có lời cảm ơn, gửi lại được.
- Lỗi từ máy chủ: hiện thông báo cụ thể, form giữ nguyên dữ liệu.
- Máy chủ: nội dung thông báo lead đúng, giá trị nguồn lạ được quy về mặc định.
- Thành phần tương tác (bộ lọc, popup, hỏi đáp) hoạt động, đóng được bằng bàn phím.
- Đổi ngôn ngữ: nội dung và title đổi theo.

## Kiểm tra trực quan

Chạy bản build thật. Dùng trình duyệt tự động chụp ở khổ máy tính (khoảng 1440px) và điện thoại (khoảng 390px, chế độ mobile). Cuộn hết trang trước khi chụp để hiệu ứng hiện ra, và đo để chắc không có cuộn ngang. Lặp qua các ngôn ngữ: title, h1, lỗi console. Tắt server tạm bằng PID hoặc cổng, không `pkill -f` theo chuỗi có thể trùng với chính lệnh đang chạy.

## Thay trang chính

Khi bản mới được duyệt:

1. Xoá các thành phần chỉ trang cũ dùng. Đưa thành phần mới về vị trí chính thức, bỏ hậu tố tạm trong tên.
2. Bản mới thành trang chính. Gỡ route thử nghiệm, chặn lập chỉ mục, tải tách riêng và cơ chế meta riêng.
3. Gộp chữ của bản mới vào nguồn chữ chính cho mọi ngôn ngữ (nên viết script nếu nhiều file). Xoá chữ chỉ trang cũ dùng. Giữ lại phần dùng chung khi gộp các khối trùng tên.
4. Gộp file dữ liệu, bỏ tiền tố tạm, xoá hằng số không còn dùng. Grep để chắc không còn tham chiếu nào.
5. Bỏ nhãn nguồn của lead nếu chỉ còn một trang (hoặc giữ lại nếu sẽ còn thử A/B).
6. Cập nhật meta tĩnh trong HTML gốc (title, description, Open Graph). Bot mạng xã hội thường không chạy JavaScript nên chỉ đọc phần này.
7. Gộp test. Giữ test cũ còn đúng, viết lại theo chữ mới. Kiểm tra trang chính **không** còn bị chặn lập chỉ mục.
8. Dọn style, comment và tài liệu còn nhắc tới thứ đã xoá.
9. Cập nhật tài liệu dự án: bản đồ code, quy tắc nghiệp vụ, vấn đề đã biết (con số ưu đãi giờ đã công khai, chỗ lệch với file thiết kế), trạng thái của brief.
10. Build lại, chạy test, chụp kiểm tra lại.
11. Commit, push, deploy theo quy trình dự án, và chỉ làm khi được yêu cầu. Thiếu remote hoặc quyền thì báo lại, không tự đoán.
