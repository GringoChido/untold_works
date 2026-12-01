import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import metadata from '../data/seo.json';
import { HEADLINE } from '../site';
import './ConnectedOffer.css';
import './About.css';

const [role, focus] = HEADLINE.split(' | ');

type Role = { org: string; title: string; when: string };
type Evidence = { to: string; label: string };
type Chapter = {
  id: string;
  from: string;
  to: string;
  title: string;
  lede: string;
  body: ReactNode;
  roles: Role[];
  evidence: Evidence[];
  aside?: ReactNode;
};

const glance = [
  ['Now', 'Head of Brand & Concept (contract), Billiard Factory, since June 2026'],
  ['Practice', 'Founder & principal, Untold.works, since 2017'],
  ['Started', 'Senior producer & editor, NBA Entertainment, 1999'],
  ['Languages', 'English and Spanish'],
  ['Looking for', 'A full-time leadership role with an agency or brand'],
] as const;

const systems = [
  { to: '/work/engine-room', name: 'Engine Room', line: 'Campaign briefs, assets, owners and approvals in one place.', credit: 'Designed and built with Claude Code.' },
  { to: '/work/content-factory', name: 'Content Factory', line: 'Social posts drafted, reviewed and scheduled, with a person approving each one.', credit: 'Designed and directed. Built by the team.' },
  { to: '/data-studio', name: 'Data Studio', line: 'Campaign response, CRM follow-up and recorded sales in one working view.', credit: 'I direct Data Studio. It is built through Untold.works for the Billiard Factory team.' },
  { to: '/work/lalah-hathaway', name: 'Made in Chicago', line: 'Lalah Hathaway’s explorable album site.', credit: 'Designed and built with AI around photography, video and music supplied by the artist’s team.' },
] as const;

