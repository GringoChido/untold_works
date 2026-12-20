import { Link } from 'react-router-dom';
import { CollaboratorLogos } from '../components/CollaboratorLogos';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { HeroLoop } from '../components/HeroLoop';
import { HiringClose } from '../components/HiringClose';
import { Layout } from '../components/Layout';
import { stopPath, stops } from '../data/categories';
import type { StopSlug } from '../data/types';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import './ConnectedOffer.css';
import './CreativeDirection.css';
import './HomePortfolio.css';

const photographs = {
  poolside: [1440, 1788, 'A woman in a cowboy hat laughs with a friend over a game of pool beside a glowing jukebox'],
  harvest: [960, 1299, 'An armful of squash blossoms from the Succabone Supper Club series'],
  brass: [960, 1440, 'Chief Adjuah in a gold suit against a yellow backdrop'],
  discovery: [1080, 608, 'Two festivalgoers lean together to look at a phone in the afternoon sun'],
  transit: [1080, 757, 'A passerby in front of three C.L. Bailey Factory Event posters in a subway ad concept'],
  session: [1080, 716, 'Musicians sharing a laugh at the keyboard during an Elena Pinderhughes recording session'],
  response: [1080, 608, 'A festival guest in mirrored sunglasses sings along at the Black Radio Experience'],
  sizzle: [960, 540, 'A scallop browning in a pan in IDW Studio’s footage for Savor'],
  bottler: [568, 568, 'A model bottling plant with a rooftop Coca-Cola sign from the company history page'],
  airborne: [990, 743, 'An off-road vehicle airborne above the dunes in OMI’s brand guide'],
  joshua: [1200, 1428, 'Black and white portrait of Joshua Semolik, smiling with his arms folded'],
} as const;
type Photo = keyof typeof photographs;

function Photograph({ name, sizes }: { name: Photo; sizes: string }) {
  const [width, height, alt] = photographs[name];
  const path = '/images/home-story/' + name + '-';
  const widths = width >= 1200 ? [480, 800, width] : [480, width];
  return <img src={path + width + '.webp'} alt={alt} width={width} height={height}
    srcSet={widths.map(w => path + w + '.webp ' + w + 'w').join(', ')}
    sizes={sizes} loading="lazy" decoding="async" />;
}

const invitations = {
  concept: { photo: 'harvest', question: 'What should people know about you?', line: 'Find the story your customers tell when they recommend you.' },
  studio: { photo: 'brass', question: 'What should they feel?', line: 'Turn that feeling into a photograph or a film they’ll remember.' },
  websites: { photo: 'discovery', question: 'What happens when they come looking?', line: 'Give visitors the answers they need to book, buy or get in touch.' },
  campaign: { photo: 'transit', question: 'Why choose you now?', line: 'Give people a reason to act, from the first ad to the last click.' },
  systems: { photo: 'session', question: 'Can your team keep that promise?', line: 'Give your team a brand guide, shared tools and a clear way to work together.' },
  'data-studio': { photo: 'response', question: 'What changed because of the work?', line: 'Follow the response through to sales. Use what you learn to shape the next idea.' },
} as const satisfies Record<StopSlug, { photo: Photo; question: string; line: string }>;

const examples = [
  {
    name: 'Savor', photo: 'sizzle', to: '/work/savor',
    question: 'How do you make carbon sound delicious?',
    answer: 'Start in the kitchen. Working with IDW Studio, I helped tell the story of fats made from carbon by showing what a chef could do with them.',
  },
  {
    name: 'Coca-Cola FEMSA', photo: 'bottler', to: '/work/coca-cola-femsa',
    question: 'Who’s the homepage for?',
    answer: 'A journalist, an investor and a job seeker need three different things. At Ingenia, I led the redesign that gave each a way in.',
  },
  {
    name: 'OMI Growth', photo: 'airborne', to: '/work/omi-lead-intake',
    question: 'Who follows up after the film?',
    answer: 'I directed the brand film. We also connected OMI’s inquiry form to its sales software so the team could assign each request and follow up.',
  },
] as const;

