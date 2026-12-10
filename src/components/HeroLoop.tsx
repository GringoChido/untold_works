import { useEffect, useRef, useState } from 'react';

/** Browsers keep /video/ files for a week (netlify.toml), so bump this whenever the loop or its poster changes. */
const VERSION = '2026-12-09c';

/** A silent loop of cuts from films I made. Muted, inline, with a visible pause control; poster only under reduced motion. Its caption sits beside it on Home (#hero-loop-note). */
export const HeroLoop = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    const element = video.current;
    if (!element || '__UNTOLD_PRERENDER__' in window) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setStill(motion.matches);
      if (motion.matches) element.pause();
      else void element.play().catch(() => setPlaying(false));
    };
    apply();
    motion.addEventListener('change', apply);
    return () => motion.removeEventListener('change', apply);
  }, []);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => setPlaying(false));
    else element.pause();
  };

  return (
    <figure className="hero-loop">
      <div className="hero-loop-frame">
        <video ref={(element) => { video.current = element; if (element) { element.muted = true; element.setAttribute('muted', ''); } }} muted loop playsInline preload="none" poster={`/video/home-loop-poster.webp?v=${VERSION}`} width={1920} height={1080}
          aria-label="A silent loop of 14 cuts from films Joshua Semolik made with AI, directed or shot"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source src={`/video/home-loop-mobile.mp4?v=${VERSION}`} type="video/mp4" media="(max-width: 767px)" />
          <source src={`/video/home-loop.mp4?v=${VERSION}`} type="video/mp4" />
        </video>
        {!still && <button type="button" className="hero-loop-toggle" onClick={toggle} aria-label={playing ? 'Pause the film loop' : 'Play the film loop'}>
          {playing ? <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" /></svg> : <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>}
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>}
      </div>
      <figcaption>AI-made films alongside camera work I directed, shot or contributed to.</figcaption>
    </figure>
  );
};
