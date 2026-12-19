import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { WebsitePlatform } from './WebsiteSamples';
import { WebsiteActions, WebsiteClose, WebsiteMethod } from './WebsitePage';
import { WebsiteDevice } from '../components/WebsiteDevices';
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
                  <WebsiteDevice id={door.id} />
                  <p className="web-door-n">{door.n}</p>
                  <h3 id={`${door.id}-quote`}>{door.quote}</h3>
                  <p className="web-door-line">{door.line}</p>
                  <span className="web-door-action" id={`${door.id}-action`}>{door.action} <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="checkout" className="web-checkout" aria-labelledby="checkout-title">
          <div>
            <p className="ws-kicker">Billiard Factory · Checkout</p>
            <h2 className="ws-heading" id="checkout-title">Which campaign brought in the order?</h2>
            <p>The order came through. The campaign name didn’t. Checkout gave the homepage the credit.</p>
            <p>I directed the storefront rebuild. The web team fixed checkout to keep the first and most recent campaign sources with each order, honoring visitor opt-outs. Marketing could then match campaigns to purchases.</p>
            <Link to="/data-studio#change-shipped" className="pf-link">See the checkout change <span aria-hidden="true">→</span></Link>
          </div>
          <img src="/images/websites/addison-cart-story.webp" width="1620" height="1080" loading="lazy" decoding="async" alt="The black Addison pool table in a sunlit room, alongside the same table in Billiard Factory’s shopping cart." />
        </section>

        <WebsitePlatform />

        <WebsiteMethod
          title="From the brand to the back end."
          intro="I bring marketing, sales, design and IT to the same table. What does a customer need to see before they buy? What happens on your end when they do?"
          photo={<img src="/images/websites/front-row.webp" className="web-front-row" width="1360" height="907" alt="A man in the front row grins and raises his fist while the crowd sings along." loading="lazy" decoding="async" />}
          takeaway={{
            title: 'A brief for your leadership team',
            label: 'Copy the website brief',
            lines: [
              'Which brands, divisions, regions and audiences are in scope?',
              'What do customers learn from us in person that we could show them online?',
              'What will we need to launch next year that’s hard to do today?',
              'What should customers, staff and partners be able to do?',
              'Which systems and records must stay connected?',
              'Who will own the site and approve each phase?',
            ],
          }}
          steps={[
            {
              title: 'Decide what belongs together.',
              work: 'I follow a customer from their first question to a decision. We look for gaps, repeated work and places your brands or regions can share a page.',
              output: 'A site map, a list of audiences and integrations, and a plan for design, content and development.',
            },
            {
              title: 'Design for page 200.',
              work: 'A fan opens your tour page. The date and venue tell them when and where. Beside the ticket link, I’d put ten seconds of the crowd singing the chorus back. Now they can picture themselves there.',
              follow: 'I design that page alongside the homepage. Your team builds the next one from the same parts. If a longer headline breaks the layout, I fix the system.',
              output: 'A working prototype, reusable sections and a guide to type, imagery, spacing and motion.',
            },
            {
              title: 'Connect the site to the business.',
              work: 'I connect your site to the tools your team uses. We trace inquiries to sales, check page speed and sign in as a partner to test permissions.',
              output: 'A working site and private portals connected to your business systems.',
            },
            {
              title: 'Put your team at the controls.',
              work: 'Your editors publish a page with me. We check redirects, search, accessibility and reporting. After launch, we look at how long publishing took and what visitors did next.',
              output: 'A launch plan, training, documentation and a date to review results.',
            },
          ]}
        />

        <section className="web-hood" id="under-the-hood" aria-labelledby="web-hood-title">
          <div className="web-head" id="tools">
            <div>
              <p className="ws-kicker">Tools and skills · Under the hood</p>
              <h2 id="web-hood-title">What keeps it running.</h2>
            </div>
            <p>If your sales team switches CRMs, why rebuild your store? I can connect your forms and portals to the new system and leave checkout alone.</p>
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

        <section className="web-section web-ai-story" id="ai" aria-labelledby="web-ai-title">
          <div className="web-head">
            <h2 id="web-ai-title">Where does AI help?</h2>
            <p>We agree on what AI can see. I use it to test ideas early, then review the design and code myself. You sign off on the facts.</p>
          </div>
          <figure>
            <img src="/images/websites/mobile-and-payphones.jpg" width="600" height="625" alt="A smiling man in a suit holds a brick-sized mobile phone to his ear beside a row of street payphones." loading="lazy" decoding="async" />
            <figcaption>“Can I talk to someone?” <span>That’s one of the first questions I test.</span></figcaption>
          </figure>
          {aiSite.map(({ label, items }) => (
            <div className="web-ai-group" key={label}>
              <h3 className="ws-kicker">{label}</h3>
              <ul className="web-ai-grid">
                {items.map((item) => (
                  <li key={item.title} id={'id' in item ? item.id : undefined}>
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
              <p>I built Engine Room to organize campaigns, creative assets, dates and approvals. Campaign pages connect inquiries to sales through GoHighLevel.</p>
              <Link to="/work/engine-room" className="pf-link">See how the team runs campaigns <span aria-hidden="true">→</span></Link>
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