export const Home = () => {
  usePageMeta({ ...metadata['/'], path: '/' });
  return <Layout className="offer-site reference-home pf-home"><Header /><main id="main">
    <section className="reference-hero pf-masthead" aria-labelledby="home-title">
      <h1 id="home-title" className="pf-giant">Joshua Semolik</h1>
      <div className="pf-masthead-grid">
        <div className="pf-masthead-copy">
          <p className="home-label">Creative direction &amp; integrated marketing</p>
          <h2>What do your best customers know about you that everyone else is missing?</h2>
          <p className="pf-lede">I help you find the story that makes people choose your brand. Then I bring it to life through film, photography, websites and campaigns, and follow what people do next.</p>
          <div className="home-intro-actions">
            <Link className="pf-btn" to="/contact">Let’s talk about your brand <span aria-hidden="true">↗</span></Link>
            <Link className="pf-link" to="#work">See the work <span aria-hidden="true">↓</span></Link>
          </div>
        </div>
        <HeroLoop />
      </div>
    </section>

    <div className="home-logos"><CollaboratorLogos /></div>

    <section className="home-story home-ink" id="story" aria-labelledby="story-title">
      <div className="home-story-art"><Photograph name="poolside" sizes="(max-width: 760px) 100vw, 49vw" /></div>
      <div className="home-copy">
        <h2 id="story-title" className="pf-print">Why does it take a conversation to understand how good you are?</h2>
        <p>Think about the last time a customer said, “Oh, <em>now</em> I get it.” What did you just show them?</p>
        <p>That’s where I start. I listen to your customers, look at how you tell your story today and find the moment worth sharing with the next person.</p>
        <Link className="pf-link" to="/concept">Explore Concept <span aria-hidden="true">→</span></Link>
      </div>
    </section>

    <section className="home-chain" id="chain" aria-labelledby="chain-title">
      <header className="home-section-head">
        <h2 id="chain-title" className="pf-print">One brand.<br />Every place people meet it.</h2>
        <p>Start with the question your team is asking.</p>
      </header>
      <ol className="home-chain-row">
        {stops.map(({ slug, name, index }) => {
          const { photo, question, line } = invitations[slug];
          return <li key={slug} className="home-stop">
            <Link to={stopPath(slug)} aria-labelledby={'home-' + slug} className="home-entry">
              <div className="home-frame"><Photograph name={photo} sizes="(max-width: 639px) 94vw, (max-width: 999px) 46vw, (max-width: 1440px) 30vw, 420px" /></div>
              <h3 id={'home-' + slug}>
                <span className="home-label">{index} · {name}<span className="home-arrow" aria-hidden="true">→</span></span>
                {question}
              </h3>
              <p>{line}</p>
            </Link>
          </li>;
        })}
      </ol>
    </section>

    <section id="work" className="home-work home-ink" aria-labelledby="work-title">
      <header className="home-section-head">
        <h2 id="work-title" className="pf-print">Different businesses.<br />Different problems.</h2>
        <Link to="/work" className="pf-link">All projects <span aria-hidden="true">→</span></Link>
      </header>
      <ul>
        {examples.map(({ name, question, photo, answer, to }) => <li key={to}>
          <Link to={to} className="home-entry" aria-labelledby={'home-' + photo}>
            <div className="home-frame"><Photograph name={photo} sizes="(max-width: 639px) 94vw, (max-width: 999px) 33vw, 302px" /></div>
            <h3 id={'home-' + photo}><span className="home-label">{name}</span>{question}</h3>
            <p>{answer}</p>
            <span className="home-arrow" aria-hidden="true">→</span>
          </Link>
        </li>)}
      </ul>
    </section>

    <section className="home-lead" id="how-i-lead" aria-labelledby="lead-title">
      <div className="home-copy">
        <h2 id="lead-title" className="pf-print">I’ve been on both sides of the brief.</h2>
        <p>I’ve asked for the budget, directed the shoot and stood in front of the people who wanted to know if it worked.</p>
        <p>Bring me in while you’re still deciding what to make. I use AI to sketch out a film or build a working prototype so we can try the idea with your customers before you commit to production.</p>
        <div className="home-lead-links">
          <Link className="pf-link" to="/about">More about me <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/resume">Leadership roles / Résumé <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <figure>
        <Photograph name="joshua" sizes="(max-width: 760px) 87vw, (max-width: 1440px) 36vw, 510px" />
      </figure>
    </section>
    <HiringClose />
  </main><Footer /></Layout>;
};
