import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { strands } from './fibres';

const Fibres = memo(function Fibres() {
  const paths = strands();
  return (
    <>
      <defs>
        {paths.map((p) => (
          <linearGradient
            key={p.id}
            id={p.id}
            gradientUnits="userSpaceOnUse"
            x1={p.x1}
            x2={p.x2}
            y1="0"
            y2="0"
          >
            <stop stopOpacity="0" />
            <stop offset=".36" stopOpacity=".34" />
            <stop offset="1" />
          </linearGradient>
        ))}
      </defs>
      {paths.map((p) => (
        <path
          key={p.id}
          stroke={'url(#' + p.id + ')'}
          opacity={p.opacity}
          strokeWidth={p.width}
          d={p.start}
        >
          <animate attributeName="d" values={p.values} dur="8s" repeatCount="indefinite" />
        </path>
      ))}
    </>
  );
});

export function MotionMark() {
  const svg = useRef<SVGSVGElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const node = svg.current!;
    if (typeof node.pauseAnimations !== 'function' || typeof SVGAnimateElement === 'undefined') return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setStarted(!preference.matches);
      setPlaying(!preference.matches);
    };
    setEnabled(true);
    apply();
    preference.addEventListener('change', apply);
    const observer = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    observer.observe(node.parentElement!);
    return () => {
      preference.removeEventListener('change', apply);
      observer.disconnect();
    };
  }, []);
  useLayoutEffect(() => {
    const node = svg.current!;
    if (!enabled) return;
    if (playing && inView) node.unpauseAnimations();
    else node.pauseAnimations();
  }, [enabled, playing, inView]);
  const label = playing ? 'Pause' : 'Play';
  return (
    <>
      <div className="uform">
        <img
          src="./home/untold-idea-form-1942.webp"
          width={1942}
          height={809}
          fetchPriority="high"
          alt="Fine strands of material curling into the U of Untold Works"
        />
        <svg
          ref={svg}
          className="ufibres"
          style={started ? undefined : { display: 'none' }}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 540 300"
          preserveAspectRatio="none"
          fill="none"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {started && <Fibres />}
        </svg>
      </div>
      <button
        className={playing ? 'uflow' : 'uflow u-paused'}
        type="button"
        aria-label={label + ' U animation'}
        hidden={!enabled}
        onClick={() => {
          setStarted(true);
          setPlaying((p) => !p);
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
          <path className="uf-stop" d="M4 2h2.5v12H4zm5.5 0H12v12H9.5z" />
          <path className="uf-play" d="M4 1.8 14 8 4 14.2z" />
        </svg>
        <span>{label}</span>
      </button>
    </>
  );
}
