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
] as const;

const systems = [
  { to: '/work/engine-room', name: 'Engine Room', line: 'Briefs, assets and approvals in one place.', credit: 'Designed and built by me.' },
  { to: '/work/content-factory', name: 'Content Factory', line: 'Daily posts, each approved by a person.', credit: 'Designed and directed. Built by the team.' },
  { to: '/data-studio', name: 'Data Studio', line: 'Campaign, CRM and sales in one view.', credit: 'I direct Data Studio. It is built through Untold.works for the Billiard Factory team.' },
  { to: '/work/lalah-hathaway', name: 'Made in Chicago', line: 'Lalah Hathaway’s album site.', credit: 'Designed and built with AI around the artist’s own media.' },
] as const;

const chapters: Chapter[] = [
  {
    id: 'photography-and-film',
    from: '1999',
    to: '2010',
    title: 'Photography and film',
    lede: 'I learned to tell a story in the edit bay.',
    body: <p>I produced and edited sports media and broadcast campaigns, and received two regional Emmy nominations. Later I directed, shot and edited Robert Glasper’s release films.</p>,
    roles: [
      { org: 'NBA Entertainment', title: 'Senior Producer & Editor', when: '1999 to 2004' },
      { org: 'Sacramento Kings / Maloof Sports & Entertainment', title: 'Broadcast Producer', when: '2004 to 2010' },
    ],
    evidence: [
      { to: '/work/robert-glasper-blue-note#release-films', label: 'Robert Glasper & Blue Note' },
    ],
  },
  {
    id: 'brand-and-launches',
    from: '2010',
    to: '2019',
    title: 'Brand and product launches',
    lede: 'Then I learned to launch products around the world.',
    body: <p>I led global product launches at Lowepro and DayMen, then brand and go-to-market work at NorCal Cannabis Company, where I directed the brand launch film.</p>,
    roles: [
      { org: 'Lowepro / DayMen', title: 'Global product launch and go-to-market work', when: '2010 to 2016' },
      { org: 'NorCal Cannabis Company', title: 'Senior Brand & Growth Manager', when: '2016 to 2019' },
    ],
    evidence: [{ to: '/work/we-were-here', label: 'We Were Here, the NorCal launch film' }, { to: '/resume', label: 'Roles and dates in the résumé' }],
  },
  {
    id: 'integrated-marketing',
    from: '2020',
    to: 'now',
    title: 'Integrated marketing',
    lede: 'Next I connected the story to the decisions around it.',
    body: <>
      <p>At Ingenia I led brand and go-to-market strategy, and ran creator and influencer programs.</p>
      <p>Since June 2026 I’ve been Head of Brand &amp; Concept (contract) at Billiard Factory and C.L. Bailey.</p>
    </>,
    roles: [
      { org: 'Ingenia Agency', title: 'Global Marketing & Growth Strategy Lead', when: '2020 to 2023' },
      { org: 'Billiard Factory', title: 'Head of Brand & Concept (Contract)', when: '2026 to present' },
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
    body: <p>I founded Untold.works in 2017 and took it into applied AI in 2024. Today it makes sites, films and working tools with AI for brands, businesses and artists. MIT Sloan Executive Education followed.</p>,
    roles: [
      { org: 'Untold.works', title: 'Founder & Principal; applied AI since 2024', when: '2017 to present' },
      { org: 'MIT Sloan School of Management', title: 'Executive Education', when: 'Oct 2025 to Jan 2026' },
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
    title: 'Big picture, real detail.',
    body: 'I set the direction and stay close to the work. Almost three decades of making things keeps the strategy honest.',
    proof: [{ to: '/work', label: 'The work, stop by stop' }],
  },
  {
    title: 'Start from the goal.',
    body: 'Every plan starts with the growth you need, then picks the sites, films and channels that get there.',
    proof: [{ to: '/work/billiard-factory-and-c-l-bailey', label: 'One direction across every channel' }],
  },
  {
    title: 'Creators, agencies and partners.',
    body: 'At Ingenia I ran creator and influencer programs. At Billiard Factory I manage the paid media and SEO/AEO contractor team.',
    proof: [{ to: '/work/billiard-factory-and-c-l-bailey', label: 'Billiard Factory & C.L. Bailey' }, { to: '/work/coca-cola-femsa', label: 'Coca-Cola FEMSA' }],
  },
  {
    title: 'Systems, not one-off posts.',
    body: 'Engine Room and Content Factory bring AI into the everyday work, so a campaign becomes a system the team can run again.',
    proof: [{ to: '/work/content-factory', label: 'Content Factory' }, { to: '/work/engine-room', label: 'Engine Room' }],
  },
  {
    title: 'Test, read, change.',
    body: 'I test hooks, cuts and offers. Data Studio reads the results and AI drafts the analysis for the team to review, so each test shapes the next brief.',
    proof: [{ to: '/data-studio', label: 'Data Studio' }],
  },
];

/** Imagine it. Then make it: three parts, in the words used across the site. */
const makeParts = [
  { title: 'Make with AI.', body: 'Research, writing, imagery and film, guided by an eye trained in the edit bay.' },
  { title: 'Build with AI.', body: 'Sites, rooms, campaigns and working tools, built fast so the team can choose.' },
  { title: 'Bring the team onto it.', body: 'I teach colleagues the same tools, so the standard lives with the team.' },
] as const;

const record: { name: string; detail: ReactNode; when?: string }[] = [
  { name: 'MIT Sloan School of Management', detail: 'Executive Education in Artificial Intelligence: Implications for Business Strategy', when: 'October 2025 to January 2026' },
  { name: 'Arizona State University', detail: 'Broadcasting and Music' },
  { name: 'Two regional Emmy nominations', detail: <>At the Sacramento Kings, for <cite>Peja in Greece</cite> and <cite>The College Years: Kevin Martin</cite></>, when: '2006 and 2007' },
  { name: 'English and Spanish', detail: 'Languages' },
];

/** Folded detail: the longer career notes, how AI is used, the toolkit and the system credits. */
const details: { label: string; text: ReactNode }[] = [
  { label: 'NBA Entertainment & Sacramento Kings', text: 'At NBA Entertainment I produced and edited sports media and campaign work. At the Sacramento Kings I produced broadcast campaigns and the team’s stories. Regional Emmy nominations: Peja in Greece (2006, Production Supervisor) and The College Years: Kevin Martin (2007, Producer/Field Producer).' },
  { label: 'Robert Glasper & Blue Note', text: 'I directed, shot and edited the Art Science and R+R=NOW release films, and served as Content Director across four years of Blue Note’s Napa festival.' },
  { label: 'Lowepro / DayMen', text: 'Global product launch and go-to-market work across creative, product and regional teams. I supported the JOBY and Acme Made acquisitions on the creative and marketing side, then worked across both brands.' },
  { label: 'NorCal Cannabis Company', text: 'Brand and go-to-market work in a regulated category, coordinating product positioning, creative, channel plans and compliance review. I directed the 2019 brand launch film, We Were Here, led its preproduction, edited it with the agency and cut it for social, TV, out-of-home and presentations.' },
  { label: 'Ingenia', text: 'Brand and go-to-market strategy for clients entering the U.S. market, with KPI frameworks and executive reporting to guide marketing decisions. Agency project lead for Coca-Cola FEMSA’s digital redesign and TekniPlex’s digital business cards. I ran creator and influencer programs and managed the agencies and content partners behind them.' },
  { label: 'Billiard Factory & C.L. Bailey', text: 'One creative direction runs through room concepts, campaigns, the Shopify rebuild I directed, paid media and streaming TV, across 12 showrooms and C.L. Bailey’s dealer territories. I approve, challenge and improve partner work against one brand voice, because I’ve also been the agency on the other side.' },
  { label: 'Untold.works & MIT Sloan', text: 'Untold.works began in 2017 as an independent practice for brands and artists in the U.S. and Mexico, alongside my other roles. MIT Sloan Executive Education in Artificial Intelligence: Implications for Business Strategy, October 2025 to January 2026, deepened the business side of the work.' },
  { label: 'How I use AI', text: 'I use AI to research, write, develop imagery and film, build websites and working tools, and read how people respond. I build it myself or direct the people who will. It doesn’t replace the people I work with. It gets us to a first version sooner, so more of our time goes to the decisions that need us.' },
  { label: 'Toolkit', text: 'Think & write: ChatGPT, Claude, Claude Cowork. Design & build: Claude Code, Codex. Create & edit: Higgsfield, Adobe Premiere. Read & improve: analysis in Data Studio.' },
  { label: 'System credits', text: 'Engine Room: designed and built with Claude Code. Content Factory: designed and directed, built by the team; a person approves each post. Data Studio connects campaign, customer and sales performance. Made in Chicago: designed and built with AI around photography, video and music supplied by the artist’s team.' },
];

export const About = () => {
  usePageMeta({ ...metadata['/about'], path: '/about' });
  const path = useReveal<HTMLElement>();

  return (
    <Layout className="offer-site">
      <Header crumbs={[{ label: 'About' }]} />
      <main id="main" className="pf-about">
        <section className="ab-hero" aria-labelledby="about-title">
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
            <p className="ab-hero-lede">I help brands, businesses and artists turn ideas into sites, films and campaigns, built with AI and made to sell.</p>
            <div className="ab-hero-more">
              <p>Clear strategy, built with AI, run by your team.</p>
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
            <p>Four chapters. Each added a discipline without dropping the last.</p>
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
                  </div>
                  {chapter.aside && <div className="ab-chapter-aside">{chapter.aside}</div>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ab-make" id="practice" aria-labelledby="make-title">
          <div className="ab-make-head">
            <h2 id="make-title">Imagine it. <em>Then make it.</em></h2>
            <p className="ab-make-lede">AI is a major tool across my practice. It gets the team to a first version sooner.</p>
            <Link className="pf-link" to="/studio">How the images and films are made <span aria-hidden="true">→</span></Link>
          </div>
          <ol className="ab-make-parts">
            {makeParts.map((part) => <li key={part.title}><h3>{part.title}</h3><p>{part.body}</p></li>)}
          </ol>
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

        <details id="toolkit" className="ab-details mb-12 border-y border-current md:mb-16">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <dl className="m-0 grid gap-x-16 pb-8 md:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className="border-t border-current py-4">
                <dt className="lbl text-[13px]">{item.label}</dt>
                <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
              </div>
            ))}
          </dl>
        </details>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
