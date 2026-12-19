import { useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FaqSchema, faqFor } from '../components/Faq';
import { WebsiteScreens } from '../components/WebsiteScreens';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import metadata from '../data/seo.json';
import { webDoors } from '../data/websites';
import { usePageMeta } from '../hooks/usePageMeta';
import { EMAIL } from '../site';
import './Websites.css';
import './WebsitePage.css';

type WebPath = '/websites' | typeof webDoors[number]['to'];
type Email = { subject: string; action: string; brief: string };
const emailLink = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export function WebsiteActions({ email, showWork = false }: { email: Email; showWork?: boolean }) {
  const processLink = <Link className="pf-link" to="#process">How I work <span aria-hidden="true">↓</span></Link>;
  return (
    <div className="ws-actions">
      <a className="pf-btn" href={emailLink(email.subject)}>{email.action} <span aria-hidden="true">↗</span></a>
      {showWork ? <span className="ws-action-links">
        {processLink}
        <Link className="pf-link" to="#proof">See the work <span aria-hidden="true">↓</span></Link>
      </span> : processLink}
    </div>
  );
}

export function WebsiteClose({ path, email, questions }: { path: WebPath; email: Email; questions: string }) {
  return (
    <>
      <section className="ws-questions" aria-labelledby="ws-questions-title">
        <h2 className="ws-heading" id="ws-questions-title">{questions}</h2>
        <div>
          {faqFor(path).map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <FaqSchema path={path} />
      </section>
      <section className="pf-next ws-close" aria-labelledby="case-next-title">
        <div className="pf-next-hire">
          <h2 id="case-next-title">Tell me what you’re working on.</h2>
        </div>
        <div>
          <p>{email.brief}</p>
          <div className="pf-next-actions">
            <a className="pf-btn" href={emailLink(email.subject)}>{EMAIL} <span aria-hidden="true">↗</span></a>
            {path !== '/websites' && <Link className="pf-link" to="/websites#web-doors-title"><span aria-hidden="true">←</span> All website services</Link>}
          </div>
        </div>
      </section>
    </>
  );
}

type Method = {
  photo?: ReactNode;
  title: string;
  intro: string;
  takeaway: { title: string; label: string; lines: string[] };
  steps: { title: string; work: string; follow?: string; output: string }[];
};

function Takeaway({ title, label, lines }: Method['takeaway']) {
  const [status, setStatus] = useState('');
  const text = useRef<HTMLDivElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setStatus('Copied');
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setStatus('Select the text and copy it manually.');
    }
  }
  return (
    <aside className="ws-takeaway" aria-labelledby="takeaway-title">
      <h3 id="takeaway-title">{title}</h3>
      <div ref={text}>{lines.map((line) => <p key={line}>{line}</p>)}</div>
      <div className="ws-copy">
        <button type="button" onClick={copy}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M5 14H2V2h11v3" /><rect x="6" y="6" width="11" height="12" />
          </svg>
          {label}
        </button>
        <span role="status">{status}</span>
      </div>
    </aside>
  );
}

export function WebsiteMethod({ title, intro, steps, takeaway, photo }: Method) {
  return (
    <section className="ws-method" id="process" aria-labelledby="process-title">
      <div>
        <p className="ws-kicker">How I work</p>
        <h2 id="process-title" className="ws-heading">{title}</h2>
        <p className="ws-intro">{intro}</p>
        <Link className="pf-link" to="#tools">Tools and skills <span aria-hidden="true">↓</span></Link>
      </div>
      {photo}
      <ol role="list">
        {steps.map(({ title, work, output, follow }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{work}</p>
            {follow && <p>{follow}</p>}
            <p className="ws-output"><strong>You get</strong> {output}</p>
          </li>
        ))}
      </ol>
      <Takeaway {...takeaway} />
    </section>
  );
}

type WebsitePageProps = {
  path: Exclude<WebPath, '/websites'>;
  title: string;
  problem: string;
  help: string;
  email: Email;
  questions: string;
  method: Method;
  tools: { title: string; items: [skill: string, tool: string, application: string][] };
  example: ReactNode;
  feature: {
    project: string; to: string; headline: string; copy: string; link: string;
    image: { src: string; alt: string; width: number; height: number };
  };
  moreWork: ReactNode;
  children: ReactNode;
};

export function WebsitePage({ path, title, problem, help, email, questions, method, tools, example, feature, moreWork, children }: WebsitePageProps) {
  usePageMeta({ ...metadata[path], path });
  const door = webDoors.find((item) => item.to === path)!;
  const { src, alt, width, height } = feature.image;

  return (
    <Layout className="stop-page web-service">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Websites', to: '/websites' }, { label: title }]} />
      <main id="main" className="flex flex-col">
        <header className="stop-head">
          <div>
            <span className="stop-head-n">03 / Websites</span>
            <h1>{title}</h1>
          </div>
          <div>
            <p className="stop-head-line">{problem}</p>
            <p className="stop-lead"><span>How I help</span> {help}</p>
            <WebsiteActions email={email} />
          </div>
        </header>

        {children}
        <WebsiteMethod {...method} />

        <section className="ws-tools rb-band rb-band--ink" id="tools" aria-labelledby="tools-title">
          <p className="ws-kicker">Tools and skills</p>
          <h2 className="ws-heading" id="tools-title">{tools.title}</h2>
          <ul>
            {tools.items.map(([skill, tool, application]) => (
              <li key={skill}>
                <p className="ws-tool">{tool}</p>
                <h3>{skill}</h3>
                <p>{application}</p>
              </li>
            ))}
          </ul>
        </section>

        {example}
        <section id="proof" className="ws-proof" aria-labelledby="proof-title">
          <h2 id="proof-title" className="ws-kicker">The work behind it</h2>
          <Link className={`web-feature ${door.plate}`} to={feature.to} data-tile={feature.to} aria-labelledby="feature-project feature-link">
            <div className="web-feature-copy">
              <p className="web-door-n" id="feature-project">{feature.project}</p>
              <h3>{feature.headline}</h3>
              <p>{feature.copy}</p>
              <span className="web-door-action" id="feature-link">{feature.link} <span aria-hidden="true">→</span></span>
            </div>
            <img src={src} alt={alt} width={width} height={height} loading="lazy" />
          </Link>
          <WebsiteScreens path={path} />
          {moreWork}
        </section>
        <WebsiteClose path={path} email={email} questions={questions} />
      </main>
      <Footer />
    </Layout>
  );
}
