import { useRef, useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import '../HomePortfolio.css';
import './Shopify.css';

const home = '../../index.html';
const assets = '../../shopify/';

const scenes = [
  {
    id: 'home',
    title: 'Home',
    description: 'The Fall Edit and C.L. Bailey event on Billiard Factory’s home page',
    offset: 67,
  },
  {
    id: 'dept',
    title: 'Collection',
    description: 'Pool tables organized by size and style with filters for price, brand and finish',
    offset: 525,
  },
  {
    id: 'pdp',
    title: 'Product',
    description: 'The Skylar pool table with a choice of sizes and finishes',
    offset: 983,
  },
];

function Storefront() {
  const [active, setActive] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const [phone, setPhone] = useState(false);
  const scene = scenes[active];
  function step(amount: number) {
    setActive((n) => (n + amount + scenes.length) % scenes.length);
  }
  function inspect(small: boolean) {
    setPhone(small);
    zoom.current?.showModal();
  }
  const keys = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      const t = e.touches[0];
      touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!touch.current) return;
      const { x, y } = touch.current;
      touch.current = null;
      const t = e.changedTouches[0],
        dx = t.clientX - x;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - y) * 1.5) step(dx > 0 ? -1 : 1);
    },
  };
  // One original side-by-side mobile capture. Each view reveals its corresponding third.
  const mobile = (
    <span className="phone-crop">
      <img
        key={scene.id}
        src={assets + 'mobile.jpg'}
        alt={scene.description + ' on mobile'}
        width={1440}
        height={1000}
        style={{ left: -(scene.offset / 390) * 100 + '%' }}
        draggable="false"
      />
    </span>
  );
  const desktop = (
    <img
      key={scene.id}
      className="wide-capture"
      width={1440}
      height={900}
      src={assets + scene.id + '.jpg'}
      alt={scene.description}
      draggable="false"
    />
  );
  return (
    <section
      className="showcase"
      aria-label="Billiard Factory storefront screenshots"
      aria-roledescription="carousel"
      onKeyDown={keys}
    >
      <div className="switcher">
        <div className="screen-title">
          <span>0{active + 1}</span> / 03
        </div>
        <div className="tabs" role="group" aria-label="Choose a storefront view">
          {scenes.map((s, n) => (
            <button
              key={s.id}
              type="button"
              className="tab"
              aria-pressed={active === n}
              onClick={() => setActive(n)}
            >
              {s.title}
            </button>
          ))}
        </div>
        <div className="arrows">
          <button type="button" aria-label="Previous view" onClick={() => step(-1)}>
            <Arrow direction="u" />
          </button>
          <button type="button" aria-label="Next view" onClick={() => step(1)}>
            <Arrow direction="d" />
          </button>
        </div>
      </div>
      <div
        className="stage"
        {...swipe}
        onTouchCancel={() => {
          touch.current = null;
        }}
      >
        <div className="devices">
          <button
            type="button"
            className="desktop"
            onClick={() => inspect(false)}
            aria-label={'Enlarge ' + scene.title + ' on desktop'}
          >
            {desktop}
          </button>
          <button
            type="button"
            className="mobile"
            onClick={() => inspect(true)}
            aria-label={'Enlarge ' + scene.title + ' on mobile'}
          >
            {mobile}
          </button>
        </div>
        <span className="sr" role="status">
          {scene.title}. {scene.description}.
        </span>
      </div>
      <dialog
        ref={zoom}
        aria-label="Enlarged storefront screenshots"
        onClick={(e) => {
          if (e.target === zoom.current) e.currentTarget.close();
        }}
      >
        <div className="viewer-bar">
          <span aria-live="polite">{scene.title}</span>
          <button className="size" type="button" onClick={() => setPhone(!phone)}>
            View {phone ? 'desktop' : 'mobile'}
          </button>
          <button type="button" className="close" onClick={() => zoom.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className={phone ? 'detail phone-detail' : 'detail desktop-detail'} {...swipe}>
          {phone ? mobile : desktop}
        </div>
        <div className="viewer-bar">
          <button type="button" onClick={() => step(-1)}>
            <Arrow direction="u" /> Previous
          </button>
          <span>0{active + 1} / 03</span>
          <button type="button" onClick={() => step(1)}>
            Next <Arrow direction="d" />
          </button>
        </div>
      </dialog>
    </section>
  );
}

export function Shopify() {
  const actions = usePanels();
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main className="rebuild" id="main" tabIndex={-1}>
        <header className="cover">
          <picture className="backdrop">
            <source media="(max-width: 680px)" srcSet={assets + 'storefront-room-mobile.webp'} />
            <img
              src={assets + 'storefront-room.webp'}
              alt=""
              width={2400}
              height={1018}
              fetchPriority="high"
            />
          </picture>
          <div className="hero-inner">
            <div className="byline">
              AI transformation <span /> Ecommerce
            </div>
            <h1>
              Why Billiard Factory <br /> chose headless <br /> <em>Shopify Plus.</em>
            </h1>
          </div>
          <a href="#rebuild" className="jump">
            <Arrow direction="d" />
            <span>Inside the rebuild</span>
          </a>
        </header>
        <article id="rebuild" aria-label="The move to headless commerce">
          <div className="brief">
            <h2>What to build, what to buy and where AI fits.</h2>
            <div className="story">
              <p>
                Billiard Factory wanted shoppers to compare table sizes, finishes and felt colors online as
                they would in a showroom. A custom storefront gave the team control over those choices.
                Shopify Plus handled the cart and checkout.
              </p>
              <p>
                I directed the buying experience. Brady Stick and the web team used Claude Code to
                build and test the connection. Each combination had to reach Shopify with the
                right product and price, across thousands of configurations.
              </p>
              <p>
                Billiard Factory tested Shopify while customers kept ordering through STORIS. After launch,
                the team fixed saved carts and links that still sent returning shoppers to the old checkout.
              </p>
            </div>
          </div>
          <Storefront />
        </article>
        <footer>
          <a href="../index.html#billiard-factory">
            <Arrow direction="u" /> Back to Work
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </>
  );
}
