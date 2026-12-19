import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaqSchema, faqFor } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { StopNav } from '../components/Stop';
import { stopBySlug } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { EMAIL } from '../site';
import './Systems.css';

const path = '/systems';
const stop = stopBySlug('systems');
const email = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Where our team gets stuck');
const pictures = {
  'glasper-robtober': [1440, 2160, metadata[path].image.alt],
  break: [1160, 1440, 'A player in a backwards green cap sizes up the break in Home Field campaign art'],
  dust: [1200, 900, 'A red off-road vehicle kicks up a cloud of dust in the photography section of OMI’s brand guide'],
  cartons: [1300, 732, 'Noxguard shipping boxes shown individually and stacked on a pallet'],
  stand: [1300, 732, 'Noxguard’s blue and black trade show booth design'],
  signature: [1300, 732, 'Noxguard email signature and digital business card designs'],
  loft: [1200, 896, 'Two people measuring up a shot at a blue pool table between a sofa and tall windows'],
  canal: [960, 1290, 'A C.L. Bailey Factory Event offer above the entrance to Canal Street station in an outdoor ad concept'],
  kitchen: [1100, 1083, 'The Succabone Supper Club team, arm in arm in the kitchen'],
} as const;
type Picture = keyof typeof pictures;

function Photo({ name }: { name: Picture }) {
  const [width, height, alt] = pictures[name];
  const base = '/images/systems-story/' + name + '-';
  const src = base + width + '.webp';
  const hero = name === 'glasper-robtober';
  const medium = hero ? base + '800.webp 800w, ' : '';
  return <img src={src} width={width} height={height} alt={alt}
    srcSet={base + '480.webp 480w, ' + medium + src + ' ' + width + 'w'}
    sizes="(max-width: 780px) 94vw, (max-width: 1440px) 46vw, 640px"
    loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} decoding="async" />;
}

function Print({ name, to, caption }: {name: Picture; to: string; caption: string}) {
  return <Link className="sy-print" to={to}>
    <figure><Photo name={name} /></figure>
    <span>{caption}<span aria-hidden="true">↗</span></span>
  </Link>;
}

type Example = {
  id: string; to: string; client: string; title: string; copy: string; action: string; photo?: Picture;
};
const examples: Example[] = [
  {
    id: 'engine-room', to: '/work/engine-room', client: 'Billiard Factory · Home Field', photo: 'break',
    title: 'Which version did we approve?',
    copy: 'Home Field had 131 pieces planned. I built Engine Room so the people sending the emails and buying the ads could check one brief for the approved artwork, the owner and the date.',
    action: 'Inside Engine Room',
  },
  {
    id: 'omi', to: '/work/omi-lead-intake', client: 'OMI · Film and sales', photo: 'dust',
    title: 'Who’s calling them back?',
    copy: 'I directed OMI’s brand film. I also wanted to know what happened after someone hit “Contact.” We connected the form to OMI Growth’s sales software. Each inquiry keeps its source and can go straight to a rep.',
    action: 'Follow an inquiry',
  },
  {
    id: 'content-factory', to: '/work/content-factory', client: 'Content Factory',
    title: 'How do we keep sounding like us?',
    copy: 'Billiard Factory and C.L. Bailey each needed a daily post and story. I designed a process the team built. A reviewer checks the AI draft for voice and the image against the real product.',
    action: 'See a day on the feed',
  },
  {
    id: 'tekniplex', to: '/work/tekniplex', client: 'TekniPlex · With Ingenia',
    title: 'Can every division use the same design?',
    copy: 'I led a multilingual rollout for Ingenia. Marketing owns the design. Reps enter their details once, save the card to their phone and share it with a scan on the trade show floor.',
    action: 'See the digital card',
  },
  {
    id: 'c-l-bailey-portal', to: '/work/c-l-bailey-portal-and-concierge', client: 'C.L. Bailey · Dealer network',
    title: 'Will the dealer have the same answers?',
    copy: 'A shopper compares tables online and finds a local dealer. When they walk in, the dealer has a private portal with the specs and images to pick up where the shopper left off.',
    action: 'Explore the dealer portal',
  },
];

