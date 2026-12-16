import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { webDoors } from '../data/websites';
import images from '../data/images.json';
import { Img } from './Img';
import './WebsiteDevices.css';

type StartingPoint = typeof webDoors[number]['id'];
type Point = [number, number];
type Device = {
  scene: string;
  format?: 'jpg' | 'png';
  screen: string;
  title: string;
  alt: string;
  size: Point;
  corners: [Point, Point, Point, Point];
  mask?: Point[];
};

// Clockwise from the top left in the original photo. The mask follows the
// visible glass where a notch, rounded bezel or person crosses the display.
const devices: Record<StartingPoint | 'artist' | 'guide', Device> = {
  'years-old': {
    scene: 'tablet', screen: 'web-view-untold-studio.png',
    title: 'Untold.works · Studio',
    alt: 'A tablet on an orange chair shows the Untold.works Studio page and its three production services',
    size: [736, 920],
    corners: [[49, 326], [560, 164], [702, 458], [187, 626]],
    mask: [[54, 326], [59, 323], [552, 166], [559, 166], [564, 170], [699, 448], [699, 454], [695, 459], [194, 623], [187, 623], [184, 619], [52, 334], [52, 329]],
  },
  'starting': {
    scene: 'outdoors', screen: 'web-view-succabone-chefs.png',
    title: 'Succabone Supper Club',
    alt: 'The Succabone chef directory on a laptop in the afternoon sun',
    size: [736, 841],
    corners: [[48, 205], [463, 32], [540, 323], [144, 514]],
  },
  'music': {
    scene: 'phone', screen: 'lalah-mic-mobile-room-800.webp',
    title: 'Lalah Hathaway',
    alt: 'Lalah Hathaway’s Made in Chicago mobile site on a phone held over teal fabric',
    size: [960, 1186],
    corners: [[483, 303], [652, 408], [477, 757], [318, 633]],
    mask: [
      [481, 303], [487, 295], [493, 290], [500, 289], [542, 314], [538, 325], [540, 331],
      [595, 369], [601, 370], [605, 368], [609, 362], [613, 361], [645, 382], [652, 390],
      [654, 401], [652, 412], [480, 745], [475, 750], [470, 750], [324, 635], [323, 628],
    ],
  },
  'your-team': {
    scene: 'review', screen: 'marketing-engine-home-field-assets.png',
    title: 'Engine Room',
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
  artist: {
    scene: 'desktop', screen: 'web-view-color-of-noize.png',
    title: 'Derrick Hodge',
    alt: 'The Color of Noize page from the Derrick Hodge artist site preview on a desktop monitor',
    size: [1000, 1108],
    corners: [[-27, 22], [788, 338], [1011, 930], [198, 785]],
  },
  guide: {
    scene: 'flight', screen: 'web-view-holiday-guide.png',
    title: 'Holiday Gift Guide',
    alt: 'The 2026 Holiday Gift Guide open on a laptop beside an airplane window',
    size: [1125, 1500],
    corners: [[501, 515], [990, 672], [873, 1028], [449, 805]],
  },
};

const rebuildDevices = {
  collections: {
    scene: 'street', format: 'png', screen: 'web-view-clb-collections.png',
    title: 'C.L. Bailey',
    alt: 'The C.L. Bailey collections page on a phone held beside a teal railing',
    size: [1536, 1024],
    corners: [[619, 13], [1045, 56], [909, 1004], [486, 945]],
    mask: [
      [614, 49], [618, 35], [626, 25], [637, 19], [650, 17], [1012, 53], [1025, 57],
      [1034, 65], [1040, 76], [1041, 90], [913, 969], [909, 981], [901, 991],
      [891, 997], [876, 1000], [520, 950], [507, 946], [497, 938], [491, 927], [490, 913],
    ],
  },
  commerce: {
    scene: 'oak', format: 'png', screen: 'web-view-bf-skylar.jpg',
    title: 'Billiard Factory',
    alt: 'The Skylar pool table product page on a laptop beside wood and cloth samples',
    size: [1536, 1024],
    corners: [[202, 133], [1263, 132], [1283, 784], [218, 822]],
  },
} satisfies Record<string, Device>;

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

function DevicePhoto({ device, sizes }: { device: Device; sizes: string }) {
  const { scene, format = 'jpg', screen, size: [width, height], alt } = device;
  const { clipPath, style } = project(device);
  return <span className="wd-scene" data-scene={scene} style={{ aspectRatio: width / height }}>
    <Img src={`web-scene-${scene}.${format}`} sizes={sizes} alt="" />
    <span className="wd-glass" style={{ clipPath }}>
      <Img src={screen} alt={alt} style={style} sizes={sizes} />
    </span>
  </span>;
}

export function WebsiteDevice({ id }: { id: StartingPoint }) {
  const device = devices[id];
  return <span className="web-door-art">
    <DevicePhoto device={device} sizes="(max-width: 600px) 100vw, (max-width: 1100px) 52vw, (min-width: 1440px) 370px, 26vw" />
    <span className="wd-credit" aria-hidden="true">{device.title}</span>
  </span>;
}

// In the same order as the three WebsitePlatform choices.
const platformExamples = [
  {
    device: devices.artist,
    label: 'Derrick Hodge · Artist site preview',
    to: '/work/artist-sites#derrick-hodge',
  },
  {
    screen: 'web-view-clb-identity.png',
    label: 'C.L. Bailey · Dealer brand guide',
    to: '/work/c-l-bailey-brand-bible',
  },
  {
    device: devices.guide,
    label: 'Holiday Gift Guide · Tracked product links',
    to: '/work/holiday-gift-guide',
  },
] as const;

const rebuildExamples = [
  {
    preview: 'web-scene-ssp-ipad.png',
    frame: 'iPad',
    screen: 'web-view-ssp-hodge.png',
    alt: 'Derrick Hodge’s artist profile on the Second Son Productions site preview',
    label: 'Second Son Productions · Preview',
    to: '/work/artist-sites#second-son-productions',
  },
  { device: rebuildDevices.collections, label: 'C.L. Bailey · Mobile collections', to: '/work/c-l-bailey-portal-and-concierge' },
  { device: rebuildDevices.commerce, label: 'Billiard Factory · Shopify Plus migration', to: '/work/off-storis' },
] as const;

const launchExamples = [
  {
    preview: 'web-scene-succabone-phone.png',
    frame: 'Phone',
    screen: 'web-view-succabone-invitation.png',
    alt: 'Succabone Supper Club’s dinner invitation above a candlelit table',
    label: 'Succabone Supper Club',
    to: '/work/succabone-supper-club',
  },
  {
    preview: 'web-scene-clb-bilingual.png',
    frame: 'Tablet and phone',
    alt: 'C.L. Bailey’s English homepage and Spanish new arrivals',
    views: [
      { label: 'English · Tablet', lang: 'en', screen: 'web-view-clb-home-en.png', alt: 'C.L. Bailey’s pool table collection on the English homepage' },
      { label: <><span lang="es">Español</span> · Phone</>, lang: 'es', screen: 'web-view-clb-new-es.png', alt: 'Novedades de C.L. Bailey en la versión móvil en español' },
    ],
    label: 'C.L. Bailey · English & Spanish',
    to: '/work/c-l-bailey-portal-and-concierge',
  },
  {
    preview: 'web-scene-bf-trade.png',
    frame: 'Laptop',
    screen: 'web-view-bf-trade.png',
    alt: 'Billiard Factory’s trade registration page for interior designers',
    label: 'Billiard Factory · Trade access',
    to: '/work/off-storis',
  },
] as const;

const musicExamples = [
  {
    preview: 'web-scene-elena-phone.png',
    frame: 'Phone',
    screen: 'web-view-elena-artist.png',
    alt: 'Elena Pinderhughes’ artist homepage with her portrait, wordmark and listening links',
    label: 'Elena Pinderhughes · Artist site',
    to: '/work/artist-sites#elena-pinderhughes',
  },
  {
    preview: 'web-scene-qmillion-phone.png',
    frame: 'Phone',
    screen: 'web-view-qmillion-discography.png',
    alt: 'Qmillion’s mixing credit and the player for Black Radio by Robert Glasper Experiment',
    label: 'Qmillion · Discography',
    to: '/work/artist-sites#qmillion',
  },
  {
    preview: 'web-scene-lalah-phone.png',
    frame: 'Phone',
    screen: 'web-view-lalah-signup.png',
    alt: 'Lalah Hathaway’s social links and email signup for music and show announcements',
    label: 'Lalah Hathaway · Fan signup',
    to: '/work/lalah-hathaway',
  },
] as const;

const teamExamples = [
  {
    preview: 'web-scene-engine-publishing.png',
    frame: 'Desktop monitor',
    screen: 'marketing-engine-home-field-social.png',
    alt: 'Scheduled Home Field posts and stories in Billiard Factory’s Engine Room',
    label: 'Engine Room · Publishing schedule',
    to: '/work/engine-room',
  },
  {
    preview: 'web-scene-clb-standards.png',
    frame: 'Yellow iMac',
    screen: 'web-view-clb-palette.png',
    alt: 'C.L. Bailey’s brand palette with color values and guidance on where to use each shade',
    label: 'C.L. Bailey · Brand standards',
    to: '/work/c-l-bailey-brand-bible',
  },
  {
    preview: 'web-scene-clb-partners.png',
    frame: 'Tablet and phone',
    alt: 'C.L. Bailey’s downloadable product photos and logos for dealers',
    views: [
      { label: 'Product photos', lang: 'en', screen: 'web-view-clb-dealer-photos.png', alt: 'Product photography available to dealers for the Orbis, Harlow and Mercer pool tables' },
      { label: 'Brand logos', lang: 'en', screen: 'web-view-clb-dealer-logos.png', alt: 'Mobile dealer downloads for C.L. Bailey logos and the nameplate' },
    ],
    label: 'C.L. Bailey · Dealer downloads',
    to: '/work/c-l-bailey-portal-and-concierge',
  },
] as const;

const examples = { platform: platformExamples, rebuild: rebuildExamples, launch: launchExamples, music: musicExamples, team: teamExamples };

// Keep the viewer controls in place while the full capture downloads.
function viewerSize(screen: string) {
  const image = images[screen as keyof typeof images];
  if (!image || !('width' in image)) return;
  const { width, height } = image;
  return {
    width: `min(${width}px, 94vw, (94dvh - 64px) * ${width / height})`,
    aspectRatio: `${width} / ${height}`,
  };
}

export function BuildScreen({ index, group = 'platform' }: { index: number; group?: keyof typeof examples }) {
  const item = examples[group][index];
  const viewer = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(0);
  const sizes = '(max-width: 760px) 90vw, (min-width: 1440px) 610px, 46vw';
  const views = 'views' in item ? item.views : null;
  const view = views?.[selected];
  const screen = 'device' in item ? item.device.screen : 'views' in item ? item.views[selected].screen : item.screen;
  const alt = 'preview' in item ? item.alt : item.label;
  return <>
    <button type="button" className="wd-example" aria-label={`View screen · ${item.label}`}
      aria-haspopup="dialog" onClick={() => { setSelected(0); setExpanded(true); viewer.current?.showModal(); }}>
      {'preview' in item ? (
        <Img className="wd-framed" src={item.preview} sizes={sizes} alt={`${item.frame} showing ${alt}`} />
      ) : (
        <span className={group === 'rebuild' ? 'wd-window wd-window--rebuild' : 'wd-window'}>
          {'device' in item
            ? <DevicePhoto device={item.device} sizes={sizes} />
            : <Img src={item.screen} sizes={sizes} alt={alt} />}
        </span>
      )}
      <span className="wd-label">{item.label}<span aria-hidden="true">⤢</span></span>
    </button>
    <dialog className="wd-viewer" aria-label={item.label} ref={viewer} onClose={event => { if (!event.currentTarget.open) setExpanded(false); }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="wd-controls">
        {expanded && <Link to={item.to}>View project <span aria-hidden="true">→</span></Link>}
        <button type="button" onClick={() => viewer.current?.close()}>Close ✕</button>
      </div>
      {expanded && (views && view ? (
        <div className={group === 'team' ? 'wd-pair wd-pair--wide' : 'wd-pair'}>
          <div className="wd-views" role="group" aria-label={`Choose a screen · ${item.label}`}>
            {views.map(({ label, screen }, i) => (
              <button key={screen} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{label}</button>
            ))}
          </div>
          <div className="wd-selected" lang={view.lang}>
            <Img key={screen} src={screen} alt={view.alt} sizes="94vw" eager />
          </div>
        </div>
      ) : <Img className="wd-capture" src={screen} alt={alt} style={viewerSize(screen)} sizes="94vw" eager />)}
    </dialog>
  </>;
}
