import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './ConnectedOffer.css';
import './Websites.css';
import { CaseNext } from '../components/CaseNext';
import { Faq } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { StopCards, StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug, stopPath } from '../data/categories';
import metadata from '../data/seo.json';
import { aiSite, bilingual, underTheHood, webDoors } from '../data/websites';
import { usePageMeta } from '../hooks/usePageMeta';

const pages = metadata as Record<string, { title: string; description: string }>;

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

/** Stop 03 as the website door: the problem, four places people start, everything a site needs to run, what makes it an AI site, English and Spanish, then the cases. */
export const Websites = () => {
  const stop = stopBySlug('websites');
  const path = stopPath(stop.slug);
  usePageMeta({ ...pages[path], path });

  return (
    <Layout className="offer-site stop-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main" className="flex flex-col">
        <StopHeader stop={stop} />

        <section className="web-section" aria-labelledby="web-doors-title">
          <div className="web-head">
            <h2 id="web-doors-title">Where are you starting from?</h2>
            <p>Four places people start. Pick the one that sounds like yours.</p>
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

        <section className="web-hood" id="under-the-hood" aria-labelledby="web-hood-title">
          <div className="web-head">
            <div>
              <p className="web-label">Under the hood</p>
              <h2 id="web-hood-title">Everything it takes to run.</h2>
            </div>
            <p>People see the design and the words. Under them sit the code, the hosting, the domain, the checkout and the upkeep. I handle all of it and show your team how it works. Creative is part of the job, not the whole job.</p>
          </div>
          <ul className="web-hood-grid">
            {underTheHood.map((item) => (
              <li key={item.id} id={`hood-${item.id}`}>
                <svg viewBox="0 0 48 48" aria-hidden="true">{hoodIcons[item.id]}</svg>
                <h3>{item.title}</h3>
                <p>{item.line}</p>
                {'proof' in item && <Link to={item.proof[1]}>{item.proof[0]}{'\u00a0'}<span aria-hidden="true">→</span></Link>}
              </li>
            ))}
          </ul>
        </section>

        <section className="web-section" aria-labelledby="web-ai-title">
          <div className="web-head">
            <h2 id="web-ai-title">What makes it an AI site.</h2>
            <p>Three things a site built today should do, and where each one already runs.</p>
          </div>
          <ul className="web-ai-grid">
            {aiSite.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.line}</p>
                <Link className="pf-link" to={item.proof[1]}>{item.proof[0]}{'\u00a0'}<span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="web-section" id="bilingual" aria-labelledby="web-lang-title">
          <div className="web-head">
            <h2 id="web-lang-title">In English, Spanish or both.</h2>
            <p>I work in English and Spanish, so your site can speak to both audiences, from the first page to the inquiry.</p>
          </div>
          <ul className="web-ai-grid web-ai-grid--two">
            {bilingual.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.line}</p>
                <Link className="pf-link" to={item.proof[1]}>{item.proof[0]}{'\u00a0'}<span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </section>

        <ThroughLine stop={stop} />
        <StopCards stop={stop} />
        <Faq path={path} plate="teal" title="Website questions, answered." intro="What people ask before they write. Anything else, just ask." />
        <StopNav stop={stop} />
        <CaseNext next={null} />
      </main>
      <Footer />
    </Layout>
  );
};
