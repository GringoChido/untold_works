import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { renderer } from './cylinder';

const root = '../../assignment/';
declare global {
  interface Window {
    uwArt?: Record<string, string>;
  }
}
function loadPrint(key: string): Promise<string> {
  if (location.protocol !== 'file:') return Promise.resolve(root + key + '-flat.webp');
  if (window.uwArt?.[key]) return Promise.resolve(window.uwArt[key]);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = root + key + '-local.js';
    script.onload = () => {
      script.remove();
      const data = window.uwArt?.[key];
      if (data) resolve(data);
      else reject();
    };
    script.onerror = () => {
      script.remove();
      reject();
    };
    document.head.appendChild(script);
  });
}
const cues = [
  {
    name: 'Cascabel',
    meaning: 'Rattlesnake',
    design: 'A chain of stepped diamonds on sage, with one turquoise diamond at its center.',
    proof: 'The turquoise center disappeared. The factory shortened a chain of diamonds to a single point.',
    flat: 'The full chain runs along the forearm again, with a single turquoise center.',
  },
  {
    name: 'Brasa',
    meaning: 'Ember',
    design: 'Terraced shapes in clay and bone, with turquoise stitches at the grip.',
    proof: 'The clay turned burgundy. The turquoise stitching at the grip came through perfectly.',
    flat: 'The artwork specifies the clay tone and keeps the turquoise stitching.',
  },
  {
    name: 'Cauce',
    meaning: 'Riverbed',
    design: 'Long nested chevrons on midnight, with two turquoise bars beside the grip.',
    proof: 'The first proof replaced the nested chevrons with one long point.',
    flat: 'The forearm was redrawn from the concept and checked again around the taper.',
  },
];
function Turning({ name }: { name: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [front, showFront] = useState(false);
  const [angle, setAngle] = useState(180);
  const introduced = useRef(false);
  const [state, load] = useState<'waiting' | 'ready' | 'still'>('waiting');
  const draw = useRef<((t: number) => void) | null>(null);
  const start = useRef<{ x: number; y: number; angle: number } | null>(null);
  const animation = useRef(0);
  const key = name.toLowerCase();
  function stop() {
    cancelAnimationFrame(animation.current);
  }
  useEffect(() => {
    const canvas = ref.current!;
    let cancelled = false;
    const img = new Image();
    load('waiting');
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        img.onload = () => {
          if (cancelled) return;
          try {
            draw.current = renderer(canvas, img, name === 'Cauce', front);
            load('ready');
          } catch {
            load('still');
          }
        };
        img.onerror = () => load('still');
        loadPrint(key)
          .then((url) => {
            if (!cancelled) img.src = url;
          })
          .catch(() => {
            if (!cancelled) load('still');
          });
      },
      { rootMargin: '420px' },
    );
    io.observe(canvas);
    return () => {
      stop();
      cancelled = true;
      io.disconnect();
      img.onload = null;
      img.onerror = null;
      draw.current = null;
    };
  }, [name, key, front]);
  useEffect(() => {
    if (state === 'ready') draw.current?.(angle);
  }, [angle, state]);
  useEffect(() => {
    if (state !== 'ready' || introduced.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.intersectionRatio >= 0.5)) return;
        introduced.current = true;
        io.disconnect();
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) animate(0, 180, 1270);
      },
      { threshold: 0.5 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [state]);
  function spin() {
    animate(angle, 180, 860);
  }
  function animate(from: number, delta: number, duration: number) {
    stop();
    const goal = (from + delta) % 360;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAngle(goal);
      return;
    }
    const t0 = performance.now();
    function frame(now: number) {
      const p = Math.min(1, (now - t0) / duration);
      setAngle(Math.round(from + delta * (0.5 - 0.5 * Math.cos(p * Math.PI))) % 360);
      if (p < 1) animation.current = requestAnimationFrame(frame);
    }
    animation.current = requestAnimationFrame(frame);
  }
  function drag(e: PointerEvent<HTMLCanvasElement>) {
    if (!start.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { x, y, angle } = start.current;
    const delta = e.clientX - x - (e.clientY - y);
    setAngle(
      ((Math.round(angle + (delta * 360) / Math.min(440, e.currentTarget.clientWidth)) % 360) + 360) % 360,
    );
  }
  return (
    <div className="eg-turn">
      <div className="eg-axis" role="group" aria-label="Choose a section of the cue">
        <button type="button" onClick={() => showFront(false)} aria-pressed={!front}>
          Sleeve
        </button>
        <button type="button" onClick={() => showFront(true)} aria-pressed={front}>
          Forearm
        </button>
        <span>{angle}°</span>
      </div>
      <div className="eg-object">
        <canvas
          ref={ref}
          width="1660"
          height="336"
          role="img"
          aria-label={
            name +
            ' ' +
            (front ? 'forearm' : 'sleeve') +
            ', rotating study of the corrected factory artwork'
          }
          onPointerDown={(e) => {
            if (!e.isPrimary) return;
            stop();
            e.currentTarget.setPointerCapture(e.pointerId);
            start.current = { x: e.clientX, y: e.clientY, angle };
          }}
          onPointerMove={drag}
          onLostPointerCapture={() => (start.current = null)}
          data-ready={state === 'ready'}
        />
        {state !== 'ready' && (
          <img src={root + key + '-concept.webp'} alt={name + ' concept detail'} loading="lazy" />
        )}
      </div>
      {state !== 'still' ? (
        <div className="eg-dial">
          <label htmlFor="cue-turn">Drag to turn</label>
          <input
            id="cue-turn"
            type="range"
            aria-label="Rotate cue"
            aria-valuetext={angle + ' degrees'}
            min="0"
            max="360"
            step="1"
            value={angle}
            onChange={(e) => {
              stop();
              setAngle(+e.target.value);
            }}
          />
          <button type="button" onClick={spin}>
            Turn 180° <span aria-hidden="true">↻</span>
          </button>
        </div>
      ) : (
        <span>Concept detail</span>
      )}
    </div>
  );
}

