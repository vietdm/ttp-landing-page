export default function SectionHead({ eyebrow, title, lead, id, align = 'left' }) {
  return (
    <div className={`section-head section-head--${align}`} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}
