import { useState, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import { base, FloorPlan, type Plate } from './FloorPlan';
import { Assortment } from './Assortment';
import { Viking } from './Viking';
import { Duke } from './Duke';
import plan from './plan.json';
import '../HomePortfolio.css';
import './SpringShowroom.css';

const home = '../../index.html';
const gallery = 'https://billiardfactory.com/collections';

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
    <section className="sr-chapter" id={id} aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>
        <span aria-hidden="true">{index}</span>
        <i aria-hidden="true" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Viewer({ plate, close }: { plate: Plate; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className="sr-dialog"
      ref={dialog}
      aria-label={plate.title}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      <div>
        <div className="sr-bar">
          <span>{plate.title}</span>
          <button onClick={() => dialog.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <img src={base + plate.file} alt={plate.alt} />
      </div>
    </dialog>
  );
}

function Entrance() {
  const clip = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'Play' | 'Pause' | 'Replay'>('Play');
  const [failed, setFailed] = useState(false);
  const poster = base + 'spring-arrival.jpg';
  const description =
    'A couple walks through the doors of Billiard Factory in Spring at sunset. The camera rises to the sign above the entrance.';

  useEffect(() => {
    const player = clip.current;
    if (!player) return;
    player.muted = true;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let resume = !motion.matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && resume) {
        resume = false;
        void player.play().catch(() => {}); // Manual playback stays available if autoplay is blocked.
      } else if (!entry.isIntersecting && !player.paused) {
        resume = true;
        player.pause();
      }
    });
    const onMotionChange = () => {
      if (motion.matches) {
        player.pause();
        resume = false;
      }
    };
    motion.addEventListener('change', onMotionChange);
    observer.observe(player);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onMotionChange);
    };
  }, []);

  function toggle() {
    const player = clip.current!;
    if (player.paused) {
      if (player.ended) player.currentTime = 0;
      void player.play().catch(() => setState('Play'));
    } else player.pause();
  }

  return (
    <figure className="sr-entry">
      {failed ? (
        <img src={poster} alt="The Billiard Factory entrance at sunset." width="1920" height="1080" />
      ) : (
        <>
          <video
            id="spring-arrival"
            ref={clip}
            src={base + 'spring-arrival.mp4'}
            poster={poster}
            width="1920"
            height="1080"
            preload="none"
            muted
            playsInline
            aria-label={description}
            onPlay={() => setState('Pause')}
            onPause={(e) => setState(e.currentTarget.ended ? 'Replay' : 'Play')}
            onEnded={() => setState('Replay')}
            onError={() => setFailed(true)}
          />
          <button
            type="button"
            aria-controls="spring-arrival"
            aria-label={state + ' showroom entrance video'}
            onClick={toggle}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {state === 'Pause' ? (
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />
              ) : state === 'Replay' ? (
                <path
                  d="M4 3v7h7M4 10a8.5 8.5 0 1 1 1.2 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              ) : (
                <path d="M6 3v18l15-9z" fill="currentColor" />
              )}
            </svg>
          </button>
        </>
      )}
    </figure>
  );
}

