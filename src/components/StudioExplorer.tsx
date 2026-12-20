import { studioScenarios, studioViews } from '../data/dataStudio';

const viewName = (id: string) => studioViews.find((view) => view.id === id)?.name ?? id;

/** Five illustrative workflows, all on the page: what the team sees, who acts and what they do. */
export function StudioExplorer() {
  return <ol className="dsc-wf-rows">
    {studioScenarios.map((scenario) => <li key={scenario.id} id={`workflow-${scenario.id}`} data-area={scenario.area.toLowerCase()}>
      <div className="dsc-wf-name">
        <h3><span className="dsc-dot" aria-hidden="true" />{scenario.label}</h3>
        <p className="dsc-seen">{scenario.views.map((id) => <a key={id} href={`#view-${id}`}>{viewName(id)}</a>)}</p>
      </div>
      <div className="dsc-wf-story">
        <p className="dsc-wf-title">{scenario.title}</p>
        {scenario.id === 'creative' && <a className="pf-link" href="#trace">See the test <span aria-hidden="true">↓</span></a>}
      </div>
      <dl className="dsc-wf-steps">
        <div><dt>{scenario.owner}</dt><dd>{scenario.action}</dd></div>
      </dl>
    </li>)}
  </ol>;
}
