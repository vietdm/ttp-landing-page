import vi from '../content/vi.js';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

const GROUP_ICONS = ['heart', 'home', 'eye', 'shield'];

export default function WhatYouGet() {
  const t = vi.get;
  return (
    <section className="section get" aria-labelledby="get-title">
      <div className="container">
        <SectionHead id="get-title" eyebrow={t.eyebrow} title={t.title} />
        <div className="get__grid">
          {t.groups.map((g, i) => (
            <article key={g.title} className="card get__card" data-reveal>
              <span className="get__icon"><Icon name={GROUP_ICONS[i]} size={22} /></span>
              <h3>{g.title}</h3>
              <ul className="ticks">
                {g.items.map((it) => (
                  <li key={it}><Icon name="check" size={16} />{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
