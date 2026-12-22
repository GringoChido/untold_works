import { useEffect, useRef, useState, type MouseEvent } from 'react';
import source from '../../data/films.json';
import { Arrow } from '../home/Arrow';
import { Masthead, Symbols } from '../home/Masthead';
import { usePanels } from '../home/usePanels';
import blackFriday from './bf-black-friday-tv.vtt?raw';
import holiday from './bf-holiday-tv.vtt?raw';
import custom from './custom-built.vtt?raw';
import room from './content-factory-reel.vtt?raw';
import factory from './cl-bailey-factory-event.vtt?raw';
import paperboy from '../home/paperboy-final.vtt?raw';
import '../HomePortfolio.css';
import './Cut.css';

const glasper = 'https://www.youtube.com/watch?v=xxGPdk9Yj_U';
const credits = [
  {
    id: 'factory-event',
    file: 'cut/cl-bailey-factory-event.mp4',
    track: factory,
    time: '1:05',
    still: 'factory-event',
    alt: 'A man at a sidewalk café reads the paper over coffee.',
    line: 'A pool table follows a man from the morning paper to the train and all the way home. The city’s ads were imagined for the film.',
    role: 'Creation and direction with AI',
    back: 'studio/index.html#motion-test',
    label: 'See the motion test',
  },
  {
    id: 'robert-glasper',
    file: 'glasper/rr-now.mp4',
    time: '0:51',
    still: 'robert-glasper-1080',
    alt: 'A trumpet player’s hand glows gold under the stage lights.',
    line: 'A solo starts on one side of the room. The camera goes looking for the person listening on the other side.',
    role: 'Direction, camera and edit with Second Son Productions',
    back: 'work/robert-glasper-blue-note/index.html#release-films',
    label: 'Release films',
  },
  {
    id: 'custom-built',
    file: 'cut/custom-built.mp4',
    track: custom,
    time: '0:53',
    still: 'custom-built',
    alt: 'Light falls across a pool table taking shape in the workshop.',
    line: 'For the Custom Built page, the film follows one table from the workshop to the room so a shopper can see how the choice of finish changes the piece.',
    role: 'AI product film for ecommerce',
    back: 'work/engine-room/index.html#story',
    label: 'Marketing Engine',
  },
  {
    id: 'paperboy',
    file: 'home/paperboy-final.mp4',
    track: paperboy,
    time: '0:56',
    still: 'paperboy-840',
    alt: 'A green PaperBoy package hits a pane of glass.',
    line: 'The rider on Big Al’s packaging becomes the lead in an arcade adventure. His first delivery goes straight through a window.',
    role: 'Story, AI direction and editing',
    back: 'work/paperboy/index.html#arcade',
    label: 'Making PaperBoy',
    vertical: true,
  },
  {
    id: 'black-friday',
    file: 'cut/bf-black-friday-tv.mp4',
    track: blackFriday,
    time: '0:30',
    still: 'black-friday',
    alt: 'A player leans over blue felt to line up a shot.',
    line: 'A split-flap board sets the tempo for a 30-second gift guide. The air hockey scene had to match the table a customer could buy.',
    role: 'Direction with AI',
    back: 'studio/index.html#photography',
    label: 'See the image review',
  },
  {
    id: 'holiday-gift-guide',
    file: 'engine/holiday.mp4',
    track: holiday,
    time: '0:30',
    still: 'holiday-gift-guide-900',
    alt: 'A single red ribbon tied around a white package.',
    line: 'The streaming TV spot introduced the question behind the holiday campaign. Who’s on your list? The gift guide let shoppers browse by recipient.',
    role: 'Direction with AI',
    back: 'work/engine-room/index.html#channels',
    label: 'Marketing Engine',
  },
  {
    id: 'one-room-three-evenings',
    file: 'cut/content-factory-reel.mp4',
    track: room,
    time: '0:16',
    still: 'one-room-three-evenings',
    alt: 'The Viking set for dinner beneath two windows.',
    line: 'One fixed camera angle makes three evenings easy to compare. The team used AI for motion and added the brand lettering separately.',
    role: 'Team production in Content Factory with human approval',
    back: 'studio/index.html#production',
    label: 'See the workflow',
    vertical: true,
  },
];
export const films = credits.map((item) => {
  const film = source.find((f) => f.watchPath === '/films/' + item.id)!;
  return {
    ...item,
    title: item.id === 'one-room-three-evenings' ? 'One Room, Three Evenings' : film.title,
    path: film.watchPath.slice(1) + '/index.html',
    client: film.client,
    format: film.format,
    poster: 'cut/' + item.still + '.webp',
    cover: 'cut/watch-' + item.id + '.webp',
    published: film.full?.uploadDate || film.uploadDate,
    duration: film.full?.duration || film.duration,
    credited: film.creator,
  };
});
export type Film = (typeof films)[number];

export function Shell({ root }: { root: string }) {
  const actions = usePanels();
  return (
    <div id="uw-covers">
      <Symbols />
      <Masthead actions={actions} homeURL={root + 'index.html'} />
    </div>
  );
}

