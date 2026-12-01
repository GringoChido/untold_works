import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CollaboratorLogos } from '../components/CollaboratorLogos';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { HeroLoop } from '../components/HeroLoop';
import { HiringClose } from '../components/HiringClose';
import { Layout } from '../components/Layout';
import { ProjectCard } from '../components/ProjectCard';
import { SixMonths } from '../components/SixMonths';
import { THREAD_LABEL } from '../components/ThroughLine';
import { leads, stopPath, stops } from '../data/categories';
import { currentRole } from '../data/portfolio';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';
import './CreativeDirection.css';
import './HomePortfolio.css';

const howILead = [
  { title: 'Make with AI.', line: 'I create AI-assisted images and films, then direct and finish them by hand.' },
  { title: 'Build with AI.', line: 'Sites and working tools I design and build with AI, like Engine Room and Lalah Hathaway’s Made in Chicago.' },
  { title: 'Bring the team onto it.', line: 'I teach colleagues to use the same tools in their daily work, so the standard lives with the team and not only with me.' },
] as const;

/** The six stops as a native scroll-snap row, with previous and next buttons; a vertical stack on phones. */
const ChainRow = () => {
  const row = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const element = row.current;
    if (!element) return;
    const update = () => setEdges({ start: element.scrollLeft < 8, end: element.scrollLeft + element.clientWidth > element.scrollWidth - 8 });
    update();
    element.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { element.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  const move = (direction: 1 | -1) => {
    const element = row.current;
    const step = element?.querySelector('li')?.getBoundingClientRect().width ?? 320;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element?.scrollBy({ left: direction * step, behavior: reduced ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div className="home-chain-controls">
        <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-controls="chain-row"><span aria-hidden="true">←</span> Previous stops</button>
        <button type="button" onClick={() => move(1)} disabled={edges.end} aria-controls="chain-row">Next stops <span aria-hidden="true">→</span></button>
      </div>
      <ol className="home-chain-row" id="chain-row" ref={row}>
        {stops.map((stop) => {
          const first = leads(stop)[0];
          return (
            <li key={stop.slug} className="home-stop">
              <p className="home-stop-n">{stop.index}</p>
              <h3 className="home-stop-name"><Link to={stopPath(stop.slug)}>{stop.name}</Link></h3>
              <p className="home-stop-line">{stop.line}</p>
              <div className="home-stop-card">{first && <ProjectCard project={first} stop={stop} size="lead" heading="h4" />}</div>
              <Link className="home-stop-more" to={stopPath(stop.slug)}>{stop.projects.length} {stop.projects.length === 1 ? 'project' : 'projects'} <span aria-hidden="true">→</span></Link>
              <p className="home-stop-thread">{stop.thread}</p>
            </li>
          );
        })}
      </ol>
    </>
  );
};

export const Home = () => {
  usePageMeta({ ...metadata['/'], path: '/' });
  return <Layout className="offer-site reference-home pf-home"><Header /><main id="main">
    <section className="reference-hero pf-masthead" aria-labelledby="home-title">
      <p className="pf-availability">Open to full-time leadership roles</p>
      <h1 id="home-title" className="pf-giant">Joshua Semolik</h1>
      <div className="pf-masthead-grid">
        <div className="pf-masthead-copy">
          <p className="pf-title">Director of Integrated Marketing | Creative Direction &amp; Applied AI</p>
          <p className="pf-lede">From the first concept to the data that shapes the next one. I lead the product, the story, the experience, the campaign and the systems behind them, with AI as the build team and the team in the loop.</p>
          <div className="pf-actions"><a className="pf-btn" href="#chain">See the work <span aria-hidden="true">↓</span></a><Link className="pf-btn pf-btn--line" to="/resume">Résumé <span aria-hidden="true">→</span></Link></div>
        </div>
        <HeroLoop />
      </div>
    </section>

    <section className="home-chain" id="chain" aria-labelledby="chain-title">
      <header className="home-chain-head">
        <h2 id="chain-title">Concept to Data Studio. <span>And everything in between.</span></h2>
      </header>
      <ChainRow />
      <Link className="home-thread-label" to="/work/holiday-gift-guide">{THREAD_LABEL} <span aria-hidden="true">→</span></Link>
    </section>

    <SixMonths id="first-six-months">
      <div>
        <p className="pf-meta">{currentRole.client}<span>{currentRole.period}</span></p>
        <p>{currentRole.role}</p>
        <Link className="pf-link" to={currentRole.to}>The engagement <span aria-hidden="true">→</span></Link>
      </div>
    </SixMonths>

    <section className="home-lead" id="how-i-lead" aria-labelledby="lead-title">
      <h2 id="lead-title">I lead the strategy.<br /><em>I stay to build.</em></h2>
      <ul className="home-lead-list">
        {howILead.map((item) => <li key={item.title}><strong>{item.title}</strong> {item.line}</li>)}
      </ul>
      <Link className="pf-link home-lead-about" to="/about">More about me <span aria-hidden="true">→</span></Link>
      <CollaboratorLogos />
    </section>

    <HiringClose />
  </main><Footer /></Layout>;
};
