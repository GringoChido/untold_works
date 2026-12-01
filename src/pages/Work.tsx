import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Img } from '../components/Img';
import { CaseNext } from '../components/CaseNext';
import { WorkSpotlights } from '../components/WorkSpotlights';
import { FeaturedCases, LeadCase, MoreWork } from '../components/SelectedWork';
import { categories, projectCount } from '../data/categories';
import { recordClient, recordRole, recordStatus } from '../data/projectRecords';
import { studioViews } from '../data/dataStudio';
import { featuredCases, moreWork } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import metadata from '../data/seo.json';
import './ConnectedOffer.css';
import './WorkIndex.css';

const moreRows = [
  { to: '/work/landing-pages', name: 'Billiard Factory landing pages', line: 'Ten campaign pages, eight live, with the sales team’s CRM set up first.', role: 'Through Untold.works; several adapted by the team' },
];

const studioAreas = [
  { name: 'Marketing', color: 'var(--riso-orange)', line: 'Where the campaign runs and what response it earns.' },
  { name: 'Sales', color: '#efa178', line: 'Who is waiting for a reply, and where interest becomes a sale.' },
  { name: 'Experience', color: 'var(--riso-orange)', line: 'How people arrive, and where the site helps or loses them.' },
  { name: 'Leadership', color: '#efa178', line: 'What needs attention, what might explain it and what was decided.' },
] as const;

const disciplineArt: Record<string, { src: string; alt: string; credit: string; position?: string }> = {
  'brand-and-product': { src: 'tierra-cover.png', alt: 'AI concept renders of the Cascabel, Brasa and Cauce cue butts against terracotta', credit: 'Tierra cue line. AI concept render.' },
  platforms: { src: 'clbailey-concierge.jpg', alt: 'The clbailey.com home page with the AI showroom concierge open', credit: 'C.L. Bailey website and AI concierge. Site screenshot.', position: '100% 50%' },
  websites: { src: 'savor-site.jpg', alt: 'The savor.it home page: Feel good fats from scratch', credit: 'Savor website, with IDW Studio. Site screenshot.' },
  campaigns: { src: 'glasper-r-r-now-still.jpg', alt: 'Frame from the Robert Glasper R+R=NOW record-release and tour film', credit: 'R+R=NOW release film, which I directed, shot and edited.' },
};

type Row = { to: string; name: string; client?: string; role?: string; status?: string };
type Group = { id: string; name: string; rows: Row[] };

const archiveName: Record<string, string> = { '/work/off-storis': 'Shopify transition' };

const archive: Group[] = [
  { id: 'overviews', name: 'Overviews', rows: [
    { to: '/work/billiard-factory-and-c-l-bailey', name: 'Billiard Factory & C.L. Bailey', client: 'Billiard Factory · C.L. Bailey', role: 'Head of Brand & Concept (contract)', status: 'Ongoing since 2025' },
    { to: '/data-studio', name: 'Data Studio', client: 'Billiard Factory · C.L. Bailey', role: 'Built through Untold.works for the team', status: 'Working and private' },
    { to: '/work/robert-glasper-blue-note', name: 'Robert Glasper & Blue Note', client: 'Robert Glasper · Blue Note', role: 'Release team, films, residency and festival content' },
    { to: '/work/holiday-gift-guide', name: 'Holiday Gift Guide', client: 'Billiard Factory', role: 'Campaign concept, creative direction, AI imagery, social and streaming TV', status: '2026 seasonal campaign' },
    { to: '/work/other-projects', name: 'Other projects', client: 'Savor, Noxguard and others' },
  ] },
  ...categories.map((category) => ({
    id: category.slug,
    name: category.name,
    rows: [...category.music, ...category.projects].map((project) => ({
      to: project.projectPage,
      name: archiveName[project.projectPage] ?? project.name,
      client: recordClient(project),
      role: recordRole(project),
      status: recordStatus(project),
    })),
  })),
];
const archiveTotal = archive.reduce((sum, group) => sum + group.rows.length, 0);