export function Transport({ pause = false, replay = false }: { pause?: boolean; replay?: boolean }) {
  return (
    <span className="cut-disc" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {replay ? (
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            d="M4 10a8.3 8.3 0 1 1 1.1 6.5 M4 3v7h7"
          />
        ) : (
          <path fill="currentColor" d={pause ? 'M6 4h4v16H6ZM14 4h4v16h-4Z' : 'M6 3 21 12 6 21Z'} />
        )}
      </svg>
    </span>
  );
}

export function Close({ action }: { action: () => void }) {
  return (
    <button className="cut-close" aria-label="Close" onClick={action}>
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path d="M4 4 28 28M28 4 4 28" stroke="currentColor" strokeWidth="2" />
      </svg>
    </button>
  );
}

export function FilmLink({ film, open }: { film: Film; open: (film: Film) => void }) {
  function play(e: MouseEvent<HTMLAnchorElement>) {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      e.button ||
      typeof HTMLDialogElement === 'undefined'
    )
      return;
    e.preventDefault();
    open(film);
  }
  return (
    <figure className="cut-film" id={'show-' + film.id}>
      <a
        className="cut-poster"
        href={'../' + film.path}
        onClick={play}
        aria-label={'Play ' + film.title + ', ' + film.time}
        aria-haspopup="dialog"
      >
        <img loading="lazy" decoding="async" src={'../' + film.poster} alt={film.alt} />
        <Transport />
      </a>
      <figcaption>
        <div className="cut-line">
          <a href={'../' + film.path}>
            {film.title.slice(0, film.title.lastIndexOf(' ') + 1)}
            <span>
              {film.title.slice(film.title.lastIndexOf(' ') + 1)} <Arrow direction="ne" />
            </span>
          </a>
          <time dateTime={film.duration}>{film.time}</time>
        </div>
        <span>{film.client}</span>
      </figcaption>
    </figure>
  );
}

function Player({ film, root, start = false, startAt = 0 }: { film: Film; root: string; start?: boolean; startAt?: number }) {
  const [captions, setCaptions] = useState('');
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!film.track) return;
    const url = URL.createObjectURL(new Blob([film.track], { type: 'text/vtt' }));
    setCaptions(url);
    return () => URL.revokeObjectURL(url);
  }, [film]);
  return (
    <>
      <video
        aria-label={film.title + (film.track ? '' : ' (silent edition)')}
        poster={startAt ? undefined : root + film.cover}
        onError={() => setFailed(true)}
        autoPlay={start && !startAt}
        onLoadedMetadata={startAt ? event => { event.currentTarget.currentTime = startAt; } : undefined}
        controls
        playsInline
        preload={start ? 'auto' : 'metadata'}
        className={film.vertical ? 'cut-portrait' : ''}
        src={root + film.file}
      >
        {captions && <track kind="captions" srcLang="en" label="English" src={captions} />}
      </video>
      {failed && (
        <a className="cut-textlink" href={root + film.file}>
          Open film file <Arrow direction="ne" />
        </a>
      )}
    </>
  );
}

function Sound() {
  return (
    <a className="cut-textlink" href={glasper} target="_blank" rel="noreferrer">
      Watch with sound on YouTube <Arrow direction="ne" />
    </a>
  );
}

export function Screening({ film, clear, startAt = 0 }: { film: Film; clear: () => void; startAt?: number }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    return () => {
      node.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="cut-dialog cut-screen"
      aria-label={film.title}
      onClose={clear}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <div className="cut-darkline">
        <span>
          {film.title} &nbsp; / &nbsp; {film.time}
        </span>
        <Close action={() => ref.current?.close()} />
      </div>
      <Player root="../" film={film} start startAt={startAt} />
      <div className="cut-info">
        <span>
          {film.role}
          {!film.track && ' · Silent edition'}
        </span>
        {!film.track && <Sound />}
        {startAt > 0 && (
          <button type="button" className="cut-textlink" onClick={() => {
            const video = ref.current?.querySelector('video');
            if (!video) return;
            video.currentTime = 0;
            void video.play().catch(() => video.focus());
          }}>
            Play from the start <Arrow direction="ne" />
          </button>
        )}
        <a className="cut-textlink" href={'../' + film.path}>
          Film page <Arrow direction="ne" />
        </a>
      </div>
    </dialog>
  );
}

export function Watch({ id }: { id: string }) {
  const index = films.findIndex((f) => f.id === id);
  const film = films[index],
    next = films[(index + 1) % films.length];
  const root = '../../';
  return (
    <>
      <Shell root={root} />
      <main className="cut cut-watch" tabIndex={-1} id="main" data-film={id}>
        <div className="cut-kicker">
          <a href="../../studio/index.html#films">
            Studio <i /> Films
          </a>
          <span>
            {film.format} &nbsp; / &nbsp; {film.time}
          </span>
        </div>
        <h1>{film.title}</h1>
        <div className="cut-view">
          <Player root={root} film={film} />
        </div>
        <div className="cut-watchcopy">
          <div>
            <h2>{film.client}</h2>
            <p>
              {film.role}
              {!film.track && ' · Silent edition'}
            </p>
            {!film.track && <Sound />}
          </div>
          <p>{film.line}</p>
        </div>
        <footer>
          <a href={root + film.back}>
            {film.label} <Arrow direction="ne" />
          </a>
          <a href={root + next.path}>
            Next film <i />
            {next.title} <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </>
  );
}
