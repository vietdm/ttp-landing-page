import vi from '../content/vi.js';
import SectionHead from './SectionHead.jsx';

export default function Pains() {
  const t = vi.pains;
  return (
    <section className="section pains" aria-labelledby="pains-title">
      <div className="container">
        <SectionHead id="pains-title" eyebrow={t.eyebrow} title={t.title} />
        <ul className="pains__list">
          {t.items.map((q) => (
            <li key={q} className="pains__item" data-reveal>
              <span className="pains__quote" aria-hidden="true">“</span>
              <p>{q}</p>
            </li>
          ))}
        </ul>
        <p className="pains__closing" data-reveal>
          {t.closingA} <strong>{t.closingStrong}</strong> {t.closingB}
        </p>
      </div>
    </section>
  );
}
