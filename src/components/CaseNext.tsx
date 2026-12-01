import { Link, useLocation } from 'react-router-dom';
import { nextLead, type ProjectEntry } from '../data/categories';
import { EMAIL, LINKEDIN_URL, ROLE_CONTACT_HREF } from '../site';
import { ProjectCard } from './ProjectCard';

/** Closes a page: the next lead project's card, then the hiring invitation with email, résumé and LinkedIn. */
export function CaseNext({ next, heading = 'Let’s talk about your team.' }: { next?: ProjectEntry | null; heading?: string }) {
  const { pathname } = useLocation();
  const item = next === undefined ? nextLead(pathname) : next;
  return <section className={`pf-next${item ? '' : ' pf-next--solo'}`} aria-labelledby="case-next-title">
    {item && <div className="pf-next-case">
      <p className="pf-next-kicker">Next case</p>
      <ProjectCard project={item.project} stop={item.stop} size="lead" />
    </div>}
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
