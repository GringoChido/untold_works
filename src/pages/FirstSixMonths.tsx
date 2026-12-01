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
    art: { kind: 'image', src: '/images/bf-table-finder.webp', width: 1440, height: 900, position: '0% 0%', alt: 'Find your table: room, style, finish and budget guide shoppers toward three recommendations' },
    note: 'I directed the move to headless Shopify Plus.', credit: 'The four-question finder. Project screenshot.',
  },
  'Season Opener ran': {
    month: 'aug', iso: '2026-08-05', plate: 'sage',
    art: { kind: 'type', text: 'The Season Starts At Home.', size: 14 },
    note: 'An August campaign, briefed and shipped through Engine Room.', credit: 'Headline from the campaign banner.',
  },
  'Labor Day Sale live': {
    month: 'aug', iso: '2026-08-17', plate: 'ember',
    art: { kind: 'image', src: 'labor-day-page.jpg', position: '50% 30%', alt: 'The Labor Day Sale landing page' },
    note: 'Creative direction and a page template for the Labor Day sale.',
  },
  'Home Field ran': {
    month: 'sep', iso: '2026-09-14', plate: 'orange',
    art: { kind: 'image', src: 'hf-shuffleboard.jpg', position: '50% 40%', alt: 'Two friends playing table shuffleboard in a white brick loft, one sliding a red weight down the board' },
    note: 'A fall campaign carried from AI-made rooms and film into a working lead page.', credit: 'Billiard Factory · AI-created imagery',
  },
  'First buying guide live (rugs)': {
    month: 'sep', iso: '2026-09-24', plate: 'ochre',
    art: { kind: 'type', text: 'Rugs.', size: 34 },
    note: 'Four guides that answer the shopper’s question before the sale.',
  },
  'Lighting, pool table and art guides': {
    month: 'oct', iso: '2026-10-05', plate: 'teal',
    art: { kind: 'image', src: '/images/bf-guide-eye-level-800.webp', srcSet: '/images/bf-guide-eye-level-800.webp 800w, /images/bf-guide-eye-level-1440.webp 1440w', width: 1440, height: 900, position: '40% 60%', alt: 'Eye Level, the art buying guide: a pool table under two framed photographs, with the guide title and buttons to meet the pieces and shop all artwork' },
    note: 'I designed the series and built three of the four.',
  },
  'Preferred Customer Event, prepared for': {
    month: 'oct', iso: '2026-10-15', plate: 'ink',
    art: { kind: 'image', src: 'preferred-customer-event.png', contain: true, alt: 'Preferred Customer Event campaign artwork with the October 15 ball and sales tax offer' },
    note: 'An in-store event across 12 showrooms, with a six-day social countdown.', credit: 'Campaign artwork prepared for the Oct 15, 2026 event.',
  },
  'Shopify checkout launched': {
    month: 'oct', iso: '2026-10-16', plate: 'paper',
    art: { kind: 'logo', src: '/images/shopify-primary.svg', width: 500, height: 143, alt: 'Shopify' },
    note: 'A rebuilt storefront and a Shopify checkout, launched October 16, 2026.', credit: 'I directed; Brady Stick and the Billiard Factory web team built.',
  },
  'C.L. Bailey Factory Event, prepared for': {
    month: 'oct', iso: '2026-10-16', plate: 'teal',
    art: { kind: 'image', src: '/images/cl-bailey-film-newspaper-800.webp', srcSet: '/images/cl-bailey-film-newspaper-480.webp 480w, /images/cl-bailey-film-newspaper-800.webp 800w, /images/cl-bailey-film-newspaper-1280.webp 1280w', width: 1280, height: 720, position: '45% 50%', alt: 'A hand holds a newspaper open to a full-page C.L. Bailey Factory Event ad: 10% off, October 16–31' },
    note: 'A campaign film, advertising concepts and a landing page for a two-week event.', credit: 'Film still. AI visualization; the ad is not a booked placement.',
  },
  'Campaign source carried through checkout': {
    month: 'nov', iso: '2026-11-09', plate: 'burgundy',
    art: { kind: 'type', text: 'Keep the campaign attached to the purchase.', size: 12.5 },
    note: 'The team carried the first and latest campaign sources into the cart and through to the order.',
  },
  'Holiday Gift Guide in three editions': {
    month: 'nov', iso: '2026-11', plate: 'burgundy',
    art: { kind: 'image', src: 'holiday-gift-guide-card.jpg', position: '50% 50%', alt: 'Two teenagers face off at an air hockey table in a holiday-lit game room while a third watches' },
    note: 'Eight recipient stories, three shoppable editions and a 30-second streaming TV spot.', credit: 'AI-created lifestyle imagery',
  },
  'Tierra launches; all three designs approved': {
    month: 'feb', iso: '2027-02', plate: 'teal',
    art: { kind: 'image', src: 'tierra-cover.png', position: '72% 50%', alt: 'Three Tierra cue butts, Cascabel, Brasa and Cauce, laid on a terracotta surface beside folded linen' },
    note: 'Three cue designs for Billiard Factory’s own line, from the first pattern to factory artwork.', credit: 'Tierra cue line. AI concept render.',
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
