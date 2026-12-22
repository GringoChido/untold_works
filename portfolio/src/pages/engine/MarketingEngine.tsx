import { useRef, useState, type ReactNode } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import { SeasonalWebsite } from './SeasonalWebsite';
import {
  commercial,
  editorial,
  media,
  pages,
  paid,
  gatherings,
  roster,
  showroom,
  studio,
  useGallery,
  type OpenSeries,
  type Series,
} from './CampaignMedia';
import '../HomePortfolio.css';
import './MarketingEngine.css';
import './SeasonalWebsite.css';

const home = '../../index.html';

function Print({ open, series, index = 0 }: { open: OpenSeries; series: Series; index?: number }) {
  const frame = series.frames[index];
  return (
    <button
      type="button"
      className="me-print"
      aria-haspopup="dialog"
      aria-label={'Enlarge ' + frame.label}
      onClick={() => open(series, index)}
    >
      <img loading="lazy" decoding="async" src={media + frame.file} alt={frame.alt} />
    </button>
  );
}

const letters = [
  {
    title: 'Claim an offer.',
    subject: (
      <>
        The table’s on you.
        <br />
        The balls are on us.
      </>
    ),
    excerpt:
      'Claim your free Billiard Factory Elite ball set with any table, a $150 value, while supplies last.',
    action: 'Claim Your Ball Set',
  },
  {
    title: 'Request a consultation.',
    subject: (
      <>
        Custom, in time
        <br />
        for the holidays.
      </>
    ),
    excerpt: 'If the holidays are the deadline, now is the week to start the drawing.',
    action: 'Book a Design Consult',
  },
];

function Letter({ day, open, children }: { day: 1 | 2; open: OpenSeries; children: ReactNode }) {
  const [reading, setReading] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const letter = letters[day - 1];
  const id = 'email-' + day;
  return (
    <article>
      <div className="me-date">
        <time dateTime={'2026-10-0' + day}>October {day}</time> / Klaviyo
        <button
          ref={toggle}
          aria-expanded={reading}
          aria-controls={id}
          onClick={() => setReading(!reading)}
        >
          {reading ? 'Show landing page' : 'Read email excerpt'}{' '}
          <b aria-hidden="true">{reading ? '−' : '+'}</b>
        </button>
      </div>
      <h3>{letter.title}</h3>
      <div className="me-pair">
        <div hidden={reading}>
          <Print open={open} series={pages} index={day} />
        </div>
        <div className="me-excerpt" id={id} hidden={!reading}>
          <strong>{letter.subject}</strong>
          <blockquote>“{letter.excerpt}”</blockquote>
          <button
            onClick={() => {
              setReading(false);
              toggle.current?.focus({ preventScroll: true });
            }}
            aria-label={'Preview the landing page for ' + letter.action}
          >
            {letter.action} <Arrow direction="d" />
          </button>
        </div>
      </div>
      <p>{children}</p>
    </article>
  );
}

