import { useEffect, useState } from 'react';
import vi from '../content/vi.js';
import { CONTACT } from '../data/site.js';
import CtaButton from './CtaButton.jsx';
import Icon from './Icon.jsx';

// Thanh cố định đáy màn hình (chỉ hiện trên điện thoại qua CSS).
// Ẩn khi form đang hiện trên màn hình để không che nút gửi.
export default function MobileBar() {
  const t = vi.mobileBar;
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const form = document.getElementById('dang-ky');
    if (!form || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.15 });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`mobile-bar${hidden ? ' is-hidden' : ''}`} aria-hidden={hidden || undefined}>
      <a className="mobile-bar__zalo" href={CONTACT.zalo} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
        <Icon name="chat" size={20} />
        <span>{t.zalo}</span>
      </a>
      <CtaButton from="mobile-bar" className="mobile-bar__cta">{t.cta}</CtaButton>
    </div>
  );
}
