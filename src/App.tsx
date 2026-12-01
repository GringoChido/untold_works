import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { ProjectInquiries } from './components/ProjectInquiries';
import { pageComponent } from './pageLoader';
const About = pageComponent('About');
const Category = pageComponent('Category');
const Home = pageComponent('Home');
const HowWeHelp = pageComponent('HowWeHelp');
const WebsiteDesign = pageComponent('WebsiteDesign');
const Work = pageComponent('Work');
const SiteMap = pageComponent('SiteMap');
const MarketingIntelligence = pageComponent('MarketingIntelligence');
const ArtOfPrompting = pageComponent('ArtOfPrompting');
const Contact = pageComponent('Contact');
const Resume = pageComponent('Resume');
const NotFound = pageComponent('NotFound');
const ElenaPinderhughes = pageComponent('ElenaPinderhughes');
const EngineRoom = pageComponent('EngineRoom');
const GlasperBlueNote = pageComponent('GlasperBlueNote');
const LalahHathaway = pageComponent('LalahHathaway');
const LandingPages = pageComponent('LandingPages');
const Noxguard = pageComponent('Noxguard');
const OtherProjects = pageComponent('OtherProjects');
const ProjectDetail = pageComponent('ProjectDetail');
const BilliardFactoryEngagement = pageComponent('BilliardFactoryEngagement');
const Savor = pageComponent('Savor');
const HolidayGiftGuide = pageComponent('HolidayGiftGuide');
const Succabone = pageComponent('Succabone');
const PhotoVideo = pageComponent('PhotoVideo');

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
        <Route path="/website-design-rebuilds" element={<WebsiteDesign />} />
        <Route path="/how-we-help" element={<HowWeHelp />} />
        <Route path="/work" element={<Work />} />
        <Route path="/site-map" element={<SiteMap />} />
        <Route path="/marketing-intelligence" element={<Navigate to="/data-studio" replace />} />
        <Route path="/data-studio" element={<MarketingIntelligence />} />
        <Route path="/brand-and-product" element={<Category slug="brand-and-product" />} />
        <Route path="/platforms" element={<Category slug="platforms" />} />
        <Route path="/websites" element={<Category slug="websites" />} />
        <Route path="/campaigns" element={<Category slug="campaigns" />} />
        <Route path="/work/landing-pages" element={<LandingPages />} />
        <Route path="/work/engine-room" element={<EngineRoom />} />
        <Route path="/work/noxguard" element={<Noxguard />} />
        <Route path="/work/billiard-factory-and-c-l-bailey" element={<BilliardFactoryEngagement />} />
        <Route path="/work/robert-glasper-blue-note" element={<GlasperBlueNote />} />
        <Route path="/work/other-projects" element={<OtherProjects />} />
        <Route path="/work/savor" element={<Savor />} />
        <Route path="/work/lalah-hathaway" element={<LalahHathaway />} />
        <Route path="/work/elena-pinderhughes" element={<ElenaPinderhughes />} />
        <Route path="/work/holiday-gift-guide" element={<HolidayGiftGuide />} />
        <Route path="/work/succabone-supper-club" element={<Succabone />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="/art-of-prompting" element={<ArtOfPrompting />} />
        <Route path="/photography-and-video" element={<PhotoVideo />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/work-together" element={<Navigate to="/contact" replace />} />
        <Route path="/for-your-business" element={<Navigate to="/" replace />} />
        <Route path="/consulting" element={<Navigate to="/contact" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ProjectInquiries>
  </BrowserRouter>
);
