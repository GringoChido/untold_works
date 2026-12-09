import { Link } from 'react-router-dom';
import { EMAIL, LINKEDIN_URL, ROLE_CONTACT_HREF } from '../site';

/** The home close: one invitation for hiring teams, under the Blue Note London grand opening marquee. */
export function HiringClose() {
  return <section className="reference-contact pf-close" id="contact" aria-labelledby="next-title">
    <picture className="reference-contact-image"><img src="/images/blue-note-london-storefront-1600.webp" srcSet="/images/blue-note-london-storefront-800.webp 800w, /images/blue-note-london-storefront-1600.webp 1600w, /images/blue-note-london-storefront-2400.webp 2400w" sizes="100vw" alt="Guests at the doors of Blue Note London under its lit Grand Opening marquee" loading="lazy" width="1600" height="1067" /></picture>
    <div className="reference-contact-copy">
      <h2 id="next-title">What’s<br />next<span>?</span></h2>
      <p className="reference-contact-question">Let’s talk about your team.</p>
      <ul className="pf-close-actions">
        <li><a className="pf-btn" href={ROLE_CONTACT_HREF}>{EMAIL} <span aria-hidden="true">↗</span></a></li>
        <li><Link className="pf-btn pf-btn--line" to="/resume">Résumé <span aria-hidden="true">→</span></Link></li>
        <li><a className="pf-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
      </ul>
    </div>
    <p className="pf-close-credit">Blue Note London · Grand opening · Photograph: Rob Jones.</p>
  </section>;
}
