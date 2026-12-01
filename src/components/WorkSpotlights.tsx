import { Link } from 'react-router-dom';
import { Img } from './Img';
import './WorkSpotlights.css';

const highlights = [
  { to: '/work/tierra-cue-line', name: 'Tierra cue collection', label: 'Product design · Approved for February', image: 'tierra-cover.png', alt: 'Cascabel, Brasa and Cauce, the three Tierra cue designs', line: 'I designed the collection, from AI-assisted concepts and pitch to measured factory artwork.' },
  { to: '/work/holiday-gift-guide', name: 'Holiday Gift Guide', label: 'Integrated seasonal campaign', image: 'bf-black-friday-guide-cover.webp', alt: 'Billiard Factory Black Friday Gift Guide campaign', line: 'I directed eight recipient stories across shoppable guides, social, email and streaming TV.' },
] as const;

export function WorkSpotlights() {
  return <div className="work-spotlights" aria-label="Featured Billiard Factory projects">
    {highlights.map(item => <article key={item.to}>
      <Link to={item.to} className="work-spotlight-image"><Img src={item.image} alt={item.alt} sizes="(max-width: 700px) 100vw, 48vw" /></Link>
      <p className="pf-meta">{item.label}</p><h3><Link to={item.to}>{item.name} <span aria-hidden="true">→</span></Link></h3><p>{item.line}</p>
    </article>)}
  </div>;
}
