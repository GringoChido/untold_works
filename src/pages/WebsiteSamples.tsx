import { useState, type ReactNode } from 'react';
import './WebsiteSamples.css';

type SampleProps = {
  plate: string;
  title: string;
  prompt: string;
  label: string;
  options: { name: string; sheet: ReactNode }[];
};

/** Each choice changes the worked example. The full project method remains in the page below. */
function Sample({ plate, title, prompt, label, options }: SampleProps) {
  const [selection, setSelection] = useState(0);
  const active = options[selection];
  return (
    <section className={`ws-sample ${plate}`} aria-labelledby="sample-title">
      <div className="ws-sample-choice">
        <h2 id="sample-title">{title}</h2>
        <p>{prompt}</p>
        <div className="ws-switch" role="group" aria-label={label}>
          {options.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={index === selection} onClick={() => setSelection(index)}>
              {name}<span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </div>
      <div className="ws-sample-result" aria-live="polite" aria-atomic="true">
        <div key={active.name} className="ws-sheet">{active.sheet}</div>
      </div>
    </section>
  );
}

const outcomes = [
  {
    name: 'Get a quote',
    headline: '“Can you do this job?”',
    first: 'A homeowner sends the job type, ZIP code and a way to reach them. The service area is visible before they type.',
    next: 'The local estimator gets the request with its source. The homeowner sees who will reply and when.',
    test: 'I send a test from a phone and have the estimator reply from the actual sales record.',
  },
  {
    name: 'Book a visit',
    headline: '“Is Saturday open?”',
    first: 'A visitor picks a location, sees available times in the local time zone and chooses a slot.',
    next: 'The appointment lands on the right calendar. Both sides get the time, address and a way to reschedule.',
    test: 'I move the visit. The first time should open back up and the new one should show on both calendars.',
  },
  {
    name: 'Sell a product',
    headline: '“Can you ship it here?”',
    first: 'A shopper picks a size and finish, checks availability and sees delivery costs before paying.',
    next: 'The warehouse receives the right variant and shipping method. The receipt gives the buyer an order number.',
    test: 'I place a test order, check the inventory change and follow a cancellation through to the customer email.',
  },
];

export function CustomerPath() {
  return <Sample plate="plate-ink" title="Follow the last click."
    prompt="What do you want someone to do on your site? Pick the action and follow it from their screen to the person on your team."
    label="Customer action"
    options={outcomes.map(({ name, headline, first, next, test }) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Example · {name}</p>
        <h3>{headline}</h3>
        <ol className="ws-path">
          <li><strong>On the site</strong>{first}</li>
          <li><strong>Behind the scenes</strong>{next}</li>
        </ol>
        <p className="ws-check"><strong>My launch test</strong>{test}</p>
      </>,
    }))} />;
}

const symptoms = [
  {
    name: 'Search traffic fell',
    question: 'Did the page move?',
    clue: 'A search result for boiler service now opens the general homepage. The service still exists, two menus deep.',
    fix: 'Redirect the old address straight to the matching service. Update the links and check the result in Search Console.',
    scope: 'A pattern across whole sections calls for a new site map and a migration plan. One bad link needs one repair.',
  },
  {
    name: 'Inquiries dried up',
    question: 'Where did the lead go?',
    clue: 'Form submissions look steady. The showroom says it hasn’t seen a new request since the territory assignments changed.',
    fix: 'I send a test from each service area and trace the notification, sales record and assigned rep. Fix the routing first.',
    scope: 'If people abandon the form before submitting, I watch them try it on a phone and redesign the step that stops them.',
  },
  {
    name: 'Nobody can edit it',
    question: 'What makes an edit risky?',
    clue: 'Changing a single holiday schedule means finding the same hours on a dozen pages, in two languages.',
    fix: 'I test whether one shared location record can feed the pages. An editor updates it once and previews both versions.',
    scope: 'If the platform locks the hours into separate layouts, I’d rebuild the location template and migrate the records.',
  },
];

export function RebuildCheck() {
  return <Sample plate="plate-burgundy" title="How much needs rebuilding?"
    prompt="A site can look dated and still do valuable work. Choose the problem you’re seeing. Here’s what I’d check before quoting a rebuild."
    label="Site problem"
    options={symptoms.map(({ name, question, clue, fix, scope }) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Example site review</p>
        <h3>{question}</h3>
        <p>{clue}</p>
        <p className="ws-check"><strong>First move</strong>{fix}</p>
        <p className="ws-check"><strong>How I’d scope it</strong>{scope}</p>
      </>,
    }))} />;
}

