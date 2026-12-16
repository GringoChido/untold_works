import films from './data/films.json';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { ProjectInquiries } from './components/ProjectInquiries';
import { pageComponent } from './pageLoader';
const About = pageComponent('About');
const Category = pageComponent('Category');
const Websites = pageComponent('Websites');
const WebsiteRebuild = pageComponent('WebsiteRebuild');
const WebsiteLaunch = pageComponent('WebsiteLaunch');
const WebsiteTeam = pageComponent('WebsiteTeam');
const Systems = pageComponent('Systems');
const Musicians = pageComponent('Musicians');
const Concept = pageComponent('Concept');
const Home = pageComponent('Home');
const Work = pageComponent('Work');
const MarketingIntelligence = pageComponent('MarketingIntelligence');
const Contact = pageComponent('Contact');
const Resume = pageComponent('Resume');
const Privacy = pageComponent('Privacy');
const NotFound = pageComponent('NotFound');
const ArtistSites = pageComponent('ArtistSites');
const EngineRoom = pageComponent('EngineRoom');
const GlasperBlueNote = pageComponent('GlasperBlueNote');
const LalahHathaway = pageComponent('LalahHathaway');
const LandingPages = pageComponent('LandingPages');
const BlackRadioExperience = pageComponent('BlackRadioExperience');
const Noxguard = pageComponent('Noxguard');
const ProjectDetail = pageComponent('ProjectDetail');
const BilliardFactoryEngagement = pageComponent('BilliardFactoryEngagement');
const Savor = pageComponent('Savor');
const HolidayGiftGuide = pageComponent('HolidayGiftGuide');
const Succabone = pageComponent('Succabone');
const FilmPage = pageComponent('FilmPage');
const PhotoStudio = pageComponent('PhotoStudio');
const PhotoStudioCommercial = pageComponent('PhotoStudioCommercial');
const PhotoStudioCatalog = pageComponent('PhotoStudioCatalog');
const PhotoStudioEveryMonth = pageComponent('PhotoStudioEveryMonth');
const PaperBoy = pageComponent('PaperBoy');
const BuyingGuides = pageComponent('BuyingGuides');

/** Retired routes, each to the place its content now lives (mirrored as 301s in scripts/legacy-redirects.txt). */
const retired: [string, string][] = [
  ['/work/kibok-coffee', '/websites'],
  ['/work/casa-schuck', '/websites'],
  ['/work/casa-schuck-ops-dashboard', '/systems'],
  ['/work/regal-billiards', '/websites'],
  ['/work/lexington-billiards-and-spas', '/websites'],
  ['/work/voztre', '/websites'],
  ['/work/village-tenders', '/websites'],
  ['/work/messes-happen', '/studio'],
  ['/story', '/studio'],
  ['/first-six-months', '/work/billiard-factory-and-c-l-bailey#first-six-months'],
  ['/work/elena-pinderhughes', '/work/artist-sites#elena-pinderhughes'],
  ['/work/derrick-hodge', '/work/artist-sites#derrick-hodge'],
  ['/work/qmillion', '/work/artist-sites#qmillion'],
  ['/work/second-son-productions', '/work/artist-sites#second-son-productions'],
  ['/marketing-intelligence', '/data-studio'],
  ['/work-together', '/contact'],
  ['/for-your-business', '/'],
  ['/consulting', '/contact'],
  ['/brand-and-product', '/concept'],
  ['/platforms', '/systems'],
  ['/experience', '/websites'],
  ['/campaigns', '/campaign'],
  ['/photography-and-video', '/studio'],
  ['/art-of-prompting', '/studio/catalog#anatomy'],
  ['/how-we-help', '/contact'],
  ['/website-design-rebuilds', '/contact'],
  ['/site-map', '/work'],
  ['/work/other-projects', '/work'],
  ['/work/robert-glasper-album-releases', '/work/robert-glasper-blue-note#releases'],
  ['/work/art-science-and-r-r-now-release-films', '/work/robert-glasper-blue-note#release-films'],
  ['/work/robtober', '/work/robert-glasper-blue-note#robtober'],
  ['/work/blue-note-los-angeles', '/work/robert-glasper-blue-note#blue-note-los-angeles'],
  ['/work/color-of-noize', '/work/robert-glasper-blue-note#color-of-noize'],
  ['/work/savor-chef-series', '/work/savor#chef-series'],
];

