import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';
import { StudioShipped, StudioTour } from '../components/StudioTour';
import { StudioExplorer } from '../components/StudioExplorer';
import { StudioCredits, StudioRoute } from '../components/StudioRoute';
import { EvidenceTrace } from '../components/EvidenceTrace';
import { CaseNext } from '../components/CaseNext';
import { StopLead, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug } from '../data/categories';
import { attributionLabels, studioScenarios, studioViews, type Attribution } from '../data/dataStudio';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import metadata from '../data/seo.json';
import './ConnectedOffer.css';
import './DataStudioChapter.css';

const areas = [
  { name: 'Marketing', who: 'Creative and marketing', question: 'What is reaching people, and what is worth making again?', workflows: ['creative', 'spend'] },
  { name: 'Sales', who: 'The sales team', question: 'Who needs a human reply, and where is interest becoming a recorded sale?', workflows: ['follow-up', 'recovery'] },
  { name: 'Experience', who: 'Web and creative', question: 'How do people arrive, and where does the site help or lose them?', workflows: ['creative', 'recovery'] },
  { name: 'Leadership', who: 'Leadership, with marketing and sales', question: 'What needs attention, what might explain it, and what did we decide?', workflows: ['review'] },
] as const;

const legend: readonly { kind: Attribution; line: string }[] = [
  { kind: 'platform', line: 'What an ad, social or email platform reports about its own results.' },
  { kind: 'recorded', line: 'Orders, CRM status and site behavior recorded in the business’s own systems.' },
  { kind: 'tentative', line: 'A possible link between two records. A person confirms it before it counts.' },
  { kind: 'forecast', line: 'A scenario range drafted from history. Not a promise.' },
  { kind: 'decision', line: 'What the team approved, who owns it and when it is checked.' },
];

const principles = [
  { title: 'Start from a decision someone has to make.', line: 'Every view starts from a plain question someone on the team needs answered. The evidence comes second.' },
  { title: 'Put a name beside the evidence.', line: 'A signal is useful only when someone owns the next step and can take it in the tool they already use: the CRM, the email platform, the page.' },
  { title: 'Keep the measures honest.', line: 'A platform’s claim, a recorded sale and a possible match stay separate. A gap in the data is shown as a gap.' },
  { title: 'Send the learning back to the creative.', line: 'The payoff for a brand or agency team is the next brief: a sharper image, a clearer page, a better-timed send, a media test with a defined outcome.' },
];

const stop = stopBySlug('data-studio');
const credit = 'I direct Data Studio. It is built through Untold.works for the Billiard Factory team.';

const workflowLabel = (id: string) => studioScenarios.find((scenario) => scenario.id === id)?.label ?? id;

