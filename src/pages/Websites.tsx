import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { WebsitePlatform } from './WebsiteSamples';
import { WebsiteActions, WebsiteClose, WebsiteMethod } from './WebsitePage';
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
  merch: <path d="M16 8 6 14l4 9 5-2v19h18V21l5 2 4-9-10-6c-1 4-4 6-8 6s-7-2-8-6Z" />,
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
        <StopHeader stop={stop}><WebsiteActions email={email} /></StopHeader>

        <section className="web-section" aria-labelledby="web-doors-title">
          <div className="web-head">
            <h2 id="web-doors-title">Where are you starting from?</h2>
            <p>Explore the scope, design process, technology and team behind each kind of website.</p>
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
          intro="I work with leadership, creative, sales and IT to figure out what the website needs to express, what it needs to do and who will run it across the organization."
          takeaway={{
            title: 'A brief for your leadership team',
            label: 'Copy the website brief',
            lines: [
              'Which brands, divisions, regions and audiences are in scope?',
              'What should the site show about the company that’s missing today?',
              'What should customers, staff and partners be able to do?',
              'Which systems and records must stay connected?',
              'Who will own the site and approve each phase?',
            ],
          }}
          steps={[
            {
              title: 'Define the scope across departments.',
              work: 'I review your brand, sites, content, business systems and reporting with the teams that own them. Together we decide which properties should share a platform, which need distinct identities and where private access belongs.',
              output: 'A site map, a list of audiences and integrations, and a phased plan for design, content production and development.',
            },
            {
              title: 'Create a visual language that travels.',
              work: 'I direct the design, writing, photography and film. We see how the identity holds up across the homepage, a project library, a product collection and a regional office. Your people try the navigation in a working preview on desktop and mobile.',
              output: 'Creative direction, a working prototype and a design system for your core page types.',
            },
            {
              title: 'Build both sides of the website.',
              work: 'I develop the public experience, content management tools and private portals. I work with IT on data sources and access, and with department leads on search, publishing, sales and service. We test each audience’s experience before launch.',
              output: 'A working site, back end and integrations that your teams can review with their own material.',
            },
            {
              title: 'Launch and transfer ownership.',
              work: 'I plan the release with regional and department leads. We check accessibility, search, content migration and reporting. I train editors and administrators, then review how the site supports qualified sales, recruiting, audience growth and customer service.',
              output: 'A coordinated rollout, training materials and a review schedule tied to the goals of each team.',
            },
          ]}
        />

        <section className="web-hood" id="under-the-hood" aria-labelledby="web-hood-title">
          <div className="web-head" id="tools">
            <div>
              <p className="ws-kicker">Tools and skills · Under the hood</p>
              <h2 id="web-hood-title">What keeps it running.</h2>
            </div>
            <p>I map how the website connects to your business. A regional office can manage its own projects, a dealer can sign in for approved product files and a sales team can track inquiries in the CRM it already uses.</p>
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
            <p>I use AI in design and development, to organize extensive content libraries and to help visitors explore a catalog. We decide where firsthand knowledge and a human review are essential.</p>
          </div>
          <ul className="web-ai-grid">
            {aiSite.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="web-lang rb-band rb-band--teal" id="bilingual" aria-labelledby="web-lang-title">
          <div>
            <h2 className="ws-heading" id="web-lang-title">In English, Spanish or both.</h2>
            <p className="ws-intro">I plan both languages across navigation, product libraries, regional offices, careers and support. Each version has its own address. Regional editors review terminology and visitors can switch languages without losing their place.</p>
          </div>
          <div className="web-lang-example">
            <p className="ws-kicker">Example · Corporate navigation</p>
            <div>
              <h3>Explore our work</h3>
              <p>Markets · Projects · Regional offices · Careers · Trade partners</p>
            </div>
            <div lang="es">
              <h3>Conoce nuestro trabajo</h3>
              <p>Sectores · Proyectos · Oficinas regionales · Empleo · Proveedores y contratistas</p>
            </div>
          </div>
        </section>

        <section id="proof" className="ws-proof" aria-labelledby="proof-title">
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
