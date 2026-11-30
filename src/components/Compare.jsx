import vi from '../content/vi.js';
import SectionHead from './SectionHead.jsx';

export default function Compare() {
  const t = vi.compare;
  const ours = t.columns.length - 1;
  return (
    <section className="section compare" aria-labelledby="compare-title">
      <div className="container">
        <SectionHead id="compare-title" eyebrow={t.eyebrow} title={t.title} />
        <p className="compare__hint">{t.scrollHint}</p>
        <div className="compare__scroll" role="region" aria-labelledby="compare-title" tabIndex={0} data-reveal>
          <table className="compare__table">
            <thead>
              <tr>
                <td />
                {t.columns.map((c, i) => (
                  <th key={c} scope="col" className={i === ours ? 'is-ours' : undefined}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={i === ours ? 'is-ours' : undefined}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="compare__note" data-reveal>{t.note}</p>
      </div>
    </section>
  );
}
