import './ConnectedOffer.css';
import './Concept.css';
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { FaqSchema, faqFor } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { StopCards, StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug, stopPath } from '../data/categories';
import metadata from '../data/seo.json';
import { CONTACT_HREF } from '../site';
import { useLive, useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../hooks/usePageMeta';

const pages = metadata as Record<string, { title: string; description: string }>;

const Move = ({ n, id, verb, title, body, link, children }: { n: string; id: string; verb: string; title: string; body: ReactNode; link?: { to: string; label: string }; children: ReactNode }) => (
  <section className="cx-move" id={id} aria-labelledby={`${id}-title`}>
    <div className="cx-move-text">
      <p className="cx-move-n" aria-hidden="true">{n}</p>
      <h3 id={`${id}-title`}><span className="cx-verb">{verb}</span> {title}</h3>
      {body}
      {link && <Link className="cx-link" to={link.to}>{link.label} <span aria-hidden="true">→</span></Link>}
    </div>
    <div className="cx-move-art" data-reveal>{children}</div>
  </section>
);

type Kept = 'recorded' | 'platform' | 'missing';
const keptLabel: Record<Kept, string> = { recorded: 'Recorded', platform: 'Platform only', missing: 'Missing' };
/** An invented brand's touchpoints, the way the first audit lays them out. */
const inventory: readonly { touch: string; keeps: string; kept: Kept }[] = [
  { touch: 'Store', keeps: 'Orders and checkouts', kept: 'recorded' },
  { touch: 'Showroom', keeps: 'Walk-ins and sales, on paper', kept: 'missing' },
  { touch: 'Inquiry form', keeps: 'Name, product, time', kept: 'recorded' },
  { touch: 'CRM', keeps: 'Owner, first reply, outcome', kept: 'missing' },
  { touch: 'Email', keeps: 'Sends, clicks, sign-ups', kept: 'platform' },
  { touch: 'Ads', keeps: 'Spend and conversions', kept: 'platform' },
  { touch: 'Social', keeps: 'Reach by post and theme', kept: 'platform' },
  { touch: 'Site', keeps: 'Visits, not where buyers came from', kept: 'platform' },
  { touch: 'Targets', keeps: 'What “working” means', kept: 'missing' },
];

const Inventory = () => {
  const ref = useLive<HTMLDivElement>();
  return (
    <div className="cx-inv" ref={ref}>
      <p className="cx-inv-head"><span>What you already have</span><span>Illustrative · every row invented</span></p>
      <table>
        <thead><tr><th scope="col">Touchpoint</th><th scope="col">What it keeps</th><th scope="col">Read today</th></tr></thead>
        <tbody>
          {inventory.map((row, i) => (
            <tr key={row.touch} style={{ '--i': i } as CSSProperties}>
              <th scope="row">{row.touch}</th>
              <td>{row.keeps}</td>
              <td><span className={`cx-kept cx-kept--${row.kept}`}>{keptLabel[row.kept]}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="cx-inv-close">Most brands already have half the picture. This tells you which half.</p>
    </div>
  );
};

const glyph = { width: 64, height: 64, viewBox: '0 0 64 64', fill: 'none', stroke: 'currentColor', strokeWidth: 3, 'aria-hidden': true } as const;

/** Where a first conversation starts, in the visitor's words, each with the work that shows it. */
const starts = [
  {
    id: 'discovery', n: '01 · Discovery', plate: 'plate-ochre', quote: '“Something’s off. We can’t say what.”',
    line: 'We dig in together: your customers, your numbers, what’s been tried and what hasn’t. AI runs the first pass. People decide what’s true.',
    proof: ['How we collect', '#collect'],
    art: <svg {...glyph}><circle cx="27" cy="27" r="15" /><path d="m38 38 16 16" /><circle cx="22" cy="24" r="2.5" fill="currentColor" stroke="none" /><circle cx="31" cy="30" r="2.5" fill="currentColor" stroke="none" /></svg>,
  },
  {
    id: 'analysis', n: '02 · Analysis', plate: 'plate-teal', quote: '“We have the data. Now what?”',
    line: 'I read the numbers with your team and turn them into one clear brief, so the next idea starts from evidence, not a hunch.',
    proof: ['Data Studio', '/data-studio'],
    art: <svg {...glyph}><path d="M8 56h48" /><path d="M14 56V40M26 56V28M38 56V34M50 56V14" strokeWidth="7" /></svg>,
  },
  {
    id: 'exploring-ai', n: '03 · Exploring AI', plate: 'plate-ink', quote: '“Where does AI actually fit for us?”',
    line: 'We try it on your real work: research, concepts, images and first drafts. You see what it’s great at, and where your people matter most.',
    proof: ['Tierra cue line, designed with AI', '/work/tierra-cue-line'],
    art: <svg {...glyph}><path d="M32 6c2 14 8 20 22 22-14 2-20 8-22 22-2-14-8-20-22-22 14-2 20-8 22-22Z" /><path d="M52 44v12M46 50h12" /></svg>,
  },
  {
    id: 'brand', n: '04 · Brand', plate: 'plate-orange', quote: '“We need a brand that looks like us.”',
    line: 'A voice, a look and the rules that hold them together, shown on the real thing before anyone signs off.',
    proof: ['Brand Hub', '/work/brand-hub'],
    art: <svg {...glyph}><rect x="8" y="8" width="48" height="48" /><path d="M20 44V20h10a7 7 0 0 1 0 14H20M30 34l12 10" /></svg>,
  },
  {
    id: 'rebrand', n: '05 · Rebrand', plate: 'plate-burgundy', quote: '“We’ve outgrown how we look.”',
    line: 'Keep what’s working, fix what isn’t, and roll the new look out everywhere at once.',
    proof: ['Noxguard', '/work/noxguard'],
    art: <svg {...glyph}><rect x="6" y="20" width="22" height="22" strokeDasharray="4 4" /><path d="M32 31h14M40 24l7 7-7 7" /><path d="M48 18h10v26H48z" fill="currentColor" stroke="none" /></svg>,
  },
  {
    id: 'onboarding', n: '06 · Onboarding', plate: 'plate-sage', quote: '“We need our team to run with it.”',
    line: 'Rules, templates and hands-on time with the AI tools, so the idea keeps going without me in the room.',
    proof: ['C.L. Bailey Brand Bible', '/work/c-l-bailey-brand-bible'],
    art: <svg {...glyph}><circle cx="20" cy="20" r="7" /><circle cx="44" cy="20" r="7" /><path d="M8 46c0-8 5-13 12-13s12 5 12 13M32 46c0-8 5-13 12-13s12 5 12 13" /><path d="m22 56 6 5 12-12" /></svg>,
  },
] as const;

/** Where the work ends, Data Studio, by area: each view and the question it answers. */
const endViews = [
  { area: 'Leadership', views: [['Home', 'Are we on target, and what changed?'], ['All KPIs', 'Which numbers are on target?'], ['Why', 'What moved the numbers, and what’s worth trying?'], ['Notes', 'What should we decide, and who owns it?']] },
  { area: 'Marketing', views: [['Ads', 'What is the spend bringing back?'], ['TV', 'Where is it running, and who responded?'], ['Email', 'Who’s warm, and what do they get next?'], ['Social', 'Which posts reach people, and why?']] },
  { area: 'Sales', views: [['Today', 'What needs action right now?'], ['Leads', 'Who should we call next?'], ['Sales', 'What sold, in store and online?'], ['Customers', 'Who buys, and how did they find us?']] },
  { area: 'Experience', views: [['Traffic', 'How do people arrive?'], ['Behaviour', 'Where does the site lose them?'], ['Chat', 'What are people asking, and did anyone answer?']] },
] as const;

/** What each stop leaves behind for Data Studio to read. */
const leaves = [
  ['01', 'Concept', 'The goal, the numbers and a map of what you have.'],
  ['02', 'Studio', 'Films, photos and posts, tagged by campaign and theme.'],
  ['03', 'Websites', 'Pages, forms and a store that record where each buyer came from.'],
  ['04', 'Campaign', 'Launches with names and dates.'],
  ['05', 'Systems', 'Owners, reply times and follow-ups that run on their own.'],
  ['06', 'Results', 'What’s working, and the next brief.'],
] as const;

/** The questions I ask first, worked backwards from what Data Studio has to read. */
const asks = [
  ['What does a great year look like, in numbers?', 'Home · All KPIs'],
  ['Who are your best customers, and how did they find you?', 'Customers · Traffic'],
  ['Where do sales happen, and who records each one?', 'Sales'],
  ['When someone asks, who answers, and how fast?', 'Leads · Today · Chat'],
  ['Which tools do you already use, and who holds the logins?', 'Every view'],
  ['What do people see first, and where does it send them?', 'Ads · TV · Social · Traffic'],
  ['What have you tried, and what did you learn?', 'Why · Notes'],
  ['What’s coming up: launches, seasons, events?', 'Home · Email · Why'],
] as const;

/** What every first stop leaves behind. */
const handoff = [
  ['One goal, with the numbers that prove it.', 'Agreed, written down, with targets your team owns.'],
  ['A map of what you already have.', 'Every touchpoint and tool, and whether it records what customers do.'],
  ['What you can’t see yet, in order.', 'Where the trail from a click to a recorded sale breaks, and what to fix first.'],
  ['One idea, shown on the real thing.', 'On the page, the shelf or the showroom floor, before anything gets made.'],
  ['Rules your team can carry.', 'Voice, look, how AI imagery should look, and how every piece gets named so it can be read later.'],
  ['What to make next.', 'Sites, films and campaigns, each with the number it has to move.'],
] as const;

const questions = faqFor('/concept');

const BONE = '#efe6d2';
const TURQUOISE = '#3a9e9a';
const medallion = 'M-26 -4h6v-6h8v-6h24v6h8v6h6v8h-6v6h-8v6h-24v-6h-8v-6h-6Z';

const grounds = [
  {
    name: 'Cascabel', means: 'Rattlesnake', look: 'Sage ground. A chain of stepped diamonds, one turquoise center.', className: 'cx-ground--cascabel',
    art: (
      <svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M0 60h240M0 120h240" stroke={BONE} strokeWidth="2" />
        {[30, 90, 150].flatMap((y, row) => (row === 1 ? [24, 72, 120, 168, 216] : [0, 48, 96, 144, 192, 240]).map((x) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x} ${y - 22}L${x + 20} ${y}L${x} ${y + 22}L${x - 20} ${y}Z`} fill={BONE} />
            <path d={`M${x} ${y - 13}L${x + 12} ${y}L${x} ${y + 13}L${x - 12} ${y}Z`} fill={row === 1 && x === 120 ? TURQUOISE : '#8f3a26'} />
          </g>
        )))}
      </svg>
    ),
  },
  {
    name: 'Brasa', means: 'Ember', look: 'Umber ground. Broad terraced medallions, lined in bone.', className: 'cx-ground--brasa',
    art: (
      <svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[[50, [40, 120, 200]], [120, [0, 80, 160, 240]]].flatMap(([y, xs]) => (xs as number[]).map((x) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y as number}) scale(1.4)`}>
            <path d={medallion} fill="none" stroke={BONE} strokeWidth="2" />
            <rect x="-6" y="-6" width="12" height="12" fill={BONE} />
          </g>
        )))}
        {Array.from({ length: 15 }, (_, i) => <rect key={i} x={4 + i * 16} y="164" width="9" height="4" fill={TURQUOISE} />)}
      </svg>
    ),
  },
  {
    name: 'Cauce', means: 'Riverbed', look: 'Midnight ground. Long chevrons gathered into nested fans.', className: 'cx-ground--cauce',
    art: (
      <svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[45, 135].flatMap((y) => [10, 80, 150].flatMap((x) => [0, 12, 24].map((step) => (
          <path key={`${x}-${y}-${step}`} d={`M${x + step} ${y - 36}L${x + step + 34} ${y}L${x + step} ${y + 36}`} fill="none" stroke={BONE} strokeWidth="2.5" />
        ))))}
        <rect x="222" y="10" width="4" height="160" fill={TURQUOISE} />
        <rect x="230" y="10" width="4" height="160" fill={TURQUOISE} />
      </svg>
    ),
  },
];

