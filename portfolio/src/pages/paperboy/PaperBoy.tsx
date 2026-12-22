import { useCallback, type ReactNode, useEffect, useRef, useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import captions from '../home/paperboy-final.vtt?raw';
import { stage } from './stage';
import '../HomePortfolio.css';
import './PaperBoy.css';

const home = '../../index.html';
const art = '../../paperboy/';
const film = '../../home/paperboy-final.mp4';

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
    <section className="pb-chapter" id={id} aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>
        <span aria-hidden="true">{index}</span>
        <i aria-hidden="true" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Packaging({ play }: { play: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    slot = useRef<HTMLButtonElement>(null);
  const models = useRef<Awaited<ReturnType<typeof stage>>>(undefined);
  const [mode, setMode] = useState<'loading' | 'opening' | 'idle' | 'playing' | 'fallback'>('loading');
  const fallback = mode === 'fallback';
  useEffect(() => {
    const controller = new AbortController();
    const fail = () => {
      if (controller.signal.aborted) return;
      controller.abort();
      models.current = undefined;
      setMode('fallback');
    };
    stage(canvas.current!, slot.current!, controller.signal, play, setMode, fail)
      .then((m) => {
        models.current = m;
      })
      .catch(fail);
    return () => controller.abort();
  }, [play]);
  function insert() {
    if (models.current) models.current.launch();
    else play();
  }
  return (
    <header>
      <div className="pb-kicker">
        <span>
          Big Al’s <i /> PaperBoy
        </span>
        <span>
          <span>Creative direction &amp; </span>AI filmmaking
        </span>
      </div>
      <div className="pb-hero">
        <h1>
          Got a <span>quarter?</span>
        </h1>
        <div className="pb-theatre">
          <div className="pb-stage">
            {fallback ? (
              <div className="pb-turn">
                <video
                  src={art + 'turn.mp4'}
                  aria-label="PaperBoy carton, rotating view"
                  playsInline
                  muted
                  controls
                  preload="metadata"
                />
                <img src={art + 'pouch.webp'} alt="Green die-cut PaperBoy pouch" />
              </div>
            ) : (
              <>
                <canvas
                  ref={canvas}
                  role="group"
                  tabIndex={0}
                  aria-label="Drag to turn the packaging. Use left and right arrows for the carton, up and down for the pouch. Home restores the front view."
                  onKeyDown={(e) => {
                    const m = models.current;
                    if (
                      !m ||
                      !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)
                    )
                      return;
                    e.preventDefault();
                    if (e.key === 'Home') m.reset();
                    else
                      m.turn(
                        ['ArrowUp', 'ArrowDown'].includes(e.key) ? 'bag' : 'box',
                        ['ArrowUp', 'ArrowRight'].includes(e.key) ? Math.PI / 6 : -Math.PI / 6,
                      );
                  }}
                />
                <button
                  ref={slot}
                  className="pb-slot"
                  hidden
                  type="button"
                  aria-haspopup="dialog"
                  onClick={insert}
                  aria-label="Insert a quarter in the arcade box to play the film"
                />
              </>
            )}
          </div>
          {!fallback && (
            <div className="pb-bar pb-tools">
              <span className="pb-drag">
                <svg aria-hidden="true" viewBox="0 0 32 16">
                  <path d="M1 8h30M8 1 1 8l7 7M24 1l7 7-7 7" />
                </svg>
                Drag to turn
              </span>
              <button
                type="button"
                disabled={mode === 'loading' || mode === 'playing'}
                onClick={() => (mode === 'opening' ? models.current?.reset() : models.current?.open())}
              >
                {mode === 'opening' ? 'Skip intro' : 'Open box'} <Arrow direction="u" />
              </button>
              <button type="button" disabled={mode === 'playing'} onClick={insert} aria-haspopup="dialog">
                Insert coin <span>25¢</span>
              </button>
            </div>
          )}
        </div>
        <div className="pb-start">
          <button
            className="pb-watch"
            aria-label="Play the PaperBoy launch film, 56 seconds"
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              models.current?.reset();
              play();
            }}
          >
            <span className="pb-poster">
              <img
                src={art + 'film-poster.jpg'}
                width="720"
                height="1280"
                fetchPriority="high"
                alt="The player stands at a glowing PaperBoy cabinet in Big Al’s arcade."
              />
              <span className="pb-play" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 2 22 12 5 22Z" fill="currentColor" />
                </svg>
              </span>
            </span>
            <span className="pb-bar">
              <span>Play film</span>
              <span>0:56</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

function DailySun() {
  const ref = useRef<HTMLVideoElement>(null);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const movie = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || movie.played.length || movie.ended) return;
        observer.disconnect();
        void movie.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    observer.observe(movie);
    return () => observer.disconnect();
  }, []);
  return (
    <figure>
      <button
        type="button"
        className="pb-news"
        aria-label={running ? 'Pause the newspaper end card' : 'Play the newspaper end card'}
        onClick={() => {
          const v = ref.current!;
          if (!v.paused) v.pause();
          else
            void v.play().catch(() => {
              v.controls = true;
            });
        }}
      >
        <video
          ref={ref}
          src={art + 'daily-sun.mp4'}
          poster={art + 'newspaper.jpg'}
          playsInline
          muted
          preload="none"
          onPlay={() => setRunning(true)}
          onPause={() => setRunning(false)}
          aria-label="The Daily Sun front page with the spinning box and bag from the launch film"
        />
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path fill="currentColor" d={running ? 'M5 3h5v18H5zm9 0h5v18h-5z' : 'M5 2 22 12 5 22Z'} />
          </svg>
        </span>
      </button>
      <figcaption className="pb-bar">
        The Daily Sun <span>0:06</span>
      </figcaption>
    </figure>
  );
}

