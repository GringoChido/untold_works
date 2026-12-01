import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { CardGrid } from '../components/ProjectCard';
import { StopLead } from '../components/Stop';
import { leads, projectEntries, records, stopPath, stops } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';
import './WorkIndex.css';

/** The chain, top to bottom: each stop, its lead cards, then every record as a linked name with one line. */
export const Work = () => {
  usePageMeta({ ...metadata['/work'], path: '/work' });
  return <Layout className="offer-site wk-page"><Header crumbs={[{ label: 'Work' }]} /><main id="main">
    <header className="wk-head">
      <h1>Work</h1>
      <div className="wk-head-copy">
        <p>One chain, from the first concept to Data Studio. Each of the {projectEntries.length} projects is filed once, under its home stop; the six dots on a card show every stop it reached.</p>
        <nav className="wk-jump" aria-label="Stops on this page"><ol>{stops.map((stop) => <li key={stop.slug}><a href={`#${stop.slug}`}><span>{stop.index}</span> {stop.name}</a></li>)}</ol></nav>
      </div>
    </header>

    <Link className="wk-six" to="/first-six-months">
      <span className="wk-six-kicker">Billiard Factory, June 2026 to now</span>
      <strong>The first six months, on one calendar</strong>
      <span className="wk-six-arrow" aria-hidden="true">→</span>
    </Link>

    {stops.map((stop) => {
      const rest = records(stop);
      return <section key={stop.slug} id={stop.slug} className="wk-stop" aria-labelledby={`wk-${stop.slug}-title`}>
        <header className="wk-stop-head">
          <div><p className="wk-stop-n">{stop.index}</p><h2 id={`wk-${stop.slug}-title`}><Link to={stopPath(stop.slug)}>{stop.name}</Link></h2></div>
          <div><p className="wk-stop-line">{stop.line}</p><p className="wk-stop-ai">{stop.aiLine}</p><StopLead stop={stop} /></div>
        </header>
        <CardGrid projects={leads(stop)} stop={stop} />
        {rest.length > 0 && <ul className="wk-stop-records" aria-label={`More from ${stop.name}`}>
          {rest.map((project) => <li key={project.projectPage} data-card={project.projectPage}>
            <Link to={project.projectPage}><strong>{project.name}</strong><span>{project.line}</span><span className="wk-stop-arrow" aria-hidden="true">→</span></Link>
          </li>)}
        </ul>}
      </section>;
    })}

    <CaseNext next={null} />
  </main><Footer /></Layout>;
};
