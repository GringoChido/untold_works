import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { CollaboratorLogos } from '../components/CollaboratorLogos';
import { LeadershipRiso } from '../components/LeadershipRiso';
import { PortfolioFilm } from '../components/PortfolioFilm';
import { HiringClose } from '../components/HiringClose';
import { FeaturedCases } from '../components/SelectedWork';
import { homeFeaturedCases } from '../data/portfolio';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { clBaileyFactoryFilm, factoryFilmScenes } from '../data/campaignMedia';
import metadata from '../data/seo.json';
import './ConnectedOffer.css';
import './CreativeDirection.css';
import './HomePortfolio.css';

export const Home = () => {
  usePageMeta({ ...metadata['/'], path: '/' });
  const work = useReveal<HTMLElement>();
  return <Layout className="offer-site reference-home pf-home"><Header /><main id="main">
    <section className="reference-hero pf-masthead" aria-labelledby="home-title">
      <div className="reference-hero-meta"><p className="pf-availability">Projects &amp; leadership roles</p></div>
      <div className="pf-masthead-mark">
        <svg className="reference-wordmark" viewBox="0 0 1000 340" aria-hidden="true" focusable="false"><text x="0" y="259" textLength="1000" lengthAdjust="spacingAndGlyphs" className="print-untold print-untold-plate">UNTOLD</text><text x="0" y="259" textLength="1000" lengthAdjust="spacingAndGlyphs" className="print-untold">UNTOLD</text><text x="999" y="334" textAnchor="end" className="print-works">.works</text></svg>
        <h1 id="home-title" className="pf-identity"><span className="pf-name">Joshua Semolik</span><span className="pf-title"><span>Director of Integrated Marketing</span>{' '}<span className="pf-title-sep" aria-hidden="true">| </span><span>Creative Direction &amp; Applied AI</span></span></h1>
      </div>
      <div className="pf-masthead-bottom">
        <p className="pf-positioning">Find the story.<br />Build what’s next.<br />Make it work better.</p>
        <p className="pf-foundation">We help brands solve creative and business problems through storytelling, design and technology. From the first idea to the work out in the world.</p>
        <div className="pf-actions"><a className="pf-btn" href="#selected-work">View selected work <span aria-hidden="true">↓</span></a><Link className="pf-btn pf-btn--line" to="/contact">Let’s talk <span aria-hidden="true">→</span></Link></div>
      </div>
      <div className="reference-colophon"><span>Brand · Film · Experiences · Campaigns · Systems</span><span>Untold.works, since 2017</span></div>
    </section>

    <section className="pf-section pf-work" id="selected-work" aria-labelledby="work-title" ref={work}>
      <header className="pf-head">
        <h2 id="work-title" className="pf-print">Selected work</h2>
        <p>A film, a brand, an interactive world. Different challenges. One connected creative practice.</p>
        <Link className="pf-link" to="/work">Explore the work <span aria-hidden="true">→</span></Link>
      </header>
      <FeaturedCases cases={homeFeaturedCases} showDetails={false} />
    </section>

    <LeadershipRiso />

    <CollaboratorLogos />

    <section className="pf-film" id="ai-film" aria-labelledby="film-title">
      <div className="pf-film-head">
        <h2 id="film-title">A thought becomes <em>a moving world.</em></h2>
        <div>
          <p>AI opens up new ways to tell a story. I use it to explore, make and refine—with a clear creative direction from the first frame to the final cut.</p>
          <dl className="pf-credits"><div><dt>Film</dt><dd>The Factory Event, 1:05</dd></div><div><dt>Made with</dt><dd>AI image and film tools, from first frame to final cut</dd></div><div><dt>Note</dt><dd>Outdoor and transit ads are creative visualizations</dd></div></dl>
          <Link className="pf-link" to="/art-of-prompting#films">The film and the creative process <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <PortfolioFilm scenes={factoryFilmScenes} id="home-ai-factory-film" src={clBaileyFactoryFilm.src} mobileSrc={clBaileyFactoryFilm.mobileSrc} poster="/images/cl-bailey-storefront-poster.jpg" width={clBaileyFactoryFilm.width} height={clBaileyFactoryFilm.height} label="C.L. Bailey Factory Event campaign film created with AI" controlLabel="C.L. Bailey Factory Event AI film" caption="C.L. Bailey · The Factory Event · AI-created campaign film" nativeControls autoPlayWhenVisible={false} />
    </section>

    <HiringClose />
  </main><Footer /></Layout>;
};
