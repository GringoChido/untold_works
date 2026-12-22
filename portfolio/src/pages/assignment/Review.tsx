import { useRef, useState, type MouseEvent, type KeyboardEvent } from 'react';
import { Arrow } from '../home/Arrow';
import './Review.css';

// A local replay of the franchise review overlay. No accounts, storage or task API.
const types = ['Bug', 'Copy', 'Design', 'Idea'];
const example = 'Add both names to the photo caption.';
const origin = { x: 58, y: 58 };
const created = new Date('2026-07-13T00:00:00Z');
const due = new Date(created);
due.setUTCDate(created.getUTCDate() + 7);
const day = (d: Date) => <time dateTime={d.toISOString().slice(0, 10)}>July {d.getUTCDate()}</time>;

export function Review() {
  const [step, setStep] = useState<'edit' | 'open' | 'done'>('edit');
  const [note, write] = useState(example);
  const [owner, assign] = useState('Josh');
  const [kind, categorize] = useState('Copy');
  const [pin, move] = useState(origin);
  const field = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLElement>(null);
  const editing = step === 'edit';
  const done = step === 'done';

  function place(photo: HTMLButtonElement, x: number, y: number) {
    const { width, height } = photo.getBoundingClientRect();
    const marker = photo.querySelector('span')!.offsetWidth;
    const clamp = (v: number, low: number, high: number) => Math.max(low, Math.min(v, high));
    move({
      x: clamp(x, (marker * 60) / width, 100 - (marker * 60) / width),
      y: clamp(y, (marker * 110) / height, 100 - (marker * 22) / height),
    });
  }

  function point(e: MouseEvent<HTMLButtonElement>) {
    if (e.detail === 0) {
      field.current?.focus();
      return;
    }
    const box = e.currentTarget.getBoundingClientRect();
    place(
      e.currentTarget,
      ((e.clientX - box.left) * 100) / box.width,
      ((e.clientY - box.top) * 100) / box.height,
    );
  }

  function nudge(e: KeyboardEvent<HTMLButtonElement>) {
    const delta: Record<string, number[]> = {
      ArrowLeft: [-4, 0],
      ArrowRight: [4, 0],
      ArrowDown: [0, 4],
      ArrowUp: [0, -4],
    };
    if (!delta[e.key]) return;
    e.preventDefault();
    const [dx, dy] = delta[e.key];
    place(e.currentTarget, pin.x + dx, pin.y + dy);
  }

  function advance(next: typeof step) {
    if (next === 'edit') {
      write(example);
      assign('Josh');
      categorize('Copy');
      move(origin);
    }
    setStep(next);
    requestAnimationFrame(() => {
      const demo = panel.current;
      if (!demo) return;
      const focus = demo.querySelector<HTMLElement>(next === 'edit' ? '.jr-site' : '.jr-action');
      focus?.focus({ preventScroll: true });
      const { top, bottom } = demo.getBoundingClientRect();
      if (top < 0 || bottom > innerHeight) {
        demo.scrollIntoView({
          block: 'nearest',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      }
    });
  }
  return (
    <figure
      ref={panel}
      className="eg-review"
      aria-label="Interactive example of a website comment becoming a task"
    >
      <figcaption>
        Franchise website
        <span>Interactive demo</span>
      </figcaption>
      <button
        className="jr-site"
        type="button"
        disabled={!editing}
        aria-label={
          editing
            ? 'Place the pin on the photo. Use arrow keys to move the pin and Enter to edit the note.'
            : done
              ? 'Photo review complete'
              : 'Comment pinned to the photo'
        }
        onClick={point}
        onKeyDown={nudge}
      >
        <img
          src="../../assignment/july.webp"
          alt="Two generations of Billiard Factory leadership outside the store."
          width="1480"
          height="627"
          loading="lazy"
        />
        {!done && (
          <span className="jr-pin" style={{ left: pin.x + '%', top: pin.y + '%' }} aria-hidden="true">
            <b>1</b>
          </span>
        )}
      </button>
      <div className="jr-panel">
        {editing ? (
          <div className="jr-editor eg-in">
            <div className="jr-top">
              <label htmlFor="july-note">Website comment</label>
              <div role="group" aria-label="Comment type">
                {types.map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={type === kind}
                    onClick={() => categorize(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              id="july-note"
              ref={field}
              value={note}
              maxLength={160}
              rows={2}
              aria-required="true"
              placeholder="What should change?"
              onChange={(e) => write(e.target.value)}
            />
            <div className="jr-controls">
              <label>
                Owner
                <select value={owner} onChange={(e) => assign(e.target.value)}>
                  <option>Josh</option>
                  <option>Brady</option>
                </select>
              </label>
              <button
                type="button"
                className="jr-action"
                disabled={!note.trim()}
                onClick={() => advance('open')}
              >
                Pin comment <Arrow direction="ne" />
              </button>
            </div>
          </div>
        ) : (
          <div className="jr-task eg-in">
            <div role="status" aria-atomic="true">
              <div className="jr-top">
                <strong>Engine Room · Roadmap</strong>
                <span>{done ? 'Done ✓' : 'To do'}</span>
              </div>
              <p>
                {kind} — {note.trim()}
              </p>
              <dl>
                <div>
                  <dt>Owner</dt>
                  <dd>{owner}</dd>
                </div>
                <div>
                  <dt>Created</dt>
                  <dd>{day(created)}</dd>
                </div>
                <div>
                  <dt>Due</dt>
                  <dd>{day(due)}</dd>
                </div>
              </dl>
            </div>
            <div className="jr-controls">
              <span>{done ? 'Pin cleared' : 'Task created'}</span>
              <button type="button" className="jr-action" onClick={() => advance(done ? 'edit' : 'done')}>
                {done ? 'Try again ↻' : 'Mark done ✓'}
              </button>
            </div>
          </div>
        )}
      </div>
    </figure>
  );
}
