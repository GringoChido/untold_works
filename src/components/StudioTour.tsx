import { useState } from 'react';
import { Link } from 'react-router-dom';
import './StudioTour.css';

const chapters = [
  { id: 'overview', label: 'The daily picture', views: 'Home · Today · All KPIs', title: 'See the business at two speeds.', copy: 'The executive view compares yesterday, 7, 14 and 30 days. Today adds a live visitor globe, hourly revenue, current checkouts, ad pacing, email activity and showroom appointments. The KPI view makes exceptions easy to find.', features: ['Four comparison windows', '99 defined KPI tiles with targets', 'Live activity and source freshness', 'Revenue beside site, email and campaign changes'], decision: 'Separate a day’s noise from a sustained change before revising the campaign.', link: 'home', route: 'home&win=7', path: ['A number changes', 'Compare the period', 'Find the source', 'Choose what to investigate'] },
  { id: 'creative', label: 'Creative & channels', views: 'Ads · TV · Email · Social', title: 'Read the actual work alongside its response.', copy: 'Social connects individual posts to formats, campaigns and content pillars. Email combines sends, previews, link response and forecasts tested against past sends. TV brings playable current creative together with delivery, geography and Vibe-attributed response. Ads keeps campaign costs and recorded commerce in view.', features: ['Post and content-pillar comparisons', 'Email previews, links and send forecasts', 'Current TV creative and delivery footprint', 'Campaign spend and channel-specific attribution'], decision: 'Choose the next subject, format, destination or controlled media test from the evidence.', link: 'social', route: 'social&win=7', path: ['The creative', 'Who responded', 'Where they went', 'The next brief'] },
  { id: 'sales', label: 'Sales & follow-up', views: 'Leads · Sales · Today', title: 'Make interest useful to the people selling.', copy: 'The lead scoreboard combines known email clicks, product views, forms, carts, checkouts and open deals. Scores fade over time. First-human-reply timing, assigned reps and pipeline status help the team decide who needs attention. Abandoned checkouts are checked against later online orders and CRM wins.', features: ['Activity-based lead scoring with decay', 'First human reply, excluding automations', 'Designer outreach and consent visibility', 'Later purchases and match quality'], decision: 'Distinguish a creative problem from a waiting inquiry or a missed sales handoff.', link: 'leads', route: 'ghl&win=7', path: ['Known interest', 'Priority & owner', 'Human follow-up', 'Recorded outcome'] },
  { id: 'journeys', label: 'Customer journeys', views: 'Customers · Traffic · Behaviour', title: 'Find the point where the experience breaks.', copy: 'Customer views compare lead sources, time to buy and higher-value customer patterns. Traffic includes organic and AI-assistant referrals. Behaviour combines first visits, time to purchase, page flow, exits, first-party heatmaps and Microsoft Clarity signals.', features: ['Source quality and buying cycles', 'Organic and AI-assistant landing pages', 'Page flow, exits and scroll depth', 'Heatmaps and rage-click signals'], decision: 'Change the first screen, product explanation or follow-up window to address a specific point of friction.', link: 'behaviour', route: 'behaviour&win=7', path: ['Arrival', 'Page interaction', 'Friction or progress', 'An experience test'] },
  { id: 'explanations', label: 'Patterns & forecasts', views: 'Why · Email · Notes', title: 'Ask why, then test the explanation.', copy: 'Why explores unusual days, weekday patterns and relationships between measures, including possible time lags. Forecasts show ranges and historical error. “Ideas to ship” connects observed behavior to possible page, campaign or follow-up changes.', features: ['Anomalies and weekday patterns', 'Relationships and time lags', 'Forecast ranges and backtesting', 'Suggested changes tied to an observation'], decision: 'Turn an explanation into a bounded test. Correlation and estimated upside remain hypotheses.', link: 'why', route: 'why&win=7', path: ['Observed change', 'Possible explanation', 'Forecast & uncertainty', 'Test the idea'] },
  { id: 'decisions', label: 'Decisions & review', views: 'Notes · Home', title: 'Keep a record of what the team decided.', copy: 'The executive briefing names decisions, owners and confidence. Working notes hold open and closed proposals, a prediction ledger, Monday reviews, the campaign calendar and the change log. A longer sales history preserves gaps across the old and new commerce systems.', features: ['Executive briefing with ownership', 'Open and closed proposals', 'Prediction checks and review dates', 'Campaign calendar, changes and historical gaps'], decision: 'Approve a concrete next step, return to its outcome, and carry the learning into the next plan.', link: 'notes', route: 'notes&win=7', path: ['Evidence', 'Proposal & owner', 'Decision recorded', 'Outcome reviewed'] },
] as const;