const shop = [
  {
    name: 'Custom invitations',
    line: 'Your names, set by hand.',
    action: 'Ask for an estimate',
    copy: 'I’d show the paper and ink up close. Ask for quantity and the date the invitations need to go in the mail. Those answers change the quote.',
    result: 'The printer gets a brief. The couple knows when to expect a price and how proofs work.',
  },
  {
    name: 'Weekend classes',
    line: 'One Saturday. Six prints.',
    action: 'Reserve a seat',
    copy: 'Show the print a beginner can make, the class time, what’s included and seats left. The button opens that session with the date selected.',
    result: 'The sixth booking fills the class. Visitor seven can join a waiting list from the same post.',
  },
  {
    name: 'Limited editions',
    line: 'Forty pulls. One block.',
    action: 'Choose a print',
    copy: 'Show the print beside a familiar object for scale. Include sheet size, edition, framing, total cost and dispatch timing.',
    result: 'A paid order reduces the edition count. The packing slip identifies the print and the buyer gets a receipt.',
  },
];

export function LaunchOffer() {
  return <Sample plate="plate-ochre" title="What are you selling first?"
    prompt="Imagine a print shop opening its doors. Change the first offer and watch how the headline, the button and the work behind them change."
    label="Print shop offer"
    options={shop.map(({ name, line, action, copy, result }, index) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Sample launch · Print shop</p>
        <div className={`ws-print ws-print--${index}`}>
          <h3>{line}</h3>
          <div className="ws-blockprint" aria-hidden="true" />
        </div>
        <p className="ws-button-copy"><strong>Button copy</strong> “{action}”</p>
        <p>{copy}</p>
        <p className="ws-check"><strong>After the click</strong>{result}</p>
      </>,
    }))} />;
}

const release = [
  {
    name: 'A fan',
    headline: 'Hear the single.',
    lead: 'A clip ends just before the solo. Give the listener the full track on their preferred service, then the live take and the credits.',
    action: 'An invitation to hear the next session first, with a signup the artist’s team controls.',
  },
  {
    name: 'A ticket buyer',
    headline: 'Find a show.',
    lead: 'Put city, venue, date and the official ticket link together. Flag a moved show where people check the time. Keep sold-out dates visible.',
    action: 'A sold-out night points to a verified waitlist or the next date nearby. Give fans a way to request a city between tours.',
  },
  {
    name: 'A booker',
    headline: 'See the live set.',
    lead: 'Start with an unbroken performance clip that shows the lineup on stage. Follow it with the current touring format, a short bio and credited photos.',
    action: 'A direct booking contact with a prompt for venue, city and proposed date. The press kit has a link the promoter can forward.',
  },
];

export function ArtistPaths() {
  return <Sample plate="plate-teal" title="Who’s listening?"
    prompt="Someone who heard ten seconds of a song and someone who can book a room for the band need different ways into the same record. Pick a visitor."
    label="Artist site visitor"
    options={release.map(({ name, headline, lead, action }, index) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Example artist site · {name}</p>
        <div className="ws-album" aria-hidden="true">
          <span className="ws-record" style={{ transform: `rotate(${index * 45}deg)` }} />
          <span className="ws-sleeve">Night<br />Service</span>
        </div>
        <h3>{headline}</h3>
        <p>{lead}</p>
        <p className="ws-check"><strong>Where it leads</strong>{action}</p>
      </>,
    }))} />;
}

const reviews = [
  {
    name: 'Review the draft',
    status: 'Needs revision',
    line: 'Free delivery on every table this weekend.',
    notes: '“Every table” includes products outside the offer. “This weekend” loses the cutoff time. A shopper outside the delivery area could read this as a promise.',
    action: 'The editor sends it back with the approved terms. The page stays in preview.',
  },
  {
    name: 'Check the correction',
    status: 'Ready for testing',
    line: 'Free delivery on oak dining tables to 78704 through Sunday at 5 p.m. Central.',
    notes: 'The store manager confirms the terms. A second editor checks an eligible table, another product and an address outside the ZIP code.',
    action: 'Publish when checkout agrees with the copy. Save the regular page and assign Sunday’s change before the sale begins.',
  },
  {
    name: 'End the offer',
    status: 'After the cutoff',
    line: 'Shop oak dining tables.',
    notes: 'The backup editor restores the usual headline. An old email still takes shoppers to the collection, with the regular delivery terms in view.',
    action: 'Check the public page and delivery charge again. Restoring a headline and ending a checkout rule are separate jobs.',
  },
];

export function PublishingPractice() {
  return <Sample plate="plate-ink" title="Would you publish this?"
    prompt="The store approved free delivery on oak dining tables to ZIP code 78704 through Sunday at 5 p.m. Central. Here’s a sample AI draft. Walk through the edit with me."
    label="Offer review stage"
    options={reviews.map(({ name, status, line, notes, action }, index) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Practice edit · {index === 0 ? 'AI draft' : 'Editor’s copy'}</p>
        <h3 className={index === 0 ? 'ws-markup' : ''}>{line}</h3>
        <strong className="ws-stamp">{status}</strong>
        <p>{notes}</p>
        <p className="ws-check"><strong>Next action</strong>{action}</p>
      </>,
    }))} />;
}
