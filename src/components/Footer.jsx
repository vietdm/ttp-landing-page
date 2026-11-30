import vi from '../content/vi.js';
import { COMPANY, CONTACT } from '../data/site.js';

export default function Footer() {
  const t = vi.footer;
  return (
    <footer className="site-footer">
      <div className="site-footer__pro">
        <div className="container site-footer__pro-inner">
          <p>{t.proTitle}</p>
          <div>
            <a href={CONTACT.training} target="_blank" rel="noopener noreferrer">{t.training}</a>
            <a href={CONTACT.careers} target="_blank" rel="noopener noreferrer">{t.careers}</a>
          </div>
        </div>
      </div>
      <div className="container site-footer__grid">
        <div>
          <img src="/images/logo-footer.png" alt="Trông Trẻ Pro" width="281" height="66" loading="lazy" className="site-footer__logo" />
          <p>{t.tagline}</p>
          <p className="site-footer__company">{COMPANY.name}<br />{t.codeLabel}: {COMPANY.code}</p>
        </div>
        <div>
          <h2>{t.contactTitle}</h2>
          <ul>
            <li>{t.hn}: <a href={`tel:${CONTACT.hotlineHNTel}`}>{CONTACT.hotlineHN}</a></li>
            <li>{t.hcm}: <a href={`tel:${CONTACT.hotlineHCMTel}`}>{CONTACT.hotlineHCM}</a></li>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>
        <div>
          <h2>{t.officesTitle}</h2>
          <ul>{COMPANY.addresses.map((a) => <li key={a.text}>{a.text}</li>)}</ul>
        </div>
        <div>
          <h2>{t.followTitle}</h2>
          <ul>
            <li><a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
            <li><a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">Zalo</a></li>
            <li><a href={CONTACT.appStore} target="_blank" rel="noopener noreferrer">App Store</a> · <a href={CONTACT.googlePlay} target="_blank" rel="noopener noreferrer">Google Play</a></li>
          </ul>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <p>{t.rights}</p>
      </div>
    </footer>
  );
}
