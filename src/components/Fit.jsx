import vi from '../content/vi.js';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

export default function Fit() {
  const t = vi.fit;
  return (
    <section className="section section--tint fit" aria-labelledby="fit-title">
      <div className="container">
        <SectionHead id="fit-title" eyebrow={t.eyebrow} title={t.title} />
        <div className="fit__grid">
          <div className="card fit__col fit__col--yes" data-reveal>
            <h3>{t.yesTitle}</h3>
            <ul>{t.yes.map((x) => <li key={x}><Icon name="check" size={18} />{x}</li>)}</ul>
          </div>
          <div className="card fit__col fit__col--no" data-reveal>
            <h3>{t.noTitle}</h3>
            <ul>{t.no.map((x) => <li key={x}><Icon name="minus" size={18} />{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
