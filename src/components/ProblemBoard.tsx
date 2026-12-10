import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type Plate = 'paper' | 'ink' | 'orange' | 'oxblood' | 'blue' | 'sage' | 'teal';
export type ProblemRow = { href: string; plate: Plate; problem: string; name: string; fix: string };

const n = (index: number) => String(index + 1).padStart(2, '0');

/** An ink band that wires each team's problem to the work that answered it. */
export const ProblemBoard = ({ id, title, intro, rows }: { id: string; title: ReactNode; intro: string; rows: ProblemRow[] }) => (
  <section className="pb-board rb-band rb-band--ink" aria-labelledby={id}>
    <div className="pb-head">
      <h2 id={id} className="rb-h2">{title}</h2>
      <p>{intro}</p>
    </div>
    <ol className="pb-rows">
      {rows.map((row, index) => {
        const body = <>
          <span className={`pb-n rb-band--${row.plate}`}>{n(index)}</span>
          <span className="pb-problem">{row.problem}</span>
          <span className="pb-wire" aria-hidden="true"><span /></span>
          <span className="pb-fix"><strong>{row.name}</strong> {row.fix}</span>
        </>;
        return (
          <li key={row.href} style={{ '--i': index } as CSSProperties}>
            {row.href.startsWith('#') ? <a href={row.href}>{body}</a> : <Link to={row.href}>{body}</Link>}
          </li>
        );
      })}
    </ol>
  </section>
);
