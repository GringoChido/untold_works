import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { ProjectCard } from '../components/ProjectCard';
import { StopHeader } from '../components/Stop';
import { leads, projectEntries, records, stops, type Project, type Stop } from '../data/categories';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';

const Note = ({ project }: { project: Project }) => (
  <p className="cr-note">{project.card.kind} · {project.card.src ?? 'no inset'} · {project.card.plate}{project.card.orientation ? ` · ${project.card.orientation}` : ''}</p>
);

const Group = ({ stop }: { stop: Stop }) => (
  <section className="cr-stop" aria-labelledby={`stop-${stop.slug}-title`}>
    <StopHeader stop={stop} level="h2" />
    <div className="cr-grid cr-grid--lead">{leads(stop).map((project) => <div key={project.projectPage}><ProjectCard project={project} stop={stop} size="lead" /><Note project={project} /></div>)}</div>
    {records(stop).length > 0 && <div className="cr-grid cr-grid--record">{records(stop).map((project) => <div key={project.projectPage}><ProjectCard project={project} stop={stop} size="record" /><Note project={project} /></div>)}</div>}
  </section>
);

/** For approval only: every card and stop header on one page. Not indexed, not in the sitemap or any navigation. Remove before production. */
export const CardsReview = () => {
  usePageMeta({ title: 'Cards review | Untold.works', description: 'Every project card and stop header on one page, for review before launch.', path: '/cards-review', noindex: true });
  return <Layout className="offer-site cr-page"><Header crumbs={[{ label: 'Cards review' }]} /><main id="main">
    <header className="cr-head">
      <h1>Cards review</h1>
      <p>All {projectEntries.length} cards and the six stop headers, grouped by stop. Under each card: art kind, source file, plate colour and orientation. This page is not indexed or linked; remove it before production.</p>
    </header>
    {stops.map((stop) => <Group key={stop.slug} stop={stop} />)}
  </main><Footer /></Layout>;
};
