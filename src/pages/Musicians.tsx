import { Link } from 'react-router-dom';
import './ConnectedOffer.css';
import './Websites.css';
import { CaseNext } from '../components/CaseNext';
import { Faq } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { CardGrid } from '../components/ProjectCard';
import { projectEntries } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';

const pages = metadata as Record<string, { title: string; description: string }>;
const path = '/websites/musicians';

const offers = [
  {
    n: '01 · Your site',
    plate: 'plate-burgundy',
    title: 'A site that feels like the record.',
    line: 'Lalah Hathaway’s site is an album you explore like a room, designed and built with AI.',
    proof: ['Lalah Hathaway', '/work/lalah-hathaway'],
  },
  {
    n: '02 · Your fans',
    plate: 'plate-ochre',
    title: 'A list you own.',
    line: 'Lalah’s newsletter and merch run alongside the site, after a review of more than 5,000 audience records.',
    proof: ['Lalah Hathaway', '/work/lalah-hathaway'],
  },
  {
    n: '03 · Your release',
    plate: 'plate-teal',
    title: 'Films for the release.',
    line: 'Release films, a residency, and venue and festival content for Robert Glasper and Blue Note, with Second Son Productions.',
    proof: ['Robert Glasper & Blue Note', '/work/robert-glasper-blue-note'],
  },
  {
    n: '04 · Your stage',
    plate: 'plate-ink',
    title: 'A festival, online.',
    line: 'The Black Radio Experience at Blue Note Jazz Festival in Napa Valley: the site, the content and the socials.',
    proof: ['Black Radio Experience', '/work/black-radio-experience'],
  },
] as const;

const proof = ['/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/black-radio-experience']
  .map((route) => projectEntries.find(({ project }) => project.projectPage === route)!.project);

/** Websites for musicians and artists: the fan's problem, what you get, then the music work. */
export const Musicians = () => {
  usePageMeta({ ...pages[path], path });

  return (
    <Layout className="offer-site stop-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Websites', to: '/websites' }, { label: 'Musicians' }]} />
      <main id="main" className="flex flex-col">
        <header className="stop-head">
          <div>
            <span className="stop-head-n">03 / Websites</span>
            <h1 id="musicians-title">Musicians</h1>
          </div>
          <div>
            <p className="stop-head-line">Fans hear the song, then can’t find the rest of you.</p>
            <p className="stop-lead"><span>How I help</span> A site that feels like the record, with the films, the launch and the fan list around it.</p>
            <p className="stop-head-ai">Lalah Hathaway’s first working version was built with AI in about five days.</p>
          </div>
        </header>

        <section className="web-section" aria-labelledby="mu-get-title">
          <div className="web-head">
            <h2 id="mu-get-title">What you get.</h2>
            <p>A home for the music, the people who love it and everything you release next.</p>
          </div>
          <ul className="web-door-grid">
            {offers.map((offer) => (
              <li key={offer.n} className={`web-door ${offer.plate}`}>
                <p className="web-door-n">{offer.n}</p>
                <h3>{offer.title}</h3>
                <p className="web-door-line">{offer.line}</p>
                <ul aria-label="See it in">
                  <li><Link to={offer.proof[1]}>{offer.proof[0]}{' '}<span aria-hidden="true">→</span></Link></li>
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="web-section" aria-labelledby="mu-work-title">
          <div className="web-head">
            <h2 id="mu-work-title">The music work.</h2>
            <p>An album, a record label and a festival. Plus <Link to="/work/artist-sites">four artist sites</Link>: an album, an artist, a producer and a roster.</p>
          </div>
          <div className="mu-cards">
            <CardGrid projects={proof} />
          </div>
        </section>

        <Faq path={path} plate="teal" title="Musician questions, answered." intro="What artists ask before they write. Anything else, just ask." />
        <CaseNext next={null} />
      </main>
      <Footer />
    </Layout>
  );
};
