/** The fifteen views in the Billiard Factory build, in area order. */
export const studioViews = [
  { id:'ads', name:'Ads', group:'Marketing', question:'What are we spending, and what outcomes are recorded?', evidence:'Campaign budgets, spend, platform conversion value, website-attributed revenue and online sales against connected media costs.', action:'Check tracking and showroom outcomes before choosing a controlled budget or creative test.', limit:'An advertising conversion can be a call or another action. Platform-reported return is different from revenue divided by total connected spend.' },
  { id:'tv', name:'TV', group:'Marketing', question:'Where is the campaign running, and what response is attributed to it?', evidence:'Current creative, campaign delivery, geographic and channel distribution, completed views and Vibe-attributed visits, leads and purchases.', action:'Review the actual creative and delivery alongside the website response.', limit:'Post-view attribution overlaps other channels and is not proof of incremental sales.' },
  { id:'email', name:'Email', group:'Marketing', question:'Which messages and links deserve the next send?', evidence:'Campaign results, clickable email previews, link response, sign-up forms and list health. Scheduled-send forecasts use audience, series, weekday and recent trends, with past-send testing shown alongside the Content Factory calendar.', action:'Improve the message, destination, audience or send plan using observed response.', limit:'Privacy affects opens; scanners can affect clicks. Forecasts and attributed revenue need their own context.' },
  { id:'social', name:'Social', group:'Marketing', question:'What creative is reaching people?', evidence:'Post-level results, reach by format, weekday, campaign and content pillar, plus publishing cadence.', action:'Feed the next creative brief with formats and subjects worth testing again.', limit:'Reach and engagement show audience response, not a verified sale or guaranteed best posting time.' },
  { id:'today', name:'Today', group:'Sales', question:'What needs action during the day?', evidence:'A visitor globe, hourly revenue against the same weekday, page views, checkouts, leads moving up in priority, assigned reps, first-human-reply timers, showroom appointments, ad pacing and today’s email activity.', action:'Find a waiting inquiry, contact the customer in the CRM and check current campaign delivery.', limit:'Refresh timing varies by source. Automated acknowledgements do not count as a human reply.' },
  { id:'leads', name:'Leads', group:'Sales', question:'Who should the sales team follow up with next?', evidence:'A 0 to 100 lead scoreboard combining known email clicks, product views, forms, carts, checkouts and open deals, with points halving every two weeks. Rep ownership, first-human-reply times, pipeline, source outcomes, designer outreach and consent gaps stay visible.', action:'Prioritize a conversation, check ownership and keep the CRM outcome current.', limit:'Scoring depends on identifiable activity and decays over time. Consent, missing sources and incomplete records remain visible.' },
  { id:'sales', name:'Sales', group:'Sales', question:'Where is interest becoming a sale?', evidence:'Online orders and CRM-recorded wins, product interest, abandoned checkouts and matches to later online or sales-team purchases.', action:'Investigate a product page, review recovery opportunities and reconcile a recorded outcome.', limit:'A matched later purchase does not prove a recovery message caused it. Name-only matches need review.' },
  { id:'customers', name:'Customers', group:'Sales', question:'Which types of customer and source deserve attention?', evidence:'Time to buy, source-to-sale comparisons, higher-value customer patterns and gaps in journey coverage.', action:'Refine the audience, offer and follow-up window with the sales team.', limit:'Mixed reach, visit, lead and sale totals are an overview, not a fully joined customer funnel.' },
  { id:'traffic', name:'Traffic', group:'Experience', question:'How do people arrive, and where do they land?', evidence:'Acquisition channels, landing pages, organic and AI-assistant referrals, with separate site, analytics and edge views.', action:'Choose content and landing pages to improve or investigate.', limit:'Edge requests can include bots. Search queries require a separate Search Console connection.' },
  { id:'behaviour', name:'Behaviour', group:'Experience', question:'Where does the website help or lose people?', evidence:'Recorded first visits carried into orders, time to purchase, visit length, next pages and exits, first-party heatmaps, and Microsoft Clarity heatmaps, rage clicks and scroll depth where data is available.', action:'Investigate friction and test the page, content or checkout experience.', limit:'Cookies, device changes, tracking start dates and available heatmap data limit coverage.' },
  { id:'chat', name:'Chat', group:'Experience', question:'What are people asking, and did anyone answer?', evidence:'Website chats by day and hour, chats nobody answered, the page each chat started on, where the visitor came from, the chat platform’s own summary of what was asked and the outcome joined to the CRM by email.', action:'Answer the common questions on the page itself, cover the hours when chats go unanswered and follow up a chat that became a lead.', limit:'Summaries are written by the chat platform. Only a chat that leaves an email can be joined to a CRM outcome.' },
  { id:'home', name:'Home', group:'Leadership', question:'What needs attention across the business?', evidence:'Yesterday, 7-, 14- and 30-day comparisons; online sales and CRM-recorded showroom pace; campaign efficiency, targets, source status and a revenue timeline with site changes, email sends, campaign dates and ad-account changes.', action:'Choose the priorities to investigate with marketing and sales.', limit:'Online sales, CRM-recorded showroom sales and platform-attributed results retain separate definitions.' },
  { id:'all-kpis', name:'All KPIs', group:'Leadership', question:'Which measures are on track?', evidence:'99 KPI tiles across commerce, campaigns, audiences and site health, with source definitions, targets, prior-period comparisons and filters for on-target, below-target and off-target measures.', action:'Spot an exception, check the source and agree whether it needs action.', limit:'Targets belong to the business. Missing data and an unmet target are different states.' },
  { id:'why', name:'Why', group:'Leadership', question:'What might explain a change, and what is worth testing?', evidence:'Unusual days, weekday patterns, a matrix of relationships between measures, time-lag comparisons, forecast ranges tested against earlier periods, and “Ideas to ship” tied to observed behavior.', action:'Turn a possible explanation into a test with a defined outcome.', limit:'Correlation is not causation. Short histories, unstable forecasts and illustrative upside need human review.' },
  { id:'notes', name:'Notes', group:'Leadership', question:'What did we decide, and what happened next?', evidence:'Executive briefings with owners and confidence; open and closed proposals; a prediction ledger with due dates and outcomes; Monday reviews, campaign dates and change history. A multi-year sales view preserves gaps across earlier commerce systems.', action:'Approve a specific next step, record the decision and return to its outcome.', limit:'Recommendations do not change ads or settings. Briefings must be reconciled with the latest source data.' },
] as const;