const contents = [
  { id: 'selected', label: 'Selected work', count: `${featuredCases.length + 2} stories` },
  { id: 'more-work', label: 'More range', count: `${moreWork.length + moreRows.length} projects` },
  { id: 'archive', label: 'Archive', count: `${archiveTotal} records` },
  { id: 'disciplines', label: 'Disciplines', count: `${categories.length} collections` },
];

const Archive = () => {
  const [enhanced, setEnhanced] = useState(false);
  const [filter, setFilter] = useState('all');
  const groups = useRef<Record<string, HTMLDetailsElement | null>>({});
  useEffect(() => {
    if ('__UNTOLD_PRERENDER__' in window) return;
    setEnhanced(true);
    if (window.matchMedia('(max-width: 767px)').matches) archive.slice(1).forEach((group) => {
      const details = groups.current[group.id];
      if (details) details.open = false;
    });
  }, []);
  const choose = (id: string) => {
    setFilter(id);
    const details = groups.current[id];
    if (details) details.open = true;
  };
  const active = archive.find((group) => group.id === filter);

  return <>
    {enhanced && <div className="wk-filters" role="group" aria-label="Show records by discipline">
      {[{ id: 'all', name: 'All', count: archiveTotal }, ...archive.map((group) => ({ id: group.id, name: group.name, count: group.rows.length }))].map((option) =>
        <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => choose(option.id)}>{option.name} <span>{option.count}</span></button>)}
    </div>}
    <p className="wk-archive-status" aria-live="polite">{active ? `Showing ${active.rows.length} of ${archiveTotal} records: ${active.name}` : `Showing all ${archiveTotal} records`}</p>
    <div className="wk-archive-cols" aria-hidden="true"><span>Project</span><span>Client or artist</span></div>
    {archive.map((group) => <details key={group.id} className="wk-group" open hidden={Boolean(active) && active !== group} ref={(details) => { groups.current[group.id] = details; }}>
      <summary><strong>{group.name}</strong> <span>{group.rows.length} records</span></summary>
      <table role="table" className="wk-table">
        <caption className="sr-only">{group.name}</caption>
        <thead role="rowgroup" className="sr-only"><tr role="row"><th role="columnheader" scope="col">Project</th><th role="columnheader" scope="col">Client or artist</th><th role="columnheader" scope="col">Role and status</th></tr></thead>
        <tbody role="rowgroup">{group.rows.map((row) => <tr key={row.to} role="row">
          <th role="rowheader" scope="row"><Link to={row.to}>{row.name}</Link></th>
          <td role="cell" className={row.client === row.name ? 'wk-cell-client wk-cell-same' : 'wk-cell-client'}>{row.client}</td>
          <td role="cell" className="wk-cell-line">{row.role}{row.role && row.status && ' · '}{row.status && <span>{row.status}</span>}</td>
        </tr>)}</tbody>
      </table>
    </details>)}
  </>;
};