function Examples() {
  return <section id="work" className="sy-work" aria-labelledby="work-title">
    <h2 id="work-title">Where does the work get stuck?</h2>
    <div className="sy-stories">
      {examples.map(({ id, to, client, title, copy, action, photo }) =>
        <section id={id} key={id} aria-labelledby={id + '-title'} className="sy-story">
          <Link to={to} data-card={to}>
            {photo && <figure><Photo name={photo} /></figure>}
            <div>
              <p className="sy-label">{client}</p>
              <h3 id={id + '-title'}>{title}</h3>
              <p>{copy}</p>
              <span className="sy-action">{action}<span aria-hidden="true">→</span></span>
            </div>
          </Link>
        </section>)}
    </div>
  </section>;
}

const applications = [
  ['cartons', 'Packaging', 'On a pallet, the mark has to hold up in one ink.'],
  ['stand', 'Trade show', 'Across a crowded aisle, the name has to read from a distance.'],
  ['signature', 'Follow-up', 'The next morning, the buyer has to recognize the name in an email.'],
] as const;

function Brand() {
  const [active, setActive] = useState(0);
  return <section id="brand" className="sy-band sy-pair sy-dark" aria-labelledby="brand-title">
    <div className="sy-copy">
      <p className="sy-label">From <Link to="/concept">Concept</Link> to the people doing the work</p>
      <h2 id="brand-title">Your Brand Bible has a job to do.</h2>
      <p>It’s Friday. Your distributor needs a photo, a product description and a logo for a promotion that starts Monday. Who has the right files?</p>
      <p>I take the decisions you made about your brand and put them where your team and partners work. The approved image. The words you’d use. The claims you can back up.</p>
      <Link className="sy-under" to="/work/noxguard">See the Noxguard identity <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="sy-book">
      <div className="sy-switch" role="group" aria-label="Noxguard brand book examples">
        {applications.map(([id, label], i) => <button type="button" key={id} aria-pressed={i === active}
          aria-controls="sy-sample" onClick={() => setActive(i)}>{label}</button>)}
      </div>
      <div id="sy-sample">
        {applications.map(([name], i) => <figure key={name} hidden={i !== active}><Photo name={name} /></figure>)}
        <p aria-live="polite" aria-atomic="true">{applications[active][2]}</p>
      </div>
    </div>
  </section>;
}

const process = [
  ['Find the moment things changed.', 'Say the offer changed from 10% off to free delivery. The website got the update, but yesterday’s ad is still running. Let’s pull up both versions and find out why.'],
  ['Follow it from desk to desk.', 'I sit with the people who did the work. Where did someone have to guess, copy information or wait for a reply?'],
  ['Decide who gets the last word.', 'We choose one place to check the facts, one person who owns the decision and a backup for the day they’re out.'],
  ['Try it on a real job.', 'We run a working version with a live brief. Then we change the offer halfway through and see who gets the update.'],
  ['Connect the tools you count on.', 'Your team and I test what moves between the website, the inbox and your customer records. We also test what happens when something fails.'],
  ['Let your team run it.', 'I watch someone take the next job through without my help. Whatever still needs explaining goes back on my list.'],
];

function Questions({ rows, numbered = false }: { rows: string[][]; numbered?: boolean }) {
  return <div className="sy-questions">{rows.map(([question, answer], i) =>
    <details key={question} open={numbered && i === 0}>
      <summary>{numbered && <span aria-hidden="true">0{i + 1}</span>}{question}</summary>
      <p>{answer}</p>
    </details>)}</div>;
}

const stages = [
  ['The brief', 'One offer for every channel.', '/work/engine-room'],
  ['The page', 'The offer leads to a form.', '/work/landing-pages'],
  ['The record', 'The campaign tag travels with the contact details.', ''],
  ['The call', 'Sales knows which offer brought the shopper in.', ''],
  ['The result', 'The team can check replies and recorded sales.', '/data-studio'],
];

