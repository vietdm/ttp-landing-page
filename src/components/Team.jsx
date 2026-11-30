import vi from '../content/vi.js';
import { COMPANY, TEAM } from '../data/site.js';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

export default function Team() {
  const t = vi.team;
  return (
    <section className="section team" aria-labelledby="team-title">
      <div className="container">
        <SectionHead id="team-title" eyebrow={t.eyebrow} title={t.title} />
        <div className="team__story" data-reveal>
          <p>{t.story}</p>
          <p className="team__motto"><span>{t.mottoLabel}</span>{t.motto}</p>
        </div>
        <ul className="team__grid">
          {TEAM.map(({ key, image }) => {
            const p = t.people[key];
            return (
              <li key={key} className="team__person" data-reveal>
                <img src={image} alt={p.name} width="480" height="595" loading="lazy" />
                <h3>{p.name}</h3>
                <p className="team__role">{p.role}</p>
                <p>{p.bio}</p>
              </li>
            );
          })}
        </ul>
        <div className="team__bottom" data-reveal>
          <div className="team__ina">
            <img src="/images/ina.png" alt="International Nanny Association" width="56" height="56" loading="lazy" />
            <p>{t.inaText}</p>
          </div>
          <div className="team__offices">
            <h3>{t.officesTitle}</h3>
            <ul>
              {COMPANY.addresses.map((a) => (
                <li key={a.text}><Icon name="pin" size={16} /><span><strong>{a.city}:</strong> {a.text}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
