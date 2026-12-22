import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Arrow } from '../home/Arrow';
import captions from './holiday.vtt?raw';

export const media = '../../engine/';
type Frame = { file: string; label: string; alt: string };
export type Series = { title: string; frames: Frame[]; folder?: string };
export type OpenSeries = (series: Series, index?: number) => void;

export const gatherings: Series = {
  title: 'Home Field  /  Art direction',
  frames: [
    {
      file: 'hf-shuffleboard-1000.webp',
      label: 'Shuffleboard',
      alt: 'A couple watches a puck slide the length of a shuffleboard table in the light from tall windows.',
    },
    {
      file: 'hf-foosball-1000.webp',
      label: 'Foosball',
      alt: 'A game of foosball on a sunny deck, seen from above.',
    },
  ],
};

export const roster: Series = {
  title: 'This Season’s Roster  /  Organic social',
  frames: [
    ['New arrivals', 'Four new arrivals, from the Patriot cue to two Level Best play kits.'],
    ['The Patriot Cue', 'The star in the butt cap of the Rhino BF Patriot cue against navy.'],
    ['A closer look', 'A close view of the Patriot’s carbon shaft and tip.'],
    ['In the room', 'A player lines up his shot with the newest cue in the collection.'],
    ['The Velocity Ball Set', 'An open set of balls on ochre. Fifteen balls. One break. Every time.'],
    ['The Starter Kit', 'The Level Best Starter Kit with the headline One box. Nothing else to buy.'],
    ['The Pro Kit', 'The black and espresso Level Best Pro kits side by side.'],
    ['Which box?', 'The contents of the Starter Kit and Pro Kit compared.'],
    ['On the showroom floor', 'The full roster invites shoppers to see all four products in person.'],
  ].map(([label, alt], i) => ({ file: 'roster-' + (i + 1) + '.jpg', label, alt })),
};

export const pages: Series = {
  title: 'Billiard Factory  /  Landing pages',
  frames: [
    {
      file: 'hf-ladder-1440.webp',
      label: 'The ticket ladder',
      alt: 'Stacked tickets explain five levels of savings, up to $1,000.',
    },
    {
      file: 'hf-capture-1440.webp',
      label: 'The ball set offer',
      alt: 'The Elite ball set and the GoHighLevel form to request a code with a pool table purchase.',
    },
    {
      file: 'custom-built.webp',
      label: 'Custom Built',
      alt: 'Custom Built. A made-to-order pool table in a sunlit room, with a link to book a consultation.',
    },
    {
      file: 'custom-built-workshop-1280.webp',
      label: 'From the workshop',
      alt: 'A maker checks the angle of the legs on an unfinished wooden table.',
    },
  ],
};

export const studio: Series = {
  title: 'Engine Room  /  Home Field',
  frames: [
    {
      file: 'marketing-engine-home-field-briefs-1564.webp',
      label: 'Creative briefs',
      alt: 'Home Field briefs for the designer program, Custom Built, new products and other audiences.',
    },
    {
      file: 'marketing-engine-home-field-assets-1564.webp',
      label: 'Campaign artwork',
      alt: 'The campaign view brings together banners, retail offers and social posts.',
    },
    {
      file: 'marketing-engine-home-field-social-1564.webp',
      label: 'Published and scheduled work',
      alt: 'The Content Factory feed inside Engine Room, with channel, date and status on each piece.',
    },
  ],
};

export const editorial: Series = {
  title: 'Holiday Gift Guide  /  Organic social',
  frames: [
    {
      file: 'holiday-brady-post.webp',
      label: 'Brady’s picks on social',
      alt: 'Make the room look right. Brady Stick’s design selections appear beneath a sunlit pool table.',
    },
    {
      file: 'holiday-brady-board.webp',
      label: 'Inside the gift guide',
      alt: 'Brady’s design board brings the room together with a table, lighting, fabric and furniture.',
    },
  ],
};

export const paid: Series = {
  title: 'Holiday Gift Guide  /  Paid social',
  frames: [
    ['For the player', 'A holiday carousel opens with four scenes of families playing together.'],
    ['For Dad', 'Retire the house cue. A father unwraps a Patriot cue.'],
    ['For the host', 'The house always wins. A card set laid out beside the fireplace.'],
    ['For teenagers', 'Warning, may cause rematches. Friends play air hockey.'],
    ['Stocking stuffers', 'Top it off. A family gathers around the multi-game set.'],
    ['The invitation', 'Who’s on your list? An invitation to visit the Holiday Gift Guide.'],
  ].map(([label, alt], i) => ({ file: 'paid-' + (i + 1) + '.webp', label, alt })),
};

