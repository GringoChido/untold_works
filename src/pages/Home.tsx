import { Link } from 'react-router-dom';
import { CollaboratorLogos } from '../components/CollaboratorLogos';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { HeroLoop } from '../components/HeroLoop';
import { HiringClose } from '../components/HiringClose';
import { Layout } from '../components/Layout';
import { CardArt } from '../components/ProjectCard';
import { THREAD_LABEL } from '../components/ThroughLine';
import { leads, stopPath, stops } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';
import './CreativeDirection.css';
import './HomePortfolio.css';

const howILead = [
  { half: 'The strategy', items: [
    { title: 'Start from the goal.', line: 'Every plan starts with the growth you need, then picks the channels.' },
    { title: 'Build systems, not one-off posts.', line: 'Creator programs and daily publishing that run as a system.' },
    { title: 'Approve, challenge, improve.', line: 'I’ve sat on both sides of agency work, so I know what a clear brief does.' },
  ] },
  { half: 'The build', items: [
    { title: 'Make with AI.', line: 'Images and films made with AI, finished by hand.' },
    { title: 'Design for the next launch.', line: 'I prototype websites with AI. Your team gets a design system they can build on.' },
    { title: 'Put your team in charge.', line: 'I teach your team to publish a page, run a campaign and read the results.' },
  ] },
] as const;

/** The six stops on one grid: three across, two across on tablets, one on phones. Each card names the problem, shows the lead case and lists what a visitor comes for, every item linked to its proof. */
const ChainGrid = () => (
  <ol className="home-chain-row">
    {stops.map((stop) => {
      const first = leads(stop)[0];
      return (
        <li key={stop.slug} className="home-stop">
          <p className="home-stop-n">{stop.index}</p>
          <h3 className="home-stop-name"><Link to={stopPath(stop.slug)}>{stop.name}</Link></h3>
          <p className="home-stop-line">{stop.homeLine ?? stop.line}</p>
          {first && <Link className="home-stop-art" to={stopPath(stop.slug)} data-card-art={first.projectPage} aria-label={stop.name}><CardArt project={first} /></Link>}
          <p className="home-stop-label">How I help</p>
          <ul className="home-stop-help">
            {stop.help.map((item) => <li key={item.label}><Link to={item.to}>{item.label}{'\u00a0'}<span aria-hidden="true">→</span></Link></li>)}
          </ul>
        </li>
      );
    })}
  </ol>
);

export const Home = () => {
  usePageMeta({ ...metadata['/'], path: '/' });
  return <Layout className="offer-site reference-home pf-home"><Header /><main id="main">
    <section className="reference-hero pf-masthead" aria-labelledby="home-title">
      <h1 id="home-title" className="pf-giant">Joshua Semolik</h1>
      <div className="pf-masthead-grid">
        <div className="pf-masthead-copy">
          <p className="pf-title">Director of Integrated Marketing | Creative Direction &amp; Applied AI</p>
          <p className="pf-lede">Stuck somewhere between the idea and the sale? I get you from one to the other: the concept, the site, the films and the campaign, made with AI. Then I teach your team to keep it going.</p>
          <p className="home-intro-actions"><Link to="/contact">Let’s talk <span aria-hidden="true">→</span></Link><Link to="/resume">Leadership roles / Résumé <span aria-hidden="true">→</span></Link></p>
        </div>
        <HeroLoop />
      </div>
    </section>

    <section className="home-chain" id="chain" aria-labelledby="chain-title">
      <header className="home-chain-head">
        <h2 id="chain-title">Start where you’re stuck. <span>Concept to Results.</span></h2>
      </header>
      <ChainGrid />
      <Link className="home-thread-label" to="/work/holiday-gift-guide">{THREAD_LABEL} <span aria-hidden="true">→</span></Link>
    </section>

    <div className="home-logos"><CollaboratorLogos /></div>

    <section className="home-lead" id="how-i-lead" aria-labelledby="lead-title">
      <h2 id="lead-title">Clear strategy.<br /><em>Built with AI.</em></h2>
      <p className="home-lead-intro">Clear on the goal, curious about what’s next, and close to the work. That’s how a plan turns into something people buy.</p>
      <div className="home-lead-halves">
        {howILead.map((half, h) => <div key={half.half} className="home-lead-half">
          <p className="home-lead-label">{half.half}</p>
          <ol className="home-lead-list" start={h * 3 + 1}>
            {half.items.map((item, i) => <li key={item.title}><span className="home-lead-n" aria-hidden="true">{String(h * 3 + i + 1).padStart(2, '0')}</span><strong>{item.title}</strong><span>{item.line}</span></li>)}
          </ol>
        </div>)}
      </div>
      <p className="home-lead-links"><Link className="pf-link" to="/about">More about me <span aria-hidden="true">→</span></Link><Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">Now: Billiard Factory &amp; C.L. Bailey <span aria-hidden="true">→</span></Link></p>
    </section>

    <HiringClose />
  </main><Footer /></Layout>;
};
