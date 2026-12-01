import { Link, useLocation } from 'react-router-dom';
import { entryFor, stopPath, stops } from '../data/categories';

/** The six stops under the header on every page. The current stop, or a project's home stop, is marked. */
export const ChainRail = () => {
  const { pathname } = useLocation();
  const home = entryFor(pathname)?.stop.slug;
  return (
    <nav className="chain-rail" aria-label="The chain, from concept to Data Studio">
      <ol>
        {stops.map((stop) => {
          const here = pathname === stopPath(stop.slug);
          const filed = !here && stop.slug === home;
          return (
            <li key={stop.slug}>
              <Link to={stopPath(stop.slug)} aria-current={here ? 'page' : filed ? 'true' : undefined} className={filed ? 'is-filed' : undefined}>
                <span className="chain-rail-n">{stop.index}</span> {stop.name}
                {filed && <span className="sr-only"> (this project’s stop)</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
