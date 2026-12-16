export type CardColor = 'sage' | 'ochre' | 'teal' | 'burgundy' | 'ink';

export type Fact = { label: string; value: string; href?: string };

export type Visual =
  | { type: 'image'; src: string; alt: string; tag: string | null; fit: 'cover' | 'contain' }
  | { type: 'type'; big: string; small: string; tag: string | null }
  | { type: 'flow'; nodes: string[]; tag: string | null }
  | { type: 'engine-room-diagram'; nodes: string[]; tag: string | null }
  | { type: 'skyline'; images: string[]; tag: string | null }
  | { type: 'vinyl'; discs: string[]; tag: string | null };

export type StopSlug = 'concept' | 'studio' | 'websites' | 'campaign' | 'systems' | 'data-studio';

export type Plate = 'orange' | 'ember' | 'burgundy' | 'ochre' | 'sage' | 'teal' | 'ink';

/** Card art drawn in code from the project's own structure (src/components/CardGraphic.tsx). */
export type CardGraphicName =
  | 'brand-bible' | 'brand-hub' | 'buying-guides' | 'game-room-furniture-partners' | 'preferred-customer-event'
  | 'season-opener' | 'labor-day-sale' | 'landing-pages' | 'engine-room' | 'content-factory' | 'omi-lead-intake'
  | 'data-studio';

/** A card is a small poster: a crop of the work itself, a drawing of the project's structure, the name set on a colour plate, or a platform logo on a plate. */
export type CardArt = {
  kind: 'image' | 'poster' | 'logo' | 'graphic';
  graphic?: CardGraphicName;
  src: string | null;
  alt: string;
  plate: Plate;
  position?: string;
  orientation?: 'portrait' | 'landscape';
  credit?: string;
};

export type Chapter = { id: string; name: string };

export type Project = {
  name: string;
  projectPage: string;
  tier: 'lead' | 'record';
  stops: StopSlug[];
  ai: string | null;
  client: string;
  year: string | null;
  line: string;
  card: CardArt;
  facts: Fact[];
  color?: CardColor;
  visual?: Visual;
  chapters?: Chapter[];
};

export type Stop = {
  slug: StopSlug;
  index: string;
  name: string;
  line: string;
  /** Optional homepage and service introductions when the Work index line differs. */
  homeLine?: string;
  pageLine?: string;
  aiLine?: string;
  /** How I lead the work at this stop, in one line. */
  lead: string;
  /** The Holiday Gift Guide caption for this stop, on the orange through-line. */
  thread: string;
  /** What a visitor comes for at this stop, each linked to the work that proves it. */
  help: { label: string; to: string }[];
  projects: Project[];
};
