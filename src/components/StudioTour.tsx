import { Link } from 'react-router-dom';
import './StudioTour.css';

/** The real example: one change that shipped, told as evidence, change and next decision. */
export function StudioShipped() {
  return <section className="studio-shipped" id="change-shipped" aria-labelledby="studio-shipped-title">
    <p className="pf-meta">Billiard Factory · Checkout <span>November 2026</span></p>
    <h2 id="studio-shipped-title">The homepage was getting the credit.</h2>
    <ol>
      <li><strong>The issue</strong><p>Checkout dropped the campaign tag.</p></li>
      <li><strong>What changed</strong><p>The web team preserved first and latest campaign sources, honoring opt-outs.</p></li>
      <li><strong>The result</strong><p>The team can match orders to campaigns. Gaps stay visible.</p></li>
    </ol>
    <Link className="pf-link" to="/work/off-storis">See the commerce work <span aria-hidden="true">→</span></Link>
  </section>;
}
