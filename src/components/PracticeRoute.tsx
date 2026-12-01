import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { practiceStops } from '../data/portfolio';
import { useLive } from '../hooks/useReveal';

/** The connected practice as one overprinted sequence: each stage overlaps the next. */
export function PracticeRoute() {
  const sequence = useLive<HTMLOListElement>();
  return <section className="pf-practice" id="connected-practice" aria-labelledby="practice-title">
    <div className="pf-practice-head">
      <h2 id="practice-title" className="pf-print">One story, carried <em>all the way through.</em></h2>
      <p>I work across the whole sequence, from what a brand stands for to what people actually did, and I make sure each stage shapes the next. AI runs through all of it. The direction stays human.</p>
    </div>
    <ol className="pf-overprint" ref={sequence}>
      {practiceStops.map((stage, i) => <li key={stage.id} className={`pf-stage pf-stage--${stage.plate}`} style={{ '--i': i } as CSSProperties}>
        <span className="pf-stage-ink" aria-hidden="true"><span className="pf-stage-dots" /></span>
        <h3>{stage.name}</h3>
        <p>{stage.line}</p>
        <p className="pf-stage-seen"><span>In the work</span>{stage.seen.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</p>
      </li>)}
    </ol>
    <p className="pf-practice-loop"><span aria-hidden="true">↺</span> Learning becomes the next brief, and the sequence starts again.</p>
  </section>;
}
