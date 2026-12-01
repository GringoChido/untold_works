import { Link, useLocation } from 'react-router-dom';
import { nextCase } from '../data/portfolio';
import { EMAIL, LINKEDIN_URL, ROLE_CONTACT_HREF } from '../site';

type NextItem = { to: string; label: string; line: string; image?: string; credit?: string; kicker?: string };

/** Closes a case: the next case, then the hiring invitation with résumé, email and LinkedIn. */
export function CaseNext({ next, heading = 'Let’s talk about your team.' }: { next?: NextItem; heading?: string }) {
  const { pathname } = useLocation();
  const item: NextItem = next ?? nextCase(pathname);
  return <section className="pf-next" aria-labelledby="case-next-title">
    <Link to={item.to} className="pf-next-case">
      {item.image && <span className="pf-next-image"><img src={item.image} alt="" width="800" height="500" loading="lazy" decoding="async" /></span>}
      {item.credit && <span className="pf-next-credit" aria-hidden="true">{item.credit}</span>}
      <span className="pf-next-copy"><span className="pf-next-kicker">{item.kicker ?? 'Next case'}</span><strong>{item.label} <span className="pf-next-arrow" aria-hidden="true">→</span></strong><span>{item.line}</span></span>
    </Link>
    <div className="pf-next-hire">
      <h2 id="case-next-title">{heading}</h2>
      <p>I’m exploring full-time leadership roles in integrated marketing, creative direction and applied AI.</p>
      <ul className="pf-next-actions">
        <li><a className="pf-btn" href={ROLE_CONTACT_HREF}>{EMAIL} <span aria-hidden="true">↗</span></a></li>
        <li><Link className="pf-btn pf-btn--line" to="/resume">Résumé <span aria-hidden="true">→</span></Link></li>
        <li><a className="pf-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
        <li><Link className="pf-link" to="/work">All work <span aria-hidden="true">→</span></Link></li>
      </ul>
    </div>
  </section>;
}
