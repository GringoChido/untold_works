import { useState } from 'react';
import { Arrow } from '../home/Arrow';

const teams = [
  {
    area: 'Marketing',
    question: 'Which creative earned a response?',
    detail:
      'A campaign’s place on the calendar sits beside Klaviyo results. Open an email to see which links people chose. Compare social posts by subject and format before writing the next brief.',
  },
  {
    area: 'Customer experience',
    question: 'Where did shoppers get stuck?',
    detail:
      'Data Studio shows clicks and scroll depth over the storefront. Website chats show which pages prompted questions and when those questions went unanswered.',
  },
  {
    area: 'Sales',
    question: 'Did the shopper buy in person?',
    detail:
      'Data Studio flags a later purchase that matches an abandoned checkout. When only the name matches, the rep needs to confirm it’s the same person.',
  },
  {
    area: 'Leadership',
    question: 'What needs a decision this week?',
    detail:
      'The executive briefing names an owner, the evidence for a proposed action and the confidence behind it. The Monday review brings back earlier decisions and predictions due for a check.',
  },
];

export function Origin() {
  return (
    <section className="ds-build ds-margin" id="evolution" aria-labelledby="build-title">
      <div className="ds-kicker">
        <span>The business problem</span>
        <span>Billiard Factory</span>
      </div>
      <div className="ds-pair ds-begin">
        <h2 id="build-title">
          One customer. Two different answers<span>.</span>
        </h2>
        <div>
          <p>
            A customer starts checking out online, then buys the table in a showroom. Shopify still
            shows an abandoned checkout. A rep could call to close a sale the store already made.
          </p>
          <p>
            I asked the web team to keep the campaign details attached to each order. Then I
            connected Shopify checkouts to sales records in GoHighLevel, the company’s CRM.
          </p>
          <p>Now a rep can check for a showroom purchase before picking up the phone.</p>
        </div>
      </div>
      <div className="ds-pair ds-scope">
        <div className="ds-count">
          <h3>
            One business. <br />Four questions<span>.</span>
          </h3>
          <p>
            Google Ads can count a phone call as a conversion. Sales counts a purchase.
            Data Studio keeps each of its 99 metrics tied to its source and definition.
          </p>
        </div>
        <div className="ds-method">
          {teams.map(({ area, question, detail }) => (
            <details key={area}>
              <summary>
                <span>
                  <b>{area}</b>
                  {question}
                </span>
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Moment({ number, title, context }: { number: string; title: string; context: string }) {
  return (
    <div className="ds-moment">
      <span className="ds-number" aria-hidden="true">
        {number}
      </span>
      <i aria-hidden="true" />
      <span>{title}</span>
      <small>
        <span aria-hidden="true">/</span>
        {context}
      </small>
    </div>
  );
}

const calendar = [
  {
    day: 'Sunday',
    date: '13',
    type: 'Campaign sent',
    note: 'A campaign email went out the day before the drop.',
  },
  {
    day: 'Monday',
    date: '14',
    type: 'No campaign',
    note: 'Only automated messages went out, exactly as planned.',
  },
  {
    day: 'Tuesday',
    date: '15',
    type: 'Campaign sent',
    note: 'The next campaign went out on the revised schedule.',
  },
];

export function QuietMonday() {
  const [day, setDay] = useState(1);
  return (
    <section id="monday" className="ds-margin ds-monday" aria-labelledby="monday-title">
      <Moment number="01" title="The signal" context="Email activity" />
      <div className="ds-scene">
        <div className="ds-story">
          <h2 id="monday-title">
            A quiet <br />
            Monday<span>.</span>
          </h2>
          <p>On December 14, email deliveries fell well below a typical Monday. Had a campaign failed?</p>
          <p>
            The campaign calendar beside the numbers showed a schedule change two days earlier.
            Monday was supposed to be quiet.
          </p>
        </div>
        <figure className="ds-calendar">
          <figcaption>
            <span>December 2026</span>
            <span>
              Select a day <Arrow direction="se" />
            </span>
          </figcaption>
          <div role="group" aria-label="Inspect the email schedule">
            {calendar.map((item, i) => (
              <button
                key={item.date}
                type="button"
                onClick={() => setDay(i)}
                aria-pressed={day === i}
                aria-controls="ds-day-note"
              >
                <span>{item.day}</span>
                <time dateTime={'2026-12-' + item.date}>{item.date}</time>
                <small>{item.type}</small>
              </button>
            ))}
          </div>
          <p id="ds-day-note" aria-live="polite" aria-atomic="true">
            <Arrow direction="se" />
            <span>{calendar[day].note}</span>
          </p>
        </figure>
      </div>
      <div className="ds-brief">
        <h3>Where AI fits</h3>
        <div>
          <p>
            I designed the briefing so a manager can see the evidence behind a recommendation and
            who owns the decision. Business rules flag problems and suggest tests.
          </p>
          <p>
            The manager can tell Claude which proposal to approve or reject and why. Claude writes
            that decision to a shared journal. At the next review, the team can compare the original
            reasoning with what happened.
          </p>
          <details>
            <summary>See the rule behind a sales recommendation</summary>
            <p>
              Once there are at least 50 web inquiries and 20 phone leads, the briefing compares conversion
              rates. If the web rate falls below a third of the phone rate, it suggests a test for the sales
              director. Call within 15 minutes, offer a showroom visit and check the results in 30 days.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

export function Prediction() {
  return (
    <section id="prediction" className="ds-review" aria-labelledby="review-title">
      <Moment number="02" title="The prediction" context="Google Ads" />
      <div className="ds-pair ds-outcome">
        <div>
          <h2 id="review-title">
            Would you <br />
            raise the budget<span>?</span>
          </h2>
          <time dateTime="2026-11-09">November 9</time>
          <p>
            A Google Ads campaign was reaching shoppers outside Billiard Factory’s usual markets.
            The case for raising its budget depended on revenue per visit staying above a target
            for two weeks.
          </p>
        </div>
        <div>
          <h3>
            It missed<span>.</span>
          </h3>
          <time dateTime="2026-12-15">December 15</time>
          <p>
            Revenue per visit fell below the target. Data Studio flagged the miss in the journal
            and brought the spending proposal back for review.
          </p>
        </div>
      </div>
      <div className="ds-standard">
        <p>A system that makes recommendations should be able to show when it was wrong.</p>
        <details>
          <summary>How forecasts earn a place in the briefing</summary>
          <p>
            Data Studio checks four forecasting methods against up to eight weeks of past results. If even
            the best method typically misses by more than 30%, the briefing shows the range for a normal
            week instead of a prediction.
          </p>
        </details>
      </div>
    </section>
  );
}