function Chapter({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="me-chapter" id={id} aria-labelledby={id + '-title'} tabIndex={-1}>
      <h2 className="me-marker" id={id + '-title'}>
        <span className="me-number" aria-hidden="true">
          {number}
        </span>
        <i aria-hidden="true" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

const channels = [
  {
    kind: 'Organic social',
    title: 'The family’s picks',
    series: editorial,
    file: 'holiday-brady-post.webp',
  },
  { kind: 'Paid social', title: 'Gifts for the player', series: paid, file: 'paid-2.webp' },
  { kind: 'Landing pages', title: 'Home Field savings', series: pages, file: 'hf-ladder-1440.webp' },
  {
    kind: 'Showroom screens',
    title: 'Cyber Week checklist',
    series: showroom,
    file: 'bf-gift-list-poster.webp',
  },
];

function ChannelProof({ open }: { open: OpenSeries }) {
  return (
    <div className="me-channels">
      <figure>
        <button
          className="me-play"
          onClick={() => open(commercial)}
          aria-haspopup="dialog"
          aria-label="Play the Holiday Gift Guide TV spot, 30 seconds"
        >
          <img
            src={media + 'holiday-film.webp'}
            width="1280"
            height="720"
            loading="lazy"
            alt="A family gathered around a chessboard in the Billiard Factory Holiday Gift Guide commercial."
          />
          <span aria-hidden="true" />
        </button>
        <figcaption>
          <button onClick={() => open(commercial)} aria-haspopup="dialog">
            Streaming TV <span>AI film by Joshua Semolik &nbsp; 0:30</span> <Arrow direction="ne" />
          </button>
        </figcaption>
      </figure>
      <div className="me-distribution">
        <p>
          The TV spot asked, “Who’s on your list?” The family behind Billiard Factory shared
          their picks on social. A paid ad for Dad linked straight to his gifts. A silent checklist
          played on showroom screens.
        </p>
        <div className="me-choices">
          {channels.map(({ title, kind, series, file }) => (
            <button key={kind} onClick={() => open(series)} aria-haspopup="dialog">
              <img src={media + file} loading="lazy" alt="" />
              <strong>{kind}</strong> <small>{title}</small> <Arrow direction="ne" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const views = [
  {
    label: 'Brief',
    detail: 'The team set the audience, the offer and where each piece would lead.',
  },
  {
    label: 'Artwork',
    detail: 'Designers and reviewers worked from the files attached to the brief.',
  },
  {
    label: 'Publishing',
    detail: 'Reviewers could see which posts were scheduled and which had already gone live.',
  },
];

function StudioProof({ open }: { open: OpenSeries }) {
  const [index, select] = useState(1);
  const view = views[index];
  return (
    <figure>
      <div className="me-inset">
        <Print open={open} series={studio} index={index} />
      </div>
      <figcaption>
        <div className="me-switch" role="group" aria-label="Engine Room views">
          {views.map(({ label }, i) => (
            <button key={label} aria-pressed={index === i} onClick={() => select(i)}>
              {label}
            </button>
          ))}
          <button
            className="me-expand"
            onClick={() => open(studio, index)}
            aria-haspopup="dialog"
            aria-label={'Enlarge ' + view.label + ' in Engine Room'}
          >
            Enlarge <Arrow direction="ne" />
          </button>
        </div>
        <p aria-live="polite">{view.detail}</p>
      </figcaption>
    </figure>
  );
}

export function MarketingEngine() {
  const actions = usePanels();
  const { open, viewer } = useGallery();
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main id="main" className="me" tabIndex={-1}>
        <header className="me-cover">
          <div className="me-kicker">
            <span>
              Billiard Factory <i /> Marketing Engine
            </span>
            <a href="#channels">Explore the channels <Arrow direction="se" /></a>
          </div>
          <div className="me-title">
            <h1 aria-label="Everything marketing touches.">
              Everything
              <br />
              marketing touches.
            </h1>
            <a href="#story" aria-label="Read the story">
              <Arrow direction="se" />
            </a>
          </div>
          <div className="me-intro">
            <div>
              <p className="me-byline">Joshua Semolik <span>/</span> AI Transformation Lead</p>
              <p className="me-deck">
                People can fall in love with a room in seconds. It can take months to decide what goes in
                it.
              </p>
              <p>
                I led brand strategy, directed AI films and built a campaign planner that put creative,
                media and web teams on the same schedule. The offer on TV had to match the one in a
                shopper’s inbox and on the showroom floor.
              </p>
            </div>
            <figure>
              <img
                className="me-photo"
                src={media + 'home-field-pool-hall-1920.webp'}
                width="1920"
                height="1080"
                alt="Friends gather around a pool table under a stained-glass light."
                fetchPriority="high"
              />
              <figcaption>
                The game’s over. Nobody’s gone home. <span>Home Field</span>
              </figcaption>
            </figure>
          </div>
        </header>

        <Chapter number="01" id="story" title="It starts with a story.">
          <div className="me-spread">
            <div>
              <h3>What are people really buying?</h3>
              <p>
                A standing invitation on Friday nights. A reason for the kids to bring their friends home.
              </p>
              <p>
                “This year, everyone comes to you.” That was the idea behind Home Field. For a
                family planning to host Thanksgiving, September was the time to start measuring
                the room.
              </p>
              <button className="me-text-action" onClick={() => open(roster)} aria-haspopup="dialog">
                Explore the nine-post series <Arrow direction="ne" />
              </button>
            </div>
            <figure>
              <div className="me-posts">
                <Print open={open} series={gatherings} />
                <Print open={open} series={gatherings} index={1} />
              </div>
              <figcaption>
                <button onClick={() => open(gatherings)} aria-haspopup="dialog">
                  Art direction <span>Home Field</span> <Arrow direction="ne" />
                </button>
              </figcaption>
            </figure>
          </div>
        </Chapter>

        <Chapter number="02" id="channels" title="Give every channel a purpose.">
          <ChannelProof open={open} />
          <SeasonalWebsite open={open} />
        </Chapter>

        <Chapter number="03" id="operation" title="What can the team promise?">
          <div className="me-summary">
            <p>
              Standard delivery was free. Installation cost extra. That distinction had to survive
              every rewrite, from a TV script to a search ad.
            </p>
            <p>
              I set the media budget and led the paid advertising and search teams. Marketing and
              logistics checked prices, stock and delivery terms against what the stores could offer.
            </p>
          </div>
          <div className="me-operation">
            <div>
              <h3>One brief.</h3>
              <p>
                I built Engine Room with Claude Code. Designers, writers and the web team could
                see the audience, offer, artwork and publishing schedule together. The final 11 days
                of Home Field included 33 social posts and 11 emails.
              </p>
              <h3>Checking the creative.</h3>
              <p>
                An AI draft offered two finishes for a table that came in one. The Content Factory
                team I led added a catalog check to flag unsupported product claims before publication.
              </p>
            </div>
            <StudioProof open={open} />
          </div>
        </Chapter>

        <Chapter number="04" id="follow-up" title="A code or a conversation?">
          <div className="me-summary">
            <p>
              The Labor Day plan had 124 assignments, but every link led to a product listing.
              How could a shopper ask for help?
            </p>
            <p>
              I built landing pages around what shoppers wanted to do next. The web team connected
              the forms to GoHighLevel, the CRM Sales already used. Two Home Field emails sent a day
              apart show the difference.
            </p>
          </div>
          <div className="me-letters">
            <Letter day={1} open={open}>
              A shopper ready to buy a pool table could request a code for a free ball set
              and receive it by email.
            </Letter>
            <Letter day={2} open={open}>
              Custom tables needed a quote. The page invited shoppers to describe their room
              and request a call through the existing Ask an Expert form.
            </Letter>
          </div>
          <p className="me-credit">
            <a href="../../data-studio/index.html">Campaign measurement in Data Studio <Arrow direction="ne" /></a>
          </p>
        </Chapter>

        <Chapter number="05" id="response" title="When the offer changes.">
          <div className="me-summary">
            <p>
              A shopper saves Dad’s gift list on Black Friday and opens it again during Cyber
              Week. Where should that link go?
            </p>
            <div>
              <p>
                I built three editions of the gift guide. Brady Stick and the web team connected
                them to the promotion calendar and the store’s pricing.
              </p>
              <p>Even after the ad stopped running, the saved link still opened Dad’s list at Cyber Week prices.</p>
            </div>
          </div>
          <a className="me-link" href="../../resume/index.html">
            View résumé <Arrow direction="ne" />
          </a>
        </Chapter>
        <footer>
          <a href="../index.html#billiard-factory">
            <Arrow direction="u" /> Back to Work
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
        {viewer}
      </main>
    </>
  );
}
