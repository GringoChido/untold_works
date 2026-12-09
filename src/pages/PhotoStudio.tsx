import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { Billing, StudioClose, StudioLoop } from '../components/PhotoStudioParts';
import { StopCards, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { STUDIO_PILOT_HREF } from '../site';
import './PhotoStudio.css';

const months = ['06', '07', '08', '09', '10', '11'];

const stages = [
  { name: 'Brief', people: 'We agree on the product, the audience and where it runs.', ai: 'Nothing yet.', approval: 'The idea' },
  { name: 'Treatment', people: 'We write the story and the look, shot by shot.', ai: 'Drafts reference frames to react to.' },
  { name: 'Shoot', people: 'We direct every frame against your real product.', ai: 'Renders the stills, then moves the approved ones.', approval: 'The look' },
  { name: 'Edit', people: 'We pick the takes, cut it and score it.', ai: 'Another take when a shot is not right.', approval: 'The cut' },
  { name: 'Deliver', people: 'We finish it for every place it runs.', ai: 'Nothing. People sign it off.' },
];

type Film = { title: string; client: string; role?: string; length: string; to: string; where: string };

/** Every film on the site that Joshua directed, and the one page where each plays. Roles as the case pages state them. */
const films: { made: string; list: Film[] }[] = [
  { made: 'Made with AI', list: [
    { title: 'The Factory Event', client: 'C.L. Bailey', role: 'Concept, creative direction and AI production', length: '1:05', to: '/work/c-l-bailey-factory-event', where: 'Factory Event' },
    { title: 'PaperBoy', client: 'Big Al’s', role: 'Concept, creative direction and AI-assisted film', length: '0:56', to: '/work/paperboy', where: 'PaperBoy' },
    { title: 'Shoot Pool, Not People!', client: 'Billiard Factory', role: 'Creative direction', length: '0:43', to: '/work/home-field', where: 'Home Field' },
    { title: 'Custom Built', client: 'Billiard Factory', role: 'Creative direction', length: '0:53', to: '/work/product-films', where: 'Product films' },
    { title: 'Didn’t Cook. We Did.', client: 'Succabone Supper Club', role: 'Creative direction and AI production', length: '0:21', to: '/studio/commercial', where: 'Commercials' },
    { title: 'Black Friday Gift Guide', client: 'Billiard Factory', role: 'Directed', length: '0:30', to: '/studio/every-month', where: 'Every launch' },
    { title: 'Holiday Gift Guide', client: 'Billiard Factory', role: 'Directed', length: '0:30', to: '/studio/every-month', where: 'Every launch' },
  ] },
  { made: 'Shot with a camera, before AI', list: [
    { title: 'We Were Here', client: 'NorCal Cannabis Company', role: 'Director, preproduction and edit', length: '1:39', to: '/work/we-were-here', where: 'We Were Here' },
    { title: 'R+R=NOW', client: 'Robert Glasper, Blue Note', role: 'Directed, shot and edited', length: '0:51', to: '/work/robert-glasper-blue-note#release-films', where: 'Robert Glasper' },
  ] },
  { made: 'More films', list: [
    { title: 'OMI brand video', client: 'OMI Growth', role: 'Director', length: '1:25', to: '/work/omi-lead-intake', where: 'OMI' },
    { title: 'New Arrivals', client: 'Billiard Factory', length: '0:31', to: '/work/product-films', where: 'Product films' },
  ] },
];

/** Stop 02, the Studio: photo and film made with AI, for brands. The one part of the site that sells a service, and it speaks as "we". */
export const PhotoStudio = () => {
  const stop = stopBySlug('studio');
  usePageMeta({ ...metadata['/studio'], path: '/studio' });

  return <Layout className="ps-page"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Studio' }]} />
    <main id="main" className="ps-main">
      <section className="ps-hero" aria-labelledby="ps-title">
        <StudioLoop className="ps-hero-film" src="/video/studio-reel.mp4" poster="/images/studio-reel-poster-1280.webp" width={1280} height={720} eager
          label="A silent reel of shots from five films made with AI: PaperBoy for Big Al’s, the C.L. Bailey Factory Event, Custom Built, Shoot Pool, Not People! and Succabone Supper Club’s Didn’t Cook" />
        <div className="ps-hero-copy">
          <p className="ps-label">The Studio of Untold.works</p>
          <h1 id="ps-title">Six months of campaign photo and film, made with AI.</h1>
          <p className="ps-hero-sub">Directed by people who spent years behind a camera.</p>
          <div className="ps-actions">
            <a className="ps-btn" href="#problems">Find your problem <span aria-hidden="true">↓</span></a>
            <a className="ps-btn ps-btn--line" href={STUDIO_PILOT_HREF}>Send us one product photo <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <p className="ps-hero-credit">Reel: shots from the finished films PaperBoy for Big Al’s, C.L. Bailey’s Factory Event, Billiard Factory’s Custom Built and Shoot Pool, Not People!, and Succabone Supper Club’s Didn’t Cook. All made with AI. <a href="#films">Every film, and where it plays <span aria-hidden="true">↓</span></a></p>
      </section>

      <section id="problems" className="ps-problems" aria-labelledby="ps-problems-title">
        <h2 id="ps-problems-title" className="ps-h2">Find your problem.</h2>
        <div className="ps-tiles">
          <Link to="/studio/commercial" data-tile="/studio/commercial" className="ps-tile ps-tile--commercial plate-burgundy">
            <span className="ps-tile-art"><StudioLoop src="/video/studio-paperboy-tile.mp4" poster="/images/studio-paperboy-tile-poster-800.webp" width={540} height={960} label="PaperBoy rides his red bike with a basket full of PaperBoy packs, then a woman on her porch holds one up, from the final film made with AI" control={false} /></span>
            <span className="ps-tile-text"><span className="ps-tile-n">01 · Commercials</span><strong>“We need a commercial and can’t afford a shoot.”</strong><span className="ps-tile-go" aria-hidden="true">→</span></span>
          </Link>
          <Link to="/studio/catalog" data-tile="/studio/catalog" className="ps-tile ps-tile--catalog plate-ochre">
            <span className="ps-tile-art ps-tile-split">
              <Img src="studio-cards-catalog.jpg" alt="A leather card case with two decks, a score pad and pencil, photographed on white" sizes="(max-width: 767px) 50vw, 25vw" />
              <Img src="studio-cards-table.jpg" alt="The same card case on a wooden table between three friends laughing over a hand of cards" sizes="(max-width: 767px) 50vw, 25vw" />
            </span>
            <span className="ps-tile-text"><span className="ps-tile-n">02 · Product photos</span><strong>“Our photos look like a catalog.”</strong><span className="ps-tile-go" aria-hidden="true">→</span></span>
          </Link>
          <Link to="/studio/every-month" data-tile="/studio/every-month" className="ps-tile ps-tile--month plate-teal">
            <span className="ps-tile-art ps-tile-cycle">
              {months.map((month, index) => <Img key={month} src={`studio-month-${month}.jpg`} alt="" sizes="(max-width: 767px) 50vw, 25vw" style={{ '--i': index } as CSSProperties} />)}
            </span>
            <span className="ps-tile-text"><span className="ps-tile-n">03 · Every launch</span><strong>“We launch something every month.”</strong><span className="ps-tile-go" aria-hidden="true">→</span></span>
          </Link>
          <a href={STUDIO_PILOT_HREF} className="ps-tile ps-tile--pilot plate-orange">
            <span className="ps-tile-text"><span className="ps-tile-n">Not sure?</span><strong>Send us one product photo.</strong><span className="ps-tile-small">Three finished frames back in a week.</span><span className="ps-tile-go" aria-hidden="true">→</span></span>
          </a>
          <a href="#camera" data-tile="/studio" className="ps-tile ps-tile--camera plate-ink">
            <span className="ps-tile-art"><Img src="studio-camera-reach.jpg" alt="A bass player reaches up to tune, his back to the camera, in black and white" sizes="(max-width: 767px) 50vw, 25vw" /></span>
            <span className="ps-tile-text"><span className="ps-tile-n">Shot</span><strong>When it has to be real, we bring a camera.</strong><span className="ps-tile-go" aria-hidden="true">↓</span></span>
          </a>
        </div>
      </section>

      <section className="ps-work" aria-labelledby="ps-work-title">
        <div className="ps-section-head">
          <h2 id="ps-work-title" className="ps-h2">Selected work.</h2>
          <p>PaperBoy and the product films were made with AI. We Were Here and the Glasper release films were shot with a camera.</p>
        </div>
        <StopCards stop={stop} />
      </section>

      <section id="films" className="ps-films-index" aria-labelledby="ps-films-title">
        <div className="ps-section-head">
          <h2 id="ps-films-title" className="ps-h2">Every film, and where it plays.</h2>
          <p>Each one plays in one place: the page that tells its story.</p>
        </div>
        {films.map((group) => <div key={group.made} className="ps-reel-group">
          <h3 className="ps-label">{group.made}</h3>
          <ol className="ps-reel-list">
            {group.list.map((film) => <li key={film.title}>
              <Link to={film.to}>
                <strong>{film.title}</strong>
                <span>{film.client}</span>
                <span>{film.role}</span>
                <span>{film.length}</span>
                <span className="ps-reel-where">{film.where} <span aria-hidden="true">→</span></span>
              </Link>
            </li>)}
          </ol>
        </div>)}
      </section>

      <section className="ps-how" aria-labelledby="ps-how-title">
        <div className="ps-section-head">
          <h2 id="ps-how-title" className="ps-h2">How a film gets made.</h2>
          <p>Five stages and three sign-offs. Nothing moves until you approve the still.</p>
        </div>
        <ol className="ps-stages">
          {stages.map((stage, index) => <li key={stage.name}>
            <span className="ps-stage-n">0{index + 1}</span>
            <h3>{stage.name}</h3>
            <p><span>People</span>{stage.people}</p>
            <p><span>AI</span>{stage.ai}</p>
            {stage.approval && <p className="ps-approval">You approve: {stage.approval.toLowerCase()}</p>}
          </li>)}
        </ol>
      </section>

      <section id="camera" className="ps-camera" aria-labelledby="ps-camera-title">
        <div className="ps-section-head">
          <h2 id="ps-camera-title" className="ps-h2">When it has to be real, we bring a camera.</h2>
          <p>Years behind the camera taught us lenses, light, locations, wardrobe, the edit and the music. Now all of it goes into the direction.</p>
        </div>
        <StudioLoop className="ps-camera-reel" src="/video/studio-camera-reel.mp4" poster="/images/studio-camera-reel-poster-1280.webp" width={1280} height={720}
          label="A silent reel from two films shot with a camera: a grower with a farm tool on his shoulder in a dry field, R+R=NOW players on sax and keys, the NorCal team against the San Francisco skyline, and four people walking into the low sun" />
        <Billing rows={[
          ['We Were Here', <>NorCal Cannabis Company. Directed by Joshua Semolik. <Link to="/work/we-were-here">See the film</Link></>],
          ['R+R=NOW', <>Robert Glasper, Blue Note. Directed, shot and edited by Joshua Semolik. <Link to="/work/robert-glasper-blue-note#release-films">See the film</Link></>],
          ['Made', 'Shot with a camera, before AI'],
        ]} />
      </section>

      <section className="ps-questions" aria-labelledby="ps-questions-title">
        <h2 id="ps-questions-title" className="ps-h2">The two questions we hear first.</h2>
        <div className="ps-question-grid">
          <div>
            <h3>Will it look fake?</h3>
            <p>Not when every frame is directed. Each one starts from the real product and a written call on lens, light and place.</p>
            <Link className="ps-link" to="/studio/catalog#anatomy">See one frame taken apart <span aria-hidden="true">→</span></Link>
          </div>
          <div>
            <h3>Will my product be accurate?</h3>
            <p>We check every frame against your catalog photo and fix what drifts before anything moves.</p>
            <Link className="ps-link" to="/studio/catalog#correction">See the correction pass <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <StudioClose />

      <section className="ps-stop" aria-labelledby="ps-stop-title">
        <div className="ps-stop-head">
          <span>{stop.index} / 06</span>
          <h2 id="ps-stop-title">{stop.name}</h2>
          <p>{stop.line}</p>
          <p>{stop.aiLine}</p>
        </div>
        <ThroughLine stop={stop} />
        <StopNav stop={stop} />
      </section>
    </main><Footer /></Layout>;
};
