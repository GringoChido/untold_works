import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { Faq } from '../components/Faq';
import { Footer } from '../components/Footer';
import { StudioShipped } from '../components/StudioTour';
import { StudioScreen } from '../components/StudioScreen';
import { StudioExplorer } from '../components/StudioExplorer';
import { StudioRoute } from '../components/StudioRoute';
import { EvidenceTrace } from '../components/EvidenceTrace';
import { StopNav } from '../components/Stop';
import { stopBySlug } from '../data/categories';
import { studioViews } from '../data/dataStudio';
import { usePageMeta } from '../hooks/usePageMeta';
import { EMAIL } from '../site';
import metadata from '../data/seo.json';
import './ConnectedOffer.css';
import './DataStudioChapter.css';
import './Results.css';

const path = '/data-studio';
const stop = stopBySlug('data-studio');
const email = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('What happened after launch');
const pictures = {
  applause: [1127, 1396, metadata[path].image.alt],
  hathaway: [1047, 780, 'Lalah Hathaway in a striped top against a peach backdrop'],
  pastry: [1120, 630, 'A pastry chef folding dough on a floured board in IDW Studio’s Savor footage'],
  road: [990, 743, 'A motorcyclist leans into a bend in a black and white photograph from the OMI brand guide'],
  rack: [1240, 1539, 'A smiling player racks a set of pool balls under a pendant light in Home Field campaign artwork'],
  festival: [1024, 683, 'Two guests in sunglasses at the Black Radio Experience in Napa'],
} as const;
type Picture = keyof typeof pictures;

function Photo({ name, small = false }: { name: Picture; small?: boolean }) {
  const [width, height, alt] = pictures[name];
  const base = '/images/results-story/' + name + '-';
  const hero = name === 'applause';
  const widths = hero ? [480, 800, width] : [480, width];
  return <figure>
    <img src={base + width + '.webp'} width={width} height={height} alt={alt}
      srcSet={widths.map(w => base + w + '.webp ' + w + 'w').join(', ')}
      sizes={small ? '(max-width: 760px) 94vw, (max-width: 1440px) 31vw, 422px' : '(max-width: 760px) 94vw, (max-width: 1440px) 47vw, 650px'}
      loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} decoding="async" />
  </figure>;
}

function Print({ name, caption, to }: {name: Picture; caption: string; to: string}) {
  return <Link className="rs-print" to={to}>
    <Photo name={name} />
    <span>{caption}<span aria-hidden="true">↗</span></span>
  </Link>;
}

const goals = [
  {
    name: 'Recognition', image: 'hathaway',
    title: '“We want people to know what we stand for.”',
    copy: 'I listen for the parts of your story people remember and repeat in their own words.',
  },
  {
    name: 'Preference', image: 'pastry',
    title: '“We want to be the first call.”',
    copy: 'We ask customers what made them reach out to you and what almost stopped them.',
  },
  {
    name: 'Growth', image: 'road',
    title: '“We want more of the right customers.”',
    copy: 'We look at what your best customers have in common, how they found you and why they stay.',
  },
] as const;

function Opening() {
  return <>
    <header className="stop-head">
      <div className="rs-title">
        <div className="rs-label">{stop.index} / 06 <h1>{stop.name}</h1><span>Joshua Semolik</span></div>
        <p className="rs-line">{stop.pageLine}</p>
      </div>
      <Photo name="applause" />
      <div className="rs-intro">
        <p>A good brand story changes the conversation.</p>
        <p><span className="sr-only">How I help </span>{stop.lead}</p>
        <div className="rs-actions">
          <a className="rs-cta" href={email}>Talk with Joshua <span aria-hidden="true">↗</span></a>
          <a className="rs-link" href="#data-studio">How I measure it <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </header>
    <section id="work" className="rs-work" aria-labelledby="work-title">
      <h2 id="work-title">What would success look like for you?</h2>
      <div className="rs-goals">
        {goals.map(({ name, image, title, copy }, i) =>
          <article key={image}>
            <Photo name={image} small />
            <div className="rs-story">
              <p className="rs-label">0{i + 1} · {name}</p>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </article>)}
      </div>
    </section>
  </>;
}

function Conversation() {
  return <section id="conversation" className="rs-pair rs-conversation" aria-labelledby="conversation-title">
    <Print name="rack" caption="Billiard Factory · Home Field campaign art" to="/work/home-field" />
    <div className="rs-copy">
      <p className="rs-label">Billiard Factory · Buying guides</p>
      <h2 id="conversation-title">“How do I know if it’ll fit?”</h2>
      <p>That question comes up in searches for pool tables. I’d open the next film with a player drawing back the cue and hitting the wall.</p>
      <p>I designed Billiard Factory’s buying guides. For <em>Measure Twice</em>, the web team and I updated a guide with a room-size tool.</p>
      <p>I’d test a link from the film to the tool. Do more shoppers come in with measurements?</p>
      <Link className="rs-link" to="/work/buying-guides">See the buying guides <span aria-hidden="true">→</span></Link>
    </div>
  </section>;
}