const chapters: Chapter[] = [
  {
    id: 'photography-and-film',
    from: '1999',
    to: '2010',
    title: 'Photography and film',
    lede: 'I learned to tell a story in the edit bay.',
    body: <>
      <p>At NBA Entertainment I produced and edited sports media and campaign work. At the Sacramento Kings I produced broadcast campaigns and the team’s stories, and received two regional Emmy nominations.</p>
      <p>Years of producing and editing taught me to ask what someone should notice first. I still ask it of every image, page and campaign.</p>
      <p>The camera stayed with me. I directed, shot and edited the Art Science and R+R=NOW release films for Robert Glasper, and served as Content Director across four years of Blue Note’s Napa festival.</p>
    </>,
    roles: [
      { org: 'NBA Entertainment', title: 'Senior Producer & Editor', when: '1999–2004' },
      { org: 'Sacramento Kings / Maloof Sports & Entertainment', title: 'Broadcast Producer', when: '2004–2010' },
    ],
    aside: <div className="ab-nominations">
      <h4>Two regional Emmy nominations</h4>
      <ul>
        <li><cite>Peja in Greece</cite><span>2006 · Production Supervisor</span></li>
        <li><cite>The College Years: Kevin Martin</cite><span>2007 · Producer/Field Producer</span></li>
      </ul>
    </div>,
    evidence: [
      { to: '/work/robert-glasper-blue-note#release-films', label: 'The release films' },
      { to: '/work/robert-glasper-blue-note', label: 'Robert Glasper & Blue Note' },
    ],
  },
  {
    id: 'brand-and-launches',
    from: '2010',
    to: '2019',
    title: 'Brand and product launches',
    lede: 'Then I learned to launch products around the world.',
    body: <>
      <p>At Lowepro and DayMen I led global product launch and go-to-market work across creative, product and regional teams. I supported the JOBY and Acme Made acquisitions on the creative and marketing side, then worked across both brands.</p>
      <p>At NorCal Cannabis Company I led brand and go-to-market work in a regulated category, coordinating product positioning, creative, channel plans and compliance review.</p>
    </>,
    roles: [
      { org: 'Lowepro / DayMen', title: 'Global product launch and go-to-market work', when: '2010–2016' },
      { org: 'NorCal Cannabis Company', title: 'Senior Brand & Growth Manager', when: '2016–2019' },
    ],
    evidence: [{ to: '/resume', label: 'Roles and dates in the résumé' }],
  },
  {
    id: 'integrated-marketing',
    from: '2020',
    to: 'now',
    title: 'Integrated marketing',
    lede: 'Next I connected the story to the decisions around it.',
    body: <>
      <p>At Ingenia I led brand and go-to-market strategy for clients entering the U.S. market, and developed KPI frameworks and executive reporting to guide marketing decisions and improve visibility into campaign performance. I was the agency’s project lead for Coca-Cola FEMSA’s digital redesign and TekniPlex’s digital business cards, and I ran creator and influencer programs with the agencies and content partners behind them.</p>
      <p>Since June 2026 I’ve been Head of Brand & Concept (contract) at Billiard Factory, working across Billiard Factory and C.L. Bailey. One creative direction runs through room concepts, campaigns, the Shopify rebuild I directed, paid media, streaming TV and the sales team’s CRM.</p>
    </>,
    roles: [
      { org: 'Ingenia Agency', title: 'Global Marketing & Growth Strategy Lead', when: '2020–2023' },
      { org: 'Billiard Factory', title: 'Head of Brand & Concept (Contract)', when: '2026–present' },
    ],
    evidence: [
      { to: '/work/billiard-factory-and-c-l-bailey', label: 'Billiard Factory & C.L. Bailey' },
      { to: '/work/coca-cola-femsa', label: 'Coca-Cola FEMSA' },
      { to: '/work/tekniplex', label: 'TekniPlex' },
    ],
  },
  {
    id: 'applied-ai',
    from: '2024',
    to: 'now',
    title: 'Applied AI and working systems',
    lede: 'Now AI carries that judgment further.',
    body: <>
      <p>I founded Untold.works in 2017 as an independent practice for brands and artists in the U.S. and Mexico, alongside my other roles, and expanded it into applied AI work in 2024. MIT Sloan Executive Education in Artificial Intelligence: Implications for Business Strategy deepened the business side of that work.</p>
      <p>The result is a set of working systems, each with a clear line between what I made and what the team built.</p>
    </>,
    roles: [
      { org: 'Untold.works', title: 'Founder & Principal; applied AI since 2024', when: '2017–present' },
      { org: 'MIT Sloan School of Management', title: 'Executive Education', when: 'Oct 2025–Jan 2026' },
    ],
    aside: <ul className="ab-systems">
      {systems.map((system) => <li key={system.to}>
        <Link to={system.to}><strong>{system.name}</strong> <span>{system.line}</span> <em>{system.credit}</em><span className="ab-systems-arrow" aria-hidden="true">→</span></Link>
      </li>)}
    </ul>,
    evidence: [],
  },
];

/** How I lead: the working habits behind the chain, each with the pages that show it. */
const leadParts: { title: string; body: string; proof: Evidence[] }[] = [
  {
    title: 'Strategy and detail.',
    body: 'I set the direction and stay in the work: the brief, the edit, the page and the approval. Almost three decades of making things keeps the strategy honest.',
    proof: [{ to: '/work', label: 'The work, stop by stop' }],
  },
  {
    title: 'Shoulder to shoulder with Sales.',
    body: 'At Billiard Factory I work with showroom teams across 12 showrooms and with C.L. Bailey’s dealer territories. The sales team was in the CRM before the campaign pages went up, so every inquiry reaches a person. I help my team bring the same partnership to every engagement.',
    proof: [{ to: '/work/landing-pages', label: 'Landing pages' }, { to: '/work/c-l-bailey-portal-and-concierge', label: 'Dealer portal' }],
  },
  {
    title: 'Creators, agencies and partners.',
    body: 'At Ingenia I ran creator and influencer programs and managed the agencies and content partners behind them. At Billiard Factory I manage the paid media and SEO/AEO contractor team. I approve, challenge and improve partner work against one brand voice, because I’ve also been the agency on the other side.',
    proof: [{ to: '/work/billiard-factory-and-c-l-bailey', label: 'Billiard Factory & C.L. Bailey' }, { to: '/work/coca-cola-femsa', label: 'Coca-Cola FEMSA' }],
  },
  {
    title: 'Systems, not one-off posts.',
    body: 'Content Factory publishes a post and a story every day, and a person approves each one. Engine Room keeps briefs, assets, owners and approvals in one place, so a campaign is a system the team can run again.',
    proof: [{ to: '/work/content-factory', label: 'Content Factory' }, { to: '/work/engine-room', label: 'Engine Room' }],
  },
  {
    title: 'Test, read, change.',
    body: 'Testing hooks, cuts and offers is part of the process, not a special project. Data Studio reads engagement, reach, conversion and follow-up together, so each test shapes the next brief.',
    proof: [{ to: '/data-studio', label: 'Data Studio' }],
  },
];

