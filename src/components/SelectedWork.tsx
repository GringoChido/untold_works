import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Img } from './Img';
import { featuredCases, leadCase, moreWork, type Frame, type FeaturedCase, type WorkPreview } from '../data/portfolio';

const FrameImage = ({ frame, sizes, decorative = false }: { frame: Frame; sizes: string; decorative?: boolean }) => {
  const style: CSSProperties | undefined = frame.position ? { objectPosition: frame.position } : undefined;
  const alt = decorative ? '' : frame.alt;
  if (frame.src.startsWith('/')) return <img src={frame.src} srcSet={frame.srcSet} sizes={frame.srcSet ? sizes : undefined} width={frame.width} height={frame.height} alt={alt} style={style} loading="lazy" decoding="async" />;
  return <Img src={frame.src} alt={alt} sizes={sizes} style={style} />;
};

export function LeadCase({ headingLevel = 3, frames = leadCase.frames }: { headingLevel?: 2 | 3; frames?: Frame[] }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return <article className="pf-lead">
    <div className="pf-lead-frames">{frames.map((frame, i) => <figure key={frame.src} data-reveal>
      <Link to={leadCase.to} tabIndex={-1} aria-hidden="true" className={`pf-frame pf-plate pf-plate--${i ? 'orange' : 'oxblood'}`}><FrameImage frame={frame} sizes="(max-width: 760px) 100vw, 48vw" decorative /></Link>
      <figcaption>{frame.caption}</figcaption>
    </figure>)}</div>
    <div className="pf-lead-body">
      <div>
        <p className="pf-meta">{leadCase.client}<span>{leadCase.period}</span></p>
        <Heading className="pf-case-title"><Link to={leadCase.to}>{leadCase.title}</Link></Heading>
        <ul className="pf-scope" aria-label="Scope">{leadCase.scope.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div>
        <p className="pf-lead-idea">{leadCase.idea}</p>
        <Link className="pf-link" to={leadCase.to}>Read the case study <span aria-hidden="true">→</span></Link>
      </div>
      <dl className="pf-role">
        <div><dt>My role</dt><dd>{leadCase.role}</dd></div>
        <div><dt>With</dt><dd>{leadCase.with}</dd></div>
      </dl>
    </div>
  </article>;
}

export function FeaturedCases({ headingLevel = 3, cases = featuredCases, showDetails = true }: { headingLevel?: 2 | 3; cases?: FeaturedCase[]; showDetails?: boolean }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return <div className="pf-cases">{cases.map((item, i) => <article key={item.to} className="pf-case" data-reveal>
    <div className={`pf-frame pf-frame--tall pf-plate pf-plate--${i % 2 ? 'orange' : 'oxblood'}`}>
      <FrameImage frame={item.frame} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 31vw" />
    </div>
    {item.frame.caption && <p className="pf-credit">{item.frame.caption}</p>}
    <p className="pf-meta">{item.client}{item.period && <span>{item.period}</span>}</p>
    <Heading className="pf-case-title"><Link to={item.to} className="pf-stretch">{item.title}</Link></Heading>
    <p className="pf-case-idea">{item.idea}</p>
    {showDetails && <p className="pf-case-role">{item.role}</p>}
    {showDetails && item.status && <p className="pf-status-line">{item.status}</p>}
  </article>)}</div>;
}

export function MoreWork({ items = moreWork }: { items?: readonly WorkPreview[] }) {
  return <ul className="pf-range" aria-label="More work">{items.map((item, i) => <li key={item.to} className="pf-range-card" data-reveal>
    <div className={`pf-frame pf-frame--range pf-plate pf-plate--${i % 2 ? 'oxblood' : 'orange'}`}><Img src={item.image} alt={item.alt} sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 31vw" /></div>
    <p className="pf-credit">{item.caption}</p>
    <h4><Link to={item.to} className="pf-stretch">{item.name} <span aria-hidden="true">→</span></Link></h4>
    <p className="pf-range-line">{item.line}</p>
    <p className="pf-range-role">{item.role}</p>
  </li>)}</ul>;
}