const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  const firstPath = useRef(pathname);
  useLayoutEffect(() => {
    // Lets the stylesheet animate pages reached by navigation, never the first paint.
    if (pathname !== firstPath.current) document.documentElement.dataset.nav = 'client';
  }, [pathname]);
  useLayoutEffect(() => {
    // Keep the browser's saved scroll position from overriding deep links on refresh.
    window.history.scrollRestoration = 'manual';
    if (hash) {
      let cancelled = false;
      const scrollToTarget = () => {
        if (cancelled) return false;
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        target?.scrollIntoView({ block: 'start' });
        return Boolean(target);
      };
      // A page chunk may arrive after navigation. Wait for its target to appear
      // instead of losing deep links on a slow connection.
      const observer = new MutationObserver(() => { if (scrollToTarget()) observer.disconnect(); });
      if (!scrollToTarget()) observer.observe(document.getElementById('root')!, { childList: true, subtree: true });
      const frame = window.requestAnimationFrame(scrollToTarget);
      const settle = window.setTimeout(scrollToTarget, 300);
      const stop = () => { cancelled = true; observer.disconnect(); };
      window.addEventListener('wheel', stop, { once: true, passive: true });
      window.addEventListener('touchstart', stop, { once: true, passive: true });
      window.addEventListener('keydown', stop, { once: true });
      return () => {
        cancelled = true;
        observer.disconnect();
        window.cancelAnimationFrame(frame);
        window.clearTimeout(settle);
        window.removeEventListener('wheel', stop);
        window.removeEventListener('touchstart', stop);
        window.removeEventListener('keydown', stop);
      };
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const RouteAnnouncer = () => {
  const { pathname } = useLocation();
  const [message, setMessage] = useState('');
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const timer = window.setTimeout(() => setMessage(document.title), 400);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  return <p className="sr-only" aria-live="polite">{message}</p>;
};

export const App = () => (
  <BrowserRouter>
    <ProjectInquiries>
      <ScrollManager />
      <RouteAnnouncer />
      <a
        href="#main"
        className="lbl sr-only bg-ink text-vermilion focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/concept" element={<Concept />} />
        {films.map((film) => <Route key={film.id} path={film.watchPath} element={<FilmPage key={film.id} slug={film.id} />} />)}
        <Route path="/studio" element={<PhotoStudio />} />
        <Route path="/studio/commercial" element={<PhotoStudioCommercial />} />
        <Route path="/studio/catalog" element={<PhotoStudioCatalog />} />
        <Route path="/studio/every-month" element={<PhotoStudioEveryMonth />} />
        <Route path="/websites" element={<Websites />} />
        <Route path="/websites/rebuild" element={<WebsiteRebuild />} />
        <Route path="/websites/launch" element={<WebsiteLaunch />} />
        <Route path="/websites/musicians" element={<Musicians />} />
        <Route path="/websites/your-team" element={<WebsiteTeam />} />
        <Route path="/campaign" element={<Category slug="campaign" />} />
        <Route path="/systems" element={<Systems />} />
        <Route path="/data-studio" element={<MarketingIntelligence />} />
        <Route path="/work/landing-pages" element={<LandingPages />} />
        <Route path="/work/black-radio-experience" element={<BlackRadioExperience />} />
        <Route path="/work/engine-room" element={<EngineRoom />} />
        <Route path="/work/noxguard" element={<Noxguard />} />
        <Route path="/work/billiard-factory-and-c-l-bailey" element={<BilliardFactoryEngagement />} />
        <Route path="/work/robert-glasper-blue-note" element={<GlasperBlueNote />} />
        <Route path="/work/savor" element={<Savor />} />
        <Route path="/work/lalah-hathaway" element={<LalahHathaway />} />
        <Route path="/work/artist-sites" element={<ArtistSites />} />
        <Route path="/work/holiday-gift-guide" element={<HolidayGiftGuide />} />
        <Route path="/work/succabone-supper-club" element={<Succabone />} />
        <Route path="/work/paperboy" element={<PaperBoy />} />
        <Route path="/work/buying-guides" element={<BuyingGuides />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/about" element={<About />} />
        {retired.map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ProjectInquiries>
  </BrowserRouter>
);