/** Imagine it. Then make it: three parts, in the words used across the site. */
const makeParts = [
  { title: 'Make with AI.', body: 'I use it to research, write and develop imagery and film. It carries judgment I built long before these tools existed: in the edit bay, on global launches and in the KPI frameworks and executive reporting I developed at Ingenia.' },
  { title: 'Build with AI.', body: 'I use AI to sketch the room, test the campaign or build a working tool, so the team can decide what deserves its time. I build it myself or direct the people who will.' },
  { title: 'Bring the team onto it.', body: 'I create AI-assisted images and films, and I teach colleagues to use the same tools in their daily work, so the standard lives with the team and not only with me. It doesn’t replace the people I work with. It gets us to a first version sooner, so more of our time goes to the decisions that need us.' },
] as const;

const toolkit = [
  { group: 'Think & write', tools: 'ChatGPT, Claude, Claude Cowork' },
  { group: 'Design & build', tools: 'Claude Code, Codex' },
  { group: 'Create & edit', tools: 'Higgsfield, Adobe Premiere' },
  { group: 'Read & improve', tools: 'Analysis in Data Studio' },
] as const;

const record: { name: string; detail: ReactNode; when?: string }[] = [
  { name: 'MIT Sloan School of Management', detail: 'Executive Education in Artificial Intelligence: Implications for Business Strategy', when: 'October 2025 to January 2026' },
  { name: 'Arizona State University', detail: 'Broadcasting and Music' },
  { name: 'Two regional Emmy nominations', detail: <>At the Sacramento Kings, for <cite>Peja in Greece</cite> and <cite>The College Years: Kevin Martin</cite></>, when: '2006 and 2007' },
  { name: 'English and Spanish', detail: 'Languages' },
];

