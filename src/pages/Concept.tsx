import './ConnectedOffer.css';
import './Concept.css';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { StopCards, StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug, stopPath } from '../data/categories';
import metadata from '../data/seo.json';
import { useLive, useReveal } from '../hooks/useReveal';
import { usePageMeta } from '../hooks/usePageMeta';

const pages = metadata as Record<string, { title: string; description: string }>;

const FPS = 30;
const START = ((1 * 60 + 2) * 60 + 14) * FPS + 8;
const timecode = (frame: number) =>
  [frame / FPS / 3600, (frame / FPS / 60) % 60, (frame / FPS) % 60, frame % FPS].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':');

/** A tape timecode that runs while it is on screen; it holds still for reduced motion and in the saved HTML. */
const Timecode = () => {
  const ref = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState(START);
  useEffect(() => {
    const element = ref.current;
    if (!element || '__UNTOLD_PRERENDER__' in window || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(() => setFrame((value) => value + 1), 1000 / FPS);
    });
    observer.observe(element);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, []);
  return <span ref={ref} className="cx-tc" aria-hidden="true">{timecode(frame)}</span>;
};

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

const CollectLog = () => {
  const ref = useLive<HTMLDivElement>();
  return (
    <div className="cx-log" ref={ref}>
      <div className="cx-log-row">
        <p className="cx-era"><span>1999</span>Logged</p>
        <div>
          <p className="cx-screen"><span className="cx-rec">Tape</span><Timecode /><span className="sr-only">A tape timecode</span></p>
          <p className="cx-log-note">Game footage off Beta tapes, every play by timecode.</p>
        </div>
      </div>
      <div className="cx-log-row">
        <p className="cx-era"><span>2010s</span>Searched</p>
        <div>
          <p className="cx-screen cx-field">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m13 13 5 5" stroke="currentColor" strokeWidth="2" /></svg>
            <span className="cx-type" style={{ '--n': 17, '--d': '.5s' } as CSSProperties}>tape 14, 01:02:14</span>
          </p>
          <p className="cx-log-note">The tapes became files. Finding the shot took a search, not a shelf.</p>
        </div>
      </div>
      <div className="cx-log-row">
        <p className="cx-era"><span>Now</span>Asked</p>
        <div>
          <p className="cx-screen cx-field cx-field--ask">
            <span aria-hidden="true">›</span>
            <span className="cx-type" style={{ '--n': 31, '--d': '1.7s' } as CSSProperties}>What’s been tried? What hasn’t?</span>
            <span className="cx-caret" aria-hidden="true" />
          </p>
          <p className="cx-log-note">AI brings back research and first drafts in minutes. People decide what’s true.</p>
        </div>
      </div>
      <p className="cx-log-close">The tools changed twice. The habit never did.</p>
    </div>
  );
};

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

/** Concept, the first stop: the idea taking form, four moves with real work behind each, then the projects. */
export const Concept = () => {
  const stop = stopBySlug('concept');
  const path = stopPath(stop.slug);
  usePageMeta({ ...pages[path], path });
  const moves = useReveal<HTMLElement>();

  return (
    <Layout className="offer-site stop-page cx-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main" className="flex flex-col">
        <section className="cx-hero" aria-label="Concept">
          <StopHeader stop={stop} />
          <figure className="cx-hero-art">
            <Img src="untold-idea-form.png" alt="Loose pale strands on the left gathering into one smooth folded ribbon on the right" sizes="100vw" eager fetchPriority="high" />
            <figcaption>Artwork made with AI</figcaption>
          </figure>
          <p className="cx-hero-say"><span>Loose threads in.</span> <span>One idea out.</span></p>
        </section>

        <section className="cx-moves" aria-labelledby="cx-moves-title" ref={moves}>
          <div className="cx-head">
            <div>
              <p className="cx-label">How an idea gets made</p>
              <h2 id="cx-moves-title">Four moves. Nobody makes them alone.</h2>
            </div>
            <p>Research, references and the first real conversations with the team. The habits started on tape, moved to screens and now run alongside AI. The idea still comes from people.</p>
          </div>

          <Move
            n="01" id="collect" verb="Collect" title="Take in everything. Write down what matters."
            body={<p>My first job, at NBA Entertainment in 1999, was logging game footage off Beta tapes: every play, by timecode. Watching everything and noting what matters is still how every concept starts.</p>}
            link={{ to: '/about', label: 'Where it started' }}
          >
            <CollectLog />
          </Move>

          <Move
            n="02" id="connect" verb="Connect" title="Find what the pieces have in common."
            body={<p>Spring Gallery began as the store’s SketchUp model. We mapped it into 34 coded stations and chose what fills each one with the Billiard Factory team: table, lighting, rug, art and walls. Online, the team turned them into 27 rooms you can shop.</p>}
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
            body={<p>Tierra keeps one cue shape and gives each pattern its own voice: Cascabel, Brasa and Cauce. Three cues, one ground. Designed with AI, pitched, then drawn 1:1 for the factory. All three approved, launching February.</p>}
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
            body={<p>An idea is finished when other people can run with it without us in the room. The pitch showed Tierra at home before a single cue existed. The <Link to="/work/c-l-bailey-brand-bible">C.L. Bailey Brand Bible</Link> gives every dealer eleven modules, in English and Spanish. The <Link to="/work/brand-hub">Brand Hub</Link> gives web, campaign and showroom teams one set of tokens.</p>}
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
