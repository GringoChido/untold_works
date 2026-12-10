import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Img } from './Img';
import { STUDIO_BRIEF_HREF, STUDIO_PILOT_HREF } from '../site';

/** Browsers keep /video/ files for a week (netlify.toml), so bump this whenever a Studio loop changes. */
const VERSION = '2026-12-09b';

type LoopProps = { src: string; poster: string; width: number; height: number; label: string; eager?: boolean; className?: string; control?: boolean };

/** A muted loop that plays while it is on screen, with a pause control. Reduced motion keeps the poster. */
export const StudioLoop = ({ src, poster, width, height, label, eager = false, className = '', control = true }: LoopProps) => {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    const element = video.current;
    if (!element || '__UNTOLD_PRERENDER__' in window) return;
    element.muted = true;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => {
      setStill(motion.matches);
      if (visible && !document.hidden && !motion.matches && !userPaused.current) void element.play().catch(() => setPlaying(false));
      else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.2 });
    observer.observe(element);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); motion.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); };
  }, []);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    userPaused.current = !element.paused;
    if (element.paused) void element.play().catch(() => setPlaying(false));
    else element.pause();
  };

  return (
    <div className={`ps-loop ${className}`}>
      <video ref={video} muted loop playsInline preload={eager ? 'auto' : 'none'} poster={`${poster}?v=${VERSION}`} width={width} height={height} aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src={`${src}?v=${VERSION}`} type="video/mp4" />
      </video>
      {control && !still && <button type="button" className="ps-loop-toggle" onClick={toggle} aria-label={playing ? `Pause: ${label}` : `Play: ${label}`}>
        {playing ? <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" /></svg> : <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>}
        <span>{playing ? 'Pause' : 'Play'}</span>
      </button>}
    </div>
  );
};

/** The credit block, set like a film poster's billing: who it was for, how it was made, who directed it. Never over a face. */
export const Billing = ({ rows }: { rows: [string, ReactNode][] }) => (
  <dl className="ps-billing">
    {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>
);

/** The Studio's close: one big circle, two ways to start. Replaces the hiring close on Studio pages. */
export const StudioClose = () => (
  <section className="ps-close" aria-labelledby="ps-close-title">
    <div className="ps-close-circle">
      <h2 id="ps-close-title">Start with one product photo.</h2>
      <p>Send it over. We agree the brief, scope and fee first, then aim to deliver three finished frames within a week of approval. You decide what happens next.</p>
      <div className="ps-close-actions">
        <a className="ps-btn" href={STUDIO_PILOT_HREF}>Send us one product photo <span aria-hidden="true">→</span></a>
        <a className="ps-btn ps-btn--line" href={STUDIO_BRIEF_HREF}>Start a brief <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
);

const problems = [
  { to: '/studio/commercial', label: 'We need a commercial and can’t afford a shoot.' },
  { to: '/studio/catalog', label: 'Our photos look like a catalog.' },
  { to: '/studio/every-month', label: 'We launch something every month.' },
];

/** The way on from a problem page: the other problems, and back to the Studio. */
export const StudioMore = ({ current }: { current: string }) => (
  <nav className="ps-more" aria-label="More from the Studio">
    <p className="ps-label">More from the Studio</p>
    <ul>
      {problems.filter((problem) => problem.to !== current).map((problem) => <li key={problem.to}><Link to={problem.to}>{problem.label}<span aria-hidden="true">→</span></Link></li>)}
      <li><Link to="/studio">Back to the Studio<span aria-hidden="true">→</span></Link></li>
    </ul>
  </nav>
);

type FilmCardProps = { to: string; image: string; alt: string; title: string; kicker: string; cta: string };

/** A film that plays on another page: one frame from it, what it is, and the way to watch it. */
export const StudioFilmCard = ({ to, image, alt, title, kicker, cta }: FilmCardProps) => (
  <Link to={to} className="ps-film-card">
    <span className="ps-film-card-art"><Img src={image} alt={alt} sizes="(max-width: 899px) 100vw, 60vw" /></span>
    <span className="ps-film-card-text">
      <span className="ps-film-card-kicker">{kicker}</span>
      <strong>{title}</strong>
      <span className="ps-film-card-link">{cta} <span aria-hidden="true">→</span></span>
    </span>
  </Link>
);
