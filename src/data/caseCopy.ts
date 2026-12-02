import { caseCopySuccabone } from './caseCopySuccabone';
import type { CaseFilmProps } from '../components/CaseFilm';
import type { CaseOpenerProps } from '../components/CaseOpener';
import { caseCopyCampaigns } from './caseCopyCampaigns';
import { caseCopySystems } from './caseCopySystems';
import { caseCopyWebsites } from './caseCopyWebsites';

export type CaseCopy = {
  parent?: { label: string; to: string };
  next?: { label: string; to: string };
  headline: string;
  lead: string;
  opener?: CaseOpenerProps;
  storyTitle: string;
  story: string;
  value: string;
  visualLayout?: 'poster';
  visualCredit?: string;
  photoStory?: { caption: string };
  details?: ReadonlyArray<{ eyebrow: string; title: string; body: string }>;
  focus: ReadonlyArray<{ label: string; text: string }>;
  pitch?: { href: string; label: string };
  films?: ReadonlyArray<CaseFilmProps>;
  youtube?: { id: string; title: string; poster: string; posterAlt: string };
  youtubeFilms?: ReadonlyArray<{ id: string; title: string; poster: string; posterAlt: string; caption?: string }>;
  gallery?: ReadonlyArray<{ src: string; alt: string; caption: string; layout?: 'wide' | 'portrait' | 'landscape'; fit?: 'contain' | 'cover' }>;
  galleryNote?: string;
  galleryColumns?: 2 | 3;
  links?: ReadonlyArray<{ label: string; href: string }>;
  pageCapture?: { title: string; caption: string; images: ReadonlyArray<{ src: string; alt: string }> };
};

/** Every compact case has its own editorial angle. Detailed cases remain hand built. */
export const caseCopy: Record<string, CaseCopy> = {
  ...caseCopySuccabone,
  ...caseCopySystems,
  ...caseCopyWebsites,
  ...caseCopyCampaigns,
};
