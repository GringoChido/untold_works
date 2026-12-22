import { useState } from 'react';
import { Arrow } from '../home/Arrow';
import { base, type Inspect } from './FloorPlan';

const room = {
  title: 'Viking / Collection image',
  file: 'viking.jpg',
  alt: 'The oak Viking pool table set for dinner, with the shuffleboard along the far wall.',
};

// The July 27 brief gave both lengths in feet. This is a drawn scale comparison,
// not a reconstruction of the generated room or a dimensioned installation plan.
// 36 drawing units = 1 foot. The trestles keep their shape as the tops extend.
function Elevation({ buffet, revised }: { buffet: boolean; revised: boolean }) {
  const feet = revised ? (buffet ? 14 : 9) : 6;
  const half = feet * 18;
  const label = buffet ? (revised ? 'Shuffleboard' : 'Buffet') : revised ? 'Pool table' : 'Dining table';
  const baseY = buffet ? 102 : 93;
  const support = half - (buffet ? 56 : 47);
  return (
    <g transform={buffet ? 'translate(290 242)' : 'translate(290 54)'}>
      <text y="-24" textAnchor="middle" fill="#101010" fontSize="24">
        {label} · {revised ? '' : '≈ '}
        {feet} ft
      </text>
      <g stroke="#28251f" strokeWidth="1.5" strokeLinejoin="round">
        <rect className="vg-slide" x={-half} width={half * 2} height="4" fill="#fffdf7" />
        <rect
          className="vg-slide"
          x={-half + 2}
          y="4"
          width={half * 2 - 4}
          height="4"
          fill="url(#vg-hatch)"
        />
        <rect
          className="vg-slide"
          x={-half + 5}
          y="8"
          width={half * 2 - 10}
          height={buffet ? 18 : 23}
          fill="#faf9f3"
        />
        <rect
          className="vg-slide"
          x={-half + 5}
          y={buffet ? 23 : 28}
          width={half * 2 - 10}
          height="3"
          fill="url(#vg-hatch)"
          strokeWidth=".7"
        />
        <rect
          className="vg-slide"
          x={-support}
          y={baseY - 37}
          width={support * 2}
          height="9"
          fill="url(#vg-hatch)"
        />
        <path d="M0 0v4" strokeWidth="1" />
        {[-1, 1].map((side) => (
          <g key={side} transform={'scale(' + side + ' 1)'}>
            <g className="vg-slide" style={{ transform: 'translateX(' + half + 'px)' }}>
              <path d="M0 -22v29m-4 -13 8 -8" stroke="#cd3b11" strokeWidth="1.2" />
            </g>
            <g className="vg-slide" style={{ transform: 'translateX(' + half / 2 + 'px)' }}>
              <path d="M0 0v4" strokeWidth="1" />
            </g>
            <g className="vg-slide" style={{ transform: 'translate(' + support + 'px,' + baseY + 'px)' }}>
              <path
                fill="#faf9f3"
                d={
                  buffet
                    ? 'M-23 -76H23 C6 -65 5 -27 23 -12 H-23 C-5 -27 -6 -65 -23 -76Z'
                    : 'M-23 -62H23 C8 -49 8 -25 23 -12 H-23 C-8 -25 -8 -49 -23 -62Z'
                }
              />
              <path
                d={
                  buffet
                    ? 'M17 -76C1 -61 1 -27 17 -12H23C5 -27 6 -65 23 -76Z'
                    : 'M17 -62C3 -49 3 -25 17 -12H23C8 -25 8 -49 23 -62Z'
                }
                fill="url(#vg-hatch)"
                strokeWidth=".9"
              />
              <path d="M-23 -12H23V-9Q29 -9 32 -3V0H-32V-3Q-29 -9 -23 -9ZM-23 -9H23" fill="#fffdf7" />
              <path d="M-32 -3H32" strokeWidth=".8" />
              <rect x="-7" y="-36" width="14" height="7" fill="#faf9f3" />
              <rect x="-2" y="-40" width="4" height="15" fill="#3f3d37" />
            </g>
          </g>
        ))}
      </g>
      <path d={'M-269 ' + baseY + 'h538'} stroke="#908779" strokeWidth="1" />
      <rect className="vg-slide" x={-half} y="-11" width={half * 2} height="1.6" fill="#dd461b" />
    </g>
  );
}

export function Viking({ inspect }: { inspect: Inspect }) {
  const [revised, setRevised] = useState(true);
  return (
    <section className="sr-viking" id="viking" aria-labelledby="viking-title">
      <div className="sr-pair">
        <h3 id="viking-title">Would ten people fit?</h3>
        <div>
          <p>
            In the first Viking study, AI drew a dining table and a buffet about six feet
            long. Under those tops were a nine-foot pool table and a fourteen-foot shuffleboard.
          </p>
          <p>
            That mistake gave the team a rule for future AI briefs. Name the game beneath the
            top, specify its dimensions and give a cue for scale, like “seats eight to ten.”
          </p>
        </div>
      </div>
      <div className="sr-viking-pair">
        <figure>
          <button
            className="sr-open"
            aria-label="Enlarge the Viking dining room"
            aria-haspopup="dialog"
            onClick={() => inspect(room)}
          >
            <img src={base + room.file} alt={room.alt} loading="lazy" />
            <Arrow direction="ne" />
          </button>
          <figcaption className="sr-bar">
            <span>The Viking</span>
            <span>Collection image</span>
          </figcaption>
        </figure>
        <figure>
          <div className="sr-elevation" id="viking-drawing">
            <svg
              viewBox="0 0 580 370"
              role="img"
              aria-label={
                revised
                  ? 'Revised brief. A nine-foot pool table with a dining top and a fourteen-foot shuffleboard with a buffet top.'
                  : 'First AI study. The dining table and buffet both appeared about six feet long.'
              }
            >
              <defs>
                <pattern
                  id="vg-hatch"
                  width="3.5"
                  height="3.5"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(38)"
                >
                  <path d="M0 0V4" stroke="#524d43" strokeWidth="1.55" />
                </pattern>
              </defs>
              <Elevation buffet={false} revised={revised} />
              <Elevation buffet revised={revised} />
            </svg>
          </div>
          <figcaption className="sr-bar">
            <span>Scale study</span>
            <span className="sr-modes" role="group" aria-label="Compare Viking lengths">
              <button
                aria-pressed={!revised}
                aria-controls="viking-drawing"
                onClick={() => setRevised(false)}
              >
                First AI study
              </button>
              <button
                aria-pressed={revised}
                aria-controls="viking-drawing"
                onClick={() => setRevised(true)}
              >
                Revised brief
              </button>
            </span>
            <span className="sr-a11y" aria-live="polite">
              {revised
                ? 'Pool table, nine feet. Shuffleboard, fourteen feet.'
                : 'Both pieces, about six feet.'}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
