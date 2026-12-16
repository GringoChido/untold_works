import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Img } from './Img';
import './WebsiteDevices.css';

type Point = [number, number];
type Device = {
  scene: string;
  screen: string;
  title: string;
  caption: string;
  alt: string;
  to: string;
  size: Point;
  corners: [Point, Point, Point, Point];
  mask?: Point[];
};

// Clockwise from the top left in the original photo. The mask follows the
// visible glass where a notch, rounded bezel or person crosses the display.
const devices: Device[] = [
  {
    scene: 'tablet', screen: 'web-view-clb-identity.png',
    title: 'C.L. Bailey', caption: 'The dealer guide shows which logo to use and where it belongs.',
    to: '/work/c-l-bailey-brand-bible',
    alt: 'C.L. Bailey’s visual identity guide on a tablet resting on an orange chair',
    size: [736, 920],
    corners: [[49, 326], [560, 164], [702, 458], [187, 626]],
    mask: [[54, 326], [59, 323], [552, 166], [559, 166], [564, 170], [699, 448], [699, 454], [695, 459], [194, 623], [187, 623], [184, 619], [52, 334], [52, 329]],
  },
  {
    scene: 'phone', screen: 'lalah-mic-mobile-room-800.webp',
    title: 'Lalah Hathaway', caption: 'Fans enter Made in Chicago through a room built around the album.',
    to: '/work/lalah-hathaway',
    alt: 'Lalah Hathaway’s Made in Chicago mobile site on a phone held over teal fabric',
    size: [960, 1186],
    corners: [[483, 303], [652, 408], [477, 757], [318, 633]],
    mask: [
      [481, 303], [487, 295], [493, 290], [500, 289], [542, 314], [538, 325], [540, 331],
      [595, 369], [601, 370], [605, 368], [609, 362], [613, 361], [645, 382], [652, 390],
      [654, 401], [652, 412], [480, 745], [475, 750], [470, 750], [324, 635], [323, 628],
    ],
  },
  {
    scene: 'flight', screen: 'web-view-holiday-guide.png',
    title: 'Billiard Factory', caption: 'The Holiday Gift Guide starts with the person you’re shopping for.',
    to: '/work/holiday-gift-guide',
    alt: 'The 2026 Holiday Gift Guide open on a laptop beside an airplane window',
    size: [1125, 1500],
    corners: [[501, 515], [990, 672], [873, 1028], [449, 805]],
  },
  {
    scene: 'desktop', screen: 'web-view-color-of-noize.png',
    title: 'Derrick Hodge', caption: 'An artist site preview takes listeners inside the Color of Noize orchestra.',
    to: '/work/artist-sites#derrick-hodge',
    alt: 'The Color of Noize page from the Derrick Hodge artist site preview on a desktop monitor',
    size: [1000, 1108],
    corners: [[-27, 22], [788, 338], [1011, 930], [198, 785]],
  },
  {
    scene: 'review', screen: 'marketing-engine-home-field-assets.png',
    title: 'Engine Room', caption: 'The marketing team can review the Home Field campaign assets together.',
    to: '/work/engine-room',
    alt: 'Two people looking at the Home Field campaign library on a laptop, one pointing to a thumbnail',
    size: [1200, 900],
    corners: [[338, 388], [656, 350], [709, 574], [389, 626]],
    mask: [
      [372, 384], [483, 370], [484, 377], [486, 378], [522, 374], [522, 366],
      [651, 351], [656, 353], [674, 425], [661, 429], [642, 439], [633, 445],
      [632, 448], [636, 453], [642, 453], [663, 448], [672, 447], [666, 480],
      [667, 486], [673, 494], [678, 506], [683, 509], [687, 508], [697, 522],
      [709, 574], [389, 626], [343, 411], [361, 401], [369, 398], [372, 392],
    ],
  },
  {
    scene: 'outdoors', screen: 'web-view-succabone-chefs.png',
    title: 'Succabone Supper Club', caption: 'Hosts can meet the chefs before they plan the evening.',
    to: '/work/succabone-supper-club',
    alt: 'The Succabone chef directory on a laptop in the afternoon sun',
    size: [736, 841],
    corners: [[48, 205], [463, 32], [540, 323], [144, 514]],
  },
];

