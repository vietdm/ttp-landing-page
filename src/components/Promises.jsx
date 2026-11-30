import vi from '../content/vi.js';
import CtaButton from './CtaButton.jsx';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

const ICONS = ['card', 'clock', 'shield', 'eye'];

export default function Promises() {
  const t = vi.promises;
  return (
    <section className="section section--tint promises" aria-labelledby="promises-title">
      <div className="container">
        <SectionHead id="promises-title" eyebrow={t.eyebrow} title={t.title} />
        <ul className="promises__grid">
          {t.items.map((p, i) => (
            <li key={p.title} className="card promises__item" data-reveal>
              <span className="promises__icon"><Icon name={ICONS[i]} size={22} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="center" data-reveal>
          <CtaButton from="promises" className="btn--lg">{t.cta}</CtaButton>
        </div>
      </div>
    </section>
  );
}