const takeaways = [
  ['The goal', 'Which action mattered most?'],
  ['The evidence', 'Where did people follow through or drop out?'],
  ['The decision', 'What deserves another dollar?'],
  ['The next brief', 'Who runs the test? When do we check?'],
];

function Handoff() {
  return <section id="after-launch" className="dsc-how" aria-labelledby="how-title">
    <div className="dsc-how-head">
      <h2 id="how-title">What your team gets after launch.</h2>
      <p>I review the work with the people who took the calls. You leave with a plan.</p>
    </div>
    <ol className="dsc-how-list">{takeaways.map(([title, body], i) =>
      <li key={title}><h3><span>0{i+1}</span> {title}</h3><p>{body}</p></li>)}</ol>
  </section>;
}

const areas = ['Marketing', 'Sales', 'Experience', 'Leadership'] as const;

function DataStudio() {
  return <>
    <section className="dsc-open" id="data-studio" aria-labelledby="dsc-title">
      <p className="rs-label">Data Studio · Billiard Factory &amp; C.L. Bailey</p>
      <h2 id="dsc-title">Clicks in one place. Sales in another.</h2>
      <div className="dsc-open-body">
        <div className="dsc-open-copy">
          <p className="dsc-open-lead">A shopper clicks an ad, leaves a cart and buys in the showroom. Should we still send them a reminder?</p>
          <p>Data Studio lets the team check ads, email, orders and sales records before hitting send.</p>
        </div>
        <div className="dsc-open-aside">
          <p className="dsc-open-credit">I direct Data Studio. It is built through Untold.works for the Billiard Factory team.</p>
          <Link className="rs-link" to="/work/billiard-factory-and-c-l-bailey">See the engagement <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
    <StudioScreen />
    <StudioShipped />
    <div className="rs-route">
      <a className="rs-link" href="#system">Explore the tools <span aria-hidden="true">↓</span></a>
      <a className="rs-link" href="#trace">Follow one decision <span aria-hidden="true">↓</span></a>
      <a className="rs-link" href="#questions">Client questions <span aria-hidden="true">↓</span></a>
    </div>
    <StudioRoute />
    <section className="dsc-views" id="views" aria-labelledby="views-title">
      <div className="dsc-head">
        <h2 id="views-title">Fifteen views. Four areas.</h2>
        <p>What each team can check.</p>
      </div>
      <div className="dsc-areas">
        {areas.map(area => <div key={area} className="dsc-area" data-area={area.toLowerCase()}>
          <div className="dsc-area-name">
            <span className="dsc-bullet" aria-hidden="true" /><h3>{area}</h3>
          </div>
          <ul className="dsc-area-views">
            {studioViews.filter(view => view.group === area).map(view =>
              <li key={view.id} id={'view-' + view.id}><h4>{view.name}</h4><p>{view.question}</p></li>)}
          </ul>
        </div>)}
      </div>
    </section>
    <section className="dsc-compare" id="compare" aria-labelledby="compare-title">
      <div className="dsc-head">
        <h2 id="compare-title">Who takes it from here?</h2>
        <p>Five illustrative scenarios.</p>
      </div>
      <StudioExplorer />
    </section>
    <section className="dsc-trace" id="trace" aria-labelledby="trace-title">
      <div className="dsc-head">
        <h2 id="trace-title">They clicked for the room. Where’s the room?</h2>
        <p>The email showed game night. The link opened a product grid.</p>
      </div>
      <EvidenceTrace />
    </section>
  </>;
}

export function MarketingIntelligence() {
  usePageMeta({ ...metadata[path], path });
  return <Layout className="offer-site results-page">
    <Header crumbs={[{ label: stop.name }]} />
    <main id="main" className="dsc">
      <Opening />
      <Conversation />
      <Handoff />
      <DataStudio />
      <div id="method">
        <div id="questions">
          <Faq path={path} plate="teal" title="Before we talk." intro="A few questions about measurement." />
        </div>
      </div>
      <section id="brief" className="rs-pair rs-invite" aria-labelledby="brief-title">
        <div className="rs-copy">
          <p className="rs-label">Back to Concept</p>
          <h2 id="brief-title">{stop.thread}</h2>
          <p>Your next headline might be a question someone asked your sales team last Tuesday.</p>
          <p>Bring me a campaign you’re on the fence about running again.</p>
          <div className="rs-actions">
            <a className="rs-cta" href={email}>Tell me what you’d change <span aria-hidden="true">↗</span></a>
            <Link className="rs-link" to="/concept">Revisit Concept <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <Print name="festival" caption="Black Radio Experience · 2023" to="/work/black-radio-experience" />
      </section>
      <StopNav stop={stop} />
    </main>
    <Footer />
  </Layout>;
}
