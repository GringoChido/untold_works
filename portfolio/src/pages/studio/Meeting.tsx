import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Moment } from './CaseStories';
import { Arrow } from '../home/Arrow';

const questions = [
  {
    title: 'Which showroom needs attention?',
    body: 'Two showrooms booked ten appointments each. Twice as many people showed up at one. The schedule shows which rep can call each customer who missed a visit.',
    view: Showrooms,
  },
  {
    title: 'How is each salesperson doing?',
    body: 'Sort by leads and Rep A comes first. Sort by revenue and Rep C moves to the top. With ten open deals, where could Rep A use some help?',
    view: Salespeople,
  },
  {
    title: 'Who’s still waiting for an answer?',
    body: 'A shopper asks about delivery. An automatic confirmation goes out immediately. The clock keeps running until a person replies. At 15 minutes, the inquiry turns red.',
    view: ReplyClock,
  },
  {
    title: 'Where is conversion falling short?',
    body: 'Most leads are still early in the sales cycle. Nine have no follow-up on record. Start with those nine before drawing conclusions about the campaign.',
    view: Conversion,
  },
  {
    title: 'Who might be ready to buy?',
    body: 'Two product views and an email click move a delivery inquiry up the list. Recent activity counts most. Its weight drops by half every two weeks.',
    view: Lead,
  },
];

export function Meeting() {
  const [active, setActive] = useState(0);
  const hold = useRef<{ button: HTMLButtonElement; top: number } | null>(null);
  // When closing a panel above a tapped question, keep the new question in view.
  useLayoutEffect(() => {
    if (!hold.current) return;
    const { button, top } = hold.current;
    hold.current = null;
    const next = button.getBoundingClientRect();
    const desired = Math.max(8, Math.min(top, innerHeight - next.height - 260));
    window.scrollBy({ top: next.top - desired, behavior: 'instant' });
  }, [active]);
  return (
    <section className="ds-meeting ds-margin" id="meeting" aria-labelledby="meeting-title" tabIndex={-1}>
      <Moment number="03" title="The adoption" context="Sales" />
      <div className="ds-pair">
        <h2 id="meeting-title">
          Sales took it <br />
          from there<span>.</span>
        </h2>
        <p>
          A sales manager can start with showroom attendance, check a rep’s open deals and
          find the customer who’s been waiting three hours for a reply.
        </p>
      </div>
      <div className="ds-walk-label">
        <span>Inside a sales review</span>
        <span>Sample data</span>
      </div>
      <div className="ds-walk">
        {questions.map(({ title, body, view: View }, index) => (
          <Fragment key={title}>
            <article className="ds-row" data-current={active === index}>
              <h3 id={'ds-question-' + index}>
                <button
                  onClick={(e) => {
                    if (active === index) return;
                    if (matchMedia('(max-width: 820px)').matches) {
                      hold.current = {
                        button: e.currentTarget,
                        top: e.currentTarget.getBoundingClientRect().top,
                      };
                    }
                    setActive(index);
                  }}
                  aria-controls={'ds-copy-' + index + ' ds-view-' + index}
                  aria-disabled={index === active}
                  aria-expanded={index === active}
                >
                  <span>0{index + 1}</span>
                  {title}
                  <Arrow direction="se" />
                </button>
              </h3>
              <p id={'ds-copy-' + index} hidden={active !== index}>
                {body}
              </p>
            </article>
            <div
              role="group"
              aria-labelledby={'ds-question-' + index}
              className="ds-frame"
              hidden={active !== index}
              id={'ds-view-' + index}
            >
              <View visible={active === index} />
            </div>
          </Fragment>
        ))}
      </div>
      <div className="ds-leadership">
        <p>
          Joshua Semolik <span>/</span> <a href="../resume/index.html">View résumé <Arrow direction="ne" /></a>
        </p>
        <blockquote>
          The best evidence that Data Studio works is a meeting that runs without me<span>.</span>
        </blockquote>
      </div>
    </section>
  );
}

function Showrooms() {
  return (
    <figure className="ds-location ds-photo">
      <img src="../case/showroom.jpg" loading="lazy" alt="Billiard Factory showroom entrance" />
      <figcaption>
        <div>
          Showroom appointments <span>Last week</span>
        </div>
        <dl>
          <div>
            <dt>Showroom A</dt>
            <dd>8 of 10 attended</dd>
          </div>
          <div>
            <dt>Showroom B</dt>
            <dd>4 of 10 attended</dd>
          </div>
        </dl>
      </figcaption>
    </figure>
  );
}

