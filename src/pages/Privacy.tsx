import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { usePageMeta } from '../hooks/usePageMeta';
import metadata from '../data/seo.json';
import { EMAIL } from '../site';
import './ConnectedOffer.css';
import './Privacy.css';

export const Privacy = () => {
  usePageMeta({ ...metadata['/privacy'], path: '/privacy' });
  return <Layout className="offer-site"><Header crumbs={[{ label: 'Privacy' }]} /><main id="main" className="site-privacy">
    <p className="pf-meta">Site privacy<span>Updated December 10, 2026</span></p>
    <h1>What this site collects.</h1>
    <p>This page explains how the Untold.works website handles visits and inquiries.</p>
    <section><h2>When you get in touch</h2><p>Email links open your email app. Sending a message shares your email address and the information you choose to include with Joshua Semolik at Untold.works, so he can respond to your inquiry. A link from a project page may include that project’s name in the subject line; you can change it before sending.</p></section>
    <section><h2>Basic site activity</h2><p>The site records clicks that open a project from the homepage and clicks on its email links. The event record contains the event type, page path and relevant project path. It does not include the contents of an email, and this activity feature does not use cookies or a persistent visitor ID.</p><p>Netlify hosts the site and processes web requests and server logs to deliver and operate it. These requests can include technical information such as an IP address. See <a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer">Netlify’s privacy policy</a> for its practices.</p></section>
    <section><h2>Films and external services</h2><p>This site serves its own fonts and most images and films. On the R+R=NOW film page, your browser connects to YouTube when the page opens to load its privacy-enhanced player. Elsewhere, embedded YouTube players load when you choose to play a film. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s privacy policy</a> for more information. Links to other websites are subject to those sites’ own practices.</p></section>
    <section><h2>Questions about your information</h2><p>Contact <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with a question or a request about information you have shared.</p></section>
  </main><Footer /></Layout>;
};
