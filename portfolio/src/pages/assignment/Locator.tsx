import { flushSync } from 'react-dom';
import { type FormEvent, useRef, useState } from 'react';
import example from './example.json';

type Archive = { label: string[]; rows: string };
type Result = typeof example;
declare global {
  interface Window {
    uwRadius?: Archive;
  }
}

let pending: Promise<Archive> | undefined;
function archive() {
  if (window.uwRadius) return Promise.resolve(window.uwRadius);
  if (!pending)
    pending = new Promise<Archive>((ok, fail) => {
      const el = document.createElement('script');
      el.src = '../../assignment/radius.js';
      el.onload = () => (window.uwRadius ? ok(window.uwRadius) : fail());
      el.onerror = () => {
        pending = undefined;
        fail();
      };
      document.head.appendChild(el);
    });
  return pending;
}

// Sorted, fixed-width ZIP + count + three pairs of city and approximate miles.
function lookup(zip: string, { rows, label }: Archive): Result | null {
  let lo = 0,
    hi = rows.length / 21 - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1,
      row = rows.slice(mid * 21, mid * 21 + 21);
    const key = row.slice(0, 5);
    if (key === zip)
      return {
        zip,
        old: parseInt(row[5], 36),
        closest: [6, 11, 16].map((i) => [
          label[parseInt(row.slice(i, i + 2), 36)],
          parseInt(row.slice(i + 2, i + 5), 36),
        ]),
      };
    if (key < zip) lo = mid + 1;
    else hi = mid - 1;
  }
  return null;
}

export function Locator() {
  const [zip, write] = useState(example.zip);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const turn = useRef(0);
  function clear(value: string) {
    turn.current++;
    write(value);
    setResult(null);
    setError('');
    setChecking(false);
  }
  async function check(e: FormEvent) {
    e.preventDefault();
    const n = ++turn.current;
    setError('');
    if (!/^\d{5}$/.test(zip)) {
      setError('Enter five digits or try 78701.');
      input.current?.focus();
      return;
    }
    setChecking(true);
    try {
      const data = zip === example.zip ? example : lookup(zip, await archive());
      if (turn.current !== n) return;
      if (!data) setError('This ZIP isn’t in the 2026 file. Try 78701.');
      setResult(data);
    } catch {
      if (turn.current === n) setError('The archive couldn’t load. Try 78701 instead.');
    } finally {
      if (turn.current === n) setChecking(false);
    }
  }
  return (
    <div className="eg-locator">
      <form onSubmit={check} noValidate>
        <label htmlFor="zip">Find a dealer</label>
        <div className="eg-enter">
          <input
            value={zip}
            id="zip"
            ref={input}
            name="zip"
            inputMode="numeric"
            autoComplete="off"
            maxLength={5}
            spellCheck={false}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => clear(e.target.value.replace(/\D/g, '').slice(0, 5))}
            aria-describedby="zip-explain"
            aria-invalid={!!error}
          />
          <button type="submit" disabled={checking}>
            {checking ? 'Looking…' : 'Search'} <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
      <div className="eg-result" aria-live="polite" aria-atomic="true">
        {error ? (
          <p>{error}</p>
        ) : result ? (
          <div className="eg-reveal">
            <div className="eg-exact">
              <span>Original search</span>
              <strong>
                {result.old} exact {result.old === 1 ? 'match' : 'matches'}
              </strong>
            </div>
            <div className="eg-new">
              <span>Nearest dealers</span>
              <span>From {result.zip}</span>
            </div>
            <ol>
              {result.closest.map(([city, mi], i) => (
                <li key={i}>
                  <span>{city}</span>
                  <span>{mi === 0 ? '<1' : mi} mi</span>
                </li>
              ))}
            </ol>
            {Number(result.closest[0][1]) > 150 && (
              <p>Over 150 miles away. The new finder also offers a direct introduction to C.L. Bailey.</p>
            )}
          </div>
        ) : (
          <p>Search 78701 to replay the original test, or enter another U.S. ZIP code.</p>
        )}
      </div>
      <div className="eg-archive">
        <span id="zip-explain">September 2026 recreation · Approximate distances</span>
        {(result || error || zip !== example.zip) && (
          <button
            type="button"
            onClick={() => {
              flushSync(() => clear(example.zip));
              input.current?.focus({ preventScroll: true });
              input.current?.select();
            }}
          >
            Reset ↺
          </button>
        )}
      </div>
    </div>
  );
}