// A crop of the actual plot in model inches. The two lower tables are at right angles.
// Their inside rug edges move from a 9.1 inch overlap to a 14.9 inch gap.
const samples = (['2B', '2F', '2H'] as const).map((code) => {
  const [x, y, w, h] = plan.stations[code].boxes[0];
  return { code, x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
});
function Sizing() {
  const [small, resize] = useState(true);
  const long = small ? 120 : 144,
    short = small ? 84 : 108;
  const edgeA = samples[1].cx - long / 2;
  const edgeB = samples[2].cx + short / 2;
  const mark = (edgeA + edgeB) / 2;
  return (
    <div className="sr-scale">
      <div>
        <h3>
          Seven rooms
          <br />
          without walls.
        </h3>
        <p>
          On the open floor, a rug marked where one room ended and the next began. The first layout put
          nine inches of one rug on top of another.
        </p>
        <p>
          The team changed seven rug sizes. That left about fifteen inches of bare concrete between the
          closest pair, without moving a table.
        </p>
        <div className="sr-modes" role="group" aria-label="Test rug sizes on the floor plan">
          <button aria-pressed={!small} onClick={() => resize(false)}>
            9 × 12 ft
          </button>
          <button aria-pressed={small} onClick={() => resize(true)}>
            7 × 10 ft
          </button>
        </div>
      </div>
      <figure>
        <div className="sr-drawing">
          <svg
            viewBox="395 284 320 343"
            role="img"
            aria-label={
              'Three of the seven stations with ' +
              (small
                ? 'seven-by-ten-foot rugs and a gap between them.'
                : 'nine-by-twelve-foot rugs overlapping.')
            }
          >
            <defs>
              <pattern
                id="sr-cross"
                width="3"
                height="3"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <path d="M0 0V3" stroke="#ff4a20" strokeWidth="1.3" />
              </pattern>
            </defs>
            {samples.map(({ code, cx, cy, w, h }) => (
              <g key={code} transform={'translate(' + cx + ' ' + cy + ')'}>
                <g transform={w > h ? 'rotate(90)' : undefined}>
                  <image
                    className="sr-weave"
                    x={-short / 2}
                    y={-long / 2}
                    width={short}
                    height={long}
                    href={base + (code === '2B' ? 'rushmore.jpg' : 'jute.jpg')}
                    preserveAspectRatio="none"
                  />
                </g>
              </g>
            ))}
            {samples.map(({ code, x, y, w, h, cx, cy }) => (
              <g key={code}>
                <rect x={x} y={y} width={w} height={h} fill="#594232" rx="2" />
                <rect
                  x={x + 3}
                  y={y + 3}
                  width={w - 6}
                  height={h - 6}
                  fill={code === '2F' ? '#3e626e' : code === '2H' ? '#c09b6d' : '#325345'}
                  rx="1"
                />
                {[0, 0.5, 1].flatMap((z) =>
                  [2.6, 54.4].map((k) => (
                    <circle
                      r="1.9"
                      fill="#211d19"
                      key={z + '-' + k}
                      cx={x + (w > h ? 2.6 + z * (w - 5.2) : k)}
                      cy={y + (h > w ? 2.6 + z * (h - 5.2) : k)}
                    />
                  )),
                )}
                <text x={cx} y={cy + 4} fill="#fff" textAnchor="middle" fontSize="12" fontWeight="500">
                  {code}
                </text>
              </g>
            ))}
            <g className="sr-measure" key={String(small)}>
              {!small && (
                <>
                  <rect
                    x={edgeA}
                    width={edgeB - edgeA}
                    y={samples[2].cy - long / 2}
                    height={samples[1].cy + short / 2 - (samples[2].cy - long / 2)}
                    fill="url(#sr-cross)"
                  />
                  <rect x="542" y="397" width="30" height="7.1" fill="url(#sr-cross)" />
                </>
              )}
              <path
                d={
                  'M' +
                  edgeA +
                  ' 483V508M' +
                  edgeB +
                  ' 483V508M' +
                  edgeA +
                  ' 493H' +
                  edgeB +
                  'M' +
                  mark +
                  ' 493V553H564'
                }
                stroke="#ff4a20"
                strokeWidth="1.4"
                fill="none"
              />
              <text x="571" y="557" fontSize="15" fontWeight="550" letterSpacing="-.6">
                {small ? '15″ clear' : '9″ overlap'}
              </text>
            </g>
          </svg>
        </div>
        <figcaption className="sr-bar">
          <span>Plan detail / 2B, 2F, 2H</span>
          <span aria-live="polite">{small ? '7 × 10 ft / 15 in clear' : '9 × 12 ft / 9 in overlap'}</span>
        </figcaption>
      </figure>
    </div>
  );
}

export function SpringShowroom() {
  const actions = usePanels();
  const [plate, inspect] = useState<Plate | null>(null);
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main className="sr" id="main" tabIndex={-1}>
        <header>
          <div className="sr-kicker">
            <span>
              Billiard Factory <i /> Spring Showroom
            </span>
            <a href="#floor-plan">Floor plan <Arrow direction="se" /></a>
          </div>
          <div className="sr-title">
            <h1 aria-label="A showroom worth repeating.">
              A showroom
              <br />
              worth repeating.
            </h1>
            <a href="#spring-story" aria-label="Read the Spring showroom story">
              <Arrow direction="se" />
            </a>
          </div>
          <div className="sr-pair sr-intro">
            <p>
              I led the complete redesign of Billiard Factory’s showroom in Spring, Texas.
              The five lines I introduced account for 73 products in the online catalog.
            </p>
            <p>
              The dashboard I built pairs AI room studies with products and suppliers for
              34 stations. Future franchisees could adapt those rooms to their own floor plans.
            </p>
          </div>
          <Entrance />
        </header>
        <div id="spring-story">
          <Chapter id="assortment" index="01" title="Selling the whole room.">
            <Assortment inspect={inspect} />
          </Chapter>
        </div>
        <Chapter id="scale" index="02" title="Testing the rooms with AI.">
          <div className="sr-study">
            <figure>
              <button
                className="sr-open"
                aria-label="Enlarge the gallery study"
                aria-haspopup="dialog"
                onClick={() =>
                  inspect({
                    title: 'West gallery / AI visualization',
                    file: 'study.jpg',
                    alt: 'A partition between two settings in the showroom model.',
                  })
                }
              >
                <img
                  src={base + 'study.jpg'}
                  loading="lazy"
                  alt="A partition between two settings in the showroom model."
                />
                <Arrow direction="ne" />
              </button>
              <figcaption className="sr-bar">
                <span>West gallery study</span>
                <span>AI visualization</span>
              </figcaption>
            </figure>
            <div>
              <p>
                The team mapped 34 stations in SketchUp and used Blender to check sightlines from the
                front door to the Pro Shop.
              </p>
              <p>
                Claude translated each room brief into a prompt for Higgsfield. Using store photos,
                product shots and finish samples as references, the team could try different combinations
                before placing an order.
              </p>
            </div>
          </div>
          <Viking inspect={inspect} />
        </Chapter>
        <Chapter id="floor-plan" index="03" title="From floor plan to shopping list.">
          <div className="sr-pair sr-system">
            <p>
              Designers sent back 53 recommendations across 22 stations. The dashboard showed
              each suggestion beside the original choice, so the team could compare them room by room.
            </p>
            <p>
              The web team turned 29 rooms into shoppable collections. Select Station 3D to see
              how changing one photograph on the wall changed what a customer could buy online.
            </p>
          </div>
          <FloorPlan inspect={inspect} />
          <details className="sr-spacing">
            <summary>Check rug spacing on the plan</summary>
            <Sizing />
          </details>
          <Duke gallery={gallery} />
        </Chapter>
        <Chapter id="next-store" index="04" title="What can a franchise reuse?">
          <div className="sr-end">
            <div>
              <p>
                In Spring, the Pro Shop plan called for refinishing the existing cue cabinets.
                For a new store with a bare wall, the same design standard specifies four-foot
                sections. The display can grow with the wall.
              </p>
              <p>
                A future franchise owner could choose a room from Spring, use its product list
                to source the pieces and test the layout against the new building’s dimensions
                before placing an order.
              </p>
              <a className="sr-inline" href={gallery} target="_blank" rel="noreferrer">
                Explore 29 rooms <Arrow direction="ne" />
              </a>
            </div>
            <img
              src={base + 'spring.webp'}
              loading="lazy"
              alt="Architectural illustration of the Spring storefront."
            />
          </div>
          <a className="sr-collection" href="../../resume/index.html">
            View résumé <Arrow direction="ne" />
          </a>
        </Chapter>
        <footer className="sr-bar">
          <a href="../index.html#billiard-factory">
            <Arrow direction="u" />
            Back to Work
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
        {plate && <Viewer plate={plate} close={() => inspect(null)} />}
      </main>
    </>
  );
}
