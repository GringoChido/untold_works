import { Link } from 'react-router-dom';
import { CollaboratorLogos } from '../components/CollaboratorLogos';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { HeroLoop } from '../components/HeroLoop';
import { HiringClose } from '../components/HiringClose';
import { Layout } from '../components/Layout';
import { ProjectCard } from '../components/ProjectCard';
import { THREAD_LABEL } from '../components/ThroughLine';
import { leads, stopPath, stops } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';
import './CreativeDirection.css';
import './HomePortfolio.css';

const howILead = [
  { title: 'Make with AI.', line: 'I create AI-assisted images and films, then direct and finish them by hand.' },
  { title: 'Build with AI.', line: 'Sites and working tools I design and build with AI, like Engine Room and Lalah Hathaway’s Made in Chicago.' },
  { title: 'Bring the team onto it.', line: 'I teach colleagues to use the same tools in their daily work, so the standard lives with the team and not only with me.' },
  { title: 'Sit with Sales.', line: 'I work shoulder to shoulder with showroom teams and dealer territories: campaigns built on the sales CRM, every inquiry routed to a person, follow-up read next to spend.' },
  { title: 'Build systems, not one-off posts.', line: 'From creator and influencer programs at Ingenia to a post and a story every day at Billiard Factory, the work runs as a system, and a person approves every piece.' },
  { title: 'Approve, challenge, improve.', line: 'I’ve led the agency side and managed agencies and content partners from the client side, so I know what a clear brief and an honest review do for both.' },
] as const;

/** The six stops on one grid: three across, two across on tablets, one on phones. Every row lines up on a subgrid. */
const ChainGrid = () => (
  <ol className="home-chain-row">
    {stops.map((stop) => {
      const first = leads(stop)[0];
      return (
        <li key={stop.slug} className="home-stop">
          <p className="home-stop-n">{stop.index}</p>
          <h3 className="home-stop-name"><Link to={stopPath(stop.slug)}>{stop.name}</Link></h3>
          <p className="home-stop-line">{stop.line}</p>
          {first && <ProjectCard project={first} stop={stop} heading="h4" />}
          <Link className="home-stop-more" to={stopPath(stop.slug)}>{stop.projects.length} {stop.projects.length === 1 ? 'project' : 'projects'} <span aria-hidden="true">→</span></Link>
          <p className="home-stop-thread">{stop.thread}</p>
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
      <ChainGrid />
      <Link className="home-thread-label" to="/work/holiday-gift-guide">{THREAD_LABEL} <span aria-hidden="true">→</span></Link>
    </section>

    <div className="home-logos"><CollaboratorLogos /></div>

    <section className="home-lead" id="how-i-lead" aria-labelledby="lead-title">
      <h2 id="lead-title">I lead the strategy.<br /><em>I stay to build.</em></h2>
      <p className="home-lead-intro">I lead with clarity and curiosity. I build marketing teams that experiment boldly, learn fast and keep their focus on one thing: creating pipeline that drives growth.</p>
      <ul className="home-lead-list">
        {howILead.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.line}</span></li>)}
      </ul>
      <p className="home-lead-links"><Link className="pf-link" to="/about">More about me <span aria-hidden="true">→</span></Link><Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">Now: Billiard Factory &amp; C.L. Bailey <span aria-hidden="true">→</span></Link></p>
    </section>

    <HiringClose />
  </main><Footer /></Layout>;
};
