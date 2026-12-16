import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { WebsitePlatform } from './WebsiteSamples';
import { WebsiteActions, WebsiteClose, WebsiteMethod } from './WebsitePage';
import { WebsiteDevices } from '../components/WebsiteDevices';
import { WebsiteScreens } from '../components/WebsiteScreens';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { StopCards, StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug } from '../data/categories';
import metadata from '../data/seo.json';
import { aiSite, underTheHood, webDoors } from '../data/websites';
import { usePageMeta } from '../hooks/usePageMeta';

const frame = (children: ReactNode) => (
  <svg className="web-door-art" viewBox="0 0 240 132" aria-hidden="true">
    <rect className="wd-frame" x="1.5" y="1.5" width="237" height="129" />
    <path className="wd-line" d="M1.5 20h237" />
    <circle className="wd-dot" cx="12" cy="11" r="3" /><circle className="wd-dot" cx="22" cy="11" r="3" /><circle className="wd-dot" cx="32" cy="11" r="3" />
    {children}
  </svg>
);

/** A moving sketch of each door's site: the old one wiped clean, one built block by block, one that plays, one the team edits. */
const doorArt: Record<string, ReactNode> = {
  'years-old': frame(<>
    <g className="wd-old"><path className="wd-dash" d="M14 34h90M14 46h70M14 58h84M14 82h40v34H14zM64 82h40v34H64z" /></g>
    <g className="wd-new"><rect className="wd-fill" x="128" y="32" width="98" height="38" /><rect className="wd-accent" x="128" y="78" width="46" height="40" /><rect className="wd-fill" x="180" y="78" width="46" height="40" /></g>
    <rect className="wd-wipe wd-accent" x="116" y="20" width="4" height="111" />
  </>),
  starting: frame(<>
    <rect className="wd-build wd-fill" x="14" y="32" width="212" height="34" style={{ '--i': 0 } as CSSProperties} />
    <rect className="wd-build wd-accent" x="14" y="74" width="66" height="44" style={{ '--i': 1 } as CSSProperties} />
    <rect className="wd-build wd-fill" x="87" y="74" width="66" height="44" style={{ '--i': 2 } as CSSProperties} />
    <rect className="wd-build wd-fill" x="160" y="74" width="66" height="44" style={{ '--i': 3 } as CSSProperties} />
  </>),
  music: frame(<>
    <circle className="wd-accent" cx="44" cy="76" r="24" /><path className="wd-play" d="M38 64v24l20-12Z" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <rect key={i} className="wd-bar wd-fill" x={84 + i * 12} y="52" width="7" height="48" style={{ '--i': i } as CSSProperties} />)}
    <path className="wd-line" d="M84 116h140" />
  </>),
  'your-team': frame(<>
    <rect className="wd-fill" x="14" y="32" width="212" height="30" />
    <rect className="wd-fill" x="14" y="70" width="100" height="48" />
    <rect className="wd-type wd-accent" x="122" y="70" width="104" height="48" />
    <path className="wd-cursor" d="M150 84l0 30 8-8 6 14 6-3-6-14 11 0Z" />
  </>),
};

const hoodIcons: Record<string, ReactNode> = {
  creative: <><circle cx="24" cy="24" r="16" /><circle cx="18" cy="19" r="3" /><circle cx="29" cy="17" r="3" /><circle cx="33" cy="27" r="3" /><path d="M20 40c4-4 2-9 8-9" /></>,
  code: <path d="M16 14 6 24l10 10M32 14l10 10-10 10M27 10l-6 28" />,
  hosting: <><rect x="8" y="8" width="32" height="12" /><rect x="8" y="28" width="32" height="12" /><path d="M14 14h4M14 34h4" /></>,
  domains: <><circle cx="24" cy="24" r="16" /><path d="M8 24h32M24 8c-8 9-8 23 0 32M24 8c8 9 8 23 0 32" /></>,
  security: <><rect x="10" y="22" width="28" height="20" /><path d="M16 22v-6a8 8 0 0 1 16 0v6M24 30v6" /></>,
  payments: <><rect x="6" y="12" width="36" height="24" /><path d="M6 20h36M12 30h8" /></>,
  merch: <><rect x="5" y="8" width="38" height="32" rx="3" /><path d="M5 16h38M28 24h9m-9 7h7M10 35a7 7 0 0 1 14 0" /><circle cx="17" cy="24" r="4" /></>,
  care: <path d="M30 8a10 10 0 0 0-9 14L8 35l5 5 13-13a10 10 0 0 0 14-9l-6 6-6-2-2-6Z" />,
};

