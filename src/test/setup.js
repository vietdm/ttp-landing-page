import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// jsdom không có matchMedia. Giả lập "giảm chuyển động" để CTA focus form ngay,
// không chờ hẹn giờ 500ms chen vào giữa lúc test đang gõ.
window.matchMedia = (query) => ({
  matches: query.includes('prefers-reduced-motion'),
  media: query,
  addEventListener() {},
  removeEventListener() {},
});

afterEach(() => cleanup());