/** Concept, the first stop and the way in. Worked backwards from Data Studio: learn where a brand wants to go and what it already has, so every later stop builds something that can be read. */
export const Concept = () => {
  const stop = stopBySlug('concept');
  const path = stopPath(stop.slug);
  usePageMeta({ ...pages[path], path });
  const moves = useReveal<HTMLElement>();

  return (
    <Layout className="offer-site stop-page cx-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main" className="flex flex-col">
        <StopHeader stop={stop} />

        <section className="cx-section" id="start" aria-labelledby="cx-start-title">
          <div className="cx-head">
            <div>
              <p className="cx-label">The way in</p>
              <h2 id="cx-start-title">Where do you want to start?</h2>
            </div>
            <p>Most projects start with one of these. Pick the one that sounds like you, and we’ll take it from there.</p>
          </div>
          <ul className="cx-starts">
            {starts.map((start) => (
              <li key={start.id} id={start.id} className={`cx-start ${start.plate}`}>
                <div className="cx-start-top">
                  <p className="cx-start-n">{start.n}</p>
                  {start.art}
                </div>
                <h3>{start.quote}</h3>
                <p className="cx-start-line">{start.line}</p>
                <Link to={start.proof[1].startsWith('#') ? `/concept${start.proof[1]}` : start.proof[1]}>{start.proof[0]}{'\u00a0'}<span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="cx-section" aria-labelledby="cx-questions-title">
          <div className="cx-head">
            <div>
              <p className="cx-label">Before you write</p>
              <h2 id="cx-questions-title">Questions people ask first.</h2>
            </div>
            <p>Short answers to what most people want to know before they write. Anything else, just ask.</p>
          </div>
          <dl className="cx-questions">
            {questions.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
          </dl>
          <FaqSchema path="/concept" />
        </section>

        <section className="cx-section" id="the-end" aria-labelledby="cx-end-title">
          <div className="cx-head">
            <div>
              <p className="cx-label">Start with the end</p>
              <h2 id="cx-end-title">Where it ends: your team sees what’s working.</h2>
            </div>
            <p>For Billiard Factory, the work ends in <Link to="/data-studio">Data Studio</Link>: ads, TV, email, social, the site, chat, leads and sales side by side, so the team acts on evidence. Even that finished screen lists what it can’t see yet. Concept is where that list starts: what the screen has to show, and what already feeds it.</p>
          </div>
          <div className="cx-end">
            {endViews.map(({ area, views }) => (
              <div key={area} className="cx-end-area">
                <p className="cx-end-name">{area}</p>
                <ul>{views.map(([name, q]) => <li key={name}><strong>{name}</strong> <span>{q}</span></li>)}</ul>
                {area === 'Experience' && <p className="cx-end-note">Each source is read on its own schedule. What a platform reports stays apart from what was recorded as a sale, and a person decides what happens next.</p>}
              </div>
            ))}
          </div>
          <ol className="cx-leaves" aria-label="What each stop leaves behind for it to read">
            {leaves.map(([n, name, line]) => <li key={n}><span className="cx-leaves-n">{n}</span><strong>{name}</strong><span>{line}</span></li>)}
          </ol>
        </section>

        <section className="cx-section" id="first-questions" aria-labelledby="cx-asks-title">
          <div className="cx-head">
            <div>
              <p className="cx-label">Where you want to go, and what you already have</p>
              <h2 id="cx-asks-title">The questions I ask first.</h2>
            </div>
            <p>Each one is worked backwards from what your team will need to see. The answers become the goal, the map and the plan.</p>
          </div>
          <ol className="cx-asks">
            {asks.map(([q, feeds], i) => (
              <li key={q}>
                <span className="cx-asks-n">{String(i + 1).padStart(2, '0')}</span>
                <p>{q}</p>
                <p className="cx-asks-feeds"><span>Shows up in</span> {feeds}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="cx-section" aria-labelledby="cx-handoff-title">
          <div className="cx-head">
            <div>
              <p className="cx-label">What you walk away with</p>
              <h2 id="cx-handoff-title">Things your team can use on Monday.</h2>
            </div>
            <p>Every start ends the same way: one idea everyone understands, and the pieces to make it real.</p>
          </div>
          <ol className="cx-handoff">
            {handoff.map(([title, line]) => <li key={title}><strong>{title}</strong> <span>{line}</span></li>)}
          </ol>
        </section>

        <section className="cx-moves" aria-labelledby="cx-moves-title" ref={moves}>
          <div className="cx-head">
            <div>
              <p className="cx-label">How your idea gets made</p>
              <h2 id="cx-moves-title">Four moves. Nobody makes them alone.</h2>
            </div>
            <p>Take stock, find what connects, choose one idea, then hand it over. AI does the first pass on research and drafts. People decide what’s true.</p>
          </div>

          <Move
            n="01" id="collect" verb="Collect" title="Take stock of what you already have."
            body={<><p className="cx-gain">Before anything gets made, we find out what’s true: what you already have, what it records and what it doesn’t.</p><p>Your store, CRM, email, ads, social and site already keep score. We list every touchpoint, check who records what, and find where the trail from a click to a sale breaks. AI does the first pass through the reports and reviews. People decide what’s true.</p></>}
            link={{ to: '/data-studio', label: 'See where it ends: Data Studio' }}
          >
            <Inventory />
          </Move>

          <Move
            n="02" id="connect" verb="Connect" title="Find what the pieces have in common."
            body={<><p className="cx-gain">Your pieces already share something. We find it and build on it.</p><p>Spring Gallery began as the store’s SketchUp model. We mapped it into 34 coded stations and chose what fills each one with the Billiard Factory team: table, lighting, rug, art and walls. Online, the team turned them into 27 rooms you can shop.</p></>}
            link={{ to: '/work/spring-stuebner-store', label: 'Spring Gallery' }}
          >
            <figure className="cx-shot">
              <Img src="spring-gallery-collections-live.jpg" alt="Billiard Factory’s live Shop the Room page, opening on a dining room set for Sunday brunch beside a pool table" sizes="(min-width: 900px) 56vw, 100vw" />
              <figcaption>The live Shop the Room page</figcaption>
            </figure>
            <ul className="cx-strip">
              <li><strong>1</strong>SketchUp model</li>
              <li><strong>34</strong>coded stations</li>
              <li><strong>27</strong>rooms to shop online</li>
            </ul>
          </Move>

          <Move
            n="03" id="choose" verb="Choose" title="One build. Three voices."
            body={<><p className="cx-gain">You get options worth choosing between, shown on the real thing.</p><p>Tierra keeps one cue shape and gives each pattern its own voice: Cascabel, Brasa and Cauce. Three cues, one ground. Designed with AI, pitched, then drawn 1:1 for the factory. All three approved, launching February.</p></>}
            link={{ to: '/work/tierra-cue-line', label: 'Tierra cue line' }}
          >
            <ul className="cx-grounds" aria-label="The three Tierra designs">
              {grounds.map((ground) => (
                <li key={ground.name} className={`cx-ground ${ground.className}`}>
                  <p className="cx-ground-name">{ground.name}</p>
                  <p className="cx-ground-means">{ground.means}</p>
                  {ground.art}
                  <p className="cx-ground-look">{ground.look}</p>
                </li>
              ))}
            </ul>
          </Move>

          <Move
            n="04" id="carry" verb="Carry" title="Say it once, so everyone can carry it."
            body={<><p className="cx-gain">An idea is finished when other people can run with it without us in the room.</p><p>The pitch showed Tierra at home before a single cue existed. The <Link to="/work/c-l-bailey-brand-bible">C.L. Bailey Brand Bible</Link> gives every dealer eleven modules, in English and Spanish. The <Link to="/work/brand-hub">Brand Hub</Link> gives web, campaign and showroom teams one set of tokens.</p></>}
          >
            <figure className="cx-shot cx-shot--ink">
              <Img src="tierra-pitch-in-the-room.png" alt="A pitch slide titled In the room: Cascabel on a pool table rail, Brasa leaning on a white wall, and Cauce held by a woman beside a table" sizes="(min-width: 900px) 56vw, 100vw" />
              <figcaption>From the Tierra pitch · concept renders, not samples · <a href="/Tierra-Cue-Line-Pitch.pdf">Open the slides (PDF)</a></figcaption>
            </figure>
            <ul className="cx-strip">
              <li><strong>3</strong>designs approved from one pitch</li>
              <li><strong>11</strong>Brand Bible modules for dealers</li>
              <li><strong>2</strong>languages, English and Spanish</li>
            </ul>
          </Move>
        </section>

        <section className="cx-start-cta plate-orange" aria-labelledby="cx-cta-title">
          <h2 id="cx-cta-title">Start with a conversation.</h2>
          <p>Tell me where you’re stuck. I’ll tell you where I’d start.</p>
          <div className="cx-cta-actions">
            <a className="pf-btn" href={CONTACT_HREF}>Email me <span aria-hidden="true">↗</span></a>
            <Link className="pf-btn pf-btn--line" to="/contact">More ways to reach me <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <ThroughLine stop={stop} />

        <section className="cx-proof" aria-labelledby="cx-proof-title">
          <div className="cx-head">
            <div>
              <p className="cx-label">The proof</p>
              <h2 id="cx-proof-title">{stop.projects.length} projects that started here.</h2>
            </div>
          </div>
          <StopCards stop={stop} />
        </section>
        <StopNav stop={stop} />
        <CaseNext next={null} />
      </main>
      <Footer />
    </Layout>
  );
};