// Project a photo-sized rectangle onto a quadrilateral. The perspective
// distance is the container width, so the same matrix fits at any size.
function project({ size: [width, height], corners, mask = corners }: Device) {
  const [[x, y], [x1, y1], [x2, y2], [x3, y3]] = corners;
  const dx = x - x1 + x2 - x3, dy = y - y1 + y2 - y3;
  const det = (x1 - x2) * (y3 - y2) - (x3 - x2) * (y1 - y2);
  const g = (dx * (y3 - y2) - dy * (x3 - x2)) / det;
  const h = (dy * (x1 - x2) - dx * (y1 - y2)) / det;
  // Rasterize text near its final size before applying perspective.
  const w = Math.hypot(x1 - x, y1 - y), tall = Math.hypot(x3 - x, y3 - y);
  const matrix = [
    (x1 - x) * (1 + g) / w, (y1 - y) * (1 + g) / w, -g * width / w, 0,
    (x3 - x) * (1 + h) / tall, (y3 - y) * (1 + h) / tall, -h * width / tall, 0,
    0, 0, 1, 0, 0, 0, 0, 1,
  ];
  const percent = (value: number, total: number) => (100 * value / total).toFixed(5) + '%';
  const path = mask.map(([u, v]) => percent(u, width) + ' ' + percent(v, height)).join(', ');
  return {
    clipPath: `polygon(${path})`,
    style: {
      left: percent(x, width), top: percent(y, height), width: percent(w, width), height: percent(tall, height),
      transform: `perspective(100cqw) matrix3d(${matrix.join(',')}) scale(1.018) translate(-0.9%, -0.9%)`,
    },
  };
}

function DeviceView({ device, large = false }: { device: Device; large?: boolean }) {
  const { scene, screen, size: [width, height], alt } = device;
  const { clipPath, style } = project(device);
  const sizes = large ? '95vw' : '(max-width: 640px) 94vw, (max-width: 950px) 47vw, (min-width: 1440px) 550px, 38vw';
  return <span className="wd-scene" data-scene={scene} style={{ aspectRatio: width / height }}>
    <Img src={`web-scene-${scene}.jpg`} sizes={sizes} alt="" eager={large} />
    <span className="wd-glass" style={{ clipPath }}>
      <Img src={screen} alt={alt} style={style} sizes={sizes} eager={large} />
    </span>
  </span>;
}

export function WebsiteDevices() {
  const [active, setActive] = useState<Device | null>(null);
  const [screenOnly, setScreenOnly] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);
  return <div className="wd-projects">
    <p className="ws-kicker">Six projects · Device mockups</p>
    <h2 id="devices-title" className="ws-heading">The work, on screen.</h2>
    <ul className="wd-grid">
      {devices.map(device => <li key={device.scene}>
        <button type="button" className="wd-enlarge" aria-label={`Enlarge ${device.title}`} aria-haspopup="dialog" onClick={() => {
          setScreenOnly(false);
          setActive(device);
          viewer.current?.showModal();
        }}>
          <DeviceView device={device} />
          <span className="wd-zoom" aria-hidden="true">⤢</span>
        </button>
        <h3><Link to={device.to}>{device.title} <span aria-hidden="true">→</span></Link></h3>
        <p>{device.caption}</p>
      </li>)}
    </ul>
    <dialog ref={viewer} className="wd-viewer" aria-label={active?.title ?? 'Project screen'} onClose={event => { if (!event.currentTarget.open) setActive(null); }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      {active && <div>
        <div className="wd-controls">
          <button type="button" onClick={() => setScreenOnly(value => !value)}>
            {screenOnly ? 'View mockup' : 'View screen'}
          </button>
          <button type="button" onClick={() => viewer.current?.close()}>Close ✕</button>
        </div>
        {screenOnly
          ? <Img className="wd-capture" src={active.screen} alt={active.title + ' website capture'} sizes="94vw" eager />
          : <div className="wd-original" style={{ width: `min(94vw, ${active.size[0]}px, calc((94dvh - 120px) * ${active.size[0] / active.size[1]}))` }}>
              <DeviceView device={active} large />
            </div>}
        <Link className="wd-case" to={active.to}>{active.title} <span aria-hidden="true">→</span></Link>
      </div>}
    </dialog>
  </div>;
}
