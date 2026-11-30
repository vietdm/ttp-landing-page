import vi from '../content/vi.js';
import CtaButton from './CtaButton.jsx';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

const STATUS_ICON = { yes: 'check', partial: 'minus', no: 'x' };

export default function Layers() {
  const t = vi.layers;
  return (
    <section className="section layers" aria-labelledby="layers-title">
      <div className="container">
        <SectionHead id="layers-title" eyebrow={t.eyebrow} title={t.title} />
        <ol className="layers__list">
          {t.items.map((it, i) => {
            const usual = t.usual[i];
            return (
              <li key={it.title} className="layers__item" data-reveal>
                <span className="layers__num">{i + 1}</span>
                <div className="layers__body">
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
                <dl className="layers__marks">
                  <div className={`mark mark--${usual}`}>
                    <dt>{t.usualLabel}</dt>
                    <dd><Icon name={STATUS_ICON[usual]} size={14} />{t.statusText[usual]}</dd>
                  </div>
                  <div className="mark mark--yes">
                    <dt>{t.oursLabel}</dt>
                    <dd><Icon name="check" size={14} />{t.statusText.yes}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ol>
        <div className="layers__closing" data-reveal>
          <p>{t.closing}</p>
          <CtaButton from="layers">{t.cta}</CtaButton>
        </div>
      </div>
    </section>
  );
}
