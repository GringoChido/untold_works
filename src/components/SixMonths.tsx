import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { firstSixMonths } from '../data/portfolio';

/** The dated strip. It records what the engagement shipped or prepared, never what one person did alone. */
export const SixMonths = ({ id = 'first-six-months', children }: { id?: string; children?: ReactNode }) => (
  <section className="six-months" id={id} aria-labelledby={`${id}-title`}>
    <div className="six-months-head">
      <h2 id={`${id}-title`}>The first six months.</h2>
      {children}
      <Link className="pf-link six-months-more" to="/first-six-months">See it on one calendar <span aria-hidden="true">→</span></Link>
    </div>
    <ol className="six-months-strip">
      {firstSixMonths.map((item) => (
        <li key={item.when + item.what}>
          <span className="six-months-when">{item.when}</span>
          {'to' in item ? <Link to={item.to}>{item.what}</Link> : <span className="six-months-what">{item.what}</span>}
        </li>
      ))}
    </ol>
  </section>
);
