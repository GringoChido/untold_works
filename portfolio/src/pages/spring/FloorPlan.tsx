import { useRef, useState, type KeyboardEvent } from 'react';
import { Arrow } from '../home/Arrow';
import plan from './plan.json';

type Code = keyof typeof plan.stations;
export const base = '../../spring/';
export type Plate = { file: string; title: string; alt: string };
export type Inspect = (plate: Plate) => void;

// Plan A v2 supplies the coordinates in inches. Names follow the later station records.
// The merchandising team changed several placements after the drawing was exported.
const stations: Record<Code, [string, string, string]> = {
  '1A': [
    'Skylar Pit Lane',
    'Tweed covers the wall behind a graphite table. A racing photograph picks up the warm stripe in the plaid.',
    'A charcoal pool table against plaid walls at dusk.',
  ],
  '1B': [
    'Skylar Supper Club',
    'A dining top, a bench and a matching buffet give the same Skylar collection a second purpose.',
    'A chestnut dining table and bench in front of a buffet.',
  ],
  '1C': [
    'Orbis Horizon Line',
    'The round walnut supports echo the trees in the mural. Navy cloth draws out the blues in the landscape.',
    'Walnut pool table against a continuous landscape mural.',
  ],
  '1D': [
    'Viking buffet',
    'With its top in place, a fourteen-foot shuffleboard becomes a serving surface along the wall.',
    'The long oak buffet top on a trestle base.',
  ],
  '1E': [
    'Viking cue wall',
    'A freestanding rack puts cues within reach of the players and keeps them off the table.',
    'A freestanding Viking cue rack.',
  ],
  '1F': [
    'Viking game room',
    'The pool table and shuffleboard share a finish. A long wall keeps the two playing surfaces in view together.',
    'Viking table and shuffleboard in a study of the showroom floor.',
  ],
  '1G': [
    'X-Leg Salt Air',
    'White oak and a woven light stand out against the deep blue wall. Two poolside prints set the scene.',
    'A white oak table beneath a woven pendant.',
  ],
  '1H': [
    'Highland Palm Court',
    'The palm pattern repeats across the wall. A dark pedestal table gives the eye a place to rest.',
    'A sculptural dark table in a palm-patterned room.',
  ],
  '1I': [
    'Tigray Electric Bloom',
    'Four curved chairs turn the corner of the gallery into a place for cards and conversation.',
    'A round game table in front of a dark floral wall.',
  ],
  '1J': [
    'Tunbridge Field House',
    'A plaid rug brings the pool table, shuffleboard and bench together in one setting.',
    'A weathered oak table and shuffleboard over a plaid rug.',
  ],
  '1K': [
    'Tunbridge Terlingua',
    'The collection returns as a dining room, with a long bench and a shuffleboard dressed for serving.',
    'An oak dining table and serving surface with desert artwork.',
  ],
  '2A': [
    'Pro Shop',
    'The plan keeps the existing cue cabinets. Dark frames and warm oak interiors make the pale maple shafts stand out.',
    'Study of the cue wall and performance tables in the Pro Shop.',
  ],
  '2B': [
    'Norwich Rosemary Library',
    'A green wall carries the color of the cloth up to the shelves. Warm chestnut gives the room its contrast.',
    'A chestnut pool table beside a wall of books.',
  ],
  '2D': [
    'Washington Deep End',
    'Swimmers on the wall pick up the blue of the cloth. A foosball table brings a second game into the room.',
    'Blue pool table and foosball against swimmer wallpaper.',
  ],
  '2E': [
    'Adrian After Dark',
    'Purple cloth, a dark floral wall and small pools of light give this room a distinctly evening character.',
    'An Adrian under a cluster of lights, with a purple playing surface.',
  ],
  '2F': [
    'Allenton Sea Salt',
    'Light walls and a pale rug leave the outline of the Allenton’s carved legs clear.',
    'A traditional pool table in a bright room.',
  ],
  '2G': [
    'Jefferson Navy Club',
    'Bottle green cloth sits against navy walls. The brass chandelier lights the playing surface.',
    'A dark pool table in a navy room with a leather sofa.',
  ],
  '2H': [
    'Sanibel Beach House',
    'Natural fibers carry through from the braided rug to the pendant over the table.',
    'A gray table on jute under a woven light.',
  ],
  '2I': [
    'Laguna Greek Key',
    'The red felt draws the eye across a charcoal room. The pattern behind it follows the geometry of the rails.',
    'Red cloth against a charcoal geometric wall.',
  ],
  '2J': [
    'Vancouver Northern Light',
    'The pale ash finish nearly blends into the walls. Charcoal cloth marks the playing surface.',
    'An ash pool table under a curved pendant.',
  ],
  '2K': [
    'Velocity Pro',
    'A tournament table on bare concrete puts the playing experience first. The cue wall is a few steps away.',
    'Product reference for the Velocity Pro pool table.',
  ],
  '2L': [
    'Velocity Tournament',
    'The second performance table gives players another rail, finish and cloth to compare in the same bay.',
    'Product reference for the Velocity Tournament pool table.',
  ],
  '2M': [
    'Addison',
    'Three tables share the Pro Shop. The layout study tested turning the Addison to give players room for a full stroke.',
    'Black Addison pool table with metal corners.',
  ],
  '3A': [
    'Challenger Game Night',
    'Pool gives way to four games in one area, with shuffleboard, foosball, air hockey and table tennis.',
    'A games room with multiple tables in rustic oak.',
  ],
  '3B': [
    'X-Base Grasslands',
    'Pale oak, camel cloth and a quiet botanical pattern keep the focus on the crossed base.',
    'Pale wood table on crossed trestles.',
  ],
  '3C': [
    'Design Center',
    'A salesperson and a customer can sit side by side to compare cloth and pricing. Checkout stays at the entrance.',
    'A consultation table beneath a wall of fabric samples.',
  ],
  '3D': [
    'Duke',
    'The first product reference showed camel cloth. The room brief called for ocean blue over graphite, with a shuffleboard behind it.',
    'The Duke product reference with camel cloth.',
  ],
  '3E': [
    'Mercer',
    'A pale ash rail spans two angled steel supports. The open space beneath it is part of the design.',
    'A pale Mercer table on black steel legs.',
  ],
  '3F': [
    'Harlow Golden Hour',
    'A low sun brings out the oak grain. A slim black frame runs under the table.',
    'Warm afternoon light across a pool table with dark metal supports.',
  ],
  '3G': [
    'Shepard Bird of Paradise',
    'The navy cloth takes its color from the ground behind the flowers on the wall.',
    'A dark wood table in front of a tropical floral wall.',
  ],
  '3H': [
    'Dutchess Evergreen',
    'Muted green paint frames the warm chestnut table. A light rug sets its carved legs apart from the floor.',
    'A traditional table against a soft green wall.',
  ],
  '4A': [
    'Elayna Old Master',
    'The dark wood and deep green cloth sit under a painted sky, like a piece of traditional furniture.',
    'A carved mahogany table under landscape artwork.',
  ],
  '4B': [
    'Golden Tee Neon Den',
    'Three cabinets share one wall, with Golden Tee at the center. The screens supply much of the light.',
    'A golf simulator cabinet flanked by two arcade games.',
  ],
  '4C': [
    'Level Best Card Room',
    'Four chairs roll back from a square card table. A low-pile rug gives the casters room to move.',
    'A cherry game table, black leather chairs and two music portraits.',
  ],
};
const codes = Object.keys(stations) as Code[];
const product: Code[] = ['1D', '1E', '2K', '2L', '2M', '3D', '3E'];
const model: Code[] = ['1F', '2A', '3C'];
const percentage = (n: number, size: number) => (100 * n) / size + '%';
export function FloorPlan({ inspect }: { inspect: Inspect }) {
  const [current, set] = useState<Code>('1A');
  const [changed, markChanged] = useState(false);
  const [hover, setHover] = useState<Code | null>(null);
  const pins = useRef<HTMLDivElement>(null);
  const [title, copy, alt] = stations[current];
  const isProduct = product.includes(current);
  const file = current + (isProduct || model.includes(current) ? '.jpg' : '.webp');
  const detail = isProduct
    ? 'Product reference'
    : model.includes(current)
      ? 'Showroom study'
      : 'Collection visualization';
  function pick(code: Code, focus = false) {
    if (code !== current) markChanged(true);
    set(code);
    if (focus)
      pins.current
        ?.querySelector<HTMLButtonElement>('[data-code="' + code + '"]')
        ?.focus({ preventScroll: true });
  }
  function step(by: number, focus = false) {
    pick(codes[(codes.indexOf(current) + by + codes.length) % codes.length], focus);
  }
  function key(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[
      e.key
    ];
    if (d || ['Home', 'End'].includes(e.key)) {
      e.preventDefault();
      if (d) step(d, true);
      else pick(e.key === 'Home' ? codes[0] : codes[codes.length - 1], true);
    }
  }
  return (
    <div className="sr-plan">
      <div className="sr-plot">
        <div className="sr-guide">
          <span>Select a station</span>
          <span>34 stations</span>
        </div>
        <div
          className="sr-map"
          ref={pins}
          role="group"
          aria-label="Spring floor plan. Choose a station, or move between stations with the arrow keys."
          onKeyDown={key}
        >
          <svg viewBox="0 0 1244 900" aria-hidden="true">
            <defs>
              <pattern
                id="sr-hatch"
                width="11"
                height="11"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <path d="M0 0V11" stroke="#b4b2ab" strokeWidth="2" />
              </pattern>
            </defs>
            {plan.shell.map(([x, y, width, height], i) => (
              <rect
                key={i}
                x={x}
                y={y}
                width={width}
                height={height}
                fill={height > 170 && width > 400 ? 'url(#sr-hatch)' : '#191917'}
              />
            ))}
            <g fill="none" stroke="#75756f" strokeWidth="2.5">
              <path d="M6 180H415 M829 180H1238 M415 0H829 M376 896H580 M664 896H830" />
              <path d="M580 895v-42a42 42 0 0 1 42 42 42 42 0 0 1 42-42v42" />
              <rect x="571" y="600" width="101" height="57" strokeDasharray="7 5" />
              <path d="M3 183H125" strokeDasharray="7 5" />
            </g>
            <text x="621.5" y="636" fontSize="22" textAnchor="middle" fill="#595950">
              Desk
            </text>
            {codes.map((code) => (
              <g
                key={code}
                className={current === code ? 'is-selected' : hover === code ? 'is-over' : ''}
                onClick={() => pick(code, true)}
                onMouseEnter={() => setHover(code)}
                onMouseLeave={() => setHover(null)}
              >
                {code === '2A' && (
                  <rect className="sr-bay" x="424" y="10" width="397" height="166" strokeDasharray="6 6" />
                )}
                {plan.stations[code].boxes.map(([x, y, width, height], i) => (
                  <g key={i}>
                    <rect
                      className="sr-footprint"
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      rx={width === height ? width / 2 : 3}
                    />
                    {Math.min(width, height) > 47 && Math.max(width, height) > 90 && (
                      <rect
                        x={x + 6}
                        y={y + 6}
                        width={width - 12}
                        height={height - 12}
                        className="sr-rail"
                      />
                    )}
                  </g>
                ))}
              </g>
            ))}
          </svg>
          {codes.map((code) => {
            const { x, y } = plan.stations[code];
            return (
              <button
                key={code}
                data-code={code}
                tabIndex={code === current ? 0 : -1}
                style={{ left: percentage(x, 1244), top: percentage(y, 900) }}
                aria-label={code + ' · ' + stations[code][0]}
                aria-pressed={code === current}
                aria-controls="station-detail"
                onMouseEnter={() => setHover(code)}
                onMouseLeave={() => setHover(null)}
                onClick={() => pick(code)}
              >
                {code}
              </button>
            );
          })}
        </div>
        <div className="sr-bottom">
          <span>Plan A / Spring, Texas</span>
          <span>
            <Arrow direction="u" /> Entrance
          </span>
          <span>SketchUp v19</span>
        </div>
      </div>
      <div className="sr-room">
        <div className="sr-picker">
          <label>
            <span>Station {current}</span> <Arrow direction="d" />
            <select
              value={current}
              onChange={(e) => pick(e.target.value as Code)}
              aria-label="Choose a showroom station"
            >
              {codes.map((k) => (
                <option value={k} key={k}>
                  {k} — {stations[k][0]}
                </option>
              ))}
            </select>
          </label>
          <button onClick={() => step(-1)} aria-label="Previous station">
            <Arrow direction="u" />
          </button>
          <button onClick={() => step(1)} aria-label="Next station">
            <Arrow direction="d" />
          </button>
        </div>
        <div id="station-detail" aria-live="polite" aria-atomic="true">
          <button
            className="sr-open"
            data-product={isProduct}
            aria-label={'Enlarge ' + title}
            aria-haspopup="dialog"
            onClick={() => inspect({ file, title: current + ' / ' + title + ' · ' + detail, alt })}
          >
            <img
              className={changed ? 'sr-changed' : ''}
              key={file}
              src={base + file}
              alt={alt}
              loading={changed ? 'eager' : 'lazy'}
            />
            <Arrow direction="ne" />
          </button>
          <div className="sr-kind">{detail}</div>
          <h3>{title}</h3>
          <p>{copy}</p>
          {current === '1D' && (
            <a className="sr-inline" href="#viking">
              See the Viking brief <Arrow direction="u" />
            </a>
          )}
          {current === '3D' && (
            <a className="sr-inline" href="#station-3d">
              Compare the Duke rooms <Arrow direction="d" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
