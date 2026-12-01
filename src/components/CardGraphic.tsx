import type { ReactNode } from 'react';
import type { CardGraphicName } from '../data/types';

/**
 * Card art drawn from each project's real structure, in the card plate's colours. 400 × 300 like the 4:3 frame;
 * a 16:9 frame centres it on the plate. The card's alt text describes the drawing, so the SVG itself is hidden.
 */
const ORANGE = '#c96e48';
const PAPER = '#f2ebdd';
const INK = '#1f1f1b';
const OCHRE = '#d8b47f';
const rule = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, vectorEffect: 'non-scaling-stroke' } as const;

type LabelProps = { x: number; y: number; size: number; anchor?: 'start' | 'middle' | 'end'; fill?: string; halo?: boolean; children: ReactNode };
const Label = ({ x, y, size, anchor = 'start', fill = 'currentColor', halo = false, children }: LabelProps) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} style={{ fill }} className={halo ? 'pc-gtype pc-gtype--halo' : 'pc-gtype'}>{children}</text>
);

/** Engine Room's calendar, September 14 to November 30, 2026: one row per campaign. */
const EngineRoom = () => {
  const k = 344 / 78;
  const at = (day: number) => 28 + day * k;
  const campaigns = [
    { name: 'Home Field', start: 0, days: 29 },
    { name: 'Preferred Customer Event', start: 31, days: 1 },
    { name: 'C.L. Bailey Factory Event', start: 32, days: 16 },
    { name: 'Veterans Day', start: 58, days: 1 },
    { name: 'Black Friday', start: 74, days: 4 },
  ];
  return <>
    <path {...rule} d={`M28 56 H372 M${at(17)} 56 V272 M${at(48)} 56 V272`} />
    <Label x={28} y={46} size={19}>Sep</Label>
    <Label x={at(17) + 7} y={46} size={19}>Oct</Label>
    <Label x={at(48) + 7} y={46} size={19}>Nov</Label>
    {campaigns.map(({ name, start, days }, index) => {
      const top = 62 + index * 42;
      const width = Math.max(days * k, 8);
      const late = start > 48;
      return <g key={name}>
        <Label x={late ? at(start) + width : at(start)} y={top + 19} size={19} anchor={late ? 'end' : 'start'} halo>{name}</Label>
        <rect x={at(start)} y={top + 25} width={width} height={12} fill={index === 0 ? ORANGE : 'currentColor'} />
      </g>;
    })}
  </>;
};

/** A post and a story every day: past days published, today in orange, the days ahead scheduled. */
const ContentFactory = () => <>
  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
    const x = 28 + index * 50.67;
    const fill = index < 3 ? 'currentColor' : index === 3 ? ORANGE : undefined;
    return <g key={day}>
      <Label x={x} y={82} size={18}>{day}</Label>
      {fill ? <rect x={x} y={96} width={44} height={44} fill={fill} /> : <rect {...rule} x={x + 1} y={97} width={42} height={42} />}
      {fill ? <rect x={x} y={154} width={44} height={78} fill={fill} /> : <rect {...rule} x={x + 1} y={155} width={42} height={76} />}
    </g>;
  })}
</>;

/** Campaign, site, follow-up and sale in one line, and the way back to the next brief. */
const DataStudio = () => {
  const nodes = [['Campaign', 72], ['Site', 164], ['Follow-up', 256], ['Sale', 348]] as const;
  return <>
    <path {...rule} d="M72 130 H348" />
    {nodes.map(([name, x]) => <g key={name}>
      <Label x={x} y={98} size={23} anchor="middle">{name}</Label>
      <circle cx={x} cy={130} r={15} fill="currentColor" />
    </g>)}
    <path d="M348 145 V206 H72 V158" fill="none" stroke={ORANGE} strokeWidth={3} vectorEffect="non-scaling-stroke" />
    <path d="M72 147 L65 160 H79 Z" fill={ORANGE} />
    <Label x={210} y={240} size={21} anchor="middle">Next brief</Label>
  </>;
};

/** An inquiry form, the CRM record it creates and the sales owner it is assigned to. */
const OmiLeadIntake = () => <>
  <rect {...rule} x={29} y={73} width={82} height={134} />
  {[88, 112, 136].map((y) => <rect key={y} {...rule} x={41} y={y} width={58} height={14} />)}
  <rect x={40} y={170} width={40} height={18} fill="currentColor" />
  <path {...rule} d="M118 140 H140" />
  <path d="M148 140 L139 134 V146 Z" fill="currentColor" />
  <rect {...rule} x={155} y={73} width={110} height={134} />
  <rect x={154} y={72} width={112} height={26} fill="currentColor" />
  <path {...rule} d="M155 126 H265 M155 154 H265 M155 182 H265" />
  <path {...rule} d="M272 140 H294" />
  <path d="M302 140 L293 134 V146 Z" fill="currentColor" />
  <circle cx={338} cy={140} r={32} fill={ORANGE} />
  <Label x={70} y={244} size={21} anchor="middle">Form</Label>
  <Label x={210} y={244} size={21} anchor="middle">Record</Label>
  <Label x={338} y={244} size={21} anchor="middle">Owner</Label>