export function Systems() {
  usePageMeta({ ...metadata[path], path });
  return <Layout className="stop-page systems-page">
    <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
    <main id="main">
      <header className="stop-head">
        <div className="sy-title">
          <div className="sy-label">{stop.index} / 06 <h1>{stop.name}</h1><span>Joshua Semolik</span></div>
          <p className="sy-line">{stop.pageLine}</p>
        </div>
        <Print name="glasper-robtober" caption="Robert Glasper · Robtober · Photo by Jamie Sandel" to="/work/robert-glasper-blue-note#robtober" />
        <div className="sy-intro">
          <p>Your creative director can spot the wrong photo in a second. Your best rep knows exactly what to say. How does the next person know?</p>
          <p><span className="sr-only">How I help </span>{stop.lead}</p>
          <div className="sy-actions">
            <a className="sy-cta" href={email}>Talk with Joshua <span aria-hidden="true">↗</span></a>
            <a className="sy-under" href="#work">See the work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </header>
      <Examples />
      <Brand />
      <section id="decisions" className="sy-band sy-pair sy-ai" aria-labelledby="decisions-title">
        <div className="sy-copy">
          <p className="sy-label">C.L. Bailey · Inside the showroom</p>
          <h2 id="decisions-title">What should AI be allowed to do?</h2>
          <p>“The table fits. Can I still take a shot with the sofa there?”</p>
          <p>That’s a question about cue space. The C.L. Bailey concierge can walk you through the measurements in English or Spanish. It won’t make up a price or promise a delivery date.</p>
          <p>{stop.aiLine}</p>
        </div>
        <Print name="loft" caption="C.L. Bailey · The showroom" to="/work/c-l-bailey-portal-and-concierge" />
      </section>
      <section id="process" className="sy-band sy-pair sy-process" aria-labelledby="process-title">
        <div>
          <p className="sy-label">How we work together</p>
          <h2 id="process-title">Before we build anything, show me how you work.</h2>
          <Questions rows={process} numbered />
        </div>
        <Print name="canal" caption="C.L. Bailey · Outdoor ad concept" to="/work/c-l-bailey-factory-event" />
      </section>
      <section id="results" className="sy-band sy-route" aria-labelledby="results-title">
        <p className="sy-label">Billiard Factory · Home Field</p>
        <h2 id="results-title">Follow one offer all the way through.</h2>
        <p>A shopper leaves their number for a $150 set of pool balls. When a rep calls, the shopper shouldn’t have to explain why.</p>
        <ol className="sy-loop-line">{stages.map(([title, question, to]) => {
          const body = <><strong>{title}</strong><span>{question}</span></>;
          return <li key={title}>{to ? <Link to={to}>{body}</Link> : <div>{body}</div>}</li>;
        })}</ol>
        <p>{stop.thread} <Link to="/data-studio" className="sy-under">See Results <span aria-hidden="true">→</span></Link></p>
      </section>
      <section id="questions" className="sy-band sy-pair sy-faq" aria-labelledby="questions-title">
        <div><p className="sy-label">Systems questions</p><h2 id="questions-title">Before we talk.</h2></div>
        <Questions rows={faqFor(path)} />
        <FaqSchema path={path} />
      </section>
      <section id="brief" className="sy-invite" aria-labelledby="brief-title">
        <div>
          <h2 id="brief-title">Show me the part that isn’t working.</h2>
          <p>The spreadsheet only one person understands. The approval that takes a week. The customer who had to ask twice.</p>
          <p>Bring me one example. We’ll start there.</p>
          <a className="sy-cta" href={email}>Let’s figure it out together <span aria-hidden="true">↗</span></a>
        </div>
        <Print name="kitchen" caption="Succabone Supper Club · The team" to="/work/succabone-supper-club" />
      </section>
      <StopNav stop={stop} />
    </main>
    <Footer />
  </Layout>;
}
