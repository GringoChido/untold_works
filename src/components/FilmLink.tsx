import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import films from '../data/films.json';

/** Keep the existing player and caption. Its title also opens the full film. */
export const FilmLink = ({ src, children }: { src: string; children: ReactNode }) => {
  const film = films.find((item) => item.contentUrl === src || item.full?.embedUrl === src);
  if (!film) return <>{children}</>;
  return <Link to={film.watchPath} className="film-title-link" title={`Watch ${film.title}`}
    aria-label={`${children} · Watch the full film`}>{children}</Link>;
};
