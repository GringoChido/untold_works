import { type ReactNode, useRef, useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import '../HomePortfolio.css';
import { Film } from './Film';
import './Festival.css';

const home = '../../index.html';

function Chapter({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="bre-chapter" id={id} aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>
        <span aria-hidden="true">{index}</span>
        <i aria-hidden="true" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Gates() {
  return (
    <Chapter id="before-the-gates" index="01" title="Before the gates opened.">
      <div className="bre-pair bre-gates">
        <div>
          <h3>What makes someone travel to Napa for a weekend of music?</h3>
          <p>
            At the Meritage, you could watch the show from your hotel balcony. For the next presale, the
            shot list called for a walk through the room and out to that view.
          </p>
          <p>
            I built the festival site so guests could match a pass to the lineup, choose a room and fit a
            wine tasting between sets.
          </p>
          <p>
            Instagram and Facebook introduced the artists, chefs and winemakers as the weekend took shape.
          </p>
        </div>
        <figure>
          <a
            href="../../festival/lineup.webp"
            target="_blank"
            rel="noopener"
            aria-label="Open the festival website capture at full size in a new tab"
          >
            <img
              src="../../festival/lineup.webp"
              width={2400}
              height={1466}
              loading="lazy"
              alt="The festival website, with Robert Glasper in residence above the Friday, Saturday and Sunday lineups and links to passes, daily schedules, experiences, the Black Vines Wine Garden and a map."
            />
          </a>
          <figcaption className="bre-bar">
            <a href="../../festival/lineup.webp" target="_blank" rel="noopener">
              Enlarge lineup <Arrow direction="ne" />
            </a>
            <a href="https://blackradioexperience.com/" target="_blank" rel="noopener noreferrer">
              Visit festival site <Arrow direction="ne" />
            </a>
          </figcaption>
        </figure>
      </div>
    </Chapter>
  );
}

const reels = [
  {
    id: 'friday',
    title: 'Hip-hop night',
    day: 'Friday',
    duration: '0:36',
    file: 'bre-reel-friday-hip-hop',
    audience: 'Big Daddy Kane, Talib Kweli and Slick Rick take the stage in Napa.',
    crew: 'Follow the walk onstage. Get footage to the editor between sets for tonight’s reel.',
  },
  {
    id: 'glasper',
    title: 'Glasper’s set',
    day: 'Saturday',
    duration: '0:45',
    file: 'bre-reel-glasper-set',
    audience: 'Artist in residence Robert Glasper takes the stage with Slum Village.',
    crew: 'Stay with Robert Glasper. Follow the guest appearances and the exchanges between players.',
  },
  {
    id: 'saturday',
    title: 'Across the festival',
    day: 'Saturday',
    duration: '0:50',
    file: 'bre-reel-saturday-recap',
    audience: 'A wine tasting, a conversation with a chef and Earth, Wind & Fire after dark.',
    crew: 'Cover the tastings while the stage crew films. Cut both into the Saturday recap.',
  },
] as const;

function Schedule() {
  const [crew, setCrew] = useState(true);
  const strip = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  function updatePosition() {
    const el = strip.current!;
    const step = (el.scrollWidth - el.clientWidth) / (reels.length - 1);
    setCurrent(step > 0 ? Math.max(0, Math.min(reels.length - 1, Math.round(el.scrollLeft / step))) : 0);
  }
  function move(step: number) {
    const el = strip.current!;
    el.scrollTo({
      left: ((current + step) * (el.scrollWidth - el.clientWidth)) / (reels.length - 1),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  return (
    <div className="bre-schedule" id="films">
      <div className="bre-band">
        <div className="bre-switch" role="group" aria-label="Choose a schedule">
          <button type="button" aria-pressed={!crew} aria-controls="reels" onClick={() => setCrew(false)}>
            Festival schedule
          </button>
          <button type="button" aria-pressed={crew} aria-controls="reels" onClick={() => setCrew(true)}>
            Production schedule
          </button>
        </div>
        <span>Labor Day weekend, 2025</span>
      </div>
      <div className="bre-program">
        <div
          className="bre-strip"
          id="reels"
          ref={strip}
          onScroll={updatePosition}
          role="region"
          aria-label="Three festival reels"
          aria-live="polite"
        >
          {reels.map(({ id, day, title, duration, file, crew: assignment, audience }) => (
            <article key={id} aria-labelledby={id + '-heading'}>
              <div className="bre-slot">
                <div className="bre-bar">
                  <span>{day}</span>
                  <span>{duration}</span>
                </div>
                <h3 id={id + '-heading'}>{title}</h3>
                <p key={String(crew)}>{crew ? assignment : audience}</p>
              </div>
              <Film id={id} name={day + ' — ' + title} file={file} duration={duration} />
            </article>
          ))}
        </div>
        <div className="bre-controls">
          <button
            type="button"
            disabled={current === 0}
            onClick={() => move(-1)}
            aria-label="Previous reel"
          >
            <Arrow direction="u" />
          </button>
          <span aria-live="polite">
            {current + 1} / {reels.length}
          </span>
          <button
            type="button"
            disabled={current === reels.length - 1}
            onClick={() => move(1)}
            aria-label="Next reel"
          >
            <Arrow direction="d" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Production() {
  return (
    <Chapter id="other-schedule" index="02" title="The other schedule.">
      <div className="bre-pair bre-setup">
        <p className="bre-lead">
          The festival schedule told people when to arrive. The production schedule told photographers
          when to put their cameras down.
        </p>
        <div>
          <p>
            A ballroom next to hotel check-in became the edit room. The editor cut footage as it came in.
            Photographers had time set aside to select, edit and send their best frames.
          </p>
          <p>
            I worked backward from the social team’s deadlines to decide who went where and when the
            footage had to change hands. <strong>Friday’s hip-hop reel was finished Friday night.</strong>
          </p>
          <details>
            <summary>
              Inside the production plan <Arrow direction="d" />
            </summary>
            <dl>
              <dt>Before the first set</dt>
              <dd>
                Give each assignment a photographer and a camera operator. Leave room in each schedule for
                an unexpected guest or a change in the lineup.
              </dd>
              <dt>Between sets</dt>
              <dd>
                Give the editor access to incoming footage, approved music and graphics. Deliver vertical
                video and photographs in both orientations to the social team.
              </dd>
              <dt>Before interviews</dt>
              <dd>
                ChatGPT helped shape the shot lists and tighten the interview questions. For returning
                host Sway Calloway, the question was what kept bringing him back to Napa.
              </dd>
            </dl>
          </details>
        </div>
      </div>
      <Schedule />
    </Chapter>
  );
}

function Sunday() {
  return (
    <Chapter id="after-sunday" index="03" title="What happens after Sunday?">
      <div className="bre-pair bre-wrap">
        <p>
          The last request to the crew was to put every daily cut on one timeline and collect the original
          footage on drives. That gave the editor a way to find a moment for the film or revisit it for
          next year’s campaign.
        </p>
        <p>
          At 1:06, one voice takes the film from the stage to the kitchen in six seconds. Choose a line to
          hear how the pictures follow the words.
        </p>
      </div>
      <Film
        id="recap"
        name="Black Radio Experience"
        duration="2:56"
        file="black-radio-experience-recap"
      />
    </Chapter>
  );
}

export function Festival() {
  const actions = usePanels();
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main className="bre" id="main" tabIndex={-1}>
        <header>
          <div className="bre-kicker">
            <span>
              Black Radio Experience <i /> Napa Valley
            </span>
            <span>Second Son Productions</span>
          </div>
          <div className="bre-title">
            <h1>
              Friday’s show. <span>Friday’s deadline.</span>
            </h1>
            <a href="#other-schedule" aria-label="Explore the production schedule and films">
              <Arrow direction="se" />
            </a>
          </div>
          <img
            className="bre-hero"
            src="../../festival/napa.jpg"
            width="1440"
            height="900"
            fetchPriority="high"
            alt="The Black Radio Experience stage lights up above a crowd stretching across the lawn in Napa Valley."
          />
          <div className="bre-intro">
            <div>
              <strong>Blue Note Jazz Festival</strong>Content Director
            </div>
            <p>
              Three days of music, food, wine and Black culture. I led the team of photographers,
              filmmakers, editors and social producers behind the festival, from the first lineup
              announcement to the final film.
            </p>
          </div>
        </header>
        <Gates />
        <Production />
        <Sunday />
        <footer className="bre-bar">
          <a href="../second-son-productions/index.html#selected-work">
            <Arrow direction="u" /> Back to Second Son
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </>
  );
}
