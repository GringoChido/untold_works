import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { currentRole, firstSixMonths } from '../data/portfolio';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';
import './FirstSixMonths.css';

type Plate = 'orange' | 'ember' | 'burgundy' | 'ochre' | 'sage' | 'teal' | 'ink' | 'paper';
type MonthKey = 'jun' | 'aug' | 'sep' | 'oct' | 'nov' | 'feb';
type Art =
  | { kind: 'image'; src: string; alt: string; width?: number; height?: number; srcSet?: string; position?: string; contain?: boolean }
  | { kind: 'logo'; src: string; alt: string; width: number; height: number }
  | { kind: 'type'; text: string; size: number };
type Tile = { month: MonthKey; iso: string; plate: Plate; art: Art; note: string; credit?: string };
type What = (typeof firstSixMonths)[number]['what'];

const months: { key: MonthKey; name: string; n: string; year: string; plate: Plate; next?: boolean }[] = [
  { key: 'jun', name: 'June', n: '06', year: '2026', plate: 'orange' },
  { key: 'aug', name: 'August', n: '08', year: '2026', plate: 'ochre' },
  { key: 'sep', name: 'September', n: '09', year: '2026', plate: 'sage' },
  { key: 'oct', name: 'October', n: '10', year: '2026', plate: 'ember' },
  { key: 'nov', name: 'November', n: '11', year: '2026', plate: 'burgundy' },
  { key: 'feb', name: 'February', n: '02', year: '2027', plate: 'teal', next: true },
];

const tiles: Record<What, Tile> = {
  'Engagement begins': {
    month: 'jun', iso: '2026-06', plate: 'ink',
    art: { kind: 'image', src: '/images/bf-storefront-poster.jpg', width: 1280, height: 464, position: '50% 50%', alt: 'Frame from the Billiard Factory storefront film showing the entrance and exterior sign' },
    note: 'Head of Brand & Concept (contract) for Billiard Factory and C.L. Bailey.', credit: 'Frame from the Billiard Factory storefront film.',
  },
  'Storefront rebuild begins': {
    month: 'aug', iso: '2026-08', plate: 'ink',
    art: { kind: 'type', text: 'Find your table.', size: 22 },
    note: 'I directed the move to headless Shopify Plus.', credit: 'Headline from the four-question table finder.',
  },
  'Season Opener ran': {
    month: 'aug', iso: '2026-08-05', plate: 'sage',
    art: { kind: 'type', text: 'The Season Starts At Home.', size: 14 },
    note: 'An August campaign, briefed and shipped through Engine Room.', credit: 'Headline from the campaign banner.',
  },
  'Labor Day Sale live': {
    month: 'aug', iso: '2026-08-17', plate: 'ember',
    art: { kind: 'type', text: 'The room everyone ends up in.', size: 14 },
    note: 'Creative direction and a page template for the Labor Day sale.', credit: 'Line from the sale page.',
  },
  'Home Field ran': {
    month: 'sep', iso: '2026-09-14', plate: 'orange',
    art: { kind: 'type', text: 'Home Field.', size: 26 },
    note: 'A fall campaign carried from AI-made rooms and film into a working lead page.', credit: 'The campaign’s name.',
  },
  'First buying guide live (rugs)': {
    month: 'sep', iso: '2026-09-24', plate: 'ochre',
    art: { kind: 'type', text: 'Rugs.', size: 34 },
    note: 'Four guides that answer the shopper’s question before the sale.',
  },
  'Lighting, pool table and art guides': {
    month: 'oct', iso: '2026-10-05', plate: 'teal',
    art: { kind: 'type', text: 'Eye Level.', size: 30 },
    note: 'I designed the series and built three of the four.', credit: 'Title of the art guide.',
  },
  'Preferred Customer Event, prepared for': {
    month: 'oct', iso: '2026-10-15', plate: 'ink',
    art: { kind: 'type', text: 'Six-day countdown.', size: 19 },
    note: 'An in-store event across 12 showrooms, with a six-day social countdown.',
  },
  'Shopify checkout launched': {
    month: 'oct', iso: '2026-10-16', plate: 'paper',
    art: { kind: 'type', text: 'Live on Shopify.', size: 20 },
    note: 'A rebuilt storefront and a Shopify checkout, launched October 16, 2026.', credit: 'I directed; Brady Stick and the Billiard Factory web team built.',
  },
  'C.L. Bailey Factory Event, prepared for': {
    month: 'oct', iso: '2026-10-16', plate: 'teal',
    art: { kind: 'image', src: 'clb-ooh-trestle-street.png', position: '35% 50%', alt: 'A C.L. Bailey Factory Event billboard on a city street corner: 10% off, October 16–31' },
    note: 'A campaign film, advertising concepts and a landing page for a two-week event.', credit: 'Advertising concept. AI visualization; not a booked placement.',
  },
  'Campaign source carried through checkout': {
    month: 'nov', iso: '2026-11-09', plate: 'burgundy',
    art: { kind: 'type', text: 'Keep the campaign attached to the purchase.', size: 12.5 },
    note: 'The team carried the first and latest campaign sources into the cart and through to the order.',
  },
  'Holiday Gift Guide in three editions': {
    month: 'nov', iso: '2026-11', plate: 'burgundy',
    art: { kind: 'type', text: 'Who’s on your list?', size: 17 },
    note: 'Eight recipient stories, three shoppable editions and a 30-second streaming TV spot.', credit: 'The guide’s opening line.',
  },
  'Tierra launches; all three designs approved': {
    month: 'feb', iso: '2027-02', plate: 'teal',
    art: { kind: 'image', src: 'tierra-brasa.png', position: '50% 50%', alt: 'Close-up of the Brasa cue butt: a Billiard Factory badge framed by red, black and turquoise Southwest patterns' },
    note: 'Three cue designs for Billiard Factory’s own line, from the first pattern to factory artwork.', credit: 'Brasa. AI concept render.',
  },
};