export const showroom: Series = {
  title: 'Cyber Week  /  Showroom screens',
  frames: [
    {
      file: 'bf-gift-list.mp4',
      label: 'Silent showroom loop · 0:10',
      alt: 'An animated checklist ticks off the people on a holiday shopping list.',
    },
  ],
};
export const commercial: Series = {
  title: 'Holiday Gift Guide  /  Streaming TV',
  frames: [
    {
      file: 'holiday.mp4',
      label: 'Billiard Factory · 0:30',
      alt: 'Gifts for Dad, grandparents, Mom and the whole family.',
    },
  ],
};

export function useGallery() {
  const [selection, select] = useState<{ series: Series; index: number } | null>(null);
  const open: OpenSeries = (series, index = 0) => select({ series, index });
  return {
    open,
    viewer: selection && <Viewer {...selection} dismiss={() => select(null)} />,
  };
}

function Viewer({ series, index, dismiss }: { series: Series; index: number; dismiss: () => void }) {
  const [current, setCurrent] = useState(index);
  const [zoom, setZoom] = useState(false);
  const [error, setError] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const pan = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const item = series.frames[current];
  const count = series.frames.length;
  const film = item.file.endsWith('.mp4');
  const file = (series.folder ?? media) + item.file;

  useLayoutEffect(() => {
    const element = modal.current!;
    element.showModal();
    const player = video.current;
    let trackURL = '';
    if (player) {
      if (series === commercial) {
        // A Blob keeps captions usable when the preview is opened directly from disk.
        trackURL = URL.createObjectURL(new Blob([captions], { type: 'text/vtt' }));
        player.querySelector('track')!.src = trackURL;
      }
      void player.play().catch(() => {
        /* Native controls remain available if autoplay is blocked. */
      });
    }
    return () => {
      player?.pause();
      if (trackURL) URL.revokeObjectURL(trackURL);
      element.close();
    };
  }, [series]);

  useEffect(() => {
    const box = pan.current;
    if (!box) return;
    box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    box.scrollTop = (box.scrollHeight - box.clientHeight) / 2;
  }, [zoom, current]);

  function move(step: number) {
    setZoom(false);
    setCurrent((n) => (n + step + count) % count);
  }
  return (
    <dialog
      className="me-viewer"
      ref={modal}
      onClose={dismiss}
      aria-label={series.title}
      onClick={(e) => {
        if (e.target === modal.current) modal.current.close();
      }}
      onKeyDown={(e) => {
        if (film || zoom || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
        e.preventDefault();
        move(e.key === 'ArrowLeft' ? -1 : 1);
      }}
    >
      <div className="me-window">
        <div className="me-viewer-line">
          <span>{series.title}</span>
          <button onClick={() => modal.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        {film ? (
          <div className="me-player">
            <video
              ref={video}
              src={file}
              playsInline
              controls
              aria-label={item.alt}
              onError={() => setError(true)}
            >
              {series === commercial && <track kind="captions" label="English" srcLang="en" />}
            </video>
            {error && (
              <a href={file}>
                Open the video file <Arrow direction="ne" />
              </a>
            )}
          </div>
        ) : (
          <div
            className="me-pan"
            ref={pan}
            data-zoom={zoom}
            data-wide={series === pages || series === studio}
            onTouchStart={(e) => {
              const t = e.touches[0];
              swipe.current = !zoom && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
            }}
            onTouchCancel={() => {
              swipe.current = null;
            }}
            onTouchEnd={(e) => {
              if (!swipe.current) return;
              const finger = e.changedTouches[0];
              const dx = finger.clientX - swipe.current.x,
                dy = finger.clientY - swipe.current.y;
              swipe.current = null;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                if (e.cancelable) e.preventDefault();
                move(dx > 0 ? -1 : 1);
              }
            }}
          >
            <button
              className="me-zoom"
              aria-label={zoom ? 'Zoom out' : 'Zoom in'}
              onClick={() => setZoom(!zoom)}
            >
              <img src={file} alt={item.alt} draggable="false" />
            </button>
          </div>
        )}
        <div className="me-viewer-line me-controls">
          {count > 1 && (
            <button aria-label="Previous image" onClick={() => move(-1)}>
              <Arrow direction="u" />
            </button>
          )}
          <span aria-live="polite" aria-atomic="true">
            {count > 1 && (
              <b>
                {current + 1} / {count}
              </b>
            )}
            {item.label}
          </span>
          {count > 1 && (
            <button aria-label="Next image" onClick={() => move(1)}>
              <Arrow direction="d" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
