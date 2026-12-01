import { Link } from 'react-router-dom';
import type { Stop } from '../data/categories';

export const THREAD_LABEL = 'One campaign, start to finish: Holiday Gift Guide 2026';

/** The orange line: one campaign carried through a stop. On Home it runs under all six. */
export const ThroughLine = ({ stop }: { stop: Stop }) => (
  <aside className="thread thread--single" aria-label={THREAD_LABEL}>
    <Link to="/work/holiday-gift-guide" className="thread-label">{THREAD_LABEL} <span aria-hidden="true">→</span></Link>
    <p className="thread-caption"><span>{stop.index} {stop.name}</span>{stop.thread}</p>
  </aside>
);
