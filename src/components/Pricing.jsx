import vi from '../content/vi.js';
import { PACKAGES, POPULAR_PACKAGE, PRICES } from '../data/site.js';
import CtaButton from './CtaButton.jsx';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

export default function Pricing() {
  const t = vi.pricing;
  return (
    <section className="section pricing" id="bang-gia" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHead id="pricing-title" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="pricing__grid">
          {PACKAGES.map(({ key, image }) => {
            const p = t.packages[key];
            const popular = key === POPULAR_PACKAGE;
            return (
              <article key={key} className={`card pkg${popular ? ' pkg--popular' : ''}`} data-reveal>
                {popular && <p className="pkg__badge">{t.popular}</p>}
                <img className="pkg__img" src={image} alt={p.imageAlt} width="380" height="282" loading="lazy" />
                <div className="pkg__body">
                  <h3>{p.name}</h3>
                  <p className="pkg__age">{p.age}</p>
                  <p className="pkg__tagline">{p.tagline}</p>
                  <p className="pkg__price">{PRICES[key] || t.priceOnRequest}</p>
                  <ul className="ticks">
                    {p.items.map((it) => <li key={it}><Icon name="check" size={16} />{it}</li>)}
                  </ul>
                  <CtaButton need={key} from={`pricing-${key}`} variant={popular ? 'primary' : 'outline'} className="pkg__cta">
                    {p.cta}
                  </CtaButton>
                </div>
              </article>
            );
          })}
        </div>
        <div className="pricing__extra" data-reveal>
          <p>{t.extraText}</p>
          <CtaButton need="gds-1-1" from="pricing-gds" variant="link">{t.extraCta}</CtaButton>
        </div>
      </div>
    </section>
  );
}
