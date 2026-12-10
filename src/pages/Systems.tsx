import './ConnectedOffer.css';
import './Systems.css';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Faq } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { type Plate, ProblemBoard } from '../components/ProblemBoard';
import { ProjectCard } from '../components/ProjectCard';
import { StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { entryFor, stopBySlug, stopPath } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';

const pages = metadata as Record<string, { title: string; description: string }>;

type System = {
  id: string;
  route: string;
  plate: Plate;
  job: string;
  /** The team's problem, as each case records it, and the fix in one line. */
  problem: string;
  fix: string;
  title: string;
  line: string;
  flow: string[];
  chips: string[];
  credit?: string;
};

const systems: System[] = [
  {
    id: 'engine-room',
    route: '/work/engine-room',
    plate: 'paper',
    job: 'Plan and approve',
    problem: 'Briefs, assets, approvals and schedules, with no one place to check them.',
    fix: 'One brief. Every piece carries an owner, a status and a date.',
    title: 'One brief runs the whole campaign.',
    line: 'Briefs, assets, owners, approvals and dates live in one place, so anyone can see what is approved and when it runs.',
    flow: ['Plan', 'Make', 'Launch', 'Measure', 'Adjust'],
    chips: ['131 planned deliverables in Home Field', '28 emails in review', 'Paid, Organic, Email, Production and SEO lanes'],
    credit: 'I designed and built it with Claude Code.',
  },
  {
    id: 'content-factory',
    route: '/work/content-factory',
    plate: 'teal',
    job: 'Publish every day',
    problem: 'Two brands needed a post and a story every day, each checked against the real product.',
    fix: 'AI drafts it. A person approves it. It publishes on schedule.',
    title: 'A post and a story, every day.',
    line: 'AI drafts from product references. A person checks each image against the real product, then it publishes on schedule.',
    flow: ['Product reference', 'AI draft', 'Human approval', 'Published'],
    chips: ['Billiard Factory and C.L. Bailey', 'Approval by email', 'Facebook and Instagram'],
    credit: 'I designed and directed it. The team built it.',
  },
  {
    id: 'c-l-bailey-portal',
    route: '/work/c-l-bailey-portal-and-concierge',
    plate: 'orange',
    job: 'Answer buyers, equip dealers',
    problem: 'C.L. Bailey sells through dealers, so buyers need answers before they meet one.',
    fix: 'An AI concierge answers fit and product questions, then finds the dealer.',
    title: 'Answer the buyer. Then find the dealer.',
    line: 'The bilingual site’s AI concierge compares tables and room fit, then hands the buyer to a dealer. Dealers sign in for product and brand files.',
    flow: ['Buyer question', 'AI concierge', 'Dealer finder', 'Dealer portal'],
    chips: ['English and Spanish', 'No invented prices or lead times', 'Private dealer portal'],
  },
  {
    id: 'omi',
    route: '/work/omi-lead-intake',
    plate: 'oxblood',
    job: 'Route every inquiry',
    problem: 'OMI Growth needed every inquiry in front of Sales.',
    fix: 'Each form becomes a CRM record Sales can assign.',
    title: 'Every inquiry becomes a record.',
    line: 'I directed OMI’s brand video, and Untold.works connected OMI Growth’s inquiry form to its sales CRM.',
    flow: ['Form submission', 'CRM record', 'Sales owner'],
    chips: ['OMI Growth', '2024 to 2025', 'Film cut for 16:9, square and vertical'],
  },
  {
    id: 'tekniplex',
    route: '/work/tekniplex',
    plate: 'sage',
    job: 'Share in a scan',
    problem: 'Reps traded contact details by hand, and marketing needed the brand kept consistent.',
    fix: 'A scan opens a branded card. Marketing manages the design.',
    title: 'A business card for the trade-show floor.',
    line: 'Reps fill in one form. A scan opens their branded card, and the pass lives in their phone’s wallet.',
    flow: ['Request form', 'Branded card', 'QR code', 'Wallet pass'],
    chips: ['Deployed across TekniPlex divisions', 'Apple Wallet and Google Wallet', 'Multilingual'],
    credit: 'Project lead for the agency Ingenia.',
  },
];

/** At Billiard Factory the systems run as one line, and the response feeds the next plan. */
const line = [
  { name: 'Engine Room', verb: 'Plans it.', body: 'One brief, with owners and dates.', to: '/work/engine-room' },
  { name: 'Content Factory', verb: 'Publishes it.', body: 'Approved posts, on schedule.', to: '/work/content-factory' },
  { name: 'Landing page', verb: 'Catches it.', body: 'A GoHighLevel lead form.', to: '/work/landing-pages' },
  { name: 'CRM', verb: 'Hands it to Sales.', body: 'The customer record.' },
  { name: 'Data Studio', verb: 'Reads it back.', body: 'Response and recorded sales.', to: '/data-studio' },
];

const n = (index: number) => String(index + 1).padStart(2, '0');
const nameOf = (route: string) => entryFor(route)?.project.name ?? '';

const Chapter = ({ system, index }: { system: System; index: number }) => {
  const entry = entryFor(system.route);
  return (
    <section id={system.id} className={`sy-chapter rb-band rb-band--${system.plate}`} aria-labelledby={`${system.id}-title`}>
      <div className="sy-chapter-grid">
        <div className="rb-copy">
          <span className="rb-tag"><span>{n(index)}</span> {system.job}</span>
          <h2 id={`${system.id}-title`} className="rb-h2">{system.title}</h2>
          <p className="rb-line">{system.line}</p>
          <ol className="sy-flow" aria-label={`How ${nameOf(system.route)} works`}>
            {system.flow.map((step, at) => (
              <li key={step} style={{ '--i': at } as CSSProperties}><span>{n(at)}</span>{step}</li>
            ))}
          </ol>
          <ul className="rb-chips">{system.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
          {system.credit && <p className="sy-credit">{system.credit}</p>}
        </div>
        {entry && <ProjectCard project={entry.project} heading="h3" />}
      </div>
    </section>
  );
};

const Loop = () => (
  <section className="sy-loop rb-band rb-band--ink" aria-labelledby="sy-loop-title">
    <div className="pb-head">
      <h2 id="sy-loop-title" className="rb-h2">At Billiard Factory, <em>they run as one line.</em></h2>
      <p>One campaign moves through every system. The response comes back and shapes the next plan.</p>
    </div>
    <ol className="sy-loop-line">
      {line.map((stage, index) => {
        const body = <><span className="sy-loop-n">{n(index)}</span><strong>{stage.name}</strong><span className="sy-loop-verb">{stage.verb}</span><span>{stage.body}</span></>;
        return <li key={stage.name} style={{ '--i': index } as CSSProperties}>{stage.to ? <Link to={stage.to}>{body}</Link> : <div>{body}</div>}</li>;
      })}
    </ol>
    <p className="sy-loop-back"><span aria-hidden="true">↺</span> The evidence shapes the next plan.</p>
  </section>
);

/** The Systems stop: the problem, five systems wired to five problems, then a chapter for each system. */
export const Systems = () => {
  const stop = stopBySlug('systems');
  const path = stopPath(stop.slug);
  usePageMeta({ ...pages[path], path });

  return (
    <Layout className="offer-site stop-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main" className="flex flex-col">
        <StopHeader stop={stop} />
        <ThroughLine stop={stop} />
        <ProblemBoard
          id="systems-problems-title"
          title={<>Five problems. <em>Five systems.</em></>}
          intro="Each one started as a real team’s problem. Each one became a system that team can run again."
          rows={systems.map((system) => ({ href: `#${system.id}`, plate: system.plate, problem: system.problem, name: nameOf(system.route), fix: system.fix }))}
        />
        {systems.map((system, index) => <Chapter key={system.id} system={system} index={index} />)}
        <Loop />
        <Faq path={path} plate="orange" title="Systems questions, answered." intro="What teams ask before they build one. Anything else, just ask." />
        <StopNav stop={stop} />
        <CaseNext next={null} />
      </main>
      <Footer />
    </Layout>
  );
};
