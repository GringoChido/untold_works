import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Img } from './Img';
import { FaqSchema, faqFor } from './Faq';
import { studioMethod, studioServices, type StudioPath } from '../data/studioServices';
import { STUDIO_BRIEF_HREF } from '../site';

type Concept = { src: string; alt: string };

const concepts = {
  '/studio/commercial': {
    card: { src: 'studio-service-car-window.jpg', alt: 'A woman in cream sunglasses leans out of a burgundy car as a yellow cab passes' },
    hero: { src: 'studio-service-elevated.jpg', alt: 'A sprinter in a billowing orange jacket races beneath an elevated train' },
    caption: 'Sports campaign',
  },
  '/studio/catalog': {
    card: { src: 'studio-service-court.jpg', alt: 'A player plants a worn cream and vermilion high-top on the court as a basketball blurs past' },
    hero: { src: 'studio-service-headphones.jpg', alt: 'A musician listens with eyes closed, light catching the brushed metal of his headphones' },
    caption: 'Audio campaign',
  },
  '/studio/every-month': {
    card: { src: 'studio-service-proofs.jpg', alt: 'Two creatives laughing as they pick frames from a contact sheet' },
    hero: { src: 'studio-service-rooftop.jpg', alt: 'A rooftop film shoot at sunset, with a model’s vermilion dress billowing across the city skyline' },
    caption: 'Fashion shoot',
  },
} satisfies Record<StudioPath, { card: Concept; hero: Concept; caption: string }>;

export function StudioActions() {
  return <div className="ps-actions">
    <a className="ps-btn" href={STUDIO_BRIEF_HREF}>Start a brief <span aria-hidden="true">↗</span></a>
    <a className="ps-link" href="#process">How we work ↓</a>
    <a className="ps-link" href="#proof">See the work ↓</a>
  </div>;
}

export function StudioOffers() {
  return <section id="problems" className="ps-offers" aria-labelledby="ps-offers-title">
    <div className="ps-section-head">
      <h2 id="ps-offers-title" className="ps-h2">What we make.</h2>
      <p>Commission a film, build a library of images or bring us in for a full season of work. We can lead the production or join your creative team.</p>
    </div>
    <div className="ps-offer-grid">
      {(Object.keys(studioServices) as StudioPath[]).map((path, i) => {
        const service = studioServices[path];
        return <Link key={path} to={path} className={`ps-offer ${service.plate}`} data-tile={path}>
          <Img {...concepts[path].card} className="ps-photo" sizes="(max-width: 760px) 94vw, (min-width: 1440px) 421px, 30vw" />
          <span className="ps-offer-text">
            <span className="ps-offer-n">0{i + 1} · Studio</span>
            <strong>{service.name}</strong>
            <span className="ps-offer-line">{service.line}</span>
            <span className="ps-offer-go">Explore {service.name.toLowerCase()} <span aria-hidden="true">→</span></span>
          </span>
        </Link>;
      })}
    </div>
    <p className="ps-credit">Studio concepts made with AI</p>
  </section>;
}

export function StudioScope({ path }: { path: StudioPath }) {
  const { name, title, lead, question, options, plate } = studioServices[path];
  const [choice, setChoice] = useState(0);
  const [, heading, approach, delivery] = options[choice];
  return <>
    <header className="ps-service-head">
      <div>
        <p className="ps-label">02 / Studio · {name}</p>
        <h1>{title}</h1>
        <p className="ps-lead">{lead}</p>
        <StudioActions />
      </div>
      <figure>
        <Img {...concepts[path].hero} className="ps-photo" eager fetchPriority="high" sizes="(max-width: 850px) 94vw, (min-width: 1440px) 644px, 45vw" />
        <figcaption className="ps-credit">{concepts[path].caption} concept made with AI</figcaption>
      </figure>
    </header>
    <section className="ps-scope" aria-labelledby="ps-scope-title">
      <div>
        <h2 id="ps-scope-title" className="ps-h2">{question}</h2>
        <div className="ps-options" role="group" aria-labelledby="ps-scope-title">
          {options.map(([label], i) => <button type="button" key={label} aria-pressed={choice === i} onClick={() => setChoice(i)}>
            {label}<span aria-hidden="true">→</span>
          </button>)}
        </div>
      </div>
      <div className={`ps-scope-note ${plate}`} aria-live="polite" aria-atomic="true">
        <p className="ps-offer-n">Production brief · 0{choice + 1} / 03</p>
        <h3>{heading}</h3><p>{approach}</p>
        <p className="ps-delivery"><strong>What you get</strong> {delivery}</p>
      </div>
    </section>
  </>;
}

export function StudioProduction({ path }: { path?: StudioPath }) {
  const { process, intro, steps, toolsTitle, tools } = path ? studioServices[path] : studioMethod;
  return <>
    <section className="ps-how" id="process" aria-labelledby="ps-how-title">
      <p className="ps-label">Our process</p>
      <div className="ps-section-head">
        <h2 className="ps-h2" id="ps-how-title">{process}</h2>
        <p>{intro}</p>
      </div>
      <ol className="ps-stages">
        {steps.map(([title, detail, output], index) => <li key={title}>
          <span className="ps-stage-n">0{index + 1}</span>
          <h3>{title}</h3>
          <p>{detail}</p>
          <p className="ps-output"><strong>You get</strong> {output}</p>
        </li>)}
      </ol>
    </section>
    <section className="ps-skills" id="tools" aria-labelledby="ps-tools-title">
      <p className="ps-label">Tools and skills</p>
      <h2 className="ps-h2" id="ps-tools-title">{toolsTitle}</h2>
      <ul>{tools.map(([skill, tool, detail]) => <li key={skill}>
        <p className="ps-label">{tool}</p>
        <h3>{skill}</h3><p>{detail}</p>
      </li>)}</ul>
    </section>
  </>;
}

export function StudioQuestions({ path }: { path: StudioPath | '/studio' }) {
  return <section className="ps-questions" aria-labelledby="ps-questions-title">
    <h2 id="ps-questions-title" className="ps-h2">Before we start.</h2>
    <div>
      {faqFor(path).map(([question, answer], index) => <details key={question}>
        <summary>{question}</summary>
        <p>{answer}</p>
        {path === '/studio' && index === 0 && <Link className="ps-link" to="/studio/catalog#anatomy">See one frame taken apart →</Link>}
        {path === '/studio' && index === 1 && <Link className="ps-link" to="/studio/catalog#correction">See the correction pass →</Link>}
      </details>)}
    </div>
    <FaqSchema path={path} />
  </section>;
}
