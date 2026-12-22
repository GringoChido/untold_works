import { useRef, useState } from 'react';
import { Arrow } from '../home/Arrow';
import type { OpenSeries, Series } from './CampaignMedia';

const folder = '../../seasons/';
type Edition = {
  name: string;
  date: string;
  title: string;
  text: string;
  images: [string, string, string][];
  spread?: boolean;
};

// Dated homepage editions, in the order used by bf-web's tools/lib/home-season.mjs.
// 2027 is a preview of the prepared schedule. Nothing here publishes to the storefront.
const editions: Edition[] = [
  {
    name: 'Fall',
    date: '2026-10-02',
    title: 'Warm the room.',
    text: 'During Home Field, the fall homepage paired burgundy cloth with a gilded light. Shoppers could pick out the table, the light and the artwork right from the room.',
    images: [
      [
        'fall-opener.webp',
        'Warm the room',
        'An Adrian pool table with burgundy cloth in warm afternoon light.',
      ],
      [
        'fall-tunbridge-set.webp',
        'The Tunbridge Collection',
        'The matching pool table, shuffleboard and bench in weathered brown oak.',
      ],
    ],
  },
  {
    name: 'Winter',
    date: '2026-11-08',
    title: 'Dinner on the pool table.',
    text: 'What if the only room big enough for a pool table is the dining room? The winter homepage led to Tables for Hosting, a guide to four models with removable dining tops.',
    images: [
      [
        'tunbridge-gather.jpg',
        'Set for dinner',
        'The Tunbridge pool table set for a meal with its dining top and benches.',
      ],
      [
        'tunbridge-play.jpg',
        'Ready for pool',
        'The same Tunbridge with the dining top removed and the balls racked on blue cloth.',
      ],
    ],
  },
  {
    name: 'Deep winter',
    date: '2027-02-01',
    title: 'Come over.',
    text: 'The chandelier comes on at dusk. A feature on poker night brings the details into focus, from the leather rail on a California House table to chairs that roll back between hands.',
    images: [
      ['deep-winter-opener.webp', 'Come over', 'An Orbis pool table under the Talia chandelier at dusk.'],
      [
        'deep-winter-maker-travis.webp',
        'Poker night',
        'The Travis game table and caster chairs in a book-lined room.',
      ],
    ],
  },
  {
    name: 'First light',
    date: '2027-02-17',
    title: 'Before anyone’s up.',
    text: 'Three rooms, every lamp off. A February feature uses the first light of the day to show how to judge the wood grain, the shape of a base and the color of the cloth.',
    spread: true,
    images: [
      [
        'first-light-velocity-bare-trees.webp',
        'Before anyone’s up',
        'Morning light on a Velocity Pro with snow outside.',
      ],
      [
        'first-light-skylar-breakfast.webp',
        'Late breakfast',
        'A Skylar under its dining top in the morning sun.',
      ],
      [
        'first-light-cypress-morning.webp',
        'Grain you can see',
        'A Cypress on twin wood pedestals, seen from the end of the table.',
      ],
    ],
  },
  {
    name: 'Spring',
    date: '2027-03-08',
    title: 'Make room.',
    text: 'A matching bench, a cue rack, a place for the shuffleboard. Once shoppers could picture the room, the spring guide helped them choose a finish and hang the light.',
    images: [
      [
        'spring-tunbridge-set.webp',
        'The Tunbridge Collection',
        'The oak Tunbridge collection arranged in a pale spring studio.',
      ],
      [
        'spring-palette-viking.webp',
        'Spring cloth and wood',
        'Detail of the Viking table, showing the cloth against the grain of the rail and leg.',
      ],
    ],
  },
  {
    name: 'Long days',
    date: '2027-05-21',
    title: 'After the swim.',
    text: 'Where does the game go after a swim? Shoppers can compare a Lanai outdoor table on the patio with a white oak table just inside the garden doors.',
    images: [
      [
        'long-days-two-room-lanai.webp',
        'Out on the patio',
        'A pearl white Lanai outdoor pool table on a sunlit terrace.',
      ],
      [
        'long-days-xleg-arena.webp',
        'One more before dinner',
        'An oak X-Leg table with deep teal cloth and the garden doors open.',
      ],
    ],
  },
  {
    name: 'High summer',
    date: '2027-06-28',
    title: 'Sand against the sea.',
    text: 'A coastal room brings the store’s range into one picture. Shoppers can start with the white oak table, the woven light or a poolside print on the blue wall.',
    images: [
      [
        'high-summer-opener.webp',
        'Sand against the sea',
        'A white oak table under a woven light in front of two prints on a deep blue wall.',
      ],
    ],
  },
  {
    name: 'Early fall',
    date: '2027-09-01',
    title: 'The doors are open.',
    text: 'The low September sun falls across smoked oak. A shopper can go from the Velocity table to the pendant above it, then explore three more rooms piece by piece.',
    images: [
      [
        'early-fall-opener.webp',
        'The doors are open',
        'A Velocity Tournament table in smoked oak beside tall open doors.',
      ],
      [
        'early-fall-norwich-last-light.webp',
        'One more rack',
        'Sunset on the Norwich pool table under a long brass light.',
      ],
    ],
  },
  {
    name: 'Gathering',
    date: '2027-10-11',
    title: 'Come in, stay late.',
    text: 'The same Viking collection furnished two rooms. In one, the dining top is set for Sunday brunch. In the other, the table is ready for the first game after supper.',
    images: [
      [
        'gathering-viking-set.webp',
        'The Viking Collection',
        'The Viking pool table, shuffleboard and storage bench in antique oak.',
      ],
      [
        'viking-sunday-brunch.webp',
        'Sunday brunch',
        'A Viking with its dining top set for brunch under a pendant light.',
      ],
      [
        'viking-marfa-nights.webp',
        'After supper',
        'A Viking ready for play, with a shuffleboard along the far wall.',
      ],
    ],
  },
  {
    name: 'Holiday',
    date: '2027-11-26',
    title: 'Every holiday has a table.',
    text: 'Cards by the fire, Christmas dinner and a game at midnight on New Year’s Eve. Three rooms and a short homepage film carry the story through the holidays.',
    spread: true,
    images: [
      ['holiday-travis-cards.webp', 'One more hand', 'A green card table by the fireplace.'],
      [
        'holiday-viking-christmas.webp',
        'Christmas dinner',
        'A Viking set for Christmas dinner with a tree by the window.',
      ],
      ['holiday-dutchess-midnight.webp', 'Midnight', 'A black Dutchess in a softly lit room at midnight.'],
    ],
  },
];

