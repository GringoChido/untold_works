import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { useProjectEmail } from '../components/ProjectInquiries';
import { usePageMeta } from '../hooks/usePageMeta';
import metadata from '../data/seo.json';
import { EMAIL, LINKEDIN_URL, LOCATION, PHONE_DISPLAY, PHONE_HREF, ROLE_CONTACT_HREF } from '../site';
import './ConnectedOffer.css';
import './Contact.css';

const openers = [
  'Our customers love us. We’re having a hard time explaining why.',
  'We launch in six weeks. Ask three of us why it matters and you’ll get three different answers.',
  'We rebuilt the website. The phone’s still quiet.',
  'We doubled our leads. Sales haven’t moved.',
];

function DirectEmail({ href }: { href: string }) {
  const address = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');

  useEffect(() => {
    if (status !== 'copied') return;
    const timer = window.setTimeout(() => setStatus('ready'), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('copied');
    } catch {
      const selection = window.getSelection();
      if (selection && address.current) {
        selection.removeAllRanges();
        selection.selectAllChildren(address.current);
      }
      setStatus('manual');
    }
  }

  return <div className="ct-email">
    <a className="ct-address" href={href}><span ref={address}>{EMAIL}</span></a>
    <button type="button" className="ct-copy" aria-label={status === 'copied' ? 'Copied' : 'Copy email'} onClick={copyEmail}>
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
        {status === 'copied' ? <path d="M3 10l5 5L17 5"/> : <><rect x="7" y="7" width="10.5" height="11"/><path d="M13 4V2H2.5v11H5"/></>}
      </svg>
      <span>{status === 'copied' ? 'Copied' : 'Copy email'}</span>
    </button>
    <span role="status" className={status === 'manual' ? 'ct-help' : 'sr-only'}>
      {status === 'manual' ? 'Copy the address above using your device’s Copy command.' : status === 'copied' ? 'Email address copied.' : ''}
    </span>
  </div>;
}

export const Contact = () => {
  usePageMeta({ ...metadata['/contact'], path: '/contact' });
  const email = useProjectEmail();
  return <Layout className="offer-site">
    <Header crumbs={[{ label: 'Contact' }]} />
    <main id="main" className="pf-contact">
      <section className="ct-hero" aria-labelledby="contact-title">
        <div>
          <p className="ct-label">Contact · Joshua Semolik</p>
          <h1 id="contact-title">What’s the conversation your team keeps having?</h1>
        </div>
        <div className="ct-intro">
          <p className="ct-lede">Maybe your business has changed and your story hasn’t caught up. Or you’re about to launch something and you’re still figuring out what to say.</p>
          <p className="ct-invite">I’d love to hear what’s going on.</p>
          <DirectEmail href={email} />
          <div className="ct-details"><a href={PHONE_HREF}>{PHONE_DISPLAY}</a><span>{LOCATION}</span></div>
        </div>
      </section>
      <section className="ct-start" aria-labelledby="start-title">
        <div>
          <h2 id="start-title">Sometimes it starts with a single sentence.</h2>
          <p>You don’t need a finished brief. Send me a few lines about what you’d like to change. If there’s a date on the calendar, include that too.</p>
          <p>I’ll tell you where I’d start.</p>
          <a className="pf-btn" href={email}>Let’s talk <span aria-hidden="true">↗</span></a>
        </div>
        <div className="ct-examples">
          <p className="ct-label" id="draft-label">Pick a line to start an email draft</p>
          <ul aria-labelledby="draft-label">
            {openers.map(line => <li key={line}>
              <a href={email + (email.includes('?') ? '&' : '?') + 'body=' + encodeURIComponent(line + '\r\n\r\n')}>
                <span>“{line}”</span><span className="ct-arrow" aria-hidden="true">↗</span>
              </a>
            </li>)}
          </ul>
        </div>
      </section>
      <section className="ct-leadership" aria-labelledby="leadership-title">
        <h2 id="leadership-title">Looking for someone to lead?</h2>
        <div>
          <p>If you’re hiring a creative or marketing lead, tell me about the team. What would you like to be different a year from now?</p>
          <div className="ct-links">
            <a className="pf-link" href={ROLE_CONTACT_HREF}>Talk about a role <span aria-hidden="true">↗</span></a>
            <Link className="pf-link" to="/resume">View my résumé <span aria-hidden="true">→</span></Link>
            <a className="pf-link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </Layout>;
};
