export type CardColor = 'sage' | 'ochre' | 'teal' | 'burgundy' | 'ink';

export type Fact = { label: string; value: string; href?: string };

export type Visual =
  | { type: 'image'; src: string; alt: string; tag: string | null; fit: 'cover' | 'contain' }
  | { type: 'type'; big: string; small: string; tag: string | null }
  | { type: 'flow'; nodes: string[]; tag: string | null }
  | { type: 'engine-room-diagram'; nodes: string[]; tag: string | null }
  | { type: 'skyline'; images: string[]; tag: string | null }
  | { type: 'vinyl'; discs: string[]; tag: string | null };

export type StopSlug = 'concept' | 'story' | 'experience' | 'campaign' | 'systems' | 'data-studio';

export type Plate = 'orange' | 'ember' | 'burgundy' | 'ochre' | 'sage' | 'teal' | 'ink';

/** A card is a small poster: a crop of the work itself, the name set on a colour plate, or a platform logo on a plate. */
export type CardArt = {
  kind: 'image' | 'poster' | 'logo';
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
  aiLine: string;
  /** How I lead the work at this stop, in one line. */
  lead: string;
  /** The Holiday Gift Guide caption for this stop, on the orange through-line. */
  thread: string;
  projects: Project[];
};
