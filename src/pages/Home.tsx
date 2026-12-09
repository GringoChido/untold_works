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
  { half: 'The strategy', items: [
    { title: 'Sit with Sales.', line: 'Campaigns built on the sales CRM, every inquiry routed to a person.' },
    { title: 'Build systems, not one-off posts.', line: 'Creator programs and daily publishing that run as a system.' },
    { title: 'Approve, challenge, improve.', line: 'I’ve sat on both sides of agency work, so I know what a clear brief does.' },
  ] },
  { half: 'The build', items: [
    { title: 'Make with AI.', line: 'Images and films made with AI, finished by hand.' },
    { title: 'Build with AI.', line: 'Sites and working tools I design and build myself.' },
    { title: 'Bring the team onto it.', line: 'I teach my teams the same tools, so the standard stays with them.' },
  ] },
] as const;

const leadPath = ['Campaign', 'Landing page', 'The form', 'Sales CRM', 'Sales follow-up', 'Data Studio'] as const;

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
          {first && <ProjectCard project={first} heading="h4" />}
          <Link className="home-stop-more" to={stopPath(stop.slug)}>{stop.projects.length} {stop.projects.length === 1 ? 'project' : 'projects'} <span aria-hidden="true">→</span></Link>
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
          <p className="pf-lede">I lead creative and marketing teams from the first idea to the results. I use AI to make and build faster, and I teach my teams to do the same.</p>
        </div>
        <HeroLoop />
        <p id="hero-loop-note" className="pf-reel-note">Cuts from films I made with AI, a launch film I directed and music films I shot.</p>
      </div>
    </section>

    <section className="home-chain" id="chain" aria-labelledby="chain-title">
      <header className="home-chain-head">
        <h2 id="chain-title">Concept to Results. <span>And everything in between.</span></h2>
      </header>
      <ChainGrid />
      <Link className="home-thread-label" to="/work/holiday-gift-guide">{THREAD_LABEL} <span aria-hidden="true">→</span></Link>
    </section>

    <div className="home-logos"><CollaboratorLogos /></div>

    <section className="home-lead" id="how-i-lead" aria-labelledby="lead-title">
      <h2 id="lead-title">I lead the strategy.<br /><em>I stay to build.</em></h2>
      <p className="home-lead-intro">I lead with clarity and curiosity. I build marketing teams that experiment boldly, learn fast and keep their focus on one thing: creating pipeline that drives growth.</p>
      <div className="home-lead-halves">
        {howILead.map((half, h) => <div key={half.half} className="home-lead-half">
          <p className="home-lead-label">{half.half}</p>
          <ol className="home-lead-list" start={h * 3 + 1}>
            {half.items.map((item, i) => <li key={item.title}><span className="home-lead-n" aria-hidden="true">{String(h * 3 + i + 1).padStart(2, '0')}</span><strong>{item.title}</strong><span>{item.line}</span></li>)}
          </ol>
        </div>)}
      </div>
      <div className="home-pages">
        <div className="home-pages-say">
          <p className="home-lead-label">Why landing pages matter</p>
          <p className="home-pages-big">The ad gets the click. The page gets the lead.</p>
          <p className="home-pages-line">At Billiard Factory, sales was on the CRM before the first campaign page went up. So every page was built around what happens after the click, every inquiry reaches a person, and Data Studio reads what comes back.</p>
          <Link className="pf-btn home-pages-go" to="/work/landing-pages">See the landing pages <span aria-hidden="true">→</span></Link>
        </div>
        <ol className="home-pages-path" aria-label="Where a campaign lead goes">
          {leadPath.map((step) => <li key={step} className={step === 'Sales CRM' ? 'is-hinge' : undefined}>{step}</li>)}
        </ol>
      </div>
      <p className="home-lead-links"><Link className="pf-link" to="/about">More about me <span aria-hidden="true">→</span></Link><Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">Now: Billiard Factory &amp; C.L. Bailey <span aria-hidden="true">→</span></Link></p>
    </section>

    <HiringClose />
  </main><Footer /></Layout>;
};