export const About = () => {
  usePageMeta({ ...metadata['/about'], path: '/about' });
  const path = useReveal<HTMLElement>();

  return (
    <Layout className="offer-site">
      <Header crumbs={[{ label: 'About' }]} />
      <main id="main" className="pf-about">
        <section className="ab-hero" aria-labelledby="about-title">
          <p className="ab-status">Exploring full-time leadership roles</p>
          <div className="ab-hero-id">
            <h1 id="about-title"><span>Joshua</span> <span>Semolik</span></h1>
            <p className="ab-hero-title"><span>{role}</span><span className="ab-hero-sep" aria-hidden="true"> | </span><span>{focus}</span></p>
          </div>
          <figure className="ab-portrait">
            <img
              src="/images/about/joshua-thinking-800.webp"
              srcSet="/images/about/joshua-thinking-480.webp 480w, /images/about/joshua-thinking-800.webp 800w, /images/about/joshua-thinking-1200.webp 1200w"
              sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 470px"
              width="1200"
              height="1500"
              alt="Portrait of Joshua Semolik smiling, with his hand at his chin, in a denim shirt"
              fetchPriority="high"
            />
          </figure>
          <div className="ab-hero-copy">
            <p className="ab-hero-lede">I’m looking for a full-time leadership role bringing together creative direction, integrated marketing and applied AI. I turn ideas into stories, campaigns and digital experiences across platforms: film and social, websites, Shopify and email.</p>
            <div className="ab-hero-more">
              <div><p>I lead the strategy, build and maintain the work, and use AI throughout the process.</p><p>I direct Data Studio. It is built through Untold.works for the Billiard Factory team, and connects campaign, customer and sales performance, so what the team learns shapes the next creative decision.</p></div>
              <div className="ab-hero-actions">
                <Link className="pf-btn" to="/resume">Résumé <span aria-hidden="true">→</span></Link>
                <Link className="pf-btn pf-btn--line" to="/contact">Contact <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
          <dl className="ab-glance">
            {glance.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
          </dl>
        </section>

        <section className="pf-section ab-lead" id="how-i-lead" aria-labelledby="lead-title">
          <header className="ab-lead-head">
            <h2 id="lead-title">How I lead.</h2>
            <p>I lead with clarity and curiosity. I build marketing teams that experiment boldly, learn fast and keep their focus on one thing: creating pipeline that drives growth.</p>
          </header>
          <ol className="ab-lead-parts">
            {leadParts.map((part) => <li key={part.title}>
              <h3>{part.title}</h3>
              <p>{part.body}</p>
              <ul>{part.proof.map((item) => <li key={item.to}><Link className="pf-link" to={item.to}>{item.label} <span aria-hidden="true">→</span></Link></li>)}</ul>
            </li>)}
          </ol>
        </section>

        <section className="pf-section ab-path" id="path" aria-labelledby="path-title" ref={path}>
          <header className="pf-head">
            <h2 id="path-title">The path.</h2>
            <p>Four chapters, one through-line. Each added a discipline without dropping the last: the eye from the edit bay, the rigor of a global launch, the habit of asking what people actually did.</p>
            <Link className="pf-link" to="/resume">The full résumé <span aria-hidden="true">→</span></Link>
          </header>
          <ol className="ab-chapters">
            {chapters.map((chapter) => (
              <li key={chapter.id} id={chapter.id} className={`ab-chapter ab-chapter--${chapter.id}`} data-reveal>
                <div className="ab-chapter-mark">
                  <span className="ab-station" aria-hidden="true" />
                  <p className="ab-years"><span>{chapter.from}</span><span className="ab-years-to">to {chapter.to}</span></p>
                </div>
                <div className="ab-chapter-body">
                  <div className="ab-chapter-intro">
                    <h3>{chapter.title}</h3>
                    <p className="ab-chapter-lede">{chapter.lede}</p>
                    {chapter.evidence.length > 0 && <ul className="ab-evidence">
                      {chapter.evidence.map((item) => <li key={item.to}><Link className="pf-link" to={item.to}>{item.label} <span aria-hidden="true">→</span></Link></li>)}
                    </ul>}
                  </div>
                  <div className="ab-chapter-story">{chapter.body}</div>
                  <div className="ab-chapter-side">
                    <dl className="ab-roles">
                      {chapter.roles.map((role) => <div key={role.org}><dt>{role.org}</dt><dd>{role.title}</dd><dd className="ab-roles-when">{role.when}</dd></div>)}
                    </dl>
                    {chapter.aside && chapter.id !== 'applied-ai' && <div className="ab-chapter-aside">{chapter.aside}</div>}
                  </div>
                  {chapter.aside && chapter.id === 'applied-ai' && <div className="ab-chapter-aside">{chapter.aside}</div>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ab-make" id="practice" aria-labelledby="make-title">
          <div className="ab-make-head">
            <h2 id="make-title">Imagine it. <em>Then make it.</em></h2>
            <p className="ab-make-lede">AI is a major tool across my practice. I use it to research, write, develop imagery and film, build websites and working tools, and read how people respond.</p>
          </div>
          <ol className="ab-make-parts">
            {makeParts.map((part) => <li key={part.title}><h3>{part.title}</h3><p>{part.body}</p></li>)}
          </ol>
          <div className="ab-make-kit" id="toolkit">
            <h3>The toolkit</h3>
            <dl>
              {toolkit.map((item) => <div key={item.group}><dt>{item.group}</dt><dd>{item.tools}</dd></div>)}
            </dl>
            <Link className="pf-link" to="/story#how-its-made">How the images and films are made <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="pf-section ab-record" id="education" aria-labelledby="record-title">
          <h2 id="record-title">Education &amp; recognition</h2>
          <ul>
            {record.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.detail}</span>
                {item.when && <span className="ab-record-when">{item.when}</span>}
              </li>
            ))}
          </ul>
        </section>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
