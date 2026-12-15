import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CustomerPath } from './WebsiteSamples';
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
  brief: 'Send your current link or a few lines about what you’re launching. Tell me what a customer should be able to do, where it gets difficult today and any date we need to work back from.',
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
            <p>Choose a starting point to try an example, see my process and take a checklist, brief or prompt back to your team.</p>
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

        <CustomerPath />

        <WebsiteMethod
          title="Bring me a question your customers ask."
          intro="“Can we get it by Friday?” might need a delivery estimate, a stock check or a call to the shop. I start with the person who answers that question today."
          takeaway={{
            title: 'A five-line website brief',
            label: 'Copy the brief',
            lines: [
              'Our best customer is looking for ___.',
              'They usually find us through ___.',
              'Before they commit, they ask ___.',
              'On the site they should be able to ___.',
              'After that, ___ needs to receive ___.',
            ],
          }}
          steps={[
            {
              title: 'Decide what the site has to do.',
              work: 'We trace a recent call, order or booking back to the link that started it. If you’re opening, we walk through the first one you want to receive. I sketch the pages and the work that happens offscreen.',
              output: 'A site map, a list of connections to your existing tools and a clear scope for launch.',
            },
            {
              title: 'Try the hardest decision on a phone.',
              work: 'I write the words, choose the type and images, then build the part that needs to earn someone’s trust. For a custom order, that might mean showing the finish up close and explaining what changes the price before asking for an email.',
              output: 'A working preview with your offer in it. You can put it in a customer’s hands and watch where they hesitate.',
            },
            {
              title: 'Connect both sides of the screen.',
              work: 'I build out the pages, connect the forms, checkout or calendar and try the awkward cases. Can a keyboard user correct a missing field? What happens when the last seat sells? Does the right person get the request?',
              output: 'A site your team has tried, with the test results and remaining decisions in front of you before approval.',
            },
            {
              title: 'Check what happens after launch.',
              work: 'I check live links, search visibility and completed actions. We compare the inquiries people sent with the ones your team could act on. If the wrong jobs keep coming in, we might need a clearer service area beside the form.',
              output: 'Access to the accounts, a guide to common edits and a first review of what to improve.',
            },
          ]}
        />

        <section className="web-hood" id="under-the-hood" aria-labelledby="web-hood-title">
          <div className="web-head" id="tools">
            <div>
              <p className="ws-kicker">Tools and skills · Under the hood</p>
              <h2 id="web-hood-title">What keeps it running.</h2>
            </div>
            <p>I choose the tools around the work. If your staff already manages stock in Shopify, that’s where a sale should land. If you update one menu a week, I want to see how the chef changes it.</p>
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
            <p>If the answer is always the same, I’d put it on the page. If a buyer needs help choosing between dozens of products, we can try a conversation.</p>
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
            <p className="ws-intro">I write for both audiences. Each language gets its own address. People can switch languages and stay on the same product. I carry their choice through the form, any error messages and the reply.</p>
          </div>
          <div className="web-lang-example">
            <p className="ws-kicker">Example · Checking delivery</p>
            <div>
              <h3>“Do you deliver to my ZIP code?”</h3>
              <p>We received your request. Our delivery team will email you in English by tomorrow.</p>
            </div>
            <div lang="es">
              <h3>“¿Hacen entregas en mi zona?”</h3>
              <p>Recibimos tu solicitud. Nuestro equipo de entregas te responderá en español por correo electrónico a más tardar mañana.</p>
            </div>
          </div>
        </section>

        <section id="proof" className="ws-proof" aria-labelledby="proof-title">
          <p className="ws-kicker">The work behind it · Billiard Factory</p>
          <h2 className="ws-heading" id="proof-title">The order arrived. Which ad brought it in?</h2>
          <div className="web-trace">
            <div>
              <h3>What went missing</h3>
              <p>In the commerce work I directed, checkout was dropping the campaign source. The team could see an order and still have a hard time connecting it to the campaign.</p>
            </div>
            <div>
              <h3>What changed</h3>
              <p>The team carried the first and latest campaign sources through the cart to the order, respecting visitor opt-outs. That’s why I check the record on the other side of the sale.</p>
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
