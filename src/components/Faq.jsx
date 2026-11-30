import vi from '../content/vi.js';
import { CONTACT } from '../data/site.js';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

// Dùng <details> gốc: mở/đóng bằng bàn phím sẵn, không cần JS.
export default function Faq() {
  const t = vi.faq;
  return (
    <section className="section section--tint faq" aria-labelledby="faq-title">
      <div className="container container--narrow">
        <SectionHead id="faq-title" eyebrow={t.eyebrow} title={t.title} />
        <p className="faq__quick">
          {t.quickPrefix}{' '}
          <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer">{CONTACT.hotlineHN}</a>
        </p>
        <div className="faq__list">
          {t.items.map((it, i) => (
            <details key={it.q} className="faq__item" open={i === 0}>
              <summary>
                <span>{it.q}</span>
                <Icon name="plus" size={20} className="faq__toggle" />
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
