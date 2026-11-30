import vi from '../content/vi.js';
import { CONTACT } from '../data/site.js';
import CtaButton from './CtaButton.jsx';
import Icon from './Icon.jsx';

export default function Header() {
  const t = vi.header;
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="site-header__logo">
          <img src="/images/logo.png" alt={t.logoAlt} width="224" height="52" />
        </a>
        <div className="site-header__actions">
          <a className="site-header__hotline" href={`tel:${CONTACT.hotlineHNTel}`}>
            <Icon name="phone" size={18} />
            <span>
              <small>{t.hotlineLabel}</small>
              {CONTACT.hotlineHN}
            </span>
          </a>
          <CtaButton from="header" className="btn--sm">{t.cta}</CtaButton>
        </div>
      </div>
    </header>
  );
}
