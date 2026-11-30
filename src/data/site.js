// Dữ liệu không phải câu chữ: liên hệ, link, số liệu, giá.
// MỌI con số ở đây sẽ hiện công khai — phải đúng sự thật trước khi đăng.

export const CONTACT = {
  hotlineHN: '0963 459 888',
  hotlineHNTel: '0963459888',
  hotlineHCM: '086 705 5585',
  hotlineHCMTel: '0867055585',
  zalo: 'https://zalo.me/0963459888',
  email: 'bandieuhanh@trongtrepro.edu.vn',
  facebook: 'https://www.facebook.com/Trongtrepro',
  youtube: 'https://www.youtube.com/@trong-tre-pro',
  appStore: 'https://apps.apple.com/us/app/tr%C3%B4ng-tr%E1%BA%BB-pro-ph/id6743826296',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.app.trongtre.pro',
  training: 'https://trongtrepro.edu.vn/chuong-trinh-dao-tao-chuyen-mon/',
  careers: 'https://trongtrepro.edu.vn/tuyen-dung/',
};

export const COMPANY = {
  name: 'Công ty Cổ phần Đầu tư và Phát triển Giáo dục Vườn Ươm',
  code: '0110793714',
  addresses: [
    { city: 'Hà Nội', text: 'Số 38 ngõ 84 phố Ngọc Khánh, Ba Đình, Hà Nội' },
    { city: 'Hà Nội', text: "Shophouse 07–08 D'Eldorado II, 298 Võ Chí Công, Xuân La, Tây Hồ, Hà Nội" },
    { city: 'TP.HCM', text: '45 đường số 6, KDC Cityland Park Hills, phường 10, Gò Vấp, TP.HCM' },
  ],
};

// Số liệu do thương hiệu công bố trên trang cũ (đọc 2026-11-30).
// [CẦN XÁC NHẬN] cập nhật tới ngày nào, cách tính 95%.
export const STATS = [
  { key: 'families', value: '2.500+' },
  { key: 'satisfied', value: '95%' },
  { key: 'trained', value: '800+' },
  { key: 'ina', value: 'INA' },
];

// Giá "từ…" cho từng gói. null = hiện "Báo giá theo ca".
// [CẦN XÁC NHẬN] điền khi được phép công bố, ví dụ 'từ 250.000đ/ca 4 giờ'.
export const PRICES = {
  'so-sinh': null,
  'tre-nho': null,
  '24-24': null,
};

// Gói đánh dấu "được chọn nhiều nhất". [CẦN XÁC NHẬN] null để ẩn nhãn.
export const POPULAR_PACKAGE = 'tre-nho';

export const PACKAGES = [
  { key: 'so-sinh', image: '/images/pkg-so-sinh.webp' },
  { key: 'tre-nho', image: '/images/pkg-tre-nho.webp' },
  { key: '24-24', image: '/images/pkg-24h.webp' },
];

// Nhu cầu khách chọn — lưu bằng key, nhãn lấy theo ngôn ngữ.
export const NEED_KEYS = ['tu-van', 'so-sinh', 'tre-nho', '24-24', 'gds-1-1'];
export const DEFAULT_NEED = 'tu-van';

export const CHILD_AGE_KEYS = ['mang-bau', '0-3m', '3-12m', '1-3y', '3-6y'];
export const CITY_KEYS = ['hn', 'hcm', 'khac'];

// Video thật của kênh Trông Trẻ Pro. (Trang cũ còn nhúng f3Hh_qSkpaA — đó là
// video mẫu "How to use the UX Builder" của theme Flatsome, không dùng.)
export const VIDEO_ID = '0LhovTKcN00';

export const TEAM = [
  { key: 'thuy', image: '/images/vu-thi-thuy.webp' },
  { key: 'hien', image: '/images/hoang-thi-hien.webp' },
  { key: 'dieuanh', image: '/images/tran-dieu-anh.webp' },
];

// Nhãn nguồn của lead trong giai đoạn so sánh với trang cũ.
export const LEAD_SOURCE = 'landing-v2';
