import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CardGraphic } from './CardGraphic';
import { Img } from './Img';
import type { Project } from '../data/categories';

type Span = { s2: number; s3: number; s4: number; solo: boolean };
type Props = { project: Project; heading?: 'h2' | 'h3' | 'h4'; eager?: boolean; span?: Span };

/** Size the poster name so its longest word fits the plate and the whole name clears the inset. Units are cqi of the art. */
const posterSize = (name: string, height: number, insetTop: number | null, max: number) => {
  const glyph = 0.47;
  const longest = Math.max(...name.split(/\s+/).map((word) => word.length));
  const room = (insetTop ?? height - 7) - 10;
  for (let size = max; size > 6; size -= 0.5) {
    if (longest * glyph * size > 86) continue;
    const lines = Math.ceil((name.length * glyph * size) / 80);
    if (lines * 0.86 * size <= room) return size;
  }
  return 6;
};

const Art = ({ project, eager }: { project: Project; eager?: boolean }) => {
  const { card } = project;
  const sizes = '(max-width: 559px) 100vw, (max-width: 899px) 50vw, 34vw';
  const style = card.position ? ({ objectPosition: card.position } as CSSProperties) : undefined;
  const image = (src: string, alt: string, className?: string) => src.startsWith('/')
    ? <img src={src} alt={alt} className={className} style={style} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    : <Img src={src} alt={alt} sizes={sizes} className={className} style={style} eager={eager} />;
  if (card.kind === 'image' && card.src) return <div className={`pc-art pc-art--image plate-${card.plate}`}>{image(card.src, card.alt)}</div>;
  if (card.kind === 'logo' && card.src) return <div className={`pc-art pc-art--logo plate-${card.plate}`}>{image(card.src, card.alt, 'pc-logo')}</div>;
  if (card.kind === 'graphic' && card.graphic) return <div className={`pc-art pc-art--graphic plate-${card.plate}`} role="img" aria-label={card.alt}><CardGraphic name={card.graphic} /></div>;
  const nameSize = posterSize(project.name, 75, card.src ? 75 - 7 - 30 : null, 15);
  return (
    <div className={`pc-art pc-art--poster plate-${card.plate}${card.src ? ' has-inset' : ''}`}>
      <span className="pc-poster-name" aria-hidden="true" style={{ fontSize: `${nameSize}cqi` }}>{project.name}</span>
      {card.src && <span className="pc-inset">{image(card.src, card.alt)}</span>}
    </div>
  );
};

/** Every project card has the same four rows (art, title, line, client and year), so cards in a grid row line up on a subgrid. Detail lives on the case page. */
export const ProjectCard = ({ project, heading: Heading = 'h3', eager, span }: Props) => {
  const vars = span && ({ '--s2': span.s2, '--s3': span.s3, '--s4': span.s4 } as CSSProperties);
  return (
    <article className="pc" data-card={project.projectPage} style={vars || undefined}
      data-w2={span && (span.solo || span.s2 > 1) ? '' : undefined} data-w3={span && (span.solo || span.s3 > 1) ? '' : undefined} data-w4={span && (span.solo || span.s4 > 1) ? '' : undefined}>
      <Art project={project} eager={eager} />
      <Heading className="pc-title"><Link to={project.projectPage} className="pf-stretch">{project.name}{' '}<span aria-hidden="true">→</span></Link></Heading>
      <p className="pc-line">{project.line}</p>
      <p className="pc-client">{project.client}{project.year && <span>{project.year}</span>}</p>
    </article>
  );
};

/** Columns for a grid of n cards when the layout allows up to c, and how far the last card stretches to close the row. */
const fit = (n: number, c: number) => {
  const cols = Math.min(n, c);
  const rest = n % cols;
  return { cols, last: rest ? cols - rest + 1 : 1 };
};

/**
 * One grid for every card row on the site. Columns follow the number of cards (one wide card, halves, thirds, quarters),
 * every card is the same size, and an odd last card (or a card on its own) turns sideways to fill its row instead of leaving a hole.
 */
export const CardGrid = ({ projects, heading, max = 3, eagerFirst = false }: { projects: Project[]; heading?: 'h2' | 'h3'; max?: 3 | 4; eagerFirst?: boolean }) => {
  const n = projects.length;
  const [two, three, four] = [fit(n, 2), fit(n, 3), fit(n, max)];
  const vars = { '--c2': two.cols, '--c3': three.cols, '--c4': four.cols } as CSSProperties;
  return (
    <div className="cg" style={vars} data-n={n}>
      {projects.map((project, index) => (
        <ProjectCard key={project.projectPage} project={project} heading={heading} eager={eagerFirst && index < 3}
          span={index === n - 1 ? { s2: two.last, s3: three.last, s4: four.last, solo: n === 1 } : undefined} />
      ))}
    </div>
  );
};