const modes = ['Rotate', 'Concept', 'First proof', 'Flat art'];
export function Tierra() {
  const [selected, select] = useState(0);
  const [mode, change] = useState(0);
  const cue = cues[selected];
  const key = cue.name.toLowerCase();
  return (
    <div id="tierra" className="eg-tierra">
      <div className="eg-cover">
        <img
          src={root + 'cover.webp'}
          width="1672"
          height="941"
          loading="lazy"
          alt="The three AI concept renders for Billiard Factory’s Tierra cue collection on a leather ground."
        />
        <h3>Tierra.</h3>
        <a href="#cue-viewer">
          Turn the cues <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="eg-pitch">
        <h4>One frame. Three designs.</h4>
        <div>
          <p>
            I used AI to explore patterns and pitch a collection of pool cues to Billiard Factory.
          </p>
          <p>
            The first factory proofs came back with missing details and colors that had shifted. I rebuilt
            the patterns as full-scale vector artwork to wrap around the taper of each cue.
          </p>
        </div>
      </div>
      <div id="cue-viewer" className="eg-cues" role="group" aria-label="Select a Tierra design">
        {cues.map((c, i) => (
          <button type="button" key={c.name} aria-pressed={selected === i} onClick={() => select(i)}>
            {c.name}
            <span>{c.meaning}</span>
          </button>
        ))}
      </div>
      <div className="eg-lab">
        <img
          className="eg-room eg-in"
          key={key}
          src={root + key + '-room.webp'}
          alt={cue.name + ' in a room, an AI study from the original pitch.'}
          width="840"
          height="1050"
          loading="lazy"
        />
        <div className="eg-desk">
          <div className="eg-modes" role="group" aria-label="Choose a stage of the design">
            {modes.map((m, i) => (
              <button key={m} type="button" aria-pressed={mode === i} onClick={() => change(i)}>
                {m}
              </button>
            ))}
          </div>
          <figure>
            <div className="eg-frame eg-in" key={key + mode}>
              {mode === 0 ? (
                <Turning name={cue.name} />
              ) : (
                <img
                  src={root + key + ['', '-concept', '-factory', '-flat'][mode] + '.webp'}
                  alt={cue.name + ' · ' + modes[mode]}
                />
              )}
            </div>
            <figcaption aria-live="polite">
              <span>{[cue.design, cue.design, cue.proof, cue.flat][mode]}</span>
              {mode === 0 ? (
                <small>3D study from the print files</small>
              ) : (
                <a
                  href={root + key + ['', '-concept', '-factory', '-flat'][mode] + '.webp'}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enlarge ↗
                </a>
              )}
            </figcaption>
          </figure>
        </div>
      </div>
      <p className="eg-pick">
        The brief was to pick one. <b>Billiard Factory approved all three.</b>
      </p>
    </div>
  );
}
