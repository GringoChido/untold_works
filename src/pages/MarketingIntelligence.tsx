import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { Faq } from '../components/Faq';
import { Footer } from '../components/Footer';
import { StudioShipped } from '../components/StudioTour';
import { StudioScreen } from '../components/StudioScreen';
import { StudioExplorer } from '../components/StudioExplorer';
import { StudioRoute } from '../components/StudioRoute';
import { EvidenceTrace } from '../components/EvidenceTrace';
import { CaseNext } from '../components/CaseNext';
import { StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug } from '../data/categories';
import { studioViews } from '../data/dataStudio';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import metadata from '../data/seo.json';
import './ConnectedOffer.css';
import './DataStudioChapter.css';

const areas = [
  { name: 'Marketing', who: 'Creative and marketing' },
  { name: 'Sales', who: 'The sales team' },
  { name: 'Experience', who: 'Web and creative' },
  { name: 'Leadership', who: 'With marketing and sales' },
] as const;

const principles = [
  'Start from a decision someone has to make.',
  'Put a name beside the evidence.',
  'Keep the measures honest.',
  'Send the learning back to the creative.',
];

const stop = stopBySlug('data-studio');
const credit = 'I direct Data Studio. It is built through Untold.works for the Billiard Factory team.';

export function MarketingIntelligence() {
  usePageMeta({ ...metadata['/data-studio'], path: '/data-studio' });
  const page = useReveal<HTMLElement>();

  return <Layout className="offer-site"><Header crumbs={[{ label: 'Data Studio' }]} /><main id="main" className="dsc" ref={page}>
    <StopHeader stop={stop} />
    <section className="dsc-open" aria-labelledby="dsc-title">
      <p className="pf-meta">Data Studio{' '}<span>Billiard Factory &amp; C.L. Bailey</span></p>
      <h2 id="dsc-title">Clicks in one place. Sales in another.</h2>
      <div className="dsc-open-body">
        <div className="dsc-open-copy">
          <p className="dsc-open-lead">Your ads, email, social, site, CRM and store each keep their own score. Data Studio puts them side by side, so your team sees what’s working and knows who acts next.</p>
        </div>
        <div className="dsc-open-aside">
          <p className="dsc-open-credit">{credit}</p>
          <p className="dsc-open-note">My role: directing it, shaping its decision workflows and connecting it to the creative and marketing program. A working internal app; client figures stay private, and every example here uses invented records.</p>
        </div>
      </div>
    </section>

    <StudioShipped />
    <StudioRoute />

    <StudioScreen />

    <section className="dsc-views" id="views" aria-labelledby="views-title">
      <div className="dsc-head">
        <h2 id="views-title">Fifteen views. Four areas.</h2>
        <p>Each view answers one question for the team that acts on it: executive reporting, 99 KPIs, live activity, paid media and TV, email, social, lead scoring, sales follow-up, website chat, customer journeys and site behavior.</p>
      </div>
      <div className="dsc-areas">
        {areas.map((area) => {
          const views = studioViews.filter((view) => view.group === area.name);
          return <div key={area.name} className="dsc-area" data-area={area.name.toLowerCase()}>
            <div className="dsc-area-name">
              <span className="dsc-bullet" aria-hidden="true" />
              <h3>{area.name}</h3>
              <p>{area.who} · {views.length} views</p>
            </div>
            <ul className="dsc-area-views">
              {views.map((view) => <li key={view.id} id={`view-${view.id}`}><h4>{view.name}</h4><p>{view.question}</p></li>)}
            </ul>
          </div>;
        })}
      </div>
    </section>

    <section className="dsc-how" aria-labelledby="how-title">
      <div className="dsc-how-head">
        <h2 id="how-title">What your team gets after launch.</h2>
        <p>Evidence in the brief, a clear handoff to sales and a next step after every review. I lead the strategy and stay close to what customers do once the work is live.</p>
        <div className="dsc-how-links">
          <Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">The Billiard Factory engagement <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/work/holiday-gift-guide">Holiday Gift Guide <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/work/engine-room">Engine Room <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <ul className="dsc-how-list">
        {principles.map((item) => <li key={item} data-reveal><h3>{item}</h3></li>)}
      </ul>
    </section>

    <section className="dsc-compare" id="compare" aria-labelledby="compare-title">
      <div className="dsc-head">
        <h2 id="compare-title">A signal becomes someone’s next step.</h2>
        <p>Five illustrative scenarios from workflows the Billiard Factory build supports, from a lead still waiting for a first human reply to a number that moved after a site update. The records are invented, and none of it is a claimed client result.</p>
      </div>
      <StudioExplorer />
    </section>

    <section className="dsc-trace" id="trace" aria-labelledby="trace-title">
      <div className="dsc-head">
        <h2 id="trace-title">A theme earns attention. The page loses people.</h2>
        <p>One synthetic example, followed end to end: a content theme reaches more people, the newsletter link draws the clicks, then visitors leave the landing page fast. Seven steps later, the evidence is a revised brief and a page test, each with a named owner.</p>
      </div>
      <EvidenceTrace />
    </section>

    <section className="dsc-rules" id="method" aria-labelledby="rules-title">
      <div className="dsc-rules-head">
        <h2 id="rules-title">Show the source. Keep the context.</h2>
        <p>Three rules for reading the evidence, so a number on the screen means what people think it means.</p>
      </div>
      <ul className="dsc-rule-rows">
        <li data-reveal>
          <h3>A sale and an attributed conversion are different.</h3>
          <p>Keep commerce orders, CRM-recorded wins and each platform’s claimed results distinct. Check overlaps before combining totals.</p>
          <p className="dsc-rule-mark" aria-hidden="true"><span className="pf-badge pf-badge--platform">Platform-reported</span><b>≠</b><span className="pf-badge pf-badge--recorded">Recorded</span></p>
        </li>
        <li data-reveal>
          <h3>A useful priority needs current information.</h3>
          <p>Show each source’s freshness, missing connections and incomplete records. A delayed source is not a zero result.</p>
          <div className="dsc-rule-mark dsc-rule-fresh">
            <ul aria-label="Illustrative source cadences">
              <li><span>Orders</span><span>Hourly</span></li><li><span>Social</span><span>Daily</span></li>
              <li><span>CRM</span><span>As maintained</span></li><li className="is-gap"><span>Search queries</span><span>Not connected</span></li>
            </ul>
            <p aria-hidden="true">Illustrative cadences</p>
          </div>
        </li>
        <li data-reveal>
          <h3>A possible explanation becomes a test.</h3>
          <p>AI prepares analysis, briefings and suggested actions from the connected evidence. People check the context, review forecast uncertainty and approve the next move.</p>
          <p className="dsc-rule-mark dsc-rule-chain" aria-hidden="true"><i>AI drafts</i><span><b>→</b><i>A person checks</i></span><span><b>→</b><i className="is-last">The team approves</i></span></p>
        </li>
      </ul>
      <div className="dsc-rhythm">
        <h3>The rhythm it is built for</h3>
        <ol>
          <li><h4>Today</h4><p>Sales checks waiting inquiries and high-interest leads. Marketing checks current delivery, upcoming sends and obvious breaks in the customer journey.</p></li>
          <li><h4>This week</h4><p>Source quality, campaign response, customer progress and sales records are reviewed together. The team agrees what changes, who owns it and when to check it.</p></li>
          <li><h4>The next plan</h4><p>Expectations are compared with outcomes. The learning feeds the next creative brief, website improvement, follow-up process or media test.</p></li>
        </ol>
      </div>
    </section>

    <p className="dsc-about">Working internal application. The views and the shipped change describe the real system; the screen, the traced example and the workflows use invented records.</p>

    <Faq path="/data-studio" plate="teal" title="Results questions, answered." intro="What teams ask before they trust a dashboard. Anything else, just ask." />
    <ThroughLine stop={stop} />
    <StopNav stop={stop} />
    <CaseNext next={null} />
  </main><Footer /></Layout>;
}
