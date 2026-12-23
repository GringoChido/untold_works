import { useEffect, useRef, useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import profile from './profile.json';
import '../HomePortfolio.css';
import './Hiring.css';

const { name, role, email, phone, linkedin } = profile;
const pdf = '../Joshua-Semolik-Resume.pdf';
const mail = 'mailto:' + email;
const tel = 'tel:' + phone.replace(/[^+0-9]/g, '');
type Page = 'about' | 'resume' | 'contact';
function Link({ href, children }: { href: string; children: string }) {
  return <a className="ulink" href={href}>{children} <Arrow direction="ne" /></a>;
}
function About() {
  return (
    <header className="hire-profile" id="path">
      <p className="hire-label">About</p>
      <div className="hire-name">
        <h1>{name}</h1>
        <p className="hire-position">{role}</p>
      </div>
      <div className="hire-bio">
        <p className="hire-intro">
          I help business leaders decide where to invest in AI. Then I work with the
          people doing the job to build the software and put it into daily use.
        </p>
        <p>
          I started at NBA Entertainment more than 25 years ago. Storytelling took me from the edit
          room to leading creative teams and launching products around the world.
        </p>
        <p>
          As a creative director, I often had to wait for a developer to test an idea.
          With AI, I can build the first version myself and watch people use it before
          the company commits to a rollout.
        </p>
        <div className="hire-actions">
          <Link href="../how-i-work/index.html">How I Work</Link>
          <Link href="../work/index.html">Selected work</Link>
        </div>
      </div>
    </header>
  );
}
function Download() {
  return <a className="hire-download" download="Joshua-Semolik-Resume.pdf" href={pdf}>
    Download résumé <span>PDF</span><Arrow direction="d" />
  </a>;
}
function Resume() {
  return (
    <>
      <header className="hire-heading">
        <p className="hire-label">Résumé</p>
        <h1>{name}</h1>
        <div className="hire-role"><p>{role}</p><Download /></div>
        <div className="hire-details">
          <a href={mail}>{email}</a><a href={tel}>{phone}</a>
          <a href={linkedin} rel="me">LinkedIn <Arrow direction="ne" /></a>
        </div>
        <p className="hire-intro">{profile.summary}</p>
      </header>
      <section aria-labelledby="resume-experience" className="hire-history">
        <h2 id="resume-experience">Experience</h2>
        {profile.positions.map(job => (
          <article className="hire-row" key={job.company}>
            <div>
              <h3>{job.company}</h3>
              {job.title && <p>{job.title}</p>}
              <p className="hire-date">{job.period}</p>
              {job.note && <small>{job.note}</small>}
            </div>
            <div>
              {job.points.map(point => <p key={point}>{point}</p>)}
              {job.work && <div className="hire-actions">{job.work.map(([label, path, anchor]) =>
                <Link key={path} href={'../'+path+'/index.html'+(anchor ? '#'+anchor : '')}>{label}</Link>
              )}</div>}
            </div>
          </article>
        ))}
      </section>
      <section className="hire-row hire-study">
        <h2>Education</h2>
        <div>{profile.education.map(([school,course,period]) =>
          <p key={school}><strong>{school}</strong>{course}{period && <small>{period}</small>}</p>)}</div>
      </section>
      <section className="hire-row hire-study">
        <h2>Languages</h2>
        <div><p>{profile.languages}</p><Download /></div>
      </section>
    </>
  );
}
const starters = [
  'Several teams are trying AI. Which uses are worth funding?',
  'Our pilot works, but the team still relies on one person to run it.',
  'Marketing can create content faster than the team can check it.',
  'Sales and Marketing disagree about which leads turned into customers.',
];
function Contact() {
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');
  const address = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (status !== 'copied') return;
    const timer = window.setTimeout(() => setStatus('ready'), 3200);
    return () => window.clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setStatus('manual');
    }
  }
  return (
    <>
      <header className="hire-heading hire-contact">
        <p className="hire-label">{name} / {role}</p>
        <h1>Let’s talk.</h1>
        <div className="hire-split">
          <div>
            <p className="hire-intro">I’m open to full-time roles leading AI transformation, particularly in marketing operations and digital product development.</p>
            <div className="hire-actions">
              <Link href={mail+'?subject='+encodeURIComponent('AI Transformation Lead opportunity')}>Talk about a role</Link>
              <Link href="../resume/index.html">View résumé</Link>
            </div>
          </div>
          <div className="hire-direct">
            <a href={mail} ref={address}>{email}</a>
            <button className="hire-copy" type="button" onClick={copy}>
              {status === 'copied' ? 'Copied' : 'Copy email'}
            </button>
            <span role="status">{status === 'manual' ? 'Address selected. Use your device’s Copy command.' : status === 'copied' ? 'Email address copied.' : ''}</span>
            <a href={tel}>{phone}</a>
            <a href={linkedin} rel="me">LinkedIn <Arrow direction="ne" /></a>
          </div>
        </div>
      </header>
      <details className="hire-projects">
        <summary>Have a project in mind?</summary>
        <p>Choose a starting line. You can edit it in your email app before you send it.</p>
        {starters.map(line => <a key={line} href={mail+'?subject=Project%20inquiry&body='+encodeURIComponent(line+'\r\n\r\n')}>
          {line}<Arrow direction="ne" />
        </a>)}
      </details>
    </>
  );
}
export function Hiring({page}: {page: Page}) {
  const actions = usePanels();
  return (
    <div id="uw-covers">
      <Symbols />
      <Masthead homeURL="../index.html" actions={actions} current={page} />
      <main className="uw-in hire" id="main" tabIndex={-1} data-hiring={page}>
        {page === 'about' ? <About /> : page === 'resume' ? <Resume /> : <Contact />}
        <footer>
          <a className="hire-next" href={page === 'contact' ? '../work/index.html' : '../contact/index.html'}>
            {page === 'contact' ? 'Explore the work' : 'Let’s talk'} <Arrow direction="ne" />
          </a>
          <div className="hire-base">
            {page === 'about' ? <Link href="../resume/index.html">View résumé</Link> : <Link href="../about/index.html">About Joshua</Link>}
            <a href={mail}>{email}</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
