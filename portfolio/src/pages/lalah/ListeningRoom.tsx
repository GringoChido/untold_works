import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Arrow } from '../home/Arrow';
import {
  destinations,
  inspirationObject,
  playlistObject,
  listenURL,
  playlistURL,
  portraitMask,
} from './roomMap';

const artistSite = 'https://lalahhathaway.com/';
const objects = [...destinations, inspirationObject, { ...playlistObject, object: 'the record shelves' }];
type RoomObject = (typeof objects)[number];
type Film = 'album-inspiration' | 'made-in-chicago-film';

// The anchor paths are from the original 1500 × 1000 drawing. Labels sit in the
// outer margins so they leave Lalah and all nine targets clear.
const labels = {
  socials: [380, 199],
  music: [380, 309],
  tour: [380, 420],
  bio: [380, 581],
  videos: [1265, 199],
  contact: [1265, 311],
  inspiration: [1265, 424],
  playlist: [1312, 537],
  merch: [1265, 652],
} as const;

function FilmPlayer({ film, close }: { film: Film; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const name = film === 'album-inspiration' ? 'Album inspiration' : 'Behind the album';
  useEffect(() => {
    const frame = dialog.current!;
    frame.showModal();
    return () => frame.close();
  }, []);
  return (
    <dialog
      className="lh-film"
      data-film={film}
      aria-label={name}
      ref={dialog}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      <div>
        <div className="lh-bar">
          <span>{name}</span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close ×
          </button>
        </div>
        <video src={'../../lalah/' + film + '.mp4'} controls playsInline autoPlay aria-label={name} />
      </div>
    </dialog>
  );
}

function Destination({
  item,
  play,
  children,
  compact = false,
}: {
  item: RoomObject;
  play: () => void;
  children: ReactNode;
  compact?: boolean;
}) {
  const common = {
    className: compact ? 'lr-row' : 'lr-object',
    'data-item': item.id,
    'aria-label': item.label + ', ' + item.object,
  };
  if (item.id === 'inspiration') {
    return (
      <button {...common} type="button" aria-haspopup="dialog" onClick={play}>
        {children}
      </button>
    );
  }
  return (
    <a
      {...common}
      href={item.id === 'playlist' ? playlistURL : artistSite + item.id + '/'}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function ListeningRoom() {
  const [all, setAll] = useState(false);
  const [film, play] = useState<Film | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inspiration = () => play('album-inspiration');
  function reset() {
    stage.current?.style.removeProperty('--drift-x');
    stage.current?.style.removeProperty('--drift-y');
  }
  return (
    <figure
      id="room"
      className="lr"
      tabIndex={-1}
      aria-label="Interactive Made in Chicago website"
      data-show={all}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && all && !film) {
          setAll(false);
          toggle.current?.focus({ preventScroll: true });
        }
      }}
    >
      <div className="lr-frame">
        <div className="lr-top">
          <span>Lalah Hathaway</span>
          <button
            type="button"
            ref={toggle}
            aria-pressed={all}
            aria-controls="room-links room-list"
            onClick={() => {
              reset();
              setAll(!all);
              if (!all && window.matchMedia('(max-width:760px)').matches) {
                requestAnimationFrame(() =>
                  document.getElementById('room-list')?.scrollIntoView({ block: 'nearest' }),
                );
              }
            }}
          >
            {all ? 'Hide links' : 'Explore the room'} <b aria-hidden="true">{all ? '−' : '+'}</b>
          </button>
        </div>
        <div
          className="lr-scene"
          ref={stage}
          onPointerLeave={reset}
          onPointerMove={(event) => {
            if (all || event.pointerType !== 'mouse') return;
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty(
              '--drift-x',
              (0.5 - (event.clientX - rect.left) / rect.width) * 10 + 'px',
            );
            event.currentTarget.style.setProperty(
              '--drift-y',
              (0.5 - (event.clientY - rect.top) / rect.height) * 6 + 'px',
            );
          }}
        >
          <img
            className="lr-photo"
            src="../../lalah/landing.webp"
            width={2400}
            height={1600}
            fetchPriority="high"
            alt="Lalah Hathaway standing between the speaker and turntable in the listening room"
          />
          <div className="lr-heading">
            <span>The new album</span>
            <strong>
              Made In
              <br />
              <em>Chicago</em>
            </strong>
            <span>Chicago. Her history. Her sound.</span>
          </div>
          <svg className="lr-portrait" viewBox="0 0 1500 1000" aria-hidden="true">
            <defs>
              <clipPath id="lh-portrait">
                <path d={portraitMask} />
              </clipPath>
            </defs>
            <image
              href="../../lalah/landing.webp"
              width="1500"
              height="1000"
              clipPath="url(#lh-portrait)"
            />
          </svg>
          <nav id="room-links" aria-label="Objects in the listening room">
            {objects.map((item) => {
              const [lx, ly] = labels[item.id];
              const left = lx < 750;
              const ax = item.x + item.w / 2,
                ay = item.y + item.h / 2;
              const style: CSSProperties = {
                left: item.x / 15 + '%',
                top: item.y / 10 + '%',
                width: item.w / 15 + '%',
                height: item.h / 10 + '%',
              };
              return (
                <Destination key={item.id} item={item} play={inspiration}>
                  <span className="lr-target" style={style}>
                    <svg
                      viewBox={[item.x, item.y, item.w, item.h].join(' ')}
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path d={item.path} />
                    </svg>
                  </span>
                  <svg className="lr-leader" viewBox="0 0 1500 1000" aria-hidden="true">
                    <line x1={lx} x2={ax} y1={ly} y2={ay} />
                    <circle cx={ax} cy={ay} r={4} />
                  </svg>
                  <span
                    className={'lr-tag' + (left ? ' lr-left' : '')}
                    style={{ left: lx / 15 + '%', top: ly / 10 + '%' }}
                  >
                    {item.label}
                  </span>
                </Destination>
              );
            })}
          </nav>
        </div>
        <div className="lr-actions">
          <a href={listenURL} target="_blank" rel="noreferrer">
            Listen <Arrow direction="ne" />
          </a>
          <button type="button" aria-haspopup="dialog" onClick={() => play('made-in-chicago-film')}>
            Behind the album
            <svg viewBox="0 0 16 18" aria-hidden="true">
              <path d="M2 2 14 9 2 16Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
        <nav className="lr-list" id="room-list" aria-label="Explore the room by object" hidden={!all}>
          {objects.map((item) => (
            <Destination key={item.id} item={item} play={inspiration} compact>
              <span>{item.object.slice(4)}</span>
              <strong>{item.label}</strong>
              <Arrow direction={item.id === 'inspiration' ? 'se' : 'ne'} />
            </Destination>
          ))}
          <button
            type="button"
            className="lr-return"
            onClick={() => {
              setAll(false);
              toggle.current?.focus({ preventScroll: true });
              toggle.current?.scrollIntoView({ block: 'start' });
            }}
          >
            Back to the photograph <Arrow direction="u" />
          </button>
        </nav>
      </div>
      <figcaption className="lh-bar">
        <span>Interactive website</span>
        <a href={artistSite} target="_blank" rel="noreferrer">
          Visit Lalah’s site <Arrow direction="ne" />
        </a>
      </figcaption>
      {film && <FilmPlayer film={film} close={() => play(null)} />}
    </figure>
  );
}
