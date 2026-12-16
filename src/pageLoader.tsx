import films from './data/films.json';
import { useEffect, useState, type ComponentType } from 'react';

// Load the first route before hydration, so its saved HTML stays intact. Later
// navigation loads only the requested page without downloading the whole portfolio.
const loaders = {
  FilmPage: () => import('./pages/FilmPage').then((m) => m.FilmPage),
  PhotoStudio: () => import('./pages/PhotoStudio').then((m) => m.PhotoStudio),
  PhotoStudioCommercial: () => import('./pages/PhotoStudioPages').then((m) => m.PhotoStudioCommercial),
  PhotoStudioCatalog: () => import('./pages/PhotoStudioPages').then((m) => m.PhotoStudioCatalog),
  PhotoStudioEveryMonth: () => import('./pages/PhotoStudioPages').then((m) => m.PhotoStudioEveryMonth),
  HolidayGiftGuide: () => import('./pages/work/HolidayGiftGuide').then((m) => m.HolidayGiftGuide),
  Work: () => import('./pages/Work').then((m) => m.Work),
  MarketingIntelligence: () => import('./pages/MarketingIntelligence').then((m) => m.MarketingIntelligence),
  Home: () => import('./pages/Home').then((m) => m.Home),
  About: () => import('./pages/About').then((m) => m.About),
  Category: () => import('./pages/Category').then((m) => m.Category),
  Websites: () => import('./pages/Websites').then((m) => m.Websites),
  WebsiteRebuild: () => import('./pages/WebsitePages').then((m) => m.WebsiteRebuild),
  WebsiteLaunch: () => import('./pages/WebsitePages').then((m) => m.WebsiteLaunch),
  WebsiteTeam: () => import('./pages/WebsitePages').then((m) => m.WebsiteTeam),
  Systems: () => import('./pages/Systems').then((m) => m.Systems),
  Musicians: () => import('./pages/Musicians').then((m) => m.Musicians),
  Concept: () => import('./pages/Concept').then((m) => m.Concept),
  Contact: () => import('./pages/Contact').then((m) => m.Contact),
  Privacy: () => import('./pages/Privacy').then((m) => m.Privacy),
  Resume: () => import('./pages/Resume').then((m) => m.Resume),
  NotFound: () => import('./pages/NotFound').then((m) => m.NotFound),
  ArtistSites: () => import('./pages/work/ArtistSites').then((m) => m.ArtistSites),
  EngineRoom: () => import('./pages/work/EngineRoom').then((m) => m.EngineRoom),
  GlasperBlueNote: () => import('./pages/work/GlasperBlueNote').then((m) => m.GlasperBlueNote),
  LalahHathaway: () => import('./pages/work/LalahHathaway').then((m) => m.LalahHathaway),
  LandingPages: () => import('./pages/work/LandingPages').then((m) => m.LandingPages),
  BlackRadioExperience: () => import('./pages/work/BlackRadioExperience').then((m) => m.BlackRadioExperience),
  Noxguard: () => import('./pages/work/Noxguard').then((m) => m.Noxguard),
  ProjectDetail: () => import('./pages/work/ProjectDetail').then((m) => m.ProjectDetail),
  BilliardFactoryEngagement: () => import('./pages/work/BilliardFactoryEngagement').then((m) => m.BilliardFactoryEngagement),
  Savor: () => import('./pages/work/Savor').then((m) => m.Savor),
  Succabone: () => import('./pages/work/Succabone').then((m) => m.Succabone),
  PaperBoy: () => import('./pages/work/PaperBoy').then((m) => m.PaperBoy),
  BuyingGuides: () => import('./pages/work/BuyingGuides').then((m) => m.BuyingGuides),
};
type PageName = keyof typeof loaders;
type PageProps = { slug?: string };
const loaded = new Map<PageName, ComponentType<PageProps>>();
const pending = new Map<PageName, Promise<void>>();

export const loadPage = (name: PageName) => {
  if (!pending.has(name)) {
    pending.set(name, loaders[name]().then((component) => { loaded.set(name, component as ComponentType<PageProps>); }).catch((error) => { pending.delete(name); throw error; }));
  }
  return pending.get(name)!;
};

const routePages: Record<string, PageName> = {
  ...Object.fromEntries(films.map((film) => [film.watchPath, 'FilmPage' as const])),
  '/': 'Home', '/work': 'Work', '/about': 'About', '/contact': 'Contact', '/resume': 'Resume', '/privacy': 'Privacy',
  '/concept': 'Concept', '/studio': 'PhotoStudio', '/websites': 'Websites', '/campaign': 'Category', '/systems': 'Systems', '/data-studio': 'MarketingIntelligence',
  '/websites/rebuild': 'WebsiteRebuild', '/websites/launch': 'WebsiteLaunch',
  '/websites/musicians': 'Musicians', '/websites/your-team': 'WebsiteTeam',
  '/studio/commercial': 'PhotoStudioCommercial', '/studio/catalog': 'PhotoStudioCatalog', '/studio/every-month': 'PhotoStudioEveryMonth',
  '/work/holiday-gift-guide': 'HolidayGiftGuide', '/work/artist-sites': 'ArtistSites', '/work/engine-room': 'EngineRoom',
  '/work/robert-glasper-blue-note': 'GlasperBlueNote', '/work/lalah-hathaway': 'LalahHathaway',
  '/work/landing-pages': 'LandingPages', '/work/black-radio-experience': 'BlackRadioExperience', '/work/noxguard': 'Noxguard',
  '/work/billiard-factory-and-c-l-bailey': 'BilliardFactoryEngagement', '/work/savor': 'Savor',
  '/work/succabone-supper-club': 'Succabone', '/work/paperboy': 'PaperBoy', '/work/buying-guides': 'BuyingGuides',
};
export const preloadRoute = (path: string) => loadPage(routePages[path] ?? (path.startsWith('/work/') ? 'ProjectDetail' : 'NotFound'));

export const pageComponent = (name: PageName) => function LoadedPage(props: PageProps) {
  const [, render] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    void loadPage(name).then(() => { if (active) render((value) => value + 1); }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);
  const Page = loaded.get(name);
  if (Page) return <Page {...props} />;
  return <main id="main" className="p-10" aria-live="polite">{failed ? <><p>The page could not load.</p><a href={window.location.href}>Reload this page</a></> : <p>Loading page…</p>}</main>;
};
