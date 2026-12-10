import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CardGraphic } from './CardGraphic';
import { Img } from './Img';
import type { Project } from '../data/categories';

type Props = { project: Project; heading?: 'h2' | 'h3' | 'h4'; eager?: boolean };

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

export const CardArt = ({ project, eager }: { project: Project; eager?: boolean }) => {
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
export const ProjectCard = ({ project, heading: Heading = 'h3', eager }: Props) => (
    <article className="pc" data-card={project.projectPage}>
      <CardArt project={project} eager={eager} />
      <Heading className="pc-title"><Link to={project.projectPage} className="pf-stretch">{project.name}{' '}<span aria-hidden="true">→</span></Link></Heading>
      <p className="pc-line">{project.line}</p>
      <p className="pc-client">{project.client}{project.year && <span>{project.year}</span>}</p>
    </article>
);

/** Columns for a grid of n cards when a row holds c: one more column when that fills the row exactly, never fewer than c, so no card grows past its row's size. */
const columns = (n: number, c: number) => (n === c + 1 ? n : c);

/**
 * One grid for every card row on the site. Every card in a grid is the same size: a short last row keeps its cards at that size
 * instead of stretching one to fill the row.
 */
export const CardGrid = ({ projects, heading, max = 3, eagerFirst = false }: { projects: Project[]; heading?: 'h2' | 'h3'; max?: 3 | 4; eagerFirst?: boolean }) => {
  const n = projects.length;
  const vars = { '--c2': 2, '--c3': columns(n, 3), '--c4': columns(n, max) } as CSSProperties;
  return (
    <div className="cg" style={vars} data-n={n}>
      {projects.map((project, index) => (
        <ProjectCard key={project.projectPage} project={project} heading={heading} eager={eagerFirst && index < 3} />
      ))}
    </div>
  );
};
