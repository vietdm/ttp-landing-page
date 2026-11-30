// Đẩy sự kiện cho Google Tag Manager (nếu có). Không có GTM thì không làm gì.
export function track(event, data = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}
