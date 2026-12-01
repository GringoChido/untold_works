import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { usePageMeta } from '../hooks/usePageMeta';
import metadata from '../data/seo.json';
import categories from '../data/projects.json';
import './Practice.css';

const mainPages = [
  ['/', 'Home', 'Who I am, selected work, the connected practice and how to reach me.'],
  ['/work', 'Work', 'Selected case studies, more range and the full archive, with my role in each.'],
  ['/photography-and-video', 'Photo / Video', 'Creative direction, AI-assisted imagery and films for brands and agencies.'],
  ['/data-studio', 'Data Studio', 'How the story keeps moving after launch: a synthetic evidence trace, five workflows and fourteen views.'],
  ['/about', 'About', 'My path from the edit bay to integrated marketing and applied AI, and how I lead.'],
  ['/resume', 'Résumé', 'Roles, dates and responsibilities, with the PDF.'],
  ['/contact', 'Contact', 'Talk with me about a full-time leadership role.'],
  ['/art-of-prompting', 'The art of prompting', 'A closer look at creative direction with AI.'],
  ['/how-we-help', 'How we help', 'From my independent practice: four connected stages from foundation to review.'],
  ['/website-design-rebuilds', 'Website design & rebuilds', 'From my independent practice: a focused website engagement for 2027.'],
] as const;
export const SiteMap = () => {
  usePageMeta({ ...metadata['/site-map'], path:'/site-map' });
  return <Layout><Header crumbs={[{label:'Site map'}]} /><main id="main" className="practice">
    <header className="intelligence-lead"><h1>Site map.</h1></header>
    <div className="map-list">{mainPages.map(([path,title,desc]) => <div key={path}><Link to={path}>{title} ↗</Link><p>{desc}</p></div>)}</div>
    <section className="map-collections"><h2>Work, by discipline</h2>
      <p><Link to="/work/billiard-factory-and-c-l-bailey">Billiard Factory &amp; C.L. Bailey</Link> · <Link to="/work/robert-glasper-blue-note">Robert Glasper &amp; Blue Note</Link> · <Link to="/work/other-projects">Other projects</Link></p>
      <div>{categories.map(c => <section key={c.slug}><h3><Link to={'/'+c.slug}>{c.name}</Link></h3>
        <ul>{[...c.music,...c.projects].map(p => <li key={p.projectPage}><Link to={p.projectPage}>{p.name}</Link></li>)}</ul></section>)}</div>
    </section></main><Footer /></Layout>;
};