const sizes = '(max-width: 599px) 40vw, (max-width: 999px) 50vw, (max-width: 1279px) 25vw, 260px';

const TileArt = ({ art }: { art: Art }) => {
  if (art.kind === 'type') return <span className="six-type" aria-hidden="true" style={{ fontSize: `${art.size}cqi` }}>{art.text}</span>;
  if (art.kind === 'logo') return <img className="six-logo" src={art.src} width={art.width} height={art.height} alt={art.alt} loading="lazy" decoding="async" />;
  const style: CSSProperties = { objectPosition: art.position, objectFit: art.contain ? 'contain' : 'cover' };
  if (!art.src.startsWith('/')) return <Img src={art.src} alt={art.alt} sizes={sizes} style={style} />;
  return <img src={art.src} srcSet={art.srcSet} sizes={art.srcSet ? sizes : undefined} width={art.width} height={art.height} alt={art.alt} style={style} loading="lazy" decoding="async" />;
};

/** Font size, in cqi of the plate, that fits the month name's width. */
const monthSize = (name: string) => Math.min(40, Math.floor(84 / (name.length * 0.47)));

/** The engagement as a wall calendar: each month a page, each dated record pinned on its date, one orange thread through all of it. */
export const FirstSixMonths = () => {
  usePageMeta({ ...metadata['/first-six-months'], path: '/first-six-months' });
  const count = (key: MonthKey) => firstSixMonths.filter((item) => tiles[item.what].month === key).length;
  return <Layout className="offer-site six-page"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'The first six months' }]} /><main id="main">
    <header className="six-hero">
      <div>
        <p className="pf-meta">{currentRole.client}<span>{currentRole.period}</span></p>
        <h1>The first six months.</h1>
      </div>
      <div className="six-hero-copy">
        <p className="six-lede">What the Billiard Factory and C.L. Bailey teams shipped and prepared since June 2026, dated as each project records it, on one calendar. Brady Stick and the Billiard Factory web team built the storefront I directed.</p>
        <nav className="six-jump" aria-label="Months on this calendar"><ol>
          {months.map((month) => <li key={month.key}><a href={`#${month.key}`}><span>{month.n}</span> {month.name}{month.next ? ' (next)' : ''}</a></li>)}
        </ol></nav>
      </div>
    </header>

    <ol className="six-cal" aria-label="The engagement by date">
      {months.map((month) => <MonthCells key={month.key} month={month} count={count(month.key)} />)}
      <li className="six-cell six-close plate-ink">
        <p className="six-date"><span className="six-pin" aria-hidden="true" />Since June 2026</p>
        <div className="six-art"><span className="six-type" aria-hidden="true" style={{ fontSize: '17cqi' }}>The whole engagement.</span></div>
        <div className="six-text">
          <h2 className="six-what"><Link className="pf-stretch" to={currentRole.to}>Billiard Factory &amp; C.L. Bailey <span aria-hidden="true">→</span></Link></h2>
          <p className="six-note">Product design, campaigns, film, storefront, buying guides and Data Studio, on one page.</p>
        </div>
      </li>
    </ol>
    <CaseNext next={null} />
  </main><Footer /></Layout>;
};

const MonthCells = ({ month, count }: { month: (typeof months)[number]; count: number }) => <>
  <li className={`six-cell six-month plate-${month.plate}${month.next ? ' is-next' : ''}`} id={month.key}>
    <p className="six-date"><span className="six-pin" aria-hidden="true" />{month.n} · {month.year}</p>
    <div className="six-art">
      <span className="six-month-n" aria-hidden="true">{month.n}</span>
      <h2 className="six-month-name" style={{ fontSize: `${monthSize(month.name)}cqi` }}>{month.name}<span className="sr-only"> {month.year}</span></h2>
    </div>
    <p className="six-text six-count">{month.next ? 'Next' : `${count} ${count === 1 ? 'date' : 'dates'}`}</p>
  </li>
  {firstSixMonths.filter((item) => tiles[item.what].month === month.key).map((item) => {
    const tile = tiles[item.what];
    const to = 'to' in item ? item.to : currentRole.to;
    return <li key={item.what} className={`six-cell six-event plate-${tile.plate}${month.next ? ' is-next' : ''}`}>
      <p className="six-date"><span className="six-pin" aria-hidden="true" /><time dateTime={tile.iso}>{item.when}</time>{month.next && <span className="six-flag">Next</span>}</p>
      <div className={`six-art six-art--${tile.art.kind}`}><TileArt art={tile.art} /></div>
      <div className="six-text">
        <h3 className="six-what"><Link className="pf-stretch" to={to}>{item.what} <span aria-hidden="true">→</span></Link></h3>
        <p className="six-note">{tile.note}</p>
        {tile.credit && <p className="six-credit">{tile.credit}</p>}
      </div>
    </li>;
  })}
</>;
