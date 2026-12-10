import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { useProjectEmail } from '../components/ProjectInquiries';
import { usePageMeta } from '../hooks/usePageMeta';
import metadata from '../data/seo.json';
import { EMAIL, HEADLINE, LINKEDIN_URL, LOCATION, PHONE_DISPLAY, PHONE_HREF } from '../site';
import './ConnectedOffer.css';
import './Contact.css';

const helpful = [
  ['What you need.', 'A new or rebuilt site, a launch, a campaign, films and photos, or a team ready to work with AI.'],
  ['What a win looks like.', 'More inquiries, a launch on time, a site your team can change on its own.'],
  ['When you need it.', 'A date, a season or a sale. The plan works back from there.'],
] as const;

export const Contact = () => {
  usePageMeta({ ...metadata['/contact'], path: '/contact' });
  const email = useProjectEmail();
  return <Layout className="offer-site pf-contact"><Header crumbs={[{ label: 'Contact' }]} /><main id="main">
    <section className="pf-contact-hero" aria-labelledby="contact-title">
      <p className="pf-meta">Joshua Semolik<span>{HEADLINE.split(' | ').map((part, i) => <span key={part} className="inline-block">{i > 0 && <span aria-hidden="true">&nbsp;|&nbsp;</span>}{part}</span>)}</span></p>
      <h1 id="contact-title">What are you working on?</h1>
      <div className="pf-contact-grid">
        <div className="pf-contact-say">
          <p className="pf-contact-lede">Tell me where you’re stuck. I’ll start from your goal, build it with AI and teach your team to keep it going.</p>
          <p>Hiring for a full-time leadership role? Send the role and a little about your team to the same email below.</p>
          <div className="pf-contact-ask">
            <h2 id="contact-help-title">A few lines are enough to start.</h2>
            <dl>{helpful.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
          </div>
        </div>
        <ul className="pf-contact-channels">
          <li><span>Email</span><a href={email}>{EMAIL} <span aria-hidden="true">↗</span></a></li>
          <li><span>LinkedIn</span><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me">linkedin.com/in/semolik <span aria-hidden="true">↗</span></a></li>
          <li><span>Résumé</span><Link to="/resume">Read the résumé <span aria-hidden="true">→</span></Link></li>
          <li><span>Phone</span><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></li>
          <li><span>Location</span><p>{LOCATION}</p></li>
        </ul>
      </div>
    </section>
  </main><Footer /></Layout>;
};
