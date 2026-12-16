import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import films from '../data/films.json';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { STUDIO_BRIEF_HREF } from '../site';
import './PhotoStudio.css';
import './FilmPage.css';

const runningTime = (duration: string) => {
  const [, minutes, seconds] = /^PT(?:(\d+)M)?(\d+)S$/.exec(duration)!;
  return `${minutes ?? 0}:${seconds.padStart(2, '0')}`;
};

export const FilmPage = ({ slug }: { slug: string }) => {
  const film = films.find((item) => item.id === slug)!;
  const meta = metadata[film.watchPath as keyof typeof metadata];
  const { width, height, src, alt } = meta.image;
  usePageMeta({ ...meta, path: film.watchPath });

  return <Layout className="ps-page film-page">
    <Header crumbs={[{ label: 'Studio', to: '/studio' }, { label: film.title }]} />
    <main id="main">
      <article className={height > width ? 'film-watch film-watch--vertical' : 'film-watch'}>
        <header className="film-heading">
          <p className="lbl">{film.client}</p>
          <h1>{film.title}</h1>
          <p className="film-runtime">{film.format} <span>·</span> {runningTime((film.full ?? film).duration)}</p>
        </header>
        <figure className="film-screen">
          {film.full ? <>
            <iframe title={`${film.client} · ${film.title}, full film`} src={film.full.embedUrl}
              width={width} height={height} referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            <figcaption><a className="pf-link" href={film.full.embedUrl.replace('www.youtube-nocookie.com/embed/', 'www.youtube.com/watch?v=')}
              target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a></figcaption>
          </> : <video controls playsInline preload="metadata" width={width} height={height}
            aria-label={`${film.client} · ${film.title}`} poster={src} src={film.contentUrl}>
            <track kind="captions" srcLang="en" label="English" src={`/captions/${film.id}.vtt`} />
          </video>}
        </figure>
        <div className="film-credit">
          <p>{film.credit}</p>
          <Link className="pf-link" to={film.storyPath ?? film.pages[0]}>{film.story} <span aria-hidden="true">→</span></Link>
        </div>
      </article>
      <section className="film-notes" aria-label="Film notes">
        <div><h2 className="lbl">Behind the film</h2><p>{film.notes}</p></div>
        <div>
          <h2 className="lbl">On screen</h2><p>{film.scenes}</p>
          {film.full && <img src={src} width={width} height={height} alt={alt} loading="lazy" />}
        </div>
      </section>
      <div className="film-close">
        <Link to="/studio#films" className="pf-link"><span aria-hidden="true">←</span> More films</Link>
        <a className="ps-btn" href={STUDIO_BRIEF_HREF}>Start a brief <span aria-hidden="true">↗</span></a>
      </div>
    </main>
    <Footer />
  </Layout>;
};
