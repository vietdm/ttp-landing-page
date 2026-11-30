import vi from '../content/vi.js';
import SectionHead from './SectionHead.jsx';

export default function DayAfter() {
  const t = vi.day;
  return (
    <section className="section section--tint day" aria-labelledby="day-title">
      <div className="container day__grid">
        <div>
          <SectionHead id="day-title" eyebrow={t.eyebrow} title={t.title} />
          <ol className="day__timeline">
            {t.items.map((it) => (
              <li key={it.time} data-reveal>
                <time>{it.time}</time>
                <p>{it.text}</p>
              </li>
            ))}
          </ol>
          <p className="day__closing" data-reveal>{t.closing}</p>
          <p className="fine">{t.note}</p>
        </div>
        <div className="day__visual" data-reveal>
          <img src="/images/play.webp" alt={t.imageAlt} width="669" height="513" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
