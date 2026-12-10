import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { CaseNext } from '../components/CaseNext';
import { usePageMeta } from '../hooks/usePageMeta';
import metadata from '../data/seo.json';
import { earlierExperience, education, experience, languages, practice, profile, resumeHeader, tools, type Role } from '../data/resume';
import './ConnectedOffer.css';
import './Resume.css';

const RoleEntry = ({ role }: { role: Role }) => (
  <li className="pf-resume-role">
    <div className="pf-resume-role-head">
      <h3>{role.company}</h3>
      {role.title && <p className="pf-resume-title">{role.title}</p>}
      <p className="pf-resume-when">{role.period}</p>
      {role.note && <p className="pf-resume-note">{role.note}</p>}
    </div>
    <ul className="pf-resume-bullets">{role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
    {role.work && <nav className="pf-resume-work" aria-label={`Case studies from ${role.company}`}>
      <p>Case studies</p>
      <ul>{role.work.map((item) => <li key={item.to}><Link to={item.to}><span>{item.label}</span><span className="pf-resume-arrow" aria-hidden="true">→</span></Link></li>)}</ul>
    </nav>}
  </li>
);

export const Resume = () => {
  usePageMeta({ ...metadata['/resume'], path: '/resume' });
  const { name, headline, status, location, contact } = resumeHeader;
  return <Layout className="offer-site pf-resume"><Header crumbs={[{ label: 'Résumé' }]} /><main id="main">
    <section className="pf-resume-head" aria-labelledby="resume-title">
      <p className="pf-meta pf-resume-kicker">Résumé<span>Updated December 2026</span></p>
      <h1 id="resume-title">{name}</h1>
      <p className="pf-resume-headline">{headline.replace(' | ', '\u00a0| ')}</p>
      <p className="resume-download"><a className="pf-link" href="/Joshua-Semolik-Resume.pdf" download>Download résumé (PDF) <span aria-hidden="true">↓</span></a></p>
      <div className="pf-resume-band">
        <div><p className="pf-status-line pf-resume-status">{status}</p><p className="pf-resume-location">{location}</p></div>
        <ul className="pf-resume-contact">
          {contact.map((line) => <li key={line.label}>
            <span>{line.label}</span>
            <a href={line.href} {...(line.external ? { target: '_blank', rel: 'noopener noreferrer me' } : {})}>{line.text}{line.external && <span aria-hidden="true"> ↗</span>}</a>
          </li>)}
        </ul>
      </div>
    </section>

    <section className="pf-resume-profile" aria-labelledby="profile-title">
      <h2 id="profile-title">Profile</h2>
      <p>{profile}</p>
    </section>

    <section className="pf-resume-section" aria-labelledby="experience-title">
      <div className="pf-head pf-resume-section-head">
        <h2 id="experience-title">Experience</h2>
        <p>Seven roles since 1999, from sports broadcast and global product launches to integrated marketing and applied AI. Where a case study exists, it is linked from the role.</p>
        <Link className="pf-link" to="/work">Selected work <span aria-hidden="true">→</span></Link>
      </div>
      <ol className="pf-resume-roles">{experience.map((role) => <RoleEntry key={role.company} role={role} />)}</ol>
    </section>

    <section className="pf-resume-section pf-resume-earlier" aria-labelledby="earlier-title">
      <h2 id="earlier-title">Earlier experience</h2>
      <ol className="pf-resume-roles">{earlierExperience.map((role) => <RoleEntry key={role.company} role={role} />)}</ol>
    </section>

    <div className="pf-resume-more">
      <section className="pf-resume-practice" aria-labelledby="practice-title">
        <h2 id="practice-title">Leadership & practice</h2>
        <ul className="pf-scope">{practice.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className="pf-resume-tools" aria-labelledby="tools-title">
        <h2 id="tools-title">Tools & workflows</h2>
        <dl>{tools.map((tool) => <div key={tool.label}><dt>{tool.label}</dt><dd>{tool.text}</dd></div>)}</dl>
      </section>
      <div className="pf-resume-stack">
        <section className="pf-resume-education" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <ul>{education.map((item) => <li key={item.school}>
            <strong>{item.school}</strong>
            <span>{item.program}{item.year && ` · ${item.year}`}</span>
            {item.detail && <span>{item.detail}</span>}
          </li>)}</ul>
        </section>
        <section className="pf-resume-languages" aria-labelledby="languages-title">
          <h2 id="languages-title">Languages</h2>
          <p>{languages}</p>
        </section>
      </div>
    </div>

    <CaseNext next={null} heading="Let’s talk about your team." />
  </main><Footer /></Layout>;
};