const film: Series = {
  folder,
  title: 'Holiday 2027  /  Website preview',
  frames: [
    {
      file: 'holiday.mp4',
      label: 'Silent homepage film · 0:11',
      alt: 'The room at blue hour and friends playing pool after dark.',
    },
  ],
};
const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export function SeasonalWebsite({ open }: { open: OpenSeries }) {
  const [current, setCurrent] = useState(1);
  const [playing, setPlaying] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const edition = editions[current];
  const preview = edition.date.startsWith('2027');
  const series: Series = {
    folder,
    title:
      edition.name + ' ' + edition.date.slice(0, 4) + (preview ? '  /  Website preview' : '  /  Website'),
    frames: edition.images.map(([file, label, alt]) => ({ file, label, alt })),
  };
  const imageIndex = playing ? 1 : 0;
  function choose(n: number, focus = false) {
    const next = (n + editions.length) % editions.length;
    const index = list.current;
    setCurrent(next);
    setPlaying(false);
    if (!index) return;
    const selected = index.children[next] as HTMLButtonElement;
    if (focus) selected.focus({ preventScroll: true });
    // Scroll only the strip. Moving the page would lose the featured room.
    index.scrollLeft = selected.offsetLeft + (selected.offsetWidth - index.clientWidth) / 2;
  }

  return (
    <section className="me-site" id="website" aria-labelledby="website-title">
      <div className="me-site-intro">
        <h3 id="website-title">Between campaigns.</h3>
        <p>
          The website had its own calendar. Brady Stick and the web team scheduled new rooms,
          films and buying guides by season, so a shopper returning after a sale had a reason
          to keep exploring.
        </p>
      </div>
      <div
        className="me-look"
        role="group"
        aria-roledescription="carousel"
        aria-label="Seasonal website features"
        onKeyDown={(e) => {
          if (
            !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key) ||
            e.metaKey ||
            e.altKey ||
            e.ctrlKey
          )
            return;
          e.preventDefault();
          choose(
            e.key === 'Home'
              ? 0
              : e.key === 'End'
                ? editions.length - 1
                : current + (e.key === 'ArrowLeft' ? -1 : 1),
            !!list.current?.contains(e.target as Node),
          );
        }}
      >
        <div className="me-issue">
          <span>
            <b>{edition.name}</b>
            <time dateTime={edition.date}>{dateFormat.format(new Date(edition.date))}</time>
            {preview && <span>Preview</span>}
          </span>
          <div>
            <button onClick={() => choose(current - 1)} aria-label="Previous website edition">
              <Arrow direction="u" />
            </button>
            <button onClick={() => choose(current + 1)} aria-label="Next website edition">
              <Arrow direction="d" />
            </button>
          </div>
        </div>
        <div
          className="me-scene"
          data-season={edition.name}
          data-multiple={!!edition.spread}
          onTouchStart={(e) => {
            const t = e.touches[0];
            start.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchCancel={() => {
            start.current = null;
          }}
          onTouchEnd={(e) => {
            const from = start.current;
            start.current = null;
            if (!from) return;
            const dx = e.changedTouches[0].clientX - from.x,
              dy = e.changedTouches[0].clientY - from.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              if (e.cancelable) e.preventDefault();
              choose(current + (dx > 0 ? -1 : 1));
            }
          }}
        >
          {(edition.spread ? series.frames : [series.frames[imageIndex]]).map((frame, i) => {
            const n = edition.spread ? i : imageIndex;
            return (
              <button
                className="me-print"
                key={i}
                aria-label={'Enlarge ' + frame.label}
                aria-haspopup="dialog"
                onClick={() => open(series, n)}
              >
                <img key={frame.file} src={folder + frame.file} alt={frame.alt} loading="lazy" />
              </button>
            );
          })}
        </div>
        <div className="me-story" aria-live="polite" aria-atomic="true">
          <h4>{edition.title}</h4>
          <p>{edition.text}</p>
          {edition.name === 'Winter' ? (
            <button className="me-read" onClick={() => setPlaying(!playing)}>
              {playing ? 'Set the table for dinner' : 'Clear the table for pool'} <Arrow direction="d" />
            </button>
          ) : edition.name === 'Holiday' ? (
            <button className="me-read" aria-haspopup="dialog" onClick={() => open(film)}>
              Play the homepage film <Arrow direction="ne" />
            </button>
          ) : (
            <button
              className="me-read"
              aria-haspopup="dialog"
              onClick={() => open(series, edition.name === 'Gathering' ? 1 : 0)}
            >
              {series.frames.length === 1
                ? 'Enlarge the room'
                : edition.name === 'Gathering'
                  ? 'See both rooms'
                  : 'Explore the feature'}{' '}
              <Arrow direction="ne" />
            </button>
          )}
        </div>
        <div className="me-seasons" ref={list} role="group" aria-label="Choose a website edition">
          {editions.map((entry, n) => (
            <button
              key={entry.date}
              onClick={() => choose(n)}
              aria-pressed={current === n}
              aria-label={
                entry.name +
                ' · ' +
                dateFormat.format(new Date(entry.date)) +
                (entry.date.startsWith('2027') ? ' preview' : '')
              }
            >
              <img src={folder + 'chapter-' + n + '.webp'} loading="lazy" alt="" />
              <span>{entry.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
