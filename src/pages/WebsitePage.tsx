import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Faq } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import type { Plate } from '../components/ProblemBoard';
import metadata from '../data/seo.json';
import { webDoors } from '../data/websites';
import { usePageMeta } from '../hooks/usePageMeta';
import { EMAIL } from '../site';
import './Websites.css';
import './WebsitePage.css';

type WebsitePageProps = {
  path: typeof webDoors[number]['to'];
  title: string;
  problem: string;
  help: string;
  email: { subject: string; action: string; brief: string };
  feature: { project: string; to: string; headline: string; copy: string; link: string };
  faq: { title: string; intro: string; plate: Plate };
  children: ReactNode;
};

/** The opening example uses the same screenshot as the page’s share image. */
export function WebsitePage({ path, title, problem, help, email, feature, faq, children }: WebsitePageProps) {
  usePageMeta({ ...metadata[path], path });
  const door = webDoors.find((item) => item.to === path)!;
  const { src, alt, width, height } = metadata[path].image;
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(email.subject)}`;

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
            <p className="stop-lead"><span>How I help</span>{help}</p>
            <a className="pf-link" href={href}>{email.action} <span aria-hidden="true">↗</span></a>
          </div>
        </header>

        <Link className={`web-feature ${door.plate}`} to={feature.to} data-tile={feature.to} aria-labelledby="feature-project feature-link">
          <div className="web-feature-copy">
            <p className="web-door-n" id="feature-project">{feature.project}</p>
            <h2>{feature.headline}</h2>
            <p>{feature.copy}</p>
            <span className="web-door-action" id="feature-link">{feature.link} <span aria-hidden="true">→</span></span>
          </div>
          <img src={src} alt={alt} width={width} height={height} fetchPriority="high" />
        </Link>

        {children}

        <Faq path={path} {...faq} />
        <section className="pf-next pf-next--solo" aria-labelledby="case-next-title">
          <div className="pf-next-hire">
            <h2 id="case-next-title">Tell me what you’re working on.</h2>
            <p>{email.brief}</p>
            <div className="pf-next-actions">
              <a className="pf-btn" href={href}>{EMAIL} <span aria-hidden="true">↗</span></a>
              <Link className="pf-link" to="/websites#web-doors-title"><span aria-hidden="true">←</span> All website services</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </Layout>
  );
}

type SectionProps = { title: string; intro: string; items: [string, string][] };

export function WebsiteDeliverables({ title, intro, items }: SectionProps) {
  return (
    <section className="web-section" aria-labelledby="deliverables-title">
      <div className="web-head">
        <h2 id="deliverables-title">{title}</h2>
        <p>{intro}</p>
      </div>
      <ul className="web-ai-grid">
        {items.map(([heading, copy]) => <li key={heading}><h3>{heading}</h3><p>{copy}</p></li>)}
      </ul>
    </section>
  );
}

export function WebsiteExample({ title, intro, items, children }: SectionProps & { children: ReactNode }) {
  return (
    <section className="web-example" aria-labelledby="example-title">
      <div className="web-example-head">
        <h2 id="example-title">{title}</h2>
        <p>{intro}</p>
      </div>
      <dl>
        {items.map(([label, copy]) => <div key={label}><dt>{label}</dt><dd>{copy}</dd></div>)}
      </dl>
      <div className="web-example-project">{children}</div>
    </section>
  );
}
