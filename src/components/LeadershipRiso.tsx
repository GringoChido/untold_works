import { Link } from 'react-router-dom';
import { useLive } from '../hooks/useReveal';
import './LeadershipRiso.css';

export function LeadershipRiso() {
  const print = useLive<HTMLElement>();
  return <section className="leadership-riso" id="led-by-joshua" aria-labelledby="leadership-title">
    <div className="leadership-riso-masthead">
      <p className="offer-kicker">How I lead</p>
      <span className="riso-signature" aria-hidden="true">untold.works</span>
    </div>
    <div className="leadership-riso-intro">
      <h2 id="leadership-title">I lead the strategy.<br /><em>I stay to build.</em></h2>
      <p>I’m Joshua. I connect the story, the experience and the systems behind it. I lead the team, get into the making and stay involved as the work evolves.</p>
    </div>
    <figure className="leadership-riso-art" ref={print}>
      <div className="riso-impression">
        <img src="/images/untold-leadership-performance-1000.webp"
          srcSet="/images/untold-leadership-performance-640.webp 640w, /images/untold-leadership-performance-1000.webp 1000w, /images/untold-leadership-performance-1200.webp 1200w, /images/untold-leadership-performance-1536.webp 1536w"
          sizes="(min-width: 1440px) 1352px, 98vw" width="1536" height="1024" loading="lazy" decoding="async"
          alt="Three Untold.works screens with warm charcoal and cream edges: Robert Glasper playing piano on a phone, cheering Knicks fans on a laptop and a condensation-covered Coca-Cola bottle on a tablet." />
      </div>
      <figcaption>Robert Glasper photograph: Todd Cooper.</figcaption>
    </figure>
    <ul className="riso-proof">
      <li><strong>Find the story.</strong> Brand strategy and creative direction, brought to life through photography, film and campaigns across platforms.</li>
      <li><strong>Build the experience.</strong> Websites, Shopify and digital tools. I connect the design, the build and the ongoing care.</li>
      <li><strong>Make AI useful.</strong> AI in the creative process and the everyday workflow, with the judgment and training to help teams use it well.</li>
      <li id="data-studio"><strong>Keep improving.</strong> I build <Link to="/data-studio">Data Studio</Link> tools that connect campaign, customer and sales performance to the next creative decision.</li>
    </ul>
    <div className="leadership-riso-foot">
      <span className="riso-ink-marks" aria-hidden="true"><i /><i /><i /></span>
      <div className="offer-actions"><Link className="offer-text-link" to="/about">More about Joshua</Link></div>
    </div>
  </section>;
}
