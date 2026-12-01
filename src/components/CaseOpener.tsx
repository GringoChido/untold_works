export type CaseStatus = { label: string; kind: 'live' | 'in-progress' | 'prototype' | 'prepared' | 'concept' | 'complete' };
export type CaseOpenerProps = {
  challenge: string;
  role: string;
  collaborators: readonly string[];
  scope: readonly string[];
  status: readonly CaseStatus[];
  period?: string;
  ai?: string;
};

const kinds: Record<CaseStatus['kind'], string> = { live: 'Live', 'in-progress': 'In progress', prototype: 'Prototype', prepared: 'Prepared', concept: 'Concept', complete: 'Delivered' };

/** The fast skim under a case headline: challenge, role, collaborators, scope and honest status. */
export function CaseOpener({ challenge, role, collaborators, scope, status, period, ai }: CaseOpenerProps) {
  return <section className="pf-opener" id="at-a-glance" aria-label="At a glance">
    <dl>
      <div className="pf-opener-challenge"><dt>The challenge</dt><dd>{challenge}</dd></div>
      <div><dt>My role{period ? <span>{period}</span> : null}</dt><dd>{role}</dd></div>
      <div><dt>With</dt><dd><ul>{collaborators.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
      <div className={ai ? undefined : 'min-[1101px]:col-span-2'}><dt>Scope</dt><dd><ul>{scope.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
      {ai && <div><dt>AI in the work</dt><dd>{ai}</dd></div>}
      <div className={ai ? undefined : 'min-[1101px]:col-span-2'}><dt>Status</dt><dd><ul>{status.map((item) => <li key={item.label}><span className={`pf-tag pf-tag--${item.kind}`}>{kinds[item.kind]}</span>{item.label}</li>)}</ul></dd></div>
    </dl>
  </section>;
}
