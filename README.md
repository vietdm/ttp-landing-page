# Trông Trẻ Pro — Landing page Bảo mẫu Giáo dục sớm

Trang bán hàng dạng dài cho dịch vụ Bảo mẫu Giáo dục sớm tại nhà, viết bằng React + Vite, build ra `dist/` (trang tĩnh, đặt lên bất kỳ hosting nào).

- Định hướng và câu chữ: [docs/landing-brief.md](docs/landing-brief.md) — đọc trước khi sửa nội dung.
- Trang cũ tham chiếu: https://trongtrepro.edu.vn/

## Chạy

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # vitest
npm run build     # → dist/
npm run preview   # xem bản build
```

Cấu hình nơi nhận lead: chép `.env.example` thành `.env` rồi điền `VITE_LEAD_ENDPOINT` **trước khi build**.

## Sửa ở đâu

| Muốn đổi | File |
|---|---|
| Câu chữ bất kỳ trên trang | `src/content/vi.js` |
| Hotline, địa chỉ, link, số liệu, **giá**, gói nổi bật | `src/data/site.js` (một chỗ duy nhất — phải đúng sự thật trước khi đăng) |
| Màu, khoảng cách, bố cục | `src/styles/main.css` (biến màu ở `:root`) |
| Thứ tự các phần | `src/App.jsx` |
| Ảnh | Ảnh gốc ở `assets-src/` → `npm run images` → `public/images/` |
| Meta, OG, `noindex` | `index.html` |

Mọi nút CTA đi qua một hàm `selectNeed` (`src/lib/need.jsx`): ghi nhu cầu bằng key → mở lại form → cuộn tới form.

## Lead

Form gửi JSON tới `VITE_LEAD_ENDPOINT`:

```json
{
  "name": "Nguyễn Thu Hà", "phone": "0963459888",
  "childAge": "3-12m", "childAgeLabel": "3–12 tháng",
  "city": "hcm", "cityLabel": "TP.HCM",
  "need": "24-24", "needLabel": "Bảo mẫu 24/24h",
  "note": "", "source": "landing-v2", "lang": "vi",
  "page": "https://…", "submittedAt": "2026-11-30T09:50:40.906Z",
  "utm_source": "facebook", "utm_campaign": "…"
}
```

Sự kiện đo lường được đẩy vào `window.dataLayer` (`cta_click`, `lead_submit`) để gắn Google Tag Manager.

## Giai đoạn so sánh → thay trang chính

Hiện trang đang ở **giai đoạn so sánh** với trang WordPress cũ: `index.html` có `noindex`, lead gắn `source: "landing-v2"`. Khi được duyệt thay trang chính:

1. Gỡ `<meta name="robots" content="noindex, nofollow">` trong `index.html`.
2. Kiểm tra `og:url`, `og:image` trỏ đúng tên miền thật.
3. Đổi `LEAD_SOURCE` trong `src/data/site.js` nếu không còn chạy song song.
4. Sửa test "đang chặn lập chỉ mục" trong `src/test/App.test.jsx` thành kiểm tra **không** còn `noindex`.
5. Build lại, chạy test, kiểm tra trên điện thoại và máy tính.

## Deploy staging (ttp.viet-stg.com, HTTP)

```bash
# trên máy chủ
# dist/ đã được commit sẵn → máy chủ không cần Node
git clone git@github.com:vietdm/ttp-landing-page.git /var/www/ttp-landing-page

sudo cp deploy/nginx/ttp.viet-stg.com.conf /etc/nginx/sites-available/
sudo ln -s /etc/nginx/sites-available/ttp.viet-stg.com.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Cập nhật sau này: trên máy dev `npm run build` rồi commit cả `dist/`; trên máy chủ chỉ cần `git pull` (không cần reload nginx).

Lưu ý: `VITE_LEAD_ENDPOINT` được gắn vào lúc build, nên phải có trong `.env` **ở máy build** trước khi chạy `npm run build`.