function Frame({
  name,
  alt,
  label,
  time,
  play,
}: {
  name: string;
  alt: string;
  label: string;
  time: string;
  play: (seconds: number) => void;
}) {
  const seconds = Number(time.split(':')[1]);
  return (
    <button
      type="button"
      className="pb-frame"
      aria-haspopup="dialog"
      onClick={() => play(seconds)}
      aria-label={'Play from ' + time + ' — ' + label + '. ' + alt}
    >
      <img src={art + name + '.jpg'} width="720" height="1280" alt={alt} loading="lazy" />
      <span className="pb-bar">
        <span>{label}</span>
        <span className="pb-timing">{time}</span>
      </span>
    </button>
  );
}

export function PaperBoy() {
  const actions = usePanels();
  const dialog = useRef<HTMLDialogElement>(null),
    video = useRef<HTMLVideoElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [track, setTrack] = useState('');
  const [retry, setRetry] = useState(false);
  useEffect(() => {
    const url = URL.createObjectURL(new Blob([captions], { type: 'text/vtt' }));
    setTrack(url);
    return () => URL.revokeObjectURL(url);
  }, []);
  const play = useCallback((seconds = 0) => {
    const movie = video.current!,
      screen = dialog.current!;
    if (!screen.showModal) {
      location.href = film;
      return;
    }
    const opening = !screen.open;
    if (opening) {
      returnFocus.current =
        document.activeElement instanceof HTMLElement && document.activeElement !== document.body
          ? document.activeElement
          : document.querySelector('.pb-watch');
      screen.showModal();
    }
    if (!movie.hasAttribute('src') || movie.error) movie.src = film;
    if (opening || movie.ended) movie.currentTime = seconds;
    setRetry(false);
    void movie.play().catch((err) => {
      if (err.name !== 'AbortError') setRetry(true);
    });
  }, []);
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main className="pb" id="main" tabIndex={-1}>
        <Packaging play={play} />
        <Chapter id="arcade" index="01" title="Getting inside the game.">
          <div className="pb-pair pb-copy">
            <p>
              A player walks into an arcade with a quarter. Eighteen seconds later he’s on a red bicycle,
              wearing a gold chain and wondering what just happened.
            </p>
            <p>
              That was the pitch for Big Al’s PaperBoy launch. I wrote the story, directed the AI
              performances in Higgsfield Cinema Studio and cut the film in Adobe Premiere Pro.
            </p>
          </div>
          <div className="pb-strip">
            <Frame
              play={play}
              name="entrance"
              label="The arcade"
              time="0:04"
              alt="A player in a white T-shirt walks toward the PaperBoy cabinet under a neon Big Al’s sign."
            />
            <Frame
              play={play}
              name="token"
              label="The quarter"
              time="0:09"
              alt="A hand holds a quarter stamped with Big Al’s logo at the coin slot."
            />
            <Frame
              play={play}
              name="street"
              label="The switch"
              time="0:18"
              alt="Now in blue, the player rides a red bike past a picket fence."
            />
          </div>
        </Chapter>
        <Chapter id="delivery" index="02" title="Special delivery.">
          <div className="pb-delivery">
            <div>
              <p>
                A delivery goes through the shop window. One prompt had to direct three performances. The
                shopkeeper shouts “PaperBoy!” while the two men behind him crack up.
              </p>
              <p>Grandma got the last word.</p>
              <div className="pb-stills">
                <Frame
                  play={play}
                  name="shop"
                  label="The shopkeeper"
                  time="0:40"
                  alt="The shopkeeper in a black cap reacts as his friends look on."
                />
                <Frame
                  play={play}
                  name="porch"
                  label="Grandma"
                  time="0:46"
                  alt="Grandma holds up the green bag on her porch."
                />
              </div>
            </div>
            <div className="pb-closeup">
              <DailySun />
              <p>
                For the final six seconds, the artwork supplied by Big Al’s spins on the front page of{' '}
                <em>The Daily Sun.</em>
              </p>
            </div>
          </div>
          <button type="button" className="pb-end" aria-haspopup="dialog" onClick={() => play()}>
            Watch PaperBoy <span>0:56</span>
            <Arrow direction="ne" />
          </button>
        </Chapter>
        <footer className="pb-bar">
          <a href={home + '#uw-big-als'}>
            <Arrow direction="u" />
            Back to Big Al’s
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
        <dialog
          className="pb-player"
          ref={dialog}
          aria-label="PaperBoy launch film"
          onClose={() => {
            video.current?.pause();
            returnFocus.current?.focus({ preventScroll: true });
          }}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <button
            type="button"
            className="pb-exit"
            aria-label="Close film"
            onClick={() => dialog.current?.close()}
          >
            <svg viewBox="0 0 36 36">
              <path d="M5 5l26 26M31 5 5 31" />
            </svg>
          </button>
          <video
            ref={video}
            playsInline
            controls
            preload="none"
            aria-label="Big Al’s PaperBoy, 56 seconds"
            onPlay={() => setRetry(false)}
          >
            {track && <track kind="captions" srcLang="en" label="English" src={track} />}
          </video>
          {retry && (
            <button type="button" className="pb-retry" onClick={() => play()}>
              Play film <Arrow direction="ne" />
            </button>
          )}
        </dialog>
      </main>
    </>
  );
}