export const Work = () => {
  usePageMeta({ ...metadata['/work'], path: '/work' });
  const page = useReveal<HTMLElement>();
  return <Layout className="offer-site wk-page"><Header crumbs={[{ label: 'Work' }]} /><main id="main" ref={page}>
    <header className="wk-head">
      <h1>Work</h1>
      <div className="wk-head-copy">
        <p>Stories, brands, experiences and tools. A selection of the problems I’ve helped solve, followed by the wider body of work.</p>
        <div className="wk-head-actions">
          <Link className="pf-btn" to="/resume">Résumé <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/contact">Contact <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <nav className="wk-toc" aria-label="On this page"><ul>{contents.map((item) =>
        <li key={item.id}><a href={'#' + item.id}><strong>{item.label}</strong><span>{item.count}</span><span className="wk-toc-arrow" aria-hidden="true">↓</span></a></li>)}</ul></nav>
    </header>

    <section className="pf-section wk-selected" id="selected" aria-labelledby="selected-title">
      <header className="pf-head">
        <h2 id="selected-title">Selected work</h2>
        <p>Five stories chosen for range: a brand and its customer journey, an artist’s world, years of music storytelling, a hospitality launch and the system that brings the response back.</p>
        <a className="pf-link" href="#archive">Go to the archive <span aria-hidden="true">↓</span></a>
      </header>
      <LeadCase />
          <WorkSpotlights />
      <FeaturedCases />

      <article className="wk-studio" aria-labelledby="studio-title">
        <div className="wk-studio-top">
          <div>
            <p className="pf-meta">Data Studio<span>Billiard Factory &amp; C.L. Bailey</span></p>
            <h3 id="studio-title" className="wk-studio-title"><Link to="/data-studio">The next test starts from evidence.</Link></h3>
          </div>
          <div className="wk-studio-copy">
            <p>A working tool that brings campaign response, website behavior, CRM follow-up and recorded sales into one picture, so the next image, message, page or media test starts from evidence. AI helps prepare the analysis. People decide, act in their own tools and review the result.</p>
            <dl className="wk-studio-role">
              <div><dt>Credit</dt><dd>Built through Untold.works for the Billiard Factory team.</dd></div>
              <div><dt>Status</dt><dd>Working and private. The views are named here; no client data is shown.</dd></div>
            </dl>
            <Link className="pf-link" to="/data-studio">Explore the Data Studio chapter <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <p className="wk-studio-label"><strong>Fourteen views</strong> <span>in four areas</span></p>
        <div className="wk-areas">{studioAreas.map((area) => <div key={area.name} className="wk-area" style={{ '--area': area.color } as CSSProperties} data-reveal>
          <p className="wk-area-name">{area.name}</p>
          <p className="wk-area-line">{area.line}</p>
          <ul>{studioViews.filter((view) => view.group === area.name).map((view) => <li key={view.name}>{view.name}</li>)}</ul>
        </div>)}</div>
      </article>
    </section>

    <section className="wk-more" id="more-work" aria-labelledby="more-title">
      <div className="wk-more-head">
        <h2 id="more-title">More range</h2>
        <p>Client leadership, brand systems, websites and working tools, from agency projects to a campaign platform I designed and built.</p>
      </div>
      <div>
        <MoreWork />
        <ul className="pf-more wk-more-extra" aria-label="More work, continued">{moreRows.map((item) => <li key={item.to}>
          <Link to={item.to}><strong>{item.name}</strong><span className="pf-more-line">{item.line}</span><span className="pf-more-role">{item.role}</span><span className="pf-more-arrow" aria-hidden="true">→</span></Link>
        </li>)}</ul>
      </div>
    </section>

    <section className="pf-section wk-archive" id="archive" aria-labelledby="archive-title">
      <header className="pf-head">
        <h2 id="archive-title">Archive</h2>
        <p>Every project record on the site, grouped by discipline. Client, role and status appear where the record states them; open any project for the details.</p>
      </header>
      <Archive />
    </section>

    <section className="pf-section wk-disciplines" id="disciplines" aria-labelledby="disciplines-title">
      <header className="pf-head">
        <h2 id="disciplines-title">Disciplines</h2>
        <p>The same records, collected by kind of work, with featured projects first.</p>
      </header>
      <div className="wk-disc">{categories.map((category) => {
        const art = disciplineArt[category.slug];
        return <article key={category.slug} className="wk-disc-item" data-reveal>
          <div className="pf-frame"><Img src={art.src} alt={art.alt} sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 24vw" style={art.position ? { objectPosition: art.position } : undefined} /></div>
          <p className="pf-credit">{art.credit}</p>
          <h3><Link to={'/' + category.slug} className="pf-stretch">{category.name}</Link></h3>
          <p className="wk-disc-caption">{category.caption}</p>
          <p className="wk-disc-count">{projectCount(category)} records <span aria-hidden="true">→</span></p>
        </article>;
      })}</div>
      <div className="wk-process">
        <p>How the AI imagery and films are made, from the first prompt to the final cut.</p>
        <Link className="pf-link" to="/art-of-prompting">The creative process <span aria-hidden="true">→</span></Link>
      </div>
    </section>

    <CaseNext next={{ to: '/work/billiard-factory-and-c-l-bailey', label: 'Billiard Factory & C.L. Bailey', line: 'Start with the most integrated engagement.', image: '/images/cl-bailey-factory-event-still-800.webp', credit: 'Factory Event campaign. AI visualization.' }} />
  </main><Footer /></Layout>;
};
