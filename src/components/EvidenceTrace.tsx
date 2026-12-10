import { attributionLabels, evidenceTrace } from '../data/dataStudio';

/** A synthetic example traced from attention to the next check: one ruled line per step, with the views it comes from and how its evidence is labeled. */
export function EvidenceTrace() {
  return <div className="pf-trace pf-trace--all">
    <p className="pf-trace-label"><span aria-hidden="true" />Synthetic example. Invented retailer and figures, no client data.</p>
    <ol className="pf-trace-list">
      {evidenceTrace.map((item, i) => <li key={item.id} id={`trace-${item.id}`} className="pf-trace-step">
        <p className="pf-trace-where"><span className="pf-trace-n">{i + 1}</span><strong>{item.label}</strong></p>
        <h3>{item.title}</h3>
        <p className="pf-trace-tags"><span>{item.views.join(' · ')}</span>{item.attribution.map((kind) => <span key={kind} className={`pf-badge pf-badge--${kind}`}>{attributionLabels[kind]}</span>)}</p>
      </li>)}
    </ol>
  </div>;
}
