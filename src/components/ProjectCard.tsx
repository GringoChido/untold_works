import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ChainMarker } from './ChainMarker';
import { Img } from './Img';
import type { Project, Stop } from '../data/categories';

type Props = { project: Project; stop: Stop; size?: 'lead' | 'record'; heading?: 'h2' | 'h3' | 'h4'; eager?: boolean };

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

const Art = ({ project, size, eager }: { project: Project; size: 'lead' | 'record'; eager?: boolean }) => {
  const { card } = project;
  const sizes = size === 'lead' ? '(max-width: 760px) 100vw, 46vw' : '(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 24vw';
  const style = card.position ? ({ objectPosition: card.position } as CSSProperties) : undefined;
  const image = (src: string, alt: string, className?: string) => src.startsWith('/')
    ? <img src={src} alt={alt} className={className} style={style} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    : <Img src={src} alt={alt} sizes={sizes} className={className} style={style} eager={eager} />;
  if (card.kind === 'image' && card.src) return <div className={`pc-art pc-art--image plate-${card.plate}`}>{image(card.src, card.alt)}</div>;
  const portrait = size === 'lead' && card.orientation === 'portrait';
  const height = size === 'record' ? 75 : portrait ? 125 : 66.7;
  const inset = portrait ? 52 : 40;
  const nameSize = posterSize(project.name, height, card.src ? height - 7 - inset * 0.75 : null, portrait ? 17 : 15);
  return (
    <div className={`pc-art pc-art--poster plate-${card.plate}${card.src ? ' has-inset' : ''}`}>
      <span className="pc-poster-name" aria-hidden="true" style={{ fontSize: `${nameSize}cqi` }}>{project.name}</span>
      {card.src && <span className="pc-inset">{image(card.src, card.alt)}</span>}
    </div>
  );
};

/** Every project card is a small poster: artwork, stop, title, one line, client and year, the AI line and the chain marker. */
export const ProjectCard = ({ project, stop, size = project.tier, heading: Heading = 'h3', eager }: Props) => {
  const orientation = size === 'lead' ? project.card.orientation ?? 'landscape' : 'record';
  return (
    <article className={`pc pc--${size} pc--${orientation}`} data-card={project.projectPage}>
      <Art project={project} size={size} eager={eager} />
      {project.card.credit && <p className="pc-credit">{project.card.credit}</p>}
      <p className="pc-meta"><span className="pc-stop"><span>{stop.index}</span> {stop.name}</span><ChainMarker reached={project.stops} home={stop.slug} /></p>
      <Heading className="pc-title"><Link to={project.projectPage} className="pf-stretch">{project.name}{' '}<span aria-hidden="true">→</span></Link></Heading>
      <p className="pc-line">{project.line}</p>
      <p className="pc-client">{project.client}{project.year && <span>{project.year}</span>}</p>
      {project.ai && <p className="pc-ai">{project.ai}</p>}
      {project.chapters && (
        <ul className="pc-chapters" aria-label={`Inside ${project.name}`}>
          {project.chapters.map((chapter) => <li key={chapter.id}><Link to={`${project.projectPage}#${chapter.id}`}>{chapter.name}</Link></li>)}
        </ul>
      )}
    </article>
  );
};

/** Lead cards as a designed set: pairs alternate a wide landscape with a narrower portrait. */
export const LeadGrid = ({ projects, stop, heading, eagerFirst = false }: { projects: Project[]; stop: Stop; heading?: 'h2' | 'h3'; eagerFirst?: boolean }) => (
  <div className="pc-leads">
    {projects.map((project, index) => {
      const partner = projects[index % 2 ? index - 1 : index + 1];
      const own = project.card.orientation ?? 'landscape';
      const span = !partner ? 'span-8' : own === (partner.card.orientation ?? 'landscape') ? 'span-6' : own === 'landscape' ? 'span-7' : 'span-5';
      return <div key={project.projectPage} className={`${span}${index % 2 ? ' is-second' : ''}`}><ProjectCard project={project} stop={stop} size="lead" heading={heading} eager={eagerFirst && index < 2} /></div>;
    })}
  </div>
);

export const RecordGrid = ({ projects, stop, heading }: { projects: Project[]; stop: Stop; heading?: 'h2' | 'h3' }) => (
  <div className="pc-records">
    {projects.map((project) => <ProjectCard key={project.projectPage} project={project} stop={stop} size="record" heading={heading} />)}
  </div>
);
