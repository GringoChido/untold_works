import { Link } from 'react-router-dom';
import './StudioTour.css';

/** The real example: one change that shipped, told as evidence, change and next decision. */
export function StudioShipped() {
  return <section className="studio-shipped" id="change-shipped" aria-labelledby="studio-shipped-title">
    <p className="pf-meta">A change shipped <span>November 2026</span></p>
    <h2 id="studio-shipped-title">Keep the campaign attached to the purchase.</h2>
    <p>One real change, start to finish. In the commerce work I directed, checkout was dropping the campaign source.</p>
    <ol>
      <li><strong>The evidence</strong><p>Orders traced back to the homepage, with no campaign tag.</p></li>
      <li><strong>The change</strong><p>The team carried the first and latest campaign source through to the order, respecting visitor opt-outs. Merged November 9.</p></li>
      <li><strong>The next decision</strong><p>Compare creative and channels against recorded purchases. Older, offline and unmatched orders stay unattributed: a measurement fix, not a sales claim.</p></li>
    </ol>
    <Link className="pf-link" to="/work/off-storis">See the commerce work <span aria-hidden="true">→</span></Link>
  </section>;
}