const email = {
  subject: 'A website project',
  action: 'Talk about your site',
  brief: 'Send a project brief, RFP or links to your current sites. Tell me which parts of the business the website will serve, the systems it needs to connect and the milestones on your calendar.',
};

export const Websites = () => {
  const stop = stopBySlug('websites');
  const path = '/websites';
  usePageMeta({ ...metadata[path], path });

  return (
    <Layout className="web-service stop-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main" className="flex flex-col">
        <StopHeader stop={stop}><WebsiteActions email={email} showWork /></StopHeader>

        <section className="web-section" aria-labelledby="web-doors-title">
          <div className="web-head">
            <h2 id="web-doors-title">Where are you starting from?</h2>
            <p>Choose the goal closest to yours. See what I’d build, how we’d work together and what your team could run after launch.</p>
          </div>
          <ul className="web-door-grid">
            {webDoors.map((door) => (
              <li key={door.id} id={door.id}>
                <Link to={door.to} className={`web-door ${door.plate}`} aria-labelledby={`${door.id}-quote ${door.id}-action`}>
                  {doorArt[door.id]}
                  <p className="web-door-n">{door.n}</p>
                  <h3 id={`${door.id}-quote`}>{door.quote}</h3>
                  <p className="web-door-line">{door.line}</p>
                  <span className="web-door-action" id={`${door.id}-action`}>{door.action} <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <WebsitePlatform />

        <WebsiteMethod
          title="From the brand to the back end."
          intro="I bring marketing, sales, design and IT together around a customer decision. What does someone need to see before they buy? What happens inside your company when they do?"
          takeaway={{
            title: 'A brief for your leadership team',
            label: 'Copy the website brief',
            lines: [
              'Which brands, divisions, regions and audiences are in scope?',
              'What will we need to launch next year that’s hard to do today?',
              'What should customers, staff and partners be able to do?',
              'Which systems and records must stay connected?',
              'Who will own the site and approve each phase?',
            ],
          }}
          steps={[
            {
              title: 'Decide what belongs together.',
              work: 'I map how buyers find you, compare options and get an answer. We look at where they lose time and where your teams repeat work. Then we decide what to share across brands, markets and departments.',
              output: 'A site map, a list of audiences and integrations, and a phased plan for design, content production and development.',
            },
            {
              title: 'Design for page 200.',
              work: 'I design the homepage and a few of the toughest pages deeper in the site. Then your team builds a new page from those same parts. If the layout falls apart with a longer headline or a different photo, I fix the system.',
              output: 'A working prototype, reusable page sections and a guide to type, imagery, spacing and motion.',
            },
            {
              title: 'Connect the site to the business.',
              work: 'I connect the public site, editing tools and private portals to the systems your teams use every day. We test how fast key pages load, where inquiries land and what people can see when they sign in.',
              output: 'A working site, back end and integrations that your teams can review with their own material.',
            },
            {
              title: 'Put your team at the controls.',
              work: 'We check redirects, search, accessibility and reporting. Your editors publish a real page with me there to help. After launch, we look at how long it took to get that page live and what customers did when they got there.',
              output: 'A launch plan, training, documentation and a schedule for reviewing results together.',
            },
          ]}
        />

        <section className="web-hood" id="under-the-hood" aria-labelledby="web-hood-title">
          <div className="web-head" id="tools">
            <div>
              <p className="ws-kicker">Tools and skills · Under the hood</p>
              <h2 id="web-hood-title">What keeps it running.</h2>
            </div>
            <p>If your sales team switches CRMs next year, why rebuild your store? With composable architecture, I can connect your forms and portals to the new system and leave checkout alone.</p>
          </div>
          <ul className="web-hood-grid">
            {underTheHood.map((item) => (
              <li key={item.id} id={`hood-${item.id}`}>
                <svg viewBox="0 0 48 48" aria-hidden="true">{hoodIcons[item.id]}</svg>
                <h3>{item.title}</h3>
                <p>{item.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="web-section" aria-labelledby="web-ai-title">
          <div className="web-head">
            <h2 id="web-ai-title">Where does AI help?</h2>
            <p>We agree up front on what AI can see. I use it to test more ideas early, then check the design and code myself. Your team has the final word on the facts.</p>
          </div>
          {aiSite.map(({ label, items }) => (
            <div className="web-ai-group" key={label}>
              <h3 className="ws-kicker">{label}</h3>
              <ul className="web-ai-grid">
                {items.map((item) => (
                  <li key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.line}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="web-lang rb-band rb-band--teal" id="bilingual" aria-labelledby="web-lang-title">
          <div>
            <h2 className="ws-heading" id="web-lang-title">In English, Spanish or both.</h2>
            <p className="ws-intro">I build both languages into search, navigation, forms and follow-up. Visitors can switch languages without losing their place. For a company entering a new market, I’d route inquiries to the local office with the visitor’s preferred language and service.</p>
          </div>
          <div className="web-lang-example">
            <p className="ws-kicker">One example · A bilingual expansion</p>
            <div>
              <h3>Find a team near you</h3>
              <p>Choose your region to explore services, see projects in your area and speak with the local team in English.</p>
            </div>
            <div lang="es">
              <h3>Encuentra un equipo cerca de ti</h3>
              <p>Elige tu región para conocer nuestros servicios, ver proyectos en tu zona y hablar en español con el equipo local.</p>
            </div>
          </div>
        </section>

        <section id="proof" className="ws-proof" aria-labelledby="devices-title">
          <WebsiteDevices />
          <p className="ws-kicker">The work behind it · Billiard Factory</p>
          <h2 className="ws-heading" id="proof-title">Retail, from the storefront to sales.</h2>
          <div className="web-trace">
            <div>
              <h3>The customer experience</h3>
              <p>I directed the storefront rebuild and move to Shopify Plus. Brady Stick and the Billiard Factory web team built the shopping experience, brought the catalog online and integrated checkout.</p>
              <Link to="/work/off-storis" className="pf-link">Explore the storefront <span aria-hidden="true">→</span></Link>
            </div>
            <div>
              <h3>The operation behind it</h3>
              <p>I built Engine Room to organize campaigns, creative assets, dates and approvals. Campaign pages connect inquiries to sales through GoHighLevel. The web team also carried the first and latest campaign sources into the order, respecting visitor opt-outs.</p>
              <Link to="/work/engine-room" className="pf-link">See how the team runs campaigns <span aria-hidden="true">→</span></Link>
              <Link to="/data-studio#change-shipped" className="pf-link">See the checkout change <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="ws-evidence">
            <h3>Product questions in two languages.</h3>
            <div>
              <p>C.L. Bailey’s site covers collections, product care and room sizes in English and Spanish. The AI concierge helps buyers compare models and check room fit. A dealer handles the quote. The brand guide gives dealers writing rules in both languages.</p>
              <Link className="pf-link" to="/work/c-l-bailey-portal-and-concierge">See how the concierge works <span aria-hidden="true">→</span></Link>
              <Link className="pf-link" to="/work/c-l-bailey-brand-bible">See the dealer guide <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <WebsiteScreens path={path} />
          <ThroughLine stop={stop} />
          <details className="ws-archive">
            <summary>Explore all {stop.projects.length} website projects</summary>
            <StopCards stop={stop} />
          </details>
        </section>
        <StopNav stop={stop} />
        <WebsiteClose path={path} email={email} questions="Planning your project." />
      </main>
      <Footer />
    </Layout>
  );
};
