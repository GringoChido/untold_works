import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { FaqSchema, faqFor } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { Billing, StudioClose, StudioLoop } from '../components/PhotoStudioParts';
import { StopCards, StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { STUDIO_BRIEF_HREF, STUDIO_PILOT_HREF } from '../site';
import './PhotoStudio.css';

const months = ['06', '07', '08', '09', '10', '11'];

/** Where each of the Studio's two questions is answered in pictures. */
const questionProof = [['See one frame taken apart', '/studio/catalog#anatomy'], ['See the correction pass', '/studio/catalog#correction']] as const;

const stages = [
  { name: 'Brief', people: 'We agree on the product, the audience and where it runs.', ai: 'Nothing yet.', approval: 'The idea' },
  { name: 'Treatment', people: 'We write the story and the look, shot by shot.', ai: 'Drafts reference frames to react to.' },
  { name: 'Shoot', people: 'We direct every frame against your real product.', ai: 'Renders the stills, then moves the approved ones.', approval: 'The look' },
  { name: 'Edit', people: 'We pick the takes, cut it and score it.', ai: 'Another take when a shot is not right.', approval: 'The cut' },
  { name: 'Deliver', people: 'We finish it for every place it runs.', ai: 'Nothing. People sign it off.' },
];

type Play = { video: string; width: number; height: number } | { youtube: string };
type Film = { title: string; client: string; length: string; to: string; where: string; frame: string; alt: string; play: Play };

/** Every film on the site that Joshua directed: one frame from the film itself, and it plays right here; the story page tells how it was made. */
const films: Film[] = [
  { title: 'PaperBoy', client: 'Big Al’s', length: '0:56', to: '/work/paperboy', where: 'PaperBoy', frame: 'studio-film-paperboy.jpg', alt: 'A PaperBoy pack hits a window and cracks the glass' , play: { video: '/video/photo-video/paperboy-final.mp4', width: 720, height: 1280 } },
  { title: 'R+R=NOW', client: 'Robert Glasper, Blue Note', length: '0:51', to: '/work/robert-glasper-blue-note#release-films', where: 'Robert Glasper', frame: 'studio-film-r-r-now.jpg', alt: 'Hands on a trumpet’s valves in hot orange light' , play: { youtube: 'xxGPdk9Yj_U' } },
  { title: 'We Were Here', client: 'NorCal Cannabis Company', length: '1:39', to: '/work/we-were-here', where: 'We Were Here', frame: 'studio-film-we-were-here.jpg', alt: 'A man studies a cannabis plant through a lit magnifying glass' , play: { youtube: 'iQBpjgxBET4' } },
  { title: 'Didn’t Cook. We Did.', client: 'Succabone Supper Club', length: '0:21', to: '/studio/commercial', where: 'Commercials', frame: 'studio-film-succabone.jpg', alt: 'A man in a tie laughs back in his armchair, drink in hand, as a chef waits by the drinks cart' , play: { video: '/video/studio-succabone.mp4', width: 720, height: 1280 } },
  { title: 'Shoot Pool, Not People!', client: 'Billiard Factory', length: '0:43', to: '/work/home-field', where: 'Home Field', frame: 'studio-film-shoot-pool.jpg', alt: 'A woman throws both arms up, a cowboy hat in one hand' , play: { youtube: 'PQPKLvWnTHc' } },
  { title: 'Custom Built', client: 'Billiard Factory', length: '0:53', to: '/work/product-films', where: 'Product films', frame: 'studio-film-custom-built.jpg', alt: 'The oak legs of a pool table base crossing in an X' , play: { video: '/video/custom-built.mp4', width: 1920, height: 1080 } },
  { title: 'The Factory Event', client: 'C.L. Bailey', length: '1:05', to: '/work/c-l-bailey-factory-event', where: 'Factory Event', frame: 'studio-film-factory-event.jpg', alt: 'A man with a cigar browses pool tables on his phone' , play: { video: '/video/cl-bailey-factory-event.mp4', width: 1280, height: 720 } },
  { title: 'OMI brand video', client: 'OMI Growth', length: '1:25', to: '/work/omi-lead-intake', where: 'OMI', frame: 'studio-film-omi.jpg', alt: 'A combine harvester cutting through golden wheat' , play: { youtube: 'k7Mh38JEXDM' } },
  { title: 'Black Friday Gift Guide', client: 'Billiard Factory', length: '0:30', to: '/studio/every-month', where: 'Every launch', frame: 'studio-film-black-friday.jpg', alt: 'A woman lines up a shot on a blue pool table, the red ball on the lip of the corner pocket, her family by the fire' , play: { video: '/video/bf-black-friday-tv.mp4', width: 1280, height: 720 } },
  { title: 'New Arrivals', client: 'Billiard Factory', length: '0:31', to: '/work/product-films', where: 'Product films', frame: 'studio-film-new-arrivals.jpg', alt: 'A man lines up a shot on green cloth in a glass room at dusk' , play: { youtube: 'a6SBB8zyits' } },
  { title: 'Holiday Gift Guide', client: 'Billiard Factory', length: '0:30', to: '/studio/every-month', where: 'Every launch', frame: 'studio-film-holiday.jpg', alt: 'A red ribbon and bow on a cream box, the film’s opening frame' , play: { video: '/video/bf-holiday-tv.mp4', width: 1280, height: 720 } },
];

/** Stop 02, the Studio: photo and film made with AI, for brands. The one part of the site that sells a service, and it speaks as "we". */
export const PhotoStudio = () => {
  const stop = stopBySlug('studio');
  usePageMeta({ ...metadata['/studio'], path: '/studio' });
  const [playing, setPlaying] = useState<Film | null>(null);
  const player = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (playing) player.current?.showModal(); }, [playing]);

  return <Layout className="ps-page ps-landing stop-page"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Studio' }]} />
    <main id="main" className="ps-main">
      <StopHeader stop={stop} label="How we help" />
      <section className="ps-hero" aria-labelledby="ps-title">
        <StudioLoop className="ps-hero-film" src="/video/studio-reel.mp4" poster="/images/studio-reel-poster-1280.webp" width={1280} height={720} eager
          label="A silent reel of shots from four films made with AI: PaperBoy for Big Al’s, the C.L. Bailey Factory Event, Custom Built and Shoot Pool, Not People!" />
        <div className="ps-hero-copy">
          <p className="ps-label">The Studio of Untold.works</p>
          <h2 id="ps-title">Six months of campaign photo and film, made with AI.</h2>
          <p className="ps-hero-sub">Directed by people who spent years behind a camera.</p>
          <div className="ps-actions">
            <a className="ps-btn" href="#problems">See what we make <span aria-hidden="true">↓</span></a>
            <a className="ps-btn ps-btn--line" href={STUDIO_PILOT_HREF}>Send us one product photo <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="ps-intro" aria-labelledby="ps-intro-title">
        <p className="ps-label">What we do</p>
        <h2 id="ps-intro-title">Films and photographs for brands that need to be seen this week, not next quarter.</h2>
        <div className="ps-intro-copy">
          <p>We make commercials, product photos and a steady stream of content for every launch. Some of it starts on a set <a href="#camera">with a camera</a>. Some of it starts with AI, directed shot by shot against your real product.</p>
          <p>The tools changed. The taste didn’t. A person picks, cuts and checks every frame before your audience ever sees it.</p>
        </div>
      </section>

      <section id="problems" className="ps-offers" aria-labelledby="ps-offers-title">
        <div className="ps-section-head">
          <h2 id="ps-offers-title" className="ps-h2">What we make.</h2>
          <p>Three problems we hear, and what we make for each. Pick the one that sounds like yours.</p>
        </div>
        <div className="ps-offer-grid">
          <Link to="/studio/commercial" data-tile="/studio/commercial" className="ps-offer plate-burgundy">
            <span className="ps-offer-art"><StudioLoop src="/video/studio-paperboy-tile.mp4" poster="/images/studio-paperboy-tile-poster-800.webp" width={540} height={960} label="PaperBoy rides his red bike with a basket full of PaperBoy packs, then a woman on her porch holds one up, from the final film made with AI" control={false} /></span>
            <span className="ps-offer-text">
              <span className="ps-offer-n">01 · Commercials</span>
              <strong>“We need a commercial and can’t afford a shoot.”</strong>
              <span className="ps-offer-line">A 15 to 60 second film with a cast, locations and music. No crew on location.</span>
              <span className="ps-offer-go">See commercials <span aria-hidden="true">→</span></span>
            </span>
          </Link>
          <Link to="/studio/catalog" data-tile="/studio/catalog" className="ps-offer plate-ochre">
            <span className="ps-offer-art">
              <Img src="studio-cards-table.jpg" alt="A leather card case on a wooden table between three friends laughing over a hand of cards" sizes="(max-width: 767px) 100vw, 33vw" />
              <span className="ps-offer-inset"><span className="ps-offer-chip">Your photo</span><Img src="studio-cards-catalog.jpg" alt="The same card case with two decks, a score pad and pencil, photographed on white" sizes="(max-width: 767px) 40vw, 14vw" /></span>
            </span>
            <span className="ps-offer-text">
              <span className="ps-offer-n">02 · Product photos</span>
              <strong>“Our photos look like a catalog.”</strong>
              <span className="ps-offer-line">Your catalog photo, placed in a room your customer would actually live in.</span>
              <span className="ps-offer-go">See product photos <span aria-hidden="true">→</span></span>
            </span>
          </Link>
          <Link to="/studio/every-month" data-tile="/studio/every-month" className="ps-offer plate-teal">
            <span className="ps-offer-art ps-offer-cycle">
              {months.map((month, index) => <Img key={month} src={`studio-month-${month}.jpg`} alt="" sizes="(max-width: 767px) 100vw, 33vw" style={{ '--i': index } as CSSProperties} />)}
            </span>
            <span className="ps-offer-text">
              <span className="ps-offer-n">03 · Every launch</span>
              <strong>“We launch something every month.”</strong>
              <span className="ps-offer-line">A campaign’s worth of stills and film every month, made to one look.</span>
              <span className="ps-offer-go">See every launch <span aria-hidden="true">→</span></span>
            </span>
          </Link>
        </div>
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

      <section className="ps-questions" aria-labelledby="ps-questions-title">
        <h2 id="ps-questions-title" className="ps-h2">The two questions we hear first.</h2>
        <div className="ps-question-grid">
          {faqFor('/studio').map(([question, answer], index) => <div key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
            <Link className="ps-link" to={questionProof[index][1]}>{questionProof[index][0]} <span aria-hidden="true">→</span></Link>
          </div>)}
        </div>
        <FaqSchema path="/studio" />
      </section>

      <section className="ps-work" aria-labelledby="ps-work-title">
        <div className="ps-section-head">
          <h2 id="ps-work-title" className="ps-h2">Selected work.</h2>
          <p>We Were Here and the Glasper release films were shot with a camera.</p>
        </div>
        <StopCards stop={stop} />
      </section>

      <section id="films" className="ps-films-index" aria-labelledby="ps-films-title">
        <div className="ps-section-head">
          <h2 id="ps-films-title" className="ps-h2">Every film. Press play.</h2>
          <p>Each one plays right here, with sound. The link under it tells the story behind it.</p>
        </div>
        <div className="ps-filmgrid">
          {films.map((film) => <div key={film.title} className="ps-film">
            <button type="button" className="ps-film-art" onClick={() => setPlaying(film)} aria-label={`Play ${film.title}, ${film.length}`}>
              <Img src={film.frame} alt={film.alt} sizes="(max-width: 899px) 50vw, (max-width: 1099px) 33vw, 25vw" />
              <span className="ps-film-play" aria-hidden="true">▶ {film.length}</span>
            </button>
            <strong>{film.title}</strong>
            <span className="ps-film-meta">{film.client} · {film.length}</span>
            <Link className="ps-film-where" to={film.to}><em>The story</em>{film.where}{'\u00a0'}<span aria-hidden="true">→</span></Link>
          </div>)}
          <a href={STUDIO_BRIEF_HREF} className="ps-film ps-film--next plate-orange">
            <span className="ps-film-art"><span className="ps-film-next">Your film next.</span></span>
            <strong>Tell us what you’re launching.</strong>
            <span className="ps-film-meta">The product, the date and where it runs.</span>
            <span className="ps-film-where">Start a brief{'\u00a0'}<span aria-hidden="true">→</span></span>
          </a>
        </div>
        <dialog ref={player} className="ps-player" aria-label={playing ? `${playing.title}, ${playing.client}` : 'Film'} onClose={() => { if (!player.current?.open) setPlaying(null); }}>
          {playing && <>
            <div className="ps-player-bar">
              <p><strong>{playing.title}</strong> {playing.client} · {playing.length}</p>
              <button type="button" onClick={() => player.current?.close()}>Close <span aria-hidden="true">✕</span></button>
            </div>
            {'video' in playing.play
              ? <video className="ps-player-film" src={playing.play.video} width={playing.play.width} height={playing.play.height} style={{ aspectRatio: `${playing.play.width} / ${playing.play.height}` }} controls autoPlay playsInline />
              : <iframe className="ps-player-film ps-player-film--wide" src={`https://www.youtube-nocookie.com/embed/${playing.play.youtube}?autoplay=1&playsinline=1&rel=0`} title={playing.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}
          </>}
        </dialog>
      </section>

      <section id="camera" className="ps-camera" aria-labelledby="ps-camera-title">
        <div className="ps-section-head">
          <h2 id="ps-camera-title" className="ps-h2">When it has to be real, we bring a camera.</h2>
          <p>Years behind the camera taught us lenses, light, locations, wardrobe, the edit and the music. Now all of it goes into the direction.</p>
        </div>
        <StudioLoop className="ps-camera-reel" src="/video/studio-camera-reel.mp4" poster="/images/studio-camera-reel-poster-1280.webp" width={1280} height={720}
          label="A silent reel from two films shot with a camera: a grower with a farm tool on his shoulder in a dry field, R+R=NOW players on sax and keys, the NorCal team against the San Francisco skyline, and growers working among tall plants" />
        <Billing rows={[
          ['We Were Here', <>NorCal Cannabis Company. Directed by Joshua Semolik. <Link to="/work/we-were-here">See the film</Link></>],
          ['R+R=NOW', <>Robert Glasper, Blue Note. Directed, shot and edited by Joshua Semolik. <Link to="/work/robert-glasper-blue-note#release-films">See the film</Link></>],
          ['Made', 'Shot with a camera, before AI'],
        ]} />
      </section>

      <StudioClose />

      <section className="ps-stop" aria-label="The Studio in the chain">
        <ThroughLine stop={stop} />
        <StopNav stop={stop} />
      </section>
    </main><Footer /></Layout>;
};