</>;

/** The eight campaign pages shown in full on the case page, hung side by side at their real lengths. Home Field in orange. */
const LandingPages = () => {
  const lengths = [6.01, 6.53, 2.71, 4.64, 5.73, 5.68, 3.27, 6.07];
  const width = 34.25;
  return <>
    {lengths.map((ratio, index) => {
      const x = 28 + index * (width + 10);
      const height = ratio * width;
      const sections = Array.from({ length: Math.floor((height - 30) / 24) }, (_, n) => 52 + n * 24);
      return <g key={index}>
        <rect x={x} y={28} width={width} height={height} fill={index === 5 ? ORANGE : PAPER} />
        <rect x={x} y={28} width={width} height={21} fill={INK} />
        <path {...rule} stroke={INK} d={sections.map((y) => `M${x + 6} ${y + 12} H${x + width - 6}`).join(' ')} />
        <rect {...rule} stroke={INK} x={x} y={28} width={width} height={height} />
      </g>;
    })}
  </>;
};

/** The Labor Day offer and its savings ladder: five tiers up to $1,000. */
const LaborDaySale = () => <>
  <Label x={28} y={56} size={24}>Up to</Label>
  <Label x={26} y={136} size={84}>$1,000 off</Label>
  <path d="M28 272 V252 H96.8 V232 H165.6 V212 H234.4 V192 H303.2 V272 Z" fill="currentColor" />
  <rect x={303.2} y={172} width={68.8} height={100} fill={ORANGE} />
</>;

/** The countdown to October 15: six days out, then the day itself. */
const PreferredCustomerEvent = () => <>
  <Label x={28} y={50} size={23}>October</Label>
  {[9, 10, 11, 12, 13, 14].map((day, index) => <g key={day}>
    <rect {...rule} x={29 + index * 36} y={69} width={28} height={202} />
    <Label x={43 + index * 36} y={96} size={20} anchor="middle">{day}</Label>
  </g>)}
  <rect x={250} y={68} width={122} height={204} fill={ORANGE} />
  <Label x={260} y={96} size={21} fill={INK}>Today</Label>
  <Label x={257} y={262} size={130} fill={INK}>15</Label>
</>;

/** August 2026, with the campaign window, August 5–15. */
const SeasonOpener = () => {
  const cell = 344 / 7;
  const place = (day: number) => ({ x: 28 + ((day + 5) % 7) * cell, y: 62 + Math.floor((day + 5) / 7) * 35 });
  return <>
    <Label x={28} y={50} size={23}>August</Label>
    <rect x={place(5).x} y={97} width={372 - place(5).x} height={35} fill={ORANGE} />
    <rect x={28} y={132} width={344} height={35} fill={ORANGE} />
    <path {...rule} d={[0, 1, 2, 3, 4, 5].map((row) => `M28 ${62 + row * 35} H372`).join(' ')} />
    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => <Label key={day} x={place(day).x + 7} y={place(day).y + 23} size={17}>{day}</Label>)}
  </>;
};

/** The C.L. Bailey brand standard: eleven modules, the identity first. */
const BrandBible = () => {
  const slots = [[2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]];
  return <>
    <rect x={28} y={28} width={168} height={76} fill={ORANGE} />
    <Label x={39} y={57} size={24} fill={INK}>01</Label>
    {slots.map(([column, row], index) => <g key={index}>
      <rect {...rule} x={29 + column * 88} y={29 + row * 84} width={78} height={74} />
      <Label x={39 + column * 88} y={57 + row * 84} size={24}>{String(index + 2).padStart(2, '0')}</Label>
    </g>)}
  </>;
};

/** Billiard Factory's line from the hub, over four colours from its palette. */
const BrandHub = () => <>
  <Label x={26} y={92} size={80}>America’s</Label>
  <Label x={26} y={161} size={80}>game room.</Label>
  {['#1c6044', '#caa14b', '#faf6f1', INK].map((colour, index) => <rect key={colour} x={28 + index * 88} y={200} width={80} height={72} fill={colour} />)}
  <rect {...rule} x={205} y={201} width={78} height={70} />
</>;

