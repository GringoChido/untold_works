import { type KeyboardEvent, useRef, useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import '../HomePortfolio.css';
import './Femsa.css';

const home = '../../index.html';
const art = '../../femsa/';
const paths = [
  {
    id: 'press',
    image: 'femsa-history-1991.jpg',
    alt: 'Glass Coca-Cola bottles seen through the openings of a red delivery crate.',
    question: 'What’s happening at Coca‑Cola FEMSA?',
    visitor: 'Journalists',
    destination: 'Media Center',
    task: 'A reporter can check a quote against the original company announcement.',
  },
  {
    id: 'investors',
    image: 'femsa-history-2013.jpg',
    alt: 'A driver opens a red Coca-Cola FEMSA delivery truck in Brazil.',
    question: 'How is the business performing?',
    visitor: 'Shareholders',
    destination: 'Investors',
    task: 'A shareholder can read the financial results behind a headline.',
  },
  {
    id: 'careers',
    image: 'femsa-history-2012.jpg',
    alt: 'A team member inspects cartons on the Santa Clara production line.',
    question: 'What’s it like to work here?',
    visitor: 'Job seekers',
    destination: 'Work with us',
    task: 'A candidate can go from learning about the company to exploring open roles.',
  },
];

function ChapterTitle({ index, children, id }: { index: string; children: string; id: string }) {
  return (
    <h2 id={id}>
      <span aria-hidden="true">{index}</span>
      <i aria-hidden="true" />
      <span>{children}</span>
    </h2>
  );
}

function Questions() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);
  function choose(i: number, keyboard = false) {
    setCurrent(i);
    if (keyboard) tabs.current?.querySelectorAll('button')[i]?.focus({ preventScroll: true });
    // Reveal the answer if it sits below the fold, without scrolling the next chapter into view.
    requestAnimationFrame(() => {
      const node = result.current;
      if (node && node.getBoundingClientRect().bottom > innerHeight)
        node.scrollIntoView({
          block: 'nearest',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
    });
  }
  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let target = index;
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        target = (index + paths.length - 1) % paths.length;
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        target = (index + 1) % paths.length;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = paths.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    choose(target, true);
  }
  return (
    <div className="cf-interactive" data-choice={current}>
      <div className="cf-questions" ref={tabs} role="tablist" aria-label="Choose a visitor’s question">
        {paths.map(({ id, question, image, alt }, i) => (
          <button
            key={id}
            type="button"
            id={'cf-tab-' + id}
            className="cf-question"
            role="tab"
            aria-selected={current === i}
            aria-description={alt}
            aria-controls={'cf-panel-' + id}
            tabIndex={current === i ? 0 : -1}
            onKeyDown={(event) => move(event, i)}
            onClick={() => choose(i)}
          >
            <span className="cf-picture" aria-hidden="true">
              <img src={art + image} width="568" height="568" alt={alt} fetchPriority="high" />
            </span>
            <span className="cf-prompt">
              <span>{question}</span>
              <Arrow direction={i === current ? 'd' : 'se'} />
            </span>
          </button>
        ))}
      </div>
      <div className="cf-answers" ref={result}>
        {paths.map(({ id, visitor, destination, task }, i) => (
          <div
            key={id}
            id={'cf-panel-' + id}
            role="tabpanel"
            className="cf-answer"
            hidden={current !== i}
            aria-labelledby={'cf-tab-' + id}
            tabIndex={0}
          >
            <span className="cf-visitor">
              {visitor} <Arrow direction="ne" />
            </span>
            <h3>{destination}</h3>
            <p>{task}</p>
          </div>
        ))}
      </div>
      <p className="cf-credit">Photography from the Coca-Cola FEMSA archive</p>
    </div>
  );
}

function Portfolio() {
  const lightbox = useRef<HTMLDialogElement>(null);
  const [enlarged, setEnlarged] = useState(false);
  const photo = art + 'coca-cola-femsa-laptop-2224.webp';
  const alt =
    'The Coca-Cola FEMSA product portfolio page on a laptop, with its corporate navigation above a range of Coca-Cola bottles.';
  return (
    <>
      <figure>
        <a
          className="cf-product"
          href={photo}
          aria-haspopup="dialog"
          aria-label="Enlarge the product portfolio page"
          onClick={(event) => {
            if (
              !lightbox.current?.showModal ||
              event.ctrlKey ||
              event.metaKey ||
              event.altKey ||
              event.shiftKey
            )
              return;
            event.preventDefault();
            setEnlarged(true);
            lightbox.current.showModal();
          }}
        >
          <img src={photo} alt={alt} width={2224} height={1248} loading="lazy" />
          <span>
            <Arrow direction="ne" />
          </span>
        </a>
        <figcaption>
          Product portfolio <span>Website mockup</span>
        </figcaption>
      </figure>
      <dialog
        className="cf-view"
        ref={lightbox}
        onClose={() => setEnlarged(false)}
        aria-label="Product portfolio mockup"
        onClick={(event) => {
          if (event.target === event.currentTarget) lightbox.current?.close();
        }}
      >
        <button
          type="button"
          aria-label="Close enlarged photograph"
          onClick={() => lightbox.current?.close()}
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M4 4L28 28 M28 4L4 28" />
          </svg>
        </button>
        {enlarged && <img src={photo} alt={alt} width={2224} height={1248} />}
      </dialog>
    </>
  );
}

export function Femsa() {
  const actions = usePanels();
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main className="cf" id="main" tabIndex={-1}>
        <header>
          <div className="cf-kicker">
            <span>
              Coca-Cola FEMSA <i /> Ingenia
            </span>
            <span>Digital transformation &amp; project leadership</span>
          </div>
          <div className="cf-title">
            <h1>
              The day <span>after launch.</span>
            </h1>
            <a href="#redesign" aria-label="Explore the three visitor questions">
              <Arrow direction="se" />
            </a>
          </div>
          <div className="cf-lead">
            <p>
              A journalist needs the latest announcement. A shareholder wants the numbers. A candidate is
              looking for a job.
            </p>
            <p>
              Then there’s the person at <span className="cf-brand">Coca-Cola FEMSA</span> who has to
              publish all three on the same website.
            </p>
          </div>
        </header>
        <section id="redesign" aria-labelledby="cf-routes">
          <div className="cf-intro">
            <ChapterTitle index="01" id="cf-routes">
              Three ways in.
            </ChapterTitle>
            <p>
              I led the redesign for Ingenia. In workshops with corporate communications, investor
              relations and sustainability, the team mapped each visitor’s question to a starting point on
              the site.
            </p>
          </div>
          <Questions />
        </section>
        <section id="publishing" aria-labelledby="cf-publish">
          <ChapterTitle index="02" id="cf-publish">
            Who publishes tomorrow?
          </ChapterTitle>
          <div className="cf-handoff">
            <div>
              <p>
                The old site had become harder to manage as it grew. Ingenia rebuilt it in MODX, designing
                for mobile first and planning the page structure and metadata for search.
              </p>
              <p>
                Ingenia documented the publishing process and trained{' '}
                <span className="cf-brand">Coca-Cola FEMSA’s</span> staff to create pages and publish the
                next announcement themselves.
              </p>
              <h3>The company owned what happened next.</h3>
            </div>
            <Portfolio />
          </div>
        </section>
        <footer>
          <a href={home + '#uw-career'}>
            <Arrow direction="u" /> Back to experience
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </>
  );
}