export type StudioArea = (typeof studioViews)[number]['group'];
export type StudioViewId = (typeof studioViews)[number]['id'];
type VignetteRow = { when: string; what: string; kind?: Attribution; hot?: boolean };
export type StudioScenario = {
  id: string; label: string; area: StudioArea; views: readonly StudioViewId[]; title: string; signal: string; connects: string;
  owner: string; action: string; check: string; boundary: string; handles: string; vignette: readonly VignetteRow[];
};

/** Five illustrative workflows. Every vignette record is invented. */
export const studioScenarios: readonly StudioScenario[] = [
  { id:'follow-up', label:'Sales follow-up', area:'Sales', views:['today', 'leads'],
    title:'A strong lead is still waiting.', signal:'A recent product inquiry has moved up in priority. A salesperson is assigned, but no human reply is recorded.',
    connects:'Website inquiry + known engagement + CRM owner + conversation timestamps', owner:'Sales team',
    action:'Open the customer record, check their interests and contact them. Record the next step in the CRM.',
    check:'Time to first human reply, appointments and later won or lost outcomes.',
    boundary:'An automatic confirmation is not a human response. A score helps prioritize; it does not predict a certain sale.',
    handles:'Response time counts human replies only. Automated messages and walk-ins are left out of the measure.',
    vignette:[
      { when:'10:42', what:'Website inquiry about an 8-foot table and delivery', kind:'recorded' },
      { when:'10:42', what:'Automatic confirmation sent. Not a human reply.', kind:'recorded' },
      { when:'11:15', what:'Priority rises after two product views and an email click' },
      { when:'13:52', what:'Still no human reply after 3\u00a0h\u00a010\u00a0min', hot:true },
    ] },
  { id:'recovery', label:'Checkout recovery', area:'Sales', views:['sales', 'leads', 'behaviour'],
    title:'An abandoned cart may already have become a sale.', signal:'A shopper left checkout, then spoke to the showroom team. A later CRM win is a possible match.',
    connects:'Commerce checkout + customer identity + CRM deal + closing date', owner:'Sales and commerce teams',
    action:'Verify the match before following up. If the sale is confirmed, skip the redundant recovery message.',
    check:'Later online purchases, confirmed sales-team wins and still-open opportunities, kept separate.',
    boundary:'A name-only match needs a person to check it. Recovery value is not the same as sales caused by a campaign.',
    handles:'Name-only matches are flagged for review, and the daily sales view leaves abandoned-checkout opportunities out of CRM wins to reduce double counting.',
    vignette:[
      { when:'Tue', what:'Checkout left with a table and a cue rack in the cart', kind:'recorded' },
      { when:'Wed', what:'The same shopper talks with the showroom team', kind:'recorded' },
      { when:'Thu', what:'A CRM deal is marked won', kind:'recorded' },
      { when:'Match', what:'Same name, different email address. A person has to check it.', kind:'tentative', hot:true },
    ] },
  { id:'creative', label:'Creative planning', area:'Marketing', views:['social', 'email', 'traffic', 'behaviour'],
    title:'A theme earns attention. What should we make next?', signal:'One content pillar reaches more people. An email link draws interest, but its landing page loses visitors quickly.',
    connects:'Social post insights + email link response + landing-page behavior + campaign calendar', owner:'Creative and marketing teams',
    action:'Carry the useful theme into the next brief and improve the destination before repeating the campaign.',
    check:'The next creative test, compared on engagement, useful site actions and available lead outcomes.',
    boundary:'Reach, clicks and purchases are different measures. The comparison informs a test, not a guaranteed winner.',
    handles:'Post results sit beside the publishing calendar by format, weekday, campaign and content pillar, so the evidence is ready for the next brief.',
    vignette:[
      { when:'2 weeks', what:'Game-night theme: the highest average reach', kind:'platform' },
      { when:'Send', what:'The room link draws most of the newsletter’s clicks', kind:'platform' },
      { when:'Visit', what:'71% of those visits end without a second page', kind:'recorded', hot:true },
      { when:'Next', what:'Brief revised; a room-led page test is planned', kind:'decision' },
    ] },
  { id:'spend', label:'Media decisions', area:'Marketing', views:['ads', 'tv', 'leads', 'customers'],
    title:'Cheap inquiries are not becoming recorded sales.', signal:'A campaign brings leads at a low cost, but its cohort has few recorded wins. Several inquiries are still waiting for follow-up.',
    connects:'Ad spend + inquiry source + response time + CRM pipeline + recorded revenue', owner:'Marketing lead and sales lead',
    action:'Check tracking, lead age and follow-up first. Agree a limited creative, destination or budget test.',
    check:'The same lead cohort after a suitable sales cycle: cost, appointments and recorded wins.',
    boundary:'Missing outcomes can reflect missing records. Online-only return can miss showroom sales.',
    handles:'Platform conversion value and last-click online return are shown side by side, not added together. A blended view compares revenue with all connected media costs, which is not the same as total acquisition cost.',
    vignette:[
      { when:'Month', what:'Campaign A: 41 inquiries at the lowest cost per inquiry', kind:'platform' },
      { when:'CRM', what:'3 of those inquiries recorded as won so far', kind:'recorded' },
      { when:'Waiting', what:'9 still without a follow-up', kind:'recorded', hot:true },
      { when:'Age', what:'Most are younger than the usual sales cycle' },
    ] },
  { id:'review', label:'Leadership review', area:'Leadership', views:['home', 'all-kpis', 'why', 'notes'],
    title:'The number moved. The team needs a next step.', signal:'Sales changed after a site update and a campaign launch. The timing suggests a question worth investigating.',
    connects:'Commerce and CRM outcomes + site change log + campaign dates + source health', owner:'Leadership, with marketing and sales',
    action:'Check the underlying evidence, choose one test, name an owner and set a review date.',
    check:'What was expected, what actually happened and whether to keep, change or stop the work.',
    boundary:'Coincident changes do not establish cause. Forecasts are estimates with visible history and uncertainty.',
    handles:'Each proposal carries an owner, risks, approval status and a review horizon. Recommendations do not change ads or settings.',
    vignette:[
      { when:'Mon', what:'Site update: a new product page layout', kind:'recorded' },
      { when:'Wed', what:'Campaign launch: streaming TV and an email send', kind:'recorded' },
      { when:'Week', what:'Online sales up on the prior week', kind:'recorded' },
      { when:'Why', what:'Two possible causes overlap, and the forecast range is wide', kind:'forecast', hot:true },
      { when:'Notes', what:'One test chosen, an owner named, a review date set', kind:'decision' },
    ] },
];

