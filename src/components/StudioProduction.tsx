import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CameraChoice } from './StudioStory';
import { Img } from './Img';
import { FaqSchema, faqFor } from './Faq';
import { studioMethod, studioServices, type StudioPath } from '../data/studioServices';
import { STUDIO_BRIEF_HREF, STUDIO_PILOT_HREF } from '../site';

type StudioPhoto = { src: string; alt: string };

const photography = {
  '/studio/commercial': {
    card: { src: 'studio-blue-portrait.jpg', alt: 'A man in a pinstriped cap sits between two lights on a midnight blue set' },
    opening: [
      { src: 'studio-live-performance.jpg', alt: 'A camera operator films a performance in amber light' },
      { src: 'studio-camera-rig.jpg', alt: 'A camera monitor shows a man in a tan jacket framed against a city street' },
    ],
    direction: {
      title: 'What does the first second say?',
      text: 'Open tight on a grin and the audience feels the joke before they hear it. Pull back to two friends, a sofa and a boombox and they start to wonder what’s about to play. We try both openings in the storyboard before the shoot.',
      frames: [
        { src: 'studio-yellow-beanie.jpg', alt: 'A woman in a yellow beanie grins with her cheeks resting in her hands' },
        { src: 'studio-sofa-portrait.png', alt: 'Two men lounge on a leather sofa beside a silver boombox in an otherwise empty studio' },
      ],
    },
  },
  '/studio/catalog': {
    card: { src: 'studio-skatepark.jpg', alt: 'A skateboarder kicks a striped sneaker toward the lens above a concrete bowl' },
    opening: [
      { src: 'studio-rude-love-thing.png', alt: 'A green bottle with a vermilion label hangs in a string bag full of limes' },
    ],
    direction: {
      title: 'How big? How does it feel?',
      text: 'The first fish reaches from the cook’s chest to his knees. In the second frame, you can pick out individual scales under the chef’s fingers. We plan the wide shot for size and the close shot for texture, so buyers can judge both.',
      frames: [
        { src: 'studio-striped-fish.png', alt: 'A cook holds a striped fish that reaches from chest to knees against a dark apron' },
        { src: 'studio-chef-detail.png', alt: 'A close view of a chef’s tattooed hand holding a silver fish against a white jacket' },
      ],
    },
  },
  '/studio/every-month': {
    card: { src: 'studio-miniature-set.png', alt: 'Oversized hands arrange a miniature film crew and a red sofa on a turquoise set' },
    opening: [
      { src: 'studio-ochre-backdrop.jpg', alt: 'A wooden chair, clay pot and studio light stand on a rug in front of a painted ochre backdrop' },
      { src: 'studio-orange-set.jpg', alt: 'A softbox overlooks an orange set with plants, a framed print and a round rug' },
    ],
    direction: {
      title: 'A signature you can carry forward.',
      text: 'Look at where the red goes. On the stoop it’s a stripe on a sneaker. On the staircase it fills the frame. Keep the denim and the seated pose, then let one accent color take over the next installment.',
      frames: [
        { src: 'studio-brownstone-steps.jpg', alt: 'A woman in dark denim and red and white sneakers sits on a brownstone stoop' },
        { src: 'studio-red-staircase.jpg', alt: 'A woman in denim overalls and white sneakers sits between bright red railings' },
      ],
    },
  },
} satisfies Record<StudioPath, {
  card: StudioPhoto;
  opening: StudioPhoto[];
  direction: { title: string; text: string; frames: [StudioPhoto, StudioPhoto] };
}>;

export function StudioActions() {
  return <div className="ps-actions">
    <a className="ps-btn" href={STUDIO_BRIEF_HREF}>Start a brief <span aria-hidden="true">↗</span></a>
    <a className="ps-link" href="#process">How we work ↓</a>
    <a className="ps-link" href="#proof">See the work ↓</a>
  </div>;
}

const briefs = {
  '/studio/commercial': ['“We need people to remember us.”', 'Give people a scene they’ll tell a friend about. We’ll build the commercial and its shorter cuts around that moment.'],
  '/studio/catalog': ['“It looks so much better in person.”', 'Let people see the grain, judge the scale and picture what it would feel like to own it.'],
  '/studio/every-month': ['“Every launch feels like starting over.”', 'Set a look your audience will recognize, then give them a fresh story each time you show up.'],
} satisfies Record<StudioPath, [string, string]>;

