import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { leads, projectEntries, records, stopPath, stops } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';
import './WorkIndex.css';

const groups = stops.map((stop) => ({ stop, projects: [...leads(stop), ...records(stop)] }));
const portfolio = groups.flatMap(({ projects }) => projects);

/** The chain as an index: each stop, then every project as a linked name with one line, leads first. The picture cards live on the stop pages. */
export const Work = () => {
  usePageMeta({ ...metadata['/work'], path: '/work', portfolio });
  return <Layout className="offer-site wk-page"><Header crumbs={[{ label: 'Work' }]} /><main id="main">
    <header className="wk-head">
      <h1>Work</h1>
      <div className="wk-head-copy">
        <p>{projectEntries.length} projects, from the first idea to the results.</p>
        <nav className="wk-jump" aria-label="Stops on this page"><ol>{stops.map((stop) => <li key={stop.slug}><a href={`#${stop.slug}`}><span>{stop.index}</span> {stop.name}</a></li>)}</ol></nav>
      </div>
    </header>

    <Link className="wk-six" to="/work/billiard-factory-and-c-l-bailey#first-six-months">
      <span className="wk-six-kicker">Billiard Factory, June 2026 to now</span>
      <strong>The first six months, on one calendar</strong>
      <span className="wk-six-arrow" aria-hidden="true">→</span>
    </Link>

    {groups.map(({ stop, projects: all }) => {
      return <section key={stop.slug} id={stop.slug} className="wk-stop" aria-labelledby={`wk-${stop.slug}-title`}>
        <header className="wk-stop-head">
          <div><p className="wk-stop-n">{stop.index}</p><h2 id={`wk-${stop.slug}-title`}><Link to={stopPath(stop.slug)}>{stop.name}</Link></h2></div>
          <p className="wk-stop-line">{stop.line}</p>
        </header>
        <ul className="wk-stop-records" aria-label={`Projects in ${stop.name}`}>
          {all.map((project) => <li key={project.projectPage} data-card={project.projectPage}>
            <Link to={project.projectPage}><strong>{project.name}</strong><span>{project.line}</span><span className="wk-stop-arrow" aria-hidden="true">→</span></Link>
          </li>)}
        </ul>
      </section>;
    })}

    <CaseNext next={null} />
  </main><Footer /></Layout>;
};