export type Attribution = 'platform' | 'recorded' | 'tentative' | 'forecast' | 'decision';
export const attributionLabels: Record<Attribution, string> = {
  platform: 'Platform-reported',
  recorded: 'Recorded',
  tentative: 'Tentative match',
  forecast: 'Illustrative forecast',
  decision: 'Decision record',
};

type TraceRow = { label: string; value: string; bar?: number; hot?: boolean };
export type TraceStep = {
  id: string; label: string; area: 'Marketing' | 'Sales' | 'Experience' | 'Leadership' | 'All four';
  views: readonly string[]; title: string; copy: string; source: string; freshness: string;
  attribution: readonly Attribution[]; rows: readonly TraceRow[]; limit: string; owner?: string;
};

/** One synthetic example, traced end to end. Invented retailer and figures; no client data. */
export const evidenceTrace: readonly TraceStep[] = [
  { id: 'attention', label: 'Attention', area: 'Marketing', views: ['Social'],
    title: 'One theme reached more people than anything else in two weeks.',
    copy: 'Four posts about game night at home averaged nearly twice the reach of the other twelve.',
    source: 'Social post insights', freshness: 'Daily; recent posts keep accruing', attribution: ['platform'],
    rows: [{ label: 'Game night at home · 4 posts', value: '9,600 avg. reach', bar: 1, hot: true }, { label: 'Other themes · 12 posts', value: '5,250 avg. reach', bar: 0.55 }],
    limit: 'Reach is attention, not a sale. One post had paid support, and four posts is not much to go on.' },
  { id: 'clicks', label: 'Clicks', area: 'Marketing', views: ['Email'],
    title: 'The newsletter carried the theme. Its room link drew the clicks.',
    copy: 'The “Shop the game-night room” link drew more clicks than the other three links combined.',
    source: 'Email platform campaign report', freshness: 'Through the day after the send', attribution: ['platform'],
    rows: [{ label: 'Shop the game-night room', value: '1,140 clicks', bar: 1, hot: true }, { label: 'Three other links', value: '160 to 310 each', bar: 0.27 }],
    limit: 'Privacy features blur opens, and link scanners can add clicks.' },
  { id: 'drop', label: 'The drop', area: 'Experience', views: ['Traffic', 'Behaviour'],
    title: 'People arrived interested and left fast.',
    copy: 'The email promised a room. The page opened on a product grid, and most visitors never reached a second page.',
    source: 'Site analytics, sessions tagged with the email campaign', freshness: 'Last complete day', attribution: ['recorded'],
    rows: [{ label: 'Left without a second page', value: '71%', bar: 0.71, hot: true }, { label: 'Site average for email visits', value: '44%', bar: 0.44 }, { label: 'Median visit · share on mobile', value: '0:18 · 62%' }],
    limit: 'Clicks are not sessions. Cookie and consent gaps shorten the journeys we can see.' },
  { id: 'recorded', label: 'What’s recorded', area: 'Sales', views: ['Leads', 'Sales'],
    title: 'A few people still asked or bought. One sale needs a person to check it.',
    copy: 'Two inquiries are still waiting for a first human reply. A showroom sale matches an email clicker by name only.',
    source: 'CRM and store orders', freshness: 'Orders hourly; CRM as maintained by the team', attribution: ['recorded', 'tentative'],
    rows: [{ label: 'Form inquiries', value: '6 · 2 without a human reply', hot: true }, { label: 'Online orders with the campaign tag', value: '2' }, { label: 'Showroom win matched by name', value: '1 · needs review' }],
    limit: 'A name-only match is not confirmed, and none of these proves the email caused a sale.' },
  { id: 'why', label: 'Explanations', area: 'Leadership', views: ['Why'],
    title: 'AI drafts the possible explanations. It cannot say which one is right.',
    copy: 'Three hypotheses: the page does not match the message; the mobile hero is slow; the offer sits below the fold. That uncertainty is what a test is for.',
    source: 'AI-drafted analysis of the steps above, reviewed by a person', freshness: 'On request', attribution: ['forecast'],
    rows: [{ label: 'If 10 more of every 100 visitors stayed', value: '4 to 9 more product views per 100 clicks', hot: true }, { label: 'History available', value: 'Six comparable sends' }],
    limit: 'The range is a scenario, not a promise. Short histories make forecasts unstable.' },
  { id: 'decision', label: 'Decision', area: 'Leadership', views: ['Notes'],
    title: 'The evidence becomes a brief and a page test, each with a name next to it.',
    copy: 'Open on the room the email showed, keep the offer above the fold, ask for one action. Test it against the current page on the next send.',
    source: 'Decision record', freshness: 'Written when approved', attribution: ['decision'],
    rows: [{ label: 'Revised brief', value: 'Creative lead' }, { label: 'Room-led page test', value: 'Web lead' }, { label: 'Split on the next send', value: 'Email marketer' }, { label: 'Two waiting inquiries', value: 'Sales lead', hot: true }],
    limit: 'Data Studio records the decision. The team makes the change in its own tools.', owner: 'Approved by the marketing lead' },
  { id: 'next', label: 'Next check', area: 'All four', views: ['Home', 'Notes'],
    title: 'Two weeks after the send, the same questions come back.',
    copy: 'Did more email visitors reach a second page? Did inquiries, product views or recorded orders move? Did the two waiting inquiries get a reply? Is every source current on the review date?',
    source: 'Review, 14 days after the send', freshness: 'Each source at its own cadence', attribution: ['recorded', 'platform'],
    rows: [{ label: 'Second-page rate, current vs room-led', value: 'Compared' }, { label: 'Inquiries and recorded orders from the link', value: 'Compared' }, { label: 'Replies to the waiting inquiries', value: 'Checked', hot: true }],
    limit: 'One test is one data point. If the change sits inside normal week-to-week variation, keep the simpler page and test the next idea.' },
];
