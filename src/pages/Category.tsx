import './ConnectedOffer.css';
import { CaseNext } from '../components/CaseNext';
import { Faq, faqFor } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { type Plate, ProblemBoard } from '../components/ProblemBoard';
import { CardGrid } from '../components/ProjectCard';
import { StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { leads, records, stopBySlug, stopPath } from '../data/categories';
import problems from '../data/caseProblems.json';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';

const pages = metadata as Record<string, { title: string; description: string }>;
const problemFor = problems as Record<string, string>;
const count = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const plates: Plate[] = ['orange', 'teal', 'sage', 'oxblood'];

/** A stop page: the stop, its line and AI line, the Holiday thread, a board of the problems its lead projects answered, lead cards and records on riso bands, then the next stop. */
export const Category = ({ slug }: { slug: string }) => {
  const stop = stopBySlug(slug);
  const path = stopPath(stop.slug);
  usePageMeta({ ...pages[path], path });
  const lead = leads(stop);
  const rest = records(stop);

  return (
    <Layout className="offer-site stop-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main" className="flex flex-col">
        <StopHeader stop={stop} />
        <ThroughLine stop={stop} />
        <ProblemBoard
          id={`${stop.slug}-problems-title`}
          title={<>{count[lead.length]} problems. <em>{count[lead.length]} campaigns.</em></>}
          intro="Each one started as a real problem, and each one ran as one plan across the channels its audience uses."
          rows={lead.map((project, index) => ({ href: project.projectPage, plate: plates[index % plates.length], problem: problemFor[project.projectPage] ?? '', name: project.name, fix: project.line }))}
        />
        <section className="stop-band rb-band rb-band--paper" aria-label={`Lead ${stop.name} projects`}>
          <p className="stop-section-label"><span>Lead projects</span><span>{lead.length}</span></p>
          <CardGrid projects={lead} heading="h3" eagerFirst />
        </section>
        {rest.length > 0 && <section className="stop-band rb-band rb-band--sage" aria-label={`More from ${stop.name}`}>
          <p className="stop-section-label"><span>More from {stop.name}</span><span>{rest.length}</span></p>
          <CardGrid projects={rest} heading="h3" max={4} />
        </section>}
        {faqFor(path).length > 0 && <Faq path={path} plate="teal" title={`${stop.name} questions, answered.`} intro="What teams ask before a launch. Anything else, just ask." />}
        <StopNav stop={stop} />
        <CaseNext next={null} />
      </main>
      <Footer />
    </Layout>
  );
};
