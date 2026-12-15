import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaqSchema, faqFor } from './Faq';
import { studioMethod, studioServices, type StudioPath } from '../data/studioServices';
import { STUDIO_BRIEF_HREF } from '../site';

const ink = '#1f1f1b', orange = '#c96e48', teal = '#2a5c5f', paper = '#f2ebdd', wine = '#6b1e2f', ochre = '#d8b47f';

/** Service posters are original illustrations. Client footage and production credits appear in the work section. */
function StudioPrint({ path }: { path: StudioPath }) {
  return (
    <svg className="ps-print" viewBox="0 0 540 342" aria-hidden="true">
      {path === '/studio/commercial' ? <>
        <rect width="540" height="342" fill={wine} />
        <circle cx="270" cy="171" r="157" fill={orange} />
        <path d="M307 208L540 60V342H509Z" fill={ochre} />
        <path d="M307 208L540 122V309Z" fill={paper} />
        <path d="M0 240H170V261H0ZM216 254L151 342H175L237 261L299 342H326L261 254Z" fill={ink} />
        <rect x="116" y="143" width="231" height="128" rx="12" fill={ink} />
        <path d="M347 182L402 153V267L347 238M116 164H75V196H116M232 270V342H243V270" fill={ink} />
        <path d="M151 173H291V242H151Z" fill={teal} />
        <path d="M204 185L246 207L204 230Z" fill={paper} />
        <circle cx="318" cy="171" r="8" fill={orange} />
        {[160, 294].map(x => <g key={x} transform={`translate(${x} 95)`}>
          <circle r="66" fill={ink} />
          <g className="ps-rotate">
            {[0, 60, 120, 180, 240, 300].map(a => <circle key={a} transform={`rotate(${a})`} cy="-40" r="16" fill={paper} />)}
          </g>
          <circle r="9" fill={ochre} />
        </g>)}
      </> : path === '/studio/catalog' ? <>
        <rect width="540" height="342" fill={ochre} />
        <path d="M0 342V0H84L540 342Z" fill={paper} />
        <path d="M0 342V264L540 231V342Z" fill={orange} />
        <circle cx="332" cy="143" r="122" fill={wine} />
        <path d="M331 21A122 122 0 0 1 454 143H331Z" fill={orange} />
        <path d="M103 267L212 228L432 244L349 293Z" fill={ink} />
        <path d="M103 267L349 293V342H103Z" fill={teal} />
        <path d="M349 293L432 244V342H349Z" fill={ink} />
        <g className="ps-light">
          <path d="M214 91H275V116Q305 133 305 161V241Q305 258 244 258Q183 258 183 241V161Q183 132 214 116Z" fill={teal} />
          <path d="M214 109V119Q193 134 193 158V233" stroke={paper} strokeWidth="4" fill="none" />
          <rect x="209" y="66" width="71" height="38" fill={ink} />
          <path d="M214 71H275M214 78H275M214 85H275" stroke={ochre} strokeWidth="2" />
          <path d="M183 161Q244 174 305 161V219Q244 232 183 219Z" fill={paper} />
          <circle cx="244" cy="195" r="20" fill={orange} />
          <circle cx="357" cy="221" r="46" fill={ochre} />
          <path d="M357 175A46 46 0 0 0 357 267Z" fill={paper} />
        </g>
        <path d="M34 79V34H79M461 34H506V79M34 263V308H79M461 308H506V263" fill="none" stroke={ink} strokeWidth="5" />
      </> : <>
        <rect width="540" height="342" fill={teal} />
        <circle cx="270" cy="171" r="154" fill={ochre} />
        <g transform="rotate(-10 270 171)">
          <rect x="-30" y="62" width="600" height="218" fill={ink} />
          <g className="ps-perforation">
            {Array.from({ length: 23 }, (_, i) => <path key={i} transform={`translate(${i * 28 - 42})`} d="M0 72h16v12H0ZM0 258h16v12H0Z" fill={paper} />)}
          </g>
          {[-1, 0, 1].map(i => <g key={i} transform={`translate(${i * 192})`}>
            <rect x="183" y="96" width="174" height="151" fill={[paper, orange, wine][i + 1]} />
            <circle cx="270" cy={143 + i * 18} r="36" fill={[orange, paper, ochre][i + 1]} />
            <path d="M183 247V212L239 170L324 247Z" fill={i === 1 ? orange : teal} />
            <path d="M202 247L310 155L357 203V247Z" fill={i === 0 ? wine : ink} />
          </g>)}
        </g>
      </>}
    </svg>
  );
}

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
          <StudioPrint path={path} />
          <span className="ps-offer-text">
            <span className="ps-offer-n">0{i + 1} · Studio</span>
            <strong>{service.name}</strong>
            <span className="ps-offer-line">{service.line}</span>
            <span className="ps-offer-go">Explore {service.name.toLowerCase()} <span aria-hidden="true">→</span></span>
          </span>
        </Link>;
      })}
    </div>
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
      <StudioPrint path={path} />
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
