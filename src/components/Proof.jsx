import { useState } from 'react';
import vi from '../content/vi.js';
import { CONTACT, STATS, VIDEO_ID } from '../data/site.js';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

// Video chỉ tải iframe khi bấm, để trang nhẹ.
function LiteVideo({ id, title, label }) {
  const [on, setOn] = useState(false);
  return (
    <div className="video">
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video__poster" onClick={() => setOn(true)} aria-label={`${label}: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" width="480" height="360" />
          <span className="video__play"><Icon name="play" size={28} /></span>
        </button>
      )}
      <p className="video__title">{title}</p>
    </div>
  );
}

export default function Proof() {
  const t = vi.proof;
  return (
    <section className="section section--navy proof" aria-labelledby="proof-title">
      <div className="container">
        <SectionHead id="proof-title" eyebrow={t.eyebrow} title={t.title} />
        <ul className="proof__stats">
          {STATS.map((s) => (
            <li key={s.key} data-reveal>
              {s.key === 'ina' ? (
                <img src="/images/ina.png" alt="INA" width="64" height="64" className="proof__ina" />
              ) : (
                <strong>{s.value}</strong>
              )}
              <span>{t.stats[s.key]}</span>
            </li>
          ))}
        </ul>
        <p className="fine fine--light">{t.statsNote}</p>

        <div className="proof__media">
          <div data-reveal>
            <h3 className="proof__sub">{t.videosTitle}</h3>
            <LiteVideo id={VIDEO_ID} title={t.videoTitle} label={t.videoLabel} />
          </div>
          <div className="proof__app" data-reveal>
            <div>
              <h3>{t.appTitle}</h3>
              <p>{t.appText}</p>
            </div>
            <div className="proof__stores">
              <a className="btn btn--light btn--sm" href={CONTACT.appStore} target="_blank" rel="noopener noreferrer">{t.appStore}</a>
              <a className="btn btn--light btn--sm" href={CONTACT.googlePlay} target="_blank" rel="noopener noreferrer">{t.googlePlay}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