// Synthetic records for the walkthrough. The page has no client data connection.
const reps = [
  { name: 'Rep A', leads: 15, open: 10, won: 1, revenue: 3900 },
  { name: 'Rep B', leads: 11, open: 7, won: 0, revenue: 0 },
  { name: 'Rep C', leads: 9, open: 4, won: 2, revenue: 6100 },
  { name: 'Rep D', leads: 6, open: 3, won: 0, revenue: 0 },
];
const fields = ['leads', 'open', 'won', 'revenue'] as const;
type Field = (typeof fields)[number];
function Salespeople() {
  const [sort, setSort] = useState<Field>('leads');
  const [asc, setAsc] = useState(false);
  const sorted = [...reps].sort((a, b) => (asc ? 1 : -1) * (a[sort] - b[sort]));
  return (
    <div className="ds-roster">
      <div className="ds-subtitle">
        Salespeople <span>Campaign A</span>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">Owner</th>
            {fields.map((field) => (
              <th
                key={field}
                scope="col"
                aria-sort={field === sort ? (asc ? 'ascending' : 'descending') : 'none'}
              >
                <button
                  onClick={() => {
                    setAsc(sort === field ? !asc : false);
                    setSort(field);
                  }}
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                  <span aria-hidden="true">{sort === field ? (asc ? '↑' : '↓') : '↕'}</span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              <td>{row.leads}</td>
              <td>{row.open}</td>
              <td>{row.won}</td>
              <td>{'$' + row.revenue.toLocaleString('en-US')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Choose a column to sort the team.</p>
    </div>
  );
}

const events = [
  {
    time: '10:42',
    period: 'AM',
    elapsed: '0:00:00',
    note: 'Delivery inquiry received. Auto-confirmation sent.',
  },
  {
    time: '10:57',
    period: 'AM',
    elapsed: '0:15:00',
    note: '15 minutes pass. The team can see the overdue reply.',
  },
  {
    time: '11:15',
    period: 'AM',
    elapsed: '0:33:00',
    note: 'Two product views and an email click raise priority.',
  },
  {
    time: '1:52',
    period: 'PM',
    elapsed: '3:10:00',
    note: 'Still no human reply on record. Check in with Rep A.',
  },
];

function ReplyClock({ visible }: { visible: boolean }) {
  const [step, setStep] = useState(events.length - 1);
  const [play, setPlay] = useState(false);
  const clock = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!visible) setPlay(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlay(false);
    });
    observer.observe(clock.current!);
    return () => observer.disconnect();
  }, [visible]);
  useEffect(() => {
    if (!play) return;
    if (step === events.length - 1) {
      setPlay(false);
      return;
    }
    const timer = setTimeout(() => setStep(step + 1), 2400);
    return () => clearTimeout(timer);
  }, [play, step]);
  const event = events[step];
  return (
    <div className="ds-clock" ref={clock}>
      <div className="ds-subtitle">
        First human reply <span>Inquiry 03</span>
      </div>
      <div className="ds-display" aria-live="polite" aria-atomic="true">
        <strong data-late={step > 0}>{event.elapsed}</strong>
        <p>{event.note}</p>
      </div>
      <div className="ds-times" role="group" aria-label="Inquiry timeline">
        <button
          className="ds-play"
          aria-label={
            play ? 'Pause inquiry' : step === events.length - 1 ? 'Replay inquiry' : 'Play inquiry'
          }
          onClick={() => {
            if (step === events.length - 1) setStep(0);
            setPlay(!play);
          }}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d={play ? 'M3 2h5v16H3zm9 0h5v16h-5z' : 'M4 2l13 8-13 8z'} />
          </svg>
        </button>
        {events.map((item, index) => (
          <button
            key={item.time}
            aria-pressed={index === step}
            onClick={() => {
              setPlay(false);
              setStep(index);
            }}
          >
            {item.time} <small>{item.period}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

function Conversion() {
  return (
    <figure className="ds-ratio">
      <figcaption className="ds-subtitle">
        Inquiry to sale <span>Campaign A</span>
      </figcaption>
      <div>
        <strong>
          3<span>/</span>41
        </strong>
        <p>recorded wins from 41 inquiries</p>
      </div>
      <b>7.3% conversion so far</b>
    </figure>
  );
}

function Lead() {
  return (
    <figure className="ds-inquiry ds-photo">
      <img src="../case/table.webp" loading="lazy" alt="Pool balls scattered across a green felt table" />
      <figcaption>
        <div>
          Inquiry 03 <span>Rep A</span>
        </div>
        <p>Confirm delivery timing for an 8-foot table.</p>
      </figcaption>
    </figure>
  );
}
