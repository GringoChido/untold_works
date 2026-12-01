import raw from './projects.json';
import type { CardColor, Project, Stop, StopSlug } from './types';

export type { CardArt, CardColor, Chapter, Fact, Plate, Project, Stop, StopSlug, Visual } from './types';

/** projects.json is the source of truth: six stops, each project filed once under its home stop. */
export const stops = raw as unknown as Stop[];

export const stopBySlug = (slug: string): Stop => {
  const found = stops.find((stop) => stop.slug === slug);
  if (!found) throw new Error(`Unknown stop: ${slug}`);
  return found;
};

export const stopPath = (slug: StopSlug) => '/' + slug;

export const stopNeighbours = (stop: Stop) => {
  const index = stops.indexOf(stop);
  return { previous: stops[index - 1], next: stops[index + 1] };
};

export type ProjectEntry = { stop: Stop; project: Project };

/** Every project in chain order, with its home stop. */
export const projectEntries: ProjectEntry[] = stops.flatMap((stop) => stop.projects.map((project) => ({ stop, project })));

export const entryFor = (route: string) => projectEntries.find(({ project }) => project.projectPage === route);

export const leads = (stop: Stop) => stop.projects.filter((project) => project.tier === 'lead');
export const records = (stop: Stop) => stop.projects.filter((project) => project.tier === 'record');

/** The next lead project in chain order after any page, for "next case" links. */
export const nextLead = (route: string): ProjectEntry => {
  const index = projectEntries.findIndex(({ project }) => project.projectPage === route);
  for (let step = 1; step <= projectEntries.length; step += 1) {
    const entry = projectEntries[(Math.max(index, 0) + step) % projectEntries.length];
    if (entry.project.tier === 'lead' && entry.project.projectPage !== route) return entry;
  }
  return projectEntries[0];
};

/** Keep project artwork legible on paper or ink. */
export const cardClasses: Record<CardColor, string> = {
  sage: 'bg-cream text-ink',
  ochre: 'bg-cream text-ink',
  teal: 'bg-ink text-cream',
  burgundy: 'bg-ink text-cream',
  ink: 'bg-ink text-cream',
};

const projectPages: Record<string, string> = {
  'LandingPages.dc.html': '/work/landing-pages',
  'GlasperBlueNote.dc.html': '/work/robert-glasper-blue-note',
  'Project.dc.html': '/work/elena-pinderhughes',
  'LalahHathaway.dc.html': '/work/lalah-hathaway',
  'Noxguard.dc.html': '/work/noxguard',
};

export const isExternal = (href: string): boolean => /^https?:\/\//.test(href);

/** Internal fact-row hrefs point at design files; map them to routes. */
export const factHref = (href: string): string => (isExternal(href) ? href : (projectPages[href] ?? href));

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
