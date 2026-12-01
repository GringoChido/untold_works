import { Link } from 'react-router-dom';
import { leads, records, stopNeighbours, stopPath, type Stop } from '../data/categories';
import { CardGrid } from './ProjectCard';

const count = (stop: Stop) => `${stop.projects.length} ${stop.projects.length === 1 ? 'project' : 'projects'}`;

/** How I lead the work at a stop, in one labelled line. */
export const StopLead = ({ stop, className = 'stop-lead' }: { stop: Stop; className?: string }) => (
  <p className={className}><span>How I lead it</span> {stop.lead}</p>
);

/** Number, name, line, AI line and how I lead it: how every stop opens. */
export const StopHeader = ({ stop, level = 'h1', title }: { stop: Stop; level?: 'h1' | 'h2'; title?: string }) => {
  const Heading = level;
  return (
    <header className="stop-head">
      <div>
        <span className="stop-head-n">{stop.index} / 06</span>
        <Heading id={`stop-${stop.slug}-title`}>{title ?? stop.name}</Heading>
      </div>
      <div>
        <p className="stop-head-line">{stop.line}</p>
        <p className="stop-head-ai">{stop.aiLine}</p>
        <StopLead stop={stop} />
        <p className="stop-head-count">{count(stop)}</p>
      </div>
    </header>
  );
};

/** Lead cards, then the other projects, each on one grid that fills its rows. */
export const StopCards = ({ stop, heading = 'h3' }: { stop: Stop; heading?: 'h2' | 'h3' }) => {
  const rest = records(stop);
  return (
    <>
      <p className="stop-section-label"><span>Lead projects</span><span>{leads(stop).length}</span></p>
      <CardGrid projects={leads(stop)} stop={stop} heading={heading} eagerFirst />
      {rest.length > 0 && <>
        <p className="stop-section-label"><span>More from {stop.name}</span><span>{rest.length}</span></p>
        <CardGrid projects={rest} stop={stop} heading={heading} max={4} />
      </>}
    </>
  );
};

export const StopNav = ({ stop }: { stop: Stop }) => {
  const { previous, next } = stopNeighbours(stop);
  return (
    <nav className="stop-nav" aria-label="Previous and next stop">
      {previous && <Link to={stopPath(previous.slug)} rel="prev"><span>← {previous.index} Previous stop</span><strong>{previous.name}</strong></Link>}
      {next && <Link to={stopPath(next.slug)} rel="next" className="is-next"><span>{next.index} Next stop →</span><strong>{next.name}</strong></Link>}
    </nav>
  );
};
