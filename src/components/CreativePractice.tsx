import { Link } from 'react-router-dom';
import { PracticeNetwork } from './PracticeNetwork';

export function AIPractice() {
  return <section className="ai-practice" aria-labelledby="ai-practice-title">
    <div className="ai-practice-copy"><p className="offer-kicker">The way we work</p><h2 id="ai-practice-title">Imagine it.<br /><em>Then make it.</em></h2><p className="offer-lead">AI is the main tool across our practice, from the first brief to the working system.</p><p>We use AI platforms to research, write, design, generate imagery and film, build websites and tools, and make sense of the response. Joshua brings the creative direction, business context and judgment, then stays involved from the first prototype through delivery and review.</p><Link className="offer-text-link" to="/art-of-prompting">Explore the art of prompting</Link></div>
    <PracticeNetwork />
    <div className="ai-toolkit"><div><strong>Think &amp; write</strong><span>ChatGPT · Claude · Claude Cowork</span></div><div><strong>Design &amp; build</strong><span>Claude Code · Codex</span></div><div><strong>Create &amp; edit</strong><span>Higgsfield · Adobe Premiere</span></div><div><strong>Read &amp; improve</strong><span>AI analysis · Data Studio</span></div></div>
  </section>;
}

export function PeopleMoments() {
  return <div className="people-moments"><figure><img src="/images/people/restaurant.jpg" alt="Illustrative restaurant owner reviewing a tablet at the kitchen pass" loading="lazy" width="1400" height="1750" /><figcaption><span>For the business owner</span><strong>What needs<br />attention today?</strong></figcaption></figure><figure><img src="/images/people/manager.jpg" alt="Illustrative artist manager checking a phone during soundcheck" loading="lazy" width="1400" height="1750" /><figcaption><span>For the team behind the work</span><strong>What should<br />we change next?</strong></figcaption></figure><p className="people-caption">AI-created illustrative scenes.</p></div>;
}
