import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { attributionLabels, studioScenarios, studioViews } from '../data/dataStudio';

const viewName = (id: string) => studioViews.find((view) => view.id === id)?.name ?? id;
const openView = (id: string) => {
  const view = document.getElementById(`view-${id}`);
  if (view instanceof HTMLDetailsElement) view.open = true;
};

/** Five illustrative workflows as tabs: what the system sees beside what people do. */
export function StudioExplorer() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const { hash } = useLocation();
  const count = studioScenarios.length;

  useEffect(() => {
    const index = studioScenarios.findIndex((scenario) => hash === `#workflow-${scenario.id}`);
    if (index >= 0) setSelected(index);
  }, [hash]);
  useEffect(() => {
    // A link to the workflow already in the URL changes no hash, so select from the click itself.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#workflow-"]') : null;
      const index = link ? studioScenarios.findIndex((scenario) => link.getAttribute('href') === `#workflow-${scenario.id}`) : -1;
      if (index >= 0) setSelected(index);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const select = (index: number, focus = false) => {
    const next = (index + count) % count;
    setSelected(next);
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowRight: selected + 1, ArrowDown: selected + 1, ArrowLeft: selected - 1, ArrowUp: selected - 1, Home: 0, End: count - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key], true);
  };

  return <div className="dsc-wf">
    <div className="dsc-wf-tabs" role="tablist" aria-label="Five illustrative workflows" onKeyDown={onKey}>
      {studioScenarios.map((scenario, i) => <button key={scenario.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
        id={`workflow-${scenario.id}`} aria-selected={i === selected} aria-controls={`workflow-${scenario.id}-panel`} tabIndex={i === selected ? 0 : -1}
        data-area={scenario.area.toLowerCase()} onClick={() => select(i)}>
        <span className="dsc-dot" aria-hidden="true" />
        <span className="dsc-wf-tab-label">{scenario.label}</span>
        <span className="dsc-wf-tab-area">{scenario.area}</span>
      </button>)}
    </div>
    <p className="sr-only" aria-live="polite">Showing workflow {selected + 1} of {count}: {studioScenarios[selected].label}</p>
    {studioScenarios.map((scenario, i) => <section key={scenario.id} className="dsc-wf-panel" role="tabpanel" id={`workflow-${scenario.id}-panel`}
      aria-labelledby={`workflow-${scenario.id}`} hidden={i !== selected} tabIndex={0} data-area={scenario.area.toLowerCase()}>
      <div className="dsc-wf-sees">
        <p className="dsc-wf-label">What the system sees{' '}<span>Synthetic example · invented records</span></p>
        <ol className="dsc-wf-log">
          {scenario.vignette.map((row) => <li key={row.what} className={row.hot ? 'is-hot' : undefined}>
            <span className="dsc-wf-when">{row.when}</span>
            <span className="dsc-wf-what">{row.what}</span>
            {row.kind && <span className={`pf-badge pf-badge--${row.kind}`}>{attributionLabels[row.kind]}</span>}
          </li>)}
        </ol>
        <p className="dsc-wf-connects"><strong>Connects</strong>{' '}{scenario.connects}</p>
        <p className="dsc-wf-handles"><strong>How the system handles it</strong>{' '}{scenario.handles}</p>
      </div>
      <div className="dsc-wf-acts">
        <p className="dsc-wf-label">What people do</p>
        <h3>{scenario.title}</h3>
        <p className="dsc-wf-signal">{scenario.signal}</p>
        <dl className="dsc-wf-steps">
          <div><dt>Who acts</dt><dd>{scenario.owner}</dd></div>
          <div><dt>The next action</dt><dd>{scenario.action}</dd></div>
          <div><dt>What to check next</dt><dd>{scenario.check}</dd></div>
        </dl>
        <p className="dsc-wf-limit"><strong>Limit.</strong> {scenario.boundary}</p>
        <div className="dsc-wf-foot">
          <p className="dsc-seen"><span>Seen in</span>{scenario.views.map((id) => <a key={id} href={`#view-${id}`} onClick={() => openView(id)}>{viewName(id)}</a>)}</p>
          {scenario.id === 'creative' && <a className="pf-link" href="#trace">Trace this example step by step <span aria-hidden="true">↑</span></a>}
        </div>
      </div>
    </section>)}
  </div>;
}
