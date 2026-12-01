import { Link } from 'react-router-dom';
import { careerLine } from '../data/portfolio';

/** The career in one line: seven roles since 1999, set like a print proof. */
export function CareerLine() {
  return <section className="pf-section pf-career" aria-labelledby="career-title">
    <div className="pf-career-head">
      <h2 id="career-title" className="pf-print">From the edit bay to the operating system.</h2>
      <p>Each role added a discipline without dropping the last: the eye from the edit bay, the rigor of a global launch, the habit of asking what people actually did.</p>
      <Link className="pf-link" to="/about">My path <span aria-hidden="true">→</span></Link>
    </div>
    <ol className="pf-career-line">{careerLine.map((item, i) => <li key={item.year + item.org} className={i === careerLine.length - 1 ? 'is-now' : undefined}>
      <span className="pf-career-year">{item.year}</span><strong>{item.org}</strong><span className="pf-career-role">{item.role}</span>
    </li>)}</ol>
  </section>;
}