export function MarketingIntelligence() {
  usePageMeta({ ...metadata['/data-studio'], path: '/data-studio' });
  const { hash } = useLocation();
  const page = useReveal<HTMLElement>();
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    // Deep links into the folded detail open the panel first, then the view they name.
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (!target || !panel.current?.contains(target)) return;
    panel.current.open = true;
    if (target instanceof HTMLDetailsElement) target.open = true;
  }, [hash]);

  return <Layout className="offer-site"><Header crumbs={[{ label: 'Data Studio' }]} /><main id="main" className="dsc" ref={page}>
    <header className="dsc-open">
      <p className="pf-meta">{stop.index} / 06 · {stop.name}{' '}<span>Billiard Factory &amp; C.L. Bailey</span></p>
      <h1>The story keeps moving after launch.</h1>
      <div className="dsc-open-body">
        <div className="dsc-open-copy">
          <p className="dsc-open-lead">Data Studio puts campaign response, sales follow-up and recorded sales in one place. {stop.line}</p>
          <p className="dsc-open-ai">{stop.aiLine}</p>
          <StopLead stop={stop} />
        </div>
        <div className="dsc-open-aside">
          <p className="dsc-open-credit">{credit}</p>
          <p className="dsc-open-note">A working internal app. Client figures stay private. The worked examples use invented records.</p>
        </div>
      </div>
      <div className="dsc-launch">
        <p className="dsc-launch-before"><strong>Before launch</strong>{' '}<span>The brief, the image, the film, the page.</span></p>
        <p className="dsc-launch-mark"><span>Launch</span></p>
        <p className="dsc-launch-after"><strong>After launch</strong>{' '}<span>Who responded, who asked, who bought, and what to make next.</span></p>
      </div>
    </header>

    <StudioShipped />

    <StudioRoute />

    <ThroughLine stop={stop} />

    <section className="dsc-how" aria-labelledby="how-title">
      <div className="dsc-how-head">
        <h2 id="how-title">What this shows about how I work.</h2>
        <p>I lead the strategy and stay close to what happens after launch. That means evidence in the brief, a clear handoff to sales and a next step after every review.</p>
        <div className="dsc-how-links">
          <Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">The Billiard Factory engagement <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/work/holiday-gift-guide">Holiday Gift Guide <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/work/engine-room">Engine Room <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <ul className="dsc-how-list">
        {principles.map((item) => <li key={item.title} data-reveal><h3>{item.title}</h3></li>)}
      </ul>
    </section>

    <details ref={panel} className="dsc-more mb-12 border-y border-current md:mb-16">
      <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>

      <section className="dsc-deeper" id="go-deeper" aria-labelledby="deeper-title">
        <div className="dsc-deeper-head">
          <h2 id="deeper-title">Go deeper</h2>
          <div className="dsc-deeper-copy">
            <p className="dsc-open-lead">Data Studio connects campaign, customer and sales performance, so what the team learns shapes the next creative decision. It is part of how I lead the work across platforms: make the story, build the experience, keep it working and use the response to decide what changes next.</p>
            <p>The Billiard Factory and C.L. Bailey build brings together fourteen live views: executive reporting, 99 KPIs, live activity, paid media and TV, email forecasts, social creative, lead scoring, sales follow-up, customer journeys and website behavior. AI-assisted analysis, proposals and prediction checks help turn that evidence into the next brief or operational change.</p>
            <p>My role: directing Data Studio, shaping its decision workflows and connecting it to the creative and marketing program.</p>
          </div>
          <nav className="dsc-jump" aria-label="Go deeper">
            <a href="#views">Fourteen views <span aria-hidden="true">↓</span></a>
            <a href="#working-system">Inside the working system <span aria-hidden="true">↓</span></a>
            <a href="#trace">Trace one example <span aria-hidden="true">↓</span></a>
            <a href="#credits">Who runs each part <span aria-hidden="true">↓</span></a>
            <a href="#compare">Five workflows <span aria-hidden="true">↓</span></a>
            <a href="#method">The method <span aria-hidden="true">↓</span></a>
          </nav>
        </div>
      </section>

      <section className="dsc-views" id="views" aria-labelledby="views-title">
        <div className="dsc-views-head">
          <h2 id="views-title">Fourteen views. Four areas.</h2>
          <p>These are the views in the Billiard Factory build, grouped into four areas. Each area starts from a plain question and points to the workflows where someone acts. Open a view to see what it brings together, the useful next step and the limit that keeps the reading honest.</p>
        </div>
        <ul className="dsc-area-list">
          {areas.map((area) => {
            const slug = area.name.toLowerCase();
            const views = studioViews.filter((view) => view.group === area.name);
            return <li key={area.name} data-area={slug}>
              <div className="dsc-area-name">
                <span className="dsc-bullet" aria-hidden="true" />
                <h3 id={`area-${slug}`}>{area.name}</h3>
                <p>{area.who}</p>
              </div>
              <p className="dsc-area-q">{area.question}</p>
              <div>
                <div className="dsc-area-views" role="group" aria-labelledby={`area-${slug} area-${slug}-views`}>
                  <p className="dsc-area-label" id={`area-${slug}-views`}>{views.length} views</p>
                  {views.map((view) => <details key={view.id} id={`view-${view.id}`}>
                    <summary><strong>{view.name}</strong></summary>
                    <dl>
                      <div><dt>The question</dt><dd>{view.question}</dd></div>
                      <div><dt>What it brings together</dt><dd>{view.evidence}</dd></div>
                      <div><dt>The useful next step</dt><dd>{view.action}</dd></div>
                      <div className="dsc-view-limit"><dt>Limit</dt><dd>{view.limit}</dd></div>
                    </dl>
                  </details>)}
                </div>
                <p className="dsc-area-flows"><span>Workflows</span>{area.workflows.map((id) => <a key={id} href={`#workflow-${id}`}>{workflowLabel(id)}</a>)}</p>
              </div>
            </li>;
          })}
        </ul>
      </section>

      <StudioTour />

      <section className="dsc-trace" id="trace" aria-labelledby="trace-title">
        <div className="dsc-trace-intro">
          <div>
            <h2 id="trace-title">A theme earns attention. The page loses people.</h2>
            <p>One synthetic example, followed end to end. A content theme reaches more people than anything else. The newsletter’s room link draws the clicks. Then visitors leave the landing page fast.</p>
            <p>Step through it to see the evidence become a revised brief and a page test, each with a named owner, and what gets checked two weeks later.</p>
          </div>
          <div className="dsc-legend">
            <h3>How evidence is labeled</h3>
            <dl>
              {legend.map((item) => <div key={item.kind}><dt><span className={`pf-badge pf-badge--${item.kind}`}>{attributionLabels[item.kind]}</span></dt><dd>{item.line}</dd></div>)}
            </dl>
          </div>
        </div>
        <EvidenceTrace id="trace" />
      </section>

      <StudioCredits />

      <section className="dsc-compare" id="compare" aria-labelledby="compare-title">
        <div className="dsc-head">
          <h2 id="compare-title">A signal becomes someone’s next step.</h2>
          <p>These illustrative scenarios explain workflows supported by the Billiard Factory implementation, from a lead still waiting for a first human reply to a number that moved after a site update. The records are invented, and none of it is a claimed client result.</p>
        </div>
        <StudioExplorer />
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
          <p className="dsc-rhythm-note">The team works in its existing tools. Data Studio supports decisions; it does not automatically change budgets, send customer messages or close deals.</p>
        </div>
      </section>

      <section className="dsc-how" aria-labelledby="principles-title">
        <div className="dsc-how-head">
          <h2 id="principles-title">How I work, in full.</h2>
          <p>I lead the strategy and stay close to what happens after launch. That means maintaining the website, improving the shopping experience, adjusting the campaign and helping the team act on what customers do. Data Studio connects those decisions across platforms. In an agency or brand team, that means evidence in the brief, a clear handoff to sales and an agreed next step after every review.</p>
        </div>
        <ul className="dsc-how-list">
          {principles.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.line}</p></li>)}
        </ul>
      </section>

      <dl className="dsc-notes">
        <div><dt>The shipped change</dt><dd>One example from the commerce program I directed: when customers moved from the BF site into Shopify checkout, the original campaign source was getting lost. Order journeys pointed back to the store homepage without the campaign tags needed to understand which work brought the customer there. The team carried the first and latest campaign sources into the cart and through to the order, while respecting visitor opt-outs. The change was merged November 9, 2026. Older, offline and unmatched orders remain unattributed; this is a measurement improvement, not a claimed sales lift.</dd></div>
        <div><dt>About the examples</dt><dd>Working internal application. The capability tour describes the actual system; the interactive evidence example and the workflows use invented records.</dd></div>
      </dl>
    </details>

    <StopNav stop={stop} />
    <CaseNext next={null} />
  </main><Footer /></Layout>;
}
