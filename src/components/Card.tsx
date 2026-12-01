import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { factHref, isExternal, slugify, type Fact, type Visual as VisualData } from '../data/categories';
import { Visual } from './visuals/Visual';

type Props = {
  name: string;
  visual: VisualData;
  caption?: string;
  credit?: string;
  facts: Fact[];
  nameTo: string;
  eager?: boolean;
};

const hostOf = (href: string): string => new URL(href).hostname.replace(/^www\./, '');

const FactValue = ({ fact }: { fact: Fact }) => {
  if (!fact.href) return <span>{fact.value}</span>;
  if (isExternal(fact.href)) {
    return (
      <a href={fact.href} target="_blank" rel="noopener noreferrer" aria-label={fact.value + ' ' + hostOf(fact.href)}>
        {fact.value}
      </a>
    );
  }
  return <Link to={factHref(fact.href)}>{fact.value}</Link>;
};

/** Image tags move out of the frame into the credit line, so every frame in a group shows the whole picture. */
export const Card = ({ name, visual, caption, credit, facts, nameTo, eager }: Props) => {
  const image = visual.type === 'image';
  const position = 'position' in visual && typeof visual.position === 'string' ? visual.position : undefined;
  return (
    <article id={slugify(name)} className="wk-card">
      <Link to={nameTo} tabIndex={-1} aria-hidden="true" className="wk-card-media" style={position ? ({ '--wk-position': position } as CSSProperties) : undefined}>
        <Visual visual={image ? { ...visual, tag: null } : visual} sizes="(min-width: 768px) 48vw, 100vw" size="grid" eager={eager} />
      </Link>
      {image && (visual.tag || credit) && <p className="wk-card-credit">{visual.tag && <strong>{visual.tag}</strong>} {credit}</p>}
      <h2 className="wk-card-name">
        <Link to={nameTo}>{name}{'\u00a0'}<span aria-hidden="true">→</span></Link>
      </h2>
      {caption && <p className="wk-card-caption">{caption}</p>}
      <details className="wk-card-facts">
        <summary>Project facts</summary>
        <div className="rows">
          {facts.map((fact) => <div key={fact.label}><span>{fact.label}</span><FactValue fact={fact} /></div>)}
        </div>
      </details>
    </article>
  );
};
