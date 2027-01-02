import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, lead, align = 'center', dark = false }) {
  return (
    <Reveal className={`sec-head ${align === 'left' ? 'sec-head--left' : ''} ${dark ? 'sec-head--dark' : ''}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {lead ? <p className="sec-lead">{lead}</p> : null}
    </Reveal>
  );
}
