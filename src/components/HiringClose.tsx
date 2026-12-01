import { Link } from 'react-router-dom';

/** One invitation for project clients and hiring teams. */
export function HiringClose() {
  return <section className="reference-contact pf-close" id="contact" aria-labelledby="next-title">
    <picture className="reference-contact-image"><img src="/images/blue-note-la-band-1600.webp" srcSet="/images/blue-note-la-band-800.webp 800w, /images/blue-note-la-band-1600.webp 1600w, /images/blue-note-la-band-2400.webp 2400w" sizes="100vw" alt="Robert Glasper and his band on the red-curtained stage at Blue Note Los Angeles" loading="lazy" width="1600" height="1200" /></picture>
    <div className="reference-contact-copy">
      <h2 id="next-title">What’s<br />next<span>?</span></h2>
      <p className="reference-contact-question">What are you working on?</p>
      <p className="pf-close-copy">A project that needs a fresh direction. A team looking for its next creative leader. Let’s start with what you need.</p>
      <Link className="pf-close-mail" to="/contact">Let’s talk <span aria-hidden="true">→</span></Link>
    </div>
    <p className="pf-close-credit">Blue Note Los Angeles · Opening night · Photograph: Todd Cooper.</p>
  </section>;
}