export function StudioOffers() {
  return <section id="problems" className="ps-offers" aria-labelledby="ps-offers-title">
    <div className="ps-section-head">
      <h2 id="ps-offers-title" className="ps-h2">What are you trying to make happen?</h2>
      <p>Bring me the problem. I can lead the production from the first idea or join your creative team with a brief in hand.</p>
    </div>
    <div className="ps-offer-grid">
      {(Object.keys(studioServices) as StudioPath[]).map((path, i) => {
        const service = studioServices[path];
        const [problem, benefit] = briefs[path];
        return <Link key={path} to={path} className={`ps-offer ${service.plate}`} data-tile={path}>
          <Img {...photography[path].card} className="ps-photo" sizes="(max-width: 760px) 94vw, (min-width: 1440px) 421px, 30vw" />
          <span className="ps-offer-text">
            <span className="ps-offer-n">0{i + 1} · {service.name}</span>
            <strong>{problem}</strong>
            <span className="ps-offer-line">{benefit}</span>
            <span className="ps-offer-go">Explore {service.name.toLowerCase()} <span aria-hidden="true">→</span></span>
          </span>
        </Link>;
      })}
    </div>
  </section>;
}

export function StudioScope({ path }: { path: StudioPath }) {
  const { name, title, lead, question, options, plate } = studioServices[path];
  const { opening } = photography[path];
  const [choice, setChoice] = useState(0);
  return <>
    <header className="ps-service-head">
      <div>
        <p className="ps-label">02 / Studio · {name}</p>
        <h1>{title}</h1>
        <p className="ps-lead">{lead}</p>
        <StudioActions />
      </div>
      <div className="ps-opening" data-service={path}>
        {opening.map((photo, index) => <Img key={photo.src} {...photo} className="ps-photo" eager
          fetchPriority={index === 0 ? 'high' : 'auto'}
          sizes={opening.length === 1
            ? '(max-width: 850px) 94vw, (min-width: 1440px) 644px, 45vw'
            : '(max-width: 850px) 47vw, (min-width: 1440px) 322px, 23vw'} />)}
      </div>
    </header>
    <section className="ps-scope" aria-labelledby="ps-scope-title">
      <div>
        <h2 id="ps-scope-title" className="ps-h2">{question}</h2>
        <div className="ps-options" role="group" aria-labelledby="ps-scope-title">
          {options.map(([label], i) => <button type="button" key={label} aria-pressed={choice === i} aria-controls={`studio-brief-${i}`} onClick={() => setChoice(i)}>
            {label}<span aria-hidden="true">→</span>
          </button>)}
        </div>
      </div>
      <div className={`ps-scope-note ${plate}`} aria-live="polite" aria-atomic="true">
        {options.map(([label, heading, approach, delivery], i) => (
          <div key={label} id={`studio-brief-${i}`} hidden={choice !== i}>
            <p className="ps-offer-n">Production brief · 0{i + 1} / 03</p>
            <h3>{heading}</h3><p>{approach}</p>
            <p className="ps-delivery"><strong>What you get</strong> {delivery}</p>
          </div>
        ))}
      </div>
    </section>
  </>;
}

function StudioDirection({ path }: { path: StudioPath }) {
  const { title, text, frames } = photography[path].direction;
  return <figure className="ps-direction">
    <figcaption>
      <p className="ps-label">Visual references</p>
      <h3>{title}</h3>
      <p>{text}</p>
    </figcaption>
    <div className="ps-frames" data-service={path}>
      {frames.map((photo, i) => <Img key={photo.src} {...photo} className="ps-photo"
        sizes={path === '/studio/commercial' && i === 1
          ? '(max-width: 850px) 55vw, (min-width: 1440px) 476px, 34vw'
          : '(max-width: 850px) 44vw, (min-width: 1440px) 358px, 25vw'} />)}
    </div>
  </figure>;
}

export function StudioProduction({ path, cameraLine }: { path?: StudioPath; cameraLine?: string }) {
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
    {!path && <CameraChoice line={cameraLine} />}
    <section className="ps-skills" id="tools" aria-labelledby="ps-tools-title">
      <p className="ps-label">Tools and skills</p>
      <h2 className="ps-h2" id="ps-tools-title">{toolsTitle}</h2>
      {!path ? <div className="story-kit">{tools.map(([skill, tool, detail]) => <details key={skill}>
        <summary>{skill}</summary>
        <p className="ps-label">{tool}</p><p>{detail}</p>
      </details>)}</div> : <ul>{tools.map(([skill, tool, detail]) => <li key={skill}>
        <p className="ps-label">{tool}</p>
        <h3>{skill}</h3><p>{detail}</p>
      </li>)}</ul>}
      {path && <StudioDirection path={path} />}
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
        {path === '/studio' && index === 3 && <a className="ps-link" href={STUDIO_PILOT_HREF}>Discuss a pilot ↗</a>}
      </details>)}
    </div>
    <FaqSchema path={path} />
  </section>;
}
