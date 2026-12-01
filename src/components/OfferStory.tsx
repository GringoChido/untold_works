import { Link } from 'react-router-dom';
import { engagements } from '../data/offer';
import { PHONE_DISPLAY, PHONE_HREF } from '../site';
import '../pages/ConnectedOffer.css';
import '../pages/CreativeDirection.css';

export function EngagementOverview() {
  return <div className="offer-engagements">{engagements.map(item => <article key={item.id}><figure className="engagement-portrait"><img src={item.image} alt={item.alt} width="1400" height="1750" loading="lazy" /></figure>
    <p className="offer-kicker">{item.label}</p><h3>{item.title}</h3><p>{item.fit}</p>
    <Link className="offer-text-link" to="/contact">Explore this way of working</Link>
  </article>)}<p className="people-caption">AI-created illustrative scenes, not client portraits.</p></div>;
}

export function OfferContact({ website = false, visual = false }: { website?: boolean; visual?: boolean }) {
  if (visual) return <section className="reference-contact" id="contact" aria-labelledby="next-title">
    <picture className="reference-contact-image"><source media="(max-width: 760px)" srcSet="/images/people/construction.jpg" /><img src="/images/people/construction-wide.jpg" alt="AI-created lifestyle scene of a business owner reviewing a tablet on a building site" loading="lazy" width="1920" height="1080" /></picture>
    <div className="reference-contact-copy"><p className="offer-kicker">Your next project</p><h2 id="next-title">What’s<br />next<span>?</span></h2><p className="reference-contact-question">What are you trying to make happen, and where does it get stuck today?</p><a href="mailto:joshua@untold.works?subject=Let%E2%80%99s%20discuss%20a%20project">joshua@untold.works <span aria-hidden="true">↗</span></a></div>
  </section>;
  return <section className="offer-contact" id="contact"><p className="offer-kicker">Start a conversation</p>
    <div className="offer-split"><h2>{website ? <>What should your<br />next website do?</> : <>What are you trying<br />to make happen?</>}</h2><div><p>{website ? 'Send your current website and a few lines about what needs to change. Include a deadline or budget if you have one.' : 'Tell us what you want to change and where it gets stuck today. A few lines, a link or a launch date is enough to start.'}</p>
    <a className="offer-button" href={'mailto:joshua@untold.works?subject=' + encodeURIComponent(website ? 'Website design and rebuild inquiry' : 'Let’s discuss a project')}>{website ? 'Discuss your website' : 'Talk with Joshua'}</a>
    <p className="offer-note">Strategy, the build and the evidence of how it performs. We agree the scope, responsibilities, timing and investment together.</p><a className="offer-text-link" href={PHONE_HREF}>Call {PHONE_DISPLAY}</a></div></div>
  </section>;
}