/** A trade client's room plan: an 8-foot pool table on a rug with cue clearance, and a shuffleboard on the far wall. */
const GameRoomFurniturePartners = () => {
  const s = 344 / 288;
  const [x0, y0, length, width] = [28 + 58 * s, 162 - 22 * s, 88 * s, 44 * s];
  const rail = 6 * s;
  const pockets = [[x0, y0], [x0 + length / 2, y0 - 1.5], [x0 + length, y0], [x0, y0 + width], [x0 + length / 2, y0 + width + 1.5], [x0 + length, y0 + width]];
  const long = [1, 2, 3, 5, 6, 7].map((n) => x0 + (length * n) / 8);
  const short = [1, 2, 3].map((n) => y0 + (width * n) / 4);
  return <>
    <path {...rule} d="M28 36 H372 M28 30 V52 M372 30 V52 M22 42 L34 30 M366 42 L378 30" />
    <rect {...rule} x={28} y={52} width={344} height={220} />
    <rect {...rule} x={x0 + length / 2 - 72 * s} y={162 - 54 * s} width={144 * s} height={108 * s} fill={OCHRE} />
    <rect x={x0 - rail} y={y0 - rail} width={length + 2 * rail} height={width + 2 * rail} fill="currentColor" />
    <rect x={x0} y={y0} width={length} height={width} fill={ORANGE} />
    {pockets.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={3.4} fill="currentColor" />)}
    {long.map((x) => <g key={x}><circle cx={x} cy={y0 - rail / 2} r={1.3} fill={PAPER} /><circle cx={x} cy={y0 + width + rail / 2} r={1.3} fill={PAPER} /></g>)}
    {short.map((y) => <g key={y}><circle cx={x0 - rail / 2} cy={y} r={1.3} fill={PAPER} /><circle cx={x0 + length + rail / 2} cy={y} r={1.3} fill={PAPER} /></g>)}
    <rect {...rule} x={336} y={76} width={24} height={172} fill={OCHRE} />
    <path {...rule} d={[6, 12, 132, 138].map((n) => `M336 ${76 + n * s} H360`).join(' ')} />
  </>;
};

/** One wall, measured: the rug, the pool table, the light above it and art at eye level, the four guides' subjects. */
const BuyingGuides = () => <>
  <path {...rule} d="M28 32 H372 M28 248 H372" />
  <rect x={40} y={238} width={224} height={10} fill={ORANGE} />
  <path {...rule} d="M152 32 V110" />
  <path d="M136 110 H168 L180 134 H124 Z" fill="currentColor" />
  <rect x={52} y={178} width={200} height={10} fill="currentColor" />
  <rect {...rule} x={62} y={188} width={180} height={17} />
  {[52, 146, 240].map((x) => <rect key={x} x={x} y={186} width={12} height={20} rx={4} fill="currentColor" />)}
  <rect x={68} y={205} width={18} height={33} fill="currentColor" />
  <rect x={218} y={205} width={18} height={33} fill="currentColor" />
  <rect x={284} y={106} width={72} height={56} fill="currentColor" />
  <rect x={290} y={112} width={60} height={44} fill={PAPER} />
  <rect x={297} y={119} width={46} height={30} fill="#2a5c5f" />
  <path {...rule} d="M196 134 V178 M180 134 H203 M190 140 L202 128 M190 184 L202 172" />
  <path {...rule} d="M366 134 V248 M356 134 H373 M360 140 L372 128 M360 254 L372 242" />
  <path {...rule} d="M40 262 H264 M34 268 L46 256 M258 268 L270 256" />
</>;

/** The Casa Schuck demo's room board for the day: occupied rooms filled, rooms without guests outlined, today's arrival in orange. */
const CasaSchuckOpsDashboard = () => {
  const rooms = [
    ['El Royal Suite', 'in'], ['La Biblioteca', 'in'], ['The Artisan|Loft', 'arriving'],
    ['Garden Suite', 'open'], ['La Terraza', 'in'], ['Colonial Room', 'in'],
    ['Courtyard|Room', 'open'], ['Rooftop Suite', 'in'], ['La Casita', 'open'],
  ];
  return <>
    {rooms.map(([name, state], index) => {
      const x = 28 + (index % 3) * 117.33;
      const y = 28 + Math.floor(index / 3) * 84;
      const text = state === 'in' ? 'var(--plate)' : INK;
      return <g key={name}>
        {state === 'open' ? <rect {...rule} x={x + 1} y={y + 1} width={107.33} height={74} /> : <rect x={x} y={y} width={109.33} height={76} fill={state === 'in' ? 'currentColor' : ORANGE} />}
        {name.split('|').map((line, row) => <Label key={line} x={x + 10} y={y + 26 + row * 18} size={17} fill={state === 'open' ? 'currentColor' : text}>{line}</Label>)}
      </g>;
    })}
  </>;
};

const drawings: Record<CardGraphicName, () => ReactNode> = {
  'brand-bible': BrandBible,
  'brand-hub': BrandHub,
  'buying-guides': BuyingGuides,
  'game-room-furniture-partners': GameRoomFurniturePartners,
  'preferred-customer-event': PreferredCustomerEvent,
  'season-opener': SeasonOpener,
  'labor-day-sale': LaborDaySale,
  'landing-pages': LandingPages,
  'engine-room': EngineRoom,
  'content-factory': ContentFactory,
  'omi-lead-intake': OmiLeadIntake,
  'casa-schuck-ops-dashboard': CasaSchuckOpsDashboard,
  'data-studio': DataStudio,
};

export const CardGraphic = ({ name }: { name: CardGraphicName }) => {
  const Drawing = drawings[name];
  return (
    <svg className="pc-graphic" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" overflow={name === 'content-factory' ? 'visible' : 'hidden'} aria-hidden="true" focusable="false">
      <Drawing />
    </svg>
  );
};
