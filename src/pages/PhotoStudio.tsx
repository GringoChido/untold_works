import { FilmLink } from '../components/FilmLink';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { StudioOffers, StudioProduction, StudioQuestions } from '../components/StudioProduction';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { StudioOpening, StudioSpot, StudioStudy, StudioInvitation } from '../components/StudioStory';
import { StopCards, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { STUDIO_BRIEF_HREF } from '../site';
import './PhotoStudio.css';
import './StudioStory.css';

type Play = { video: string; width: number; height: number } | { youtube: string };
type Film = { title: string; client: string; length: string; to: string; where: string; frame: string; alt: string; play: Play };

/** The film index opens the selected film on request and links to its production story. */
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

const supperClub = films.find(film => film.client === 'Succabone Supper Club')!;

export const PhotoStudio = () => {
  const stop = stopBySlug('studio');
  usePageMeta({ ...metadata['/studio'], path: '/studio' });
  const [playing, setPlaying] = useState<Film | null>(null);
  const player = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (playing) player.current?.showModal(); }, [playing]);

  return <Layout className="ps-page ps-landing stop-page"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Studio' }]} />
    <main id="main" className="ps-main">
      <StudioOpening stop={stop} />
      <StudioOffers />
      <StudioSpot onPlay={() => setPlaying(supperClub)} />
      <StudioStudy />
      <StudioProduction cameraLine={stop.aiLine} />

      <section id="proof" className="ps-work" aria-labelledby="ps-work-title">
        <div className="ps-section-head">
          <h2 id="ps-work-title" className="ps-h2">Selected work.</h2>
          <p>What we set out to do, the choices we made and how the work turned out.</p>
        </div>
        <StopCards stop={stop} />
      </section>

      <section id="films" className="ps-films-index" aria-labelledby="ps-films-title">
        <div className="ps-section-head">
          <h2 id="ps-films-title" className="ps-h2">Every film. Press play.</h2>
          <p>Choose a film to play it with sound. Open the story below it for the brief, production decisions and credits.</p>
        </div>
        <div className="ps-filmgrid">
          {films.map((film) => <div key={film.title} className="ps-film">
            <button type="button" className="ps-film-art" onClick={() => setPlaying(film)} aria-label={`Play ${film.title}, ${film.length}`}>
              <Img src={film.frame} alt={film.alt} sizes="(max-width: 899px) 50vw, (max-width: 1099px) 33vw, 25vw" />
              <span className="ps-film-play" aria-hidden="true">▶ {film.length}</span>
            </button>
            <strong><FilmLink src={'video' in film.play ? film.play.video : 'https://www.youtube-nocookie.com/embed/' + film.play.youtube}>{film.title}</FilmLink></strong>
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

      <StudioQuestions path="/studio" />
      <StudioInvitation />

      <section className="ps-stop" aria-label="The Studio in the chain">
        <ThroughLine stop={stop} />
        <StopNav stop={stop} />
      </section>
    </main><Footer /></Layout>;
};
