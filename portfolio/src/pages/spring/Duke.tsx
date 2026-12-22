import { useState, useRef, useEffect } from 'react';
import { Arrow } from '../home/Arrow';
import { base } from './FloorPlan';

// Locations in the Grand Teton image, relative to its center. The styling keeps
// the markers aligned to the original image through the different crops.
const details = [
  {
    piece: 'Table',
    file: 'graphite',
    x: 50,
    y: 66,
    title: 'Duke pool table',
    note: 'Ocean Blue cloth against a graphite frame.',
  },
  {
    piece: 'Rug',
    file: 'rug',
    x: 43,
    y: 89,
    title: 'Haven tonal rug',
    note: 'Ivory wool catches the light beneath the table.',
  },
  {
    piece: 'Light',
    file: 'brass',
    x: 39,
    y: 33,
    title: 'Stagger 48',
    note: 'A slim line of natural brass runs parallel to the table.',
  },
  {
    piece: 'Artwork',
    file: 'art',
    x: 55,
    y: 26,
    title: 'Grand Teton Range',
    note: 'A black-and-white panorama hangs over the shuffleboard.',
  },
];

export function Duke({ gallery }: { gallery: string }) {
  const [pos, move] = useState(50);
  const [detail, show] = useState<(typeof details)[number]>();
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (detail) marker.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [detail]);
  function compare(value: number) {
    show(undefined);
    move(value);
  }
  return (
    <section className="sr-duke" id="station-3d" aria-labelledby="duke-title">
      <div className="sr-pair">
        <div>
          <h3 id="duke-title">Station 3D. The Duke.</h3>
          <blockquote>
            “The four things this picture has to sell”
            <cite>From the original AI brief</cite>
          </blockquote>
        </div>
        <div>
          <p>The table. The rug. The light. The artwork.</p>
          <p>
            When a photograph of a sports car gave way to the Tetons, the web team changed the room image,
            the product list and even the name of the collection.
          </p>
        </div>
      </div>
      <figure>
        <div className="sr-compare" id="duke-room">
          <img
            className="sr-before"
            src={base + 'tour.webp'}
            loading="lazy"
            alt="Duke Grand Tour, with a sports car photograph above the shuffleboard and a low chair on the left."
          />
          <img
            className="sr-after"
            style={{ clipPath: 'inset(0 ' + (100 - pos) + '% 0 0)' }}
            src={base + 'teton.webp'}
            loading="lazy"
            alt="Duke Grand Teton, with a mountain panorama above the shuffleboard and a barstool on the right."
          />
          {detail && (
            <div className="sr-target" aria-hidden="true">
              <span
                ref={marker}
                key={detail.file}
                style={{ left: detail.x + '%', top: detail.y + '%' }}
              />
            </div>
          )}
          {pos > 0 && pos < 100 && (
            <>
              <div className="sr-rule" style={{ left: pos + '%' }} />
              <div className="sr-grip" style={{ left: 'clamp(1.5em, ' + pos + '%, 100% - 1.5em)' }}>
                <Arrow direction="u" />
                <Arrow direction="d" />
              </div>
            </>
          )}
          <input
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => compare(e.currentTarget.valueAsNumber)}
            aria-label="Compare the two Duke room visualizations"
            aria-valuetext={
              pos === 100
                ? 'Duke Grand Teton'
                : pos === 0
                  ? 'Duke Grand Tour'
                  : pos + '% Grand Teton, ' + (100 - pos) + '% Grand Tour'
            }
          />
        </div>
        <figcaption className="sr-bar">
          <button onClick={() => compare(100)} aria-pressed={pos === 100}>
            Duke Grand Teton
          </button>
          <button onClick={() => compare(50)} aria-pressed={pos === 50}>
            Compare
          </button>
          <button onClick={() => compare(0)} aria-pressed={pos === 0}>
            Duke Grand Tour
          </button>
        </figcaption>
      </figure>
      <div className="sr-details">
        <div>
          <p>
            The printed QR code still worked. Customers could scan the card in Spring and shop the room at
            home, right down to the photograph on the wall.
          </p>
          <a className="sr-inline" href={gallery + '/duke-grand-teton'} target="_blank" rel="noreferrer">
            Shop Station 3D <Arrow direction="ne" />
          </a>
        </div>
        <div className="sr-inspect">
          <div className="sr-swatches" role="group" aria-label="Find the four pieces in Duke Grand Teton">
            {details.map((item) => (
              <button
                key={item.file}
                aria-pressed={detail === item}
                aria-controls="duke-room duke-detail"
                aria-label={'Find the ' + item.piece.toLowerCase() + ' in Duke Grand Teton'}
                onClick={() => {
                  move(100);
                  show(detail === item ? undefined : item);
                }}
              >
                <img loading="lazy" src={base + item.file + '.jpg'} alt="" />
                <span>
                  {item.piece}
                  <Arrow direction="u" />
                </span>
              </button>
            ))}
          </div>
          <div id="duke-detail" aria-live="polite" aria-atomic="true">
            {detail ? (
              <>
                <strong>{detail.title}.</strong> {detail.note}
              </>
            ) : (
              'Select a detail to find it in the room.'
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
