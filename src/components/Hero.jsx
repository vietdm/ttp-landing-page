import vi from '../content/vi.js';
import { CONTACT } from '../data/site.js';
import CtaButton from './CtaButton.jsx';
import Icon from './Icon.jsx';

export default function Hero() {
  const t = vi.hero;
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--pill">{t.eyebrow}</p>
          <h1 id="hero-title">{t.title}</h1>
          <p className="hero__lead">{t.lead}</p>
          <div className="hero__ctas">
            <CtaButton from="hero" className="btn--lg">{t.cta}</CtaButton>
            <a className="btn btn--ghost btn--lg" href={`tel:${CONTACT.hotlineHNTel}`}>
              <Icon name="phone" size={18} />
              <span>{t.callPrefix} {CONTACT.hotlineHN}</span>
            </a>
          </div>
          <p className="hero__note">{t.ctaNote}</p>
          <ul className="hero__facts">
            {t.facts.map((f) => (
              <li key={f}><Icon name="check" size={16} />{f}</li>
            ))}
          </ul>
        </div>
        <div className="hero__visual">
          <div className="hero__photo">
            <img src="/images/hero.webp" alt={t.imageAlt} width="1200" height="630" fetchpriority="high" />
          </div>
          <div className="hero__note-card" aria-label={t.noteTag}>
            <p className="hero__note-tag"><Icon name="card" size={16} />{t.noteTag}</p>
            <ul>
              {t.noteLines.map((l) => (
                <li key={l}><Icon name="check" size={14} />{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