export function StudioTour() {
  const [active, setActive] = useState(0);
  const chapter = chapters[active];
  return <section id="working-system" className="studio-tour" aria-labelledby="studio-tour-title">
    <header><p className="pf-meta">Inside the working system <span>Directed by Joshua Semolik</span></p><h2 id="studio-tour-title">Fourteen views. One connected practice.</h2><p>I directed Data Studio for Billiard Factory and C.L. Bailey to bring marketing, sales and the customer experience into the same conversation. This tour describes the live internal system; the client’s financial figures and customer records stay private.</p></header>
    <div className="studio-tour-buttons" role="group" aria-label="Explore Data Studio capabilities">{chapters.map((item,i)=><button key={item.id} type="button" aria-pressed={active===i} aria-controls="studio-tour-detail" onClick={()=>setActive(i)}><span>0{i+1}</span>{item.label}</button>)}</div>
    <div id="studio-tour-detail" className="studio-tour-detail" aria-live="polite">
      <div><p className="studio-tour-views">{chapter.views}</p><h3>{chapter.title}</h3><p>{chapter.copy}</p><a className="pf-link" href={`#view-${chapter.link}`}>Read the view details <span aria-hidden="true">↑</span></a></div>
      <div className="studio-tour-map"><p className="studio-tour-map-label">How the work connects</p><ol>{chapter.path.map((step,i)=><li key={step}><span>0{i+1}</span><strong>{step}</strong></li>)}</ol><ul>{chapter.features.map(item=><li key={item}>{item}</li>)}</ul></div>
      <p className="studio-tour-decision"><strong>The decision it supports</strong>{chapter.decision}</p>
    </div>
    <footer><p>Live internal application · Public capability tour, no client records</p><a href={`https://data.billiardfactory.com/#${chapter.route}`} target="_blank" rel="noopener noreferrer">Open team app <span>(sign-in required) ↗</span></a></footer>
  </section>;
}

/** The real example: one change that shipped, told as evidence, change and next decision. */
export function StudioShipped() {
  return <section className="studio-shipped" id="change-shipped" aria-labelledby="studio-shipped-title">
    <p className="pf-meta">A change shipped <span>November 2026</span></p>
    <h2 id="studio-shipped-title">Keep the campaign attached to the purchase.</h2>
    <p>One example from the commerce program I directed: when customers moved from the BF site into Shopify checkout, the original campaign source was getting lost.</p>
    <ol>
      <li><strong>The evidence</strong><p>Order journeys pointed back to the store homepage without the campaign tags needed to understand which work brought the customer there.</p></li>
      <li><strong>The change</strong><p>The team carried the first and latest campaign sources into the cart and through to the order, while respecting visitor opt-outs. The change was merged November 9.</p></li>
      <li><strong>The next decision</strong><p>Compare creative and channels against recorded purchases with a better source trail. Older, offline and unmatched orders remain unattributed; this is a measurement improvement, not a claimed sales lift.</p></li>
    </ol>
    <Link className="pf-link" to="/work/off-storis">See the commerce work <span aria-hidden="true">→</span></Link>
  </section>;
}
