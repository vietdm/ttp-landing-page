import vi from '../content/vi.js';
import CtaButton from './CtaButton.jsx';
import SectionHead from './SectionHead.jsx';

export default function Process() {
  const t = vi.process;
  return (
    <section className="section section--tint process" id="quy-trinh" aria-labelledby="process-title">
      <div className="container">
        <SectionHead id="process-title" eyebrow={t.eyebrow} title={t.title} />
        <ol className="process__steps">
          {t.steps.map((s, i) => (
            <li key={s.title} data-reveal>
              <span className="process__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="center" data-reveal>
          <CtaButton from="process">{t.cta}</CtaButton>
        </div>
      </div>
    </section>
  );
}
