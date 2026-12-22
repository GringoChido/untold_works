import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { usePanels } from '../home/usePanels';
import { Arrow } from '../home/Arrow';
import { Origin, QuietMonday, Prediction } from './CaseStories';
import { Meeting } from './Meeting';
import '../HomePortfolio.css';
import './DataStudio.css';

const homeURL = '../index.html';

export function DataStudio() {
  const actions = usePanels();
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={homeURL} />
      </div>
      <main className="ds-page" id="main" tabIndex={-1}>
        <header className="ds-intro ds-margin">
          <div className="ds-kicker">
            <span>
              <b>01</b>
              <i aria-hidden="true" /> Billiard Factory
              <span className="ds-field"><span className="ds-slash">/</span> Business intelligence</span>
            </span>
            <a href="#meeting">
              Try a sales review <Arrow direction="d" />
            </a>
          </div>
          <h1>
            Data Studio<span>.</span>
          </h1>
          <div className="ds-deck">
            <div className="ds-credit">
              <strong>Joshua Semolik</strong>
              <span>AI Transformation Lead</span>
            </div>
            <p>
              I built and rolled out Data Studio to connect marketing campaigns to online and showroom
              sales. Sales managers now run their own daily and weekly reviews. They can ask Claude to
              record what they decided and why.
            </p>
          </div>
        </header>
        <Product />
        <Origin />
        <QuietMonday />
        <Prediction />
        <Meeting />
        <footer className="ds-out ds-margin">
          <a href="../work/index.html#billiard-factory">
            <span aria-hidden="true">←</span> Back to Work
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </>
  );
}

const views = [
  {
    name: 'Weekly overview',
    src: 'weekly',
    width: 3020,
    height: 1368,
    alt: 'Data Studio compares online revenue, orders and advertising returns with the previous week. In-store and online sales appear separately alongside a summary of marketing and site activity.',
  },
  {
    name: 'Today’s leads',
    src: 'today',
    width: 2240,
    height: 1080,
    alt: 'Of six sample inquiries, two are waiting for a first human reply. Inquiry 03 has waited three hours and ten minutes.',
  },
];
function Enlarge({
  children,
  label,
  alignRight = false,
}: {
  children: ReactNode;
  label: string;
  alignRight?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const el = dialog.current!;
    el.showModal();
    const frame = el.querySelector('.ds-pan')!;
    if (alignRight) frame.scrollLeft = frame.scrollWidth - frame.clientWidth;
    return () => el.close();
  }, [open, alignRight]);
  return (
    <>
      <button
        className="ds-print"
        aria-label={'Enlarge ' + label}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {children}
        <span aria-hidden="true">+</span>
      </button>
      {open && (
        <dialog
          className="ds-zoom"
          ref={dialog}
          onClose={() => setOpen(false)}
          aria-label={label}
          onClick={(event) => {
            if (event.target === dialog.current) dialog.current?.close();
          }}
        >
          <div className="ds-zoom-head">
            <span>{label}</span>
            <button onClick={() => dialog.current?.close()}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="ds-pan" tabIndex={0} aria-label="Scroll to explore the full view" role="region">
            {children}
          </div>
        </dialog>
      )}
    </>
  );
}
function Product() {
  const [index, setIndex] = useState(0);
  const view = views[index];
  const image = (
    <img
      src={'../case/' + view.src + '.webp'}
      width={view.width}
      height={view.height}
      alt={view.alt}
      fetchPriority="high"
    />
  );
  return (
    <figure className="ds-today">
      <Enlarge label={view.name + ' / Sample data'} alignRight={index === 1}>
        {image}
      </Enlarge>
      <figcaption className="ds-margin ds-caption">
        <div role="group" aria-label="Product views">
          {views.map((item, i) => (
            <button key={item.src} onClick={() => setIndex(i)} aria-pressed={index === i}>
              {item.name}
            </button>
          ))}
        </div>
        <span>Sample data</span>
      </figcaption>
    </figure>
  );
}
