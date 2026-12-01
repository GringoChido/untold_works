import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { attributionLabels, evidenceTrace } from '../data/dataStudio';

/** A synthetic example traced from attention to the next check. All step text stays in the page. */
export function EvidenceTrace({ id = 'trace', compact = false }: { id?: string; compact?: boolean }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const count = evidenceTrace.length;
  const go = (index: number, focus = false) => {
    const next = Math.min(Math.max(index, 0), count - 1);
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: count - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    go(moves[event.key], true);
  };
  const step = evidenceTrace[active];

  return <div className={`pf-trace${compact ? ' pf-trace--compact' : ''}`} style={{ '--progress': (active + 1) / count } as CSSProperties}>
    <p className="pf-trace-label"><span aria-hidden="true" />Synthetic example. Invented retailer and figures, no client data.</p>
    <div className="pf-trace-steps" role="tablist" aria-label="Steps in the evidence trace" onKeyDown={onKey}>
      {evidenceTrace.map((item, i) => <button key={item.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
        id={`${id}-tab-${item.id}`} aria-selected={i === active} aria-controls={`${id}-panel-${item.id}`} tabIndex={i === active ? 0 : -1}
        className={i < active ? 'is-past' : undefined} onClick={() => go(i)}>
        <span className="pf-trace-n">{i + 1}</span><span className="pf-trace-step-label">{item.label}</span>
      </button>)}
    </div>
    {evidenceTrace.map((item, i) => <section key={item.id} className="pf-trace-panel" role="tabpanel" id={`${id}-panel-${item.id}`}
      aria-labelledby={`${id}-tab-${item.id}`} hidden={i !== active} tabIndex={0}>
      <p className="pf-trace-where"><strong>{item.label}</strong><span>{item.area} · {item.views.join(', ')}</span></p>
      <h3>{item.title}</h3>
      <p className="pf-trace-copy">{item.copy}</p>
      <dl className="pf-trace-rows">{item.rows.map((row) => <div key={row.label} className={row.hot ? 'is-hot' : undefined}
        style={row.bar === undefined ? undefined : { '--v': row.bar } as CSSProperties}>
        <dt>{row.label}</dt><dd>{row.value}</dd>{row.bar !== undefined && <span className="pf-trace-meter" aria-hidden="true"><i /></span>}
      </div>)}</dl>
      <dl className="pf-trace-meta">
        <div><dt>Source</dt><dd>{item.source}</dd></div>
        <div><dt>Freshness</dt><dd>{item.freshness}</dd></div>
        <div><dt>Evidence</dt><dd>{item.attribution.map((kind) => <span key={kind} className={`pf-badge pf-badge--${kind}`}>{attributionLabels[kind]}</span>)}</dd></div>
      </dl>
      <p className="pf-trace-limit"><strong>Limit.</strong> {item.limit}{item.owner ? ` ${item.owner}.` : ''}</p>
    </section>)}
    <div className="pf-trace-nav">
      <button type="button" onClick={() => go(active - 1)} disabled={active === 0}><span aria-hidden="true">←</span> Previous</button>
      <p aria-live="polite">Step {active + 1} of {count}<span>: {step.label}</span></p>
      <button type="button" onClick={() => go(active + 1)} disabled={active === count - 1}>Next <span aria-hidden="true">→</span></button>
    </div>
  </div>;
}
