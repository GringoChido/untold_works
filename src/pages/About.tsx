import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { PracticeNetwork } from '../components/PracticeNetwork';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import metadata from '../data/seo.json';
import { HEADLINE, LOCATION } from '../site';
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
  ['Now', 'Head of Brand & Concept (contract), Billiard Factory, since January 2025'],
  ['Practice', 'Founder & principal, Untold.works, since 2017'],
  ['Started', 'Senior producer & editor, NBA Entertainment, 1999'],
  ['Languages', 'English and Spanish'],
  ['Based', LOCATION],
  ['Looking for', 'A full-time leadership role with an agency or brand'],
] as const;

const systems = [
  { to: '/work/engine-room', name: 'Engine Room', line: 'Campaign briefs, assets, owners and approvals in one place.', credit: 'Designed and built with Claude Code.' },
  { to: '/work/content-factory', name: 'Content Factory', line: 'Social posts drafted, reviewed and scheduled, with a person approving each one.', credit: 'Designed and directed. Built by the team.' },
  { to: '/data-studio', name: 'Data Studio', line: 'Campaign response, CRM follow-up and recorded sales in one working view.', credit: 'Built and directed through Untold.works for the Billiard Factory team.' },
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
      { to: '/work/art-science-and-r-r-now-release-films', label: 'The release films' },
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
      <p>At Ingenia I led brand and go-to-market strategy for clients entering the U.S. market, and developed KPI frameworks and executive reporting to guide marketing decisions and improve visibility into campaign performance. I was the agency’s project lead for Coca-Cola FEMSA’s digital redesign and TekniPlex’s digital business cards.</p>
      <p>Since January 2025 I’ve been Head of Brand & Concept (contract) at Billiard Factory, working across Billiard Factory and C.L. Bailey. One creative direction runs through room concepts, campaigns, the Shopify rebuild I directed, paid media, streaming TV and the sales team’s CRM.</p>
    </>,
    roles: [
      { org: 'Ingenia Agency', title: 'Global Marketing & Growth Strategy Lead', when: '2020–2023' },
      { org: 'Billiard Factory', title: 'Head of Brand & Concept (Contract)', when: '2025–present' },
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

const leadership = [
  { practice: 'Designing the product', example: 'I designed Tierra, Billiard Factory’s three-cue collection, using AI to develop and pitch the patterns, then translating them into measured factory artwork. Cascabel, Brasa and Cauce are all approved and launching in February.', links: [{ to: '/work/tierra-cue-line', label: 'Tierra cue collection' }] },
  {
    practice: 'Developing a direction',
    example: 'Lalah Hathaway’s team brought the photography, video, music and room concept. The idea was to hide the navigation inside the photograph; I designed and built the site with AI around it.',
    links: [{ to: '/work/lalah-hathaway', label: 'Made in Chicago' }],
  },
  {
    practice: 'Briefing teams',
    example: 'I designed and built Engine Room with Claude Code so each campaign’s brief, assets, owners and approvals sit in one place. The Home Field campaign plan holds 131 deliverables.',
    links: [{ to: '/work/engine-room', label: 'Engine Room' }],
  },
  {
    practice: 'Coordinating specialists',
    example: 'At Billiard Factory I lead paid media and SEO/AEO and manage the contractor team. I create the ad assets and direct their placement, and I direct the Vibe streaming-TV campaign, build its ads and manage the account.',
    links: [{ to: '/work/billiard-factory-and-c-l-bailey#paid-media-ctv', label: 'Paid media and streaming TV' }],
  },
  {
    practice: 'Setting standards',
    example: 'I create AI-assisted images and films, and I teach colleagues to use the same tools in their daily work, so the standard lives with the team and not only with me.',
    links: [{ to: '/art-of-prompting', label: 'The art of prompting' }],
  },
  {
    practice: 'Communicating with stakeholders',
    example: 'I directed the Holiday Gift Guide as one campaign across eight recipient stories, three seasonal editions, shoppable editorial, social, email and a 30-second streaming-TV spot. I worked with logistics on inventory, product selection and pricing so the creative could carry a real offer.',
    links: [{ to: '/work/holiday-gift-guide', label: 'Holiday Gift Guide' }],
  },
  {
    practice: 'Delivering through a team',
    example: 'I directed the website rebuild and Shopify transition; the team built the storefront and brought the catalog online, and checkout launched on October 16, 2026. The ERP transition continues. Content Factory followed the same split: I designed and directed it, and the team built it.',
    links: [{ to: '/work/off-storis', label: 'The Shopify transition' }, { to: '/work/content-factory', label: 'Content Factory' }],
  },
  {
    practice: 'Deciding from response',
    example: 'I build and direct Data Studio for the Billiard Factory team: fourteen views connecting campaign response, live activity, lead scoring, sales, heatmaps and forecasts. The decision ledger records proposals, owners and review dates, so the next creative or commercial decision starts from evidence.',
    links: [{ to: '/data-studio', label: 'Data Studio' }],
  },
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
  const lead = useReveal<HTMLElement>();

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
            <p className="ab-hero-lede">I’m based in Austin and looking for a full-time leadership role bringing together creative direction, integrated marketing and applied AI. I turn ideas into stories, campaigns and digital experiences across platforms—from film and social to websites, Shopify and email.</p>
            <div className="ab-hero-more">
              <div><p>I lead the strategy, build and maintain the work, and use AI throughout the process.</p><p>I also build Data Studio tools that connect campaign, customer and sales performance, so what we learn shapes the next creative decision.</p></div>
              <div className="ab-hero-actions">
                <Link className="pf-btn" to="/resume">Résumé <span aria-hidden="true">→</span></Link>
                <Link className="pf-btn pf-btn--line" to="/contact">Let’s talk <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
          <dl className="ab-glance">
            {glance.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
          </dl>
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
                  <h3>{chapter.title}</h3>
                  <p className="ab-chapter-lede">{chapter.lede}</p>
                  <div className="ab-chapter-story">{chapter.body}</div>
                  <dl className="ab-roles">
                    {chapter.roles.map((role) => <div key={role.org}><dt>{role.org}</dt><dd>{role.title}</dd><dd className="ab-roles-when">{role.when}</dd></div>)}
                  </dl>
                  {chapter.aside && <div className="ab-chapter-aside">{chapter.aside}</div>}
                  {chapter.evidence.length > 0 && <ul className="ab-evidence">
                    {chapter.evidence.map((item) => <li key={item.to}><Link className="pf-link" to={item.to}>{item.label} <span aria-hidden="true">→</span></Link></li>)}
                  </ul>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pf-section ab-lead" id="how-i-lead" aria-labelledby="lead-title" ref={lead}>
          <div className="ab-lead-intro">
            <h2 id="lead-title">How I lead.</h2>
            <p className="ab-lead-lede">I like to make a first version we can look at together. I use AI to sketch the room, test the campaign or build a working tool, so the team can decide what deserves its time. I build it myself or direct the people who will. After launch, I stay involved in maintenance, content updates and improvements to the experience, using the response to decide what changes next.</p>
            <p className="ab-lead-note">When this site says “we,” it means me working with a named team.</p>
          </div>
          <ul className="ab-lead-list">
            {leadership.map((item) => (
              <li key={item.practice} data-reveal>
                <h3>{item.practice}</h3>
                <div>
                  <p>{item.example}</p>
                  <p className="ab-lead-links">{item.links.map((link) => <Link key={link.to} className="pf-link" to={link.to}>{link.label} <span aria-hidden="true">→</span></Link>)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="ab-make" id="practice" aria-labelledby="make-title">
          <div className="ab-make-head">
            <h2 id="make-title">Imagine it. <em>Then make it.</em></h2>
            <p className="ab-make-lede">AI is a major tool across my practice. I use it to research, write, develop imagery and film, build websites and working tools, and read how people respond.</p>
            <p>It carries judgment I built long before these tools existed: in the edit bay, on global launches and in the KPI frameworks and executive reporting I developed at Ingenia. It doesn’t replace the people I work with. It gets us to a first version sooner, so more of our time goes to the decisions that need us.</p>
          </div>
          <div className="ab-make-poster"><PracticeNetwork /></div>
          <div className="ab-make-kit" id="toolkit">
            <h3>The toolkit</h3>
            <dl>
              {toolkit.map((item) => <div key={item.group}><dt>{item.group}</dt><dd>{item.tools}</dd></div>)}
            </dl>
            <Link className="pf-link" to="/art-of-prompting">The art of prompting <span aria-hidden="true">→</span></Link>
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

        <CaseNext next={{ to: '/work', label: 'Selected work', line: 'Brand, film, experiences and the systems behind them.', image: '/images/blue-note-la-band-800.webp', credit: 'Blue Note Los Angeles. Photograph: Todd Cooper.', kicker: 'Next' }} heading="Let’s talk about your team." />
      </main>
      <Footer />
    </Layout>
  );
};
