import { useState } from 'react';
import { CaseProblem } from '../../components/CaseProblem';
import './BilliardFactoryEngagement.css';
import './ShopifyShowcase.css';

const Chapter = ({ area, role }: { area: string; role: string }) => <p className="pf-meta">{area} <span>{role}</span></p>;
const OutLink = ({ href, children }: { href: string; children: string }) => <a href={href} className="pf-link">{children} <span aria-hidden="true">↗</span></a>;

const screens = [
  { image: 'catalog', width: 2082, height: 1868, title: 'Shop by size and style', caption: 'Start with a look, then see which tables fit.', alt: 'Billiard Factory’s Pool Tables catalog, with size and style categories above the product grid' },
  { image: 'room', width: 1282, height: 838, title: 'Leave room for the shot', caption: 'The planner shows the room each table needs.', alt: 'Room planner with a scaled pool table, cue clearance, room dimensions and table-size options' },
  { image: 'orbis', width: 1990, height: 1860, title: 'See the cost before adding to cart', caption: 'Felt, price and delivery, before the cart.', alt: 'Orbis product page showing felt options, premium pricing and local curbside and white-glove delivery estimates', fullCapture: '/images/bf-shopify/orbis.webp' },
];

export function ShopifyShowcase() {
  const [current, setCurrent] = useState(0);
  const screen = screens[current];
  const image = '/images/bf-shopify/' + screen.image;
  function step(direction: number) {
    setCurrent(index => (index + direction + screens.length) % screens.length);
  }
  return (<>
    <section className="shopify-case" aria-labelledby="project-title">
      <header className="shopify-case-head">
        <div>
          <p className="lbl">Billiard Factory · 2026</p>
          <CaseProblem />
          <h1 id="project-title" className="display">From showroom<br /><em>to checkout.</em></h1>
        </div>
        <p>I directed the move to a new storefront and Shopify checkout. Brady Stick and the Billiard Factory web team built it.</p>
      </header>
      <section className="shopify-gallery" aria-label="Storefront walkthrough" aria-roledescription="carousel">
        <div className="shopify-screen" data-screen={screen.image}>
          <picture>
            <source media="(max-width: 640px)" srcSet={image + '-mobile.webp'} />
            <img src={image + '.webp'} alt={screen.alt} width={screen.width} height={screen.height} decoding="async" />
          </picture>
        </div>
        <div className="shopify-controls">
          <div className="shopify-caption" aria-live="polite" aria-atomic="true">
            <span className="shopify-count">0{current + 1} / 0{screens.length}</span>
            <div><h2 className="name">{screen.title}</h2><p>{screen.caption}</p></div>
          </div>
          <div className="shopify-arrows">
            <button type="button" aria-label="Previous storefront screen" onClick={() => step(-1)}>←</button>
            <button type="button" aria-label="Next storefront screen" onClick={() => step(1)}>→</button>
          </div>
        </div>
        <div className="shopify-links">
          <a className="text-link shopify-full-desktop" href={image + '.webp'} target="_blank" rel="noreferrer">Open full capture ↗</a>
          <a className="text-link shopify-full-mobile" href={screen.fullCapture ?? image + '-mobile.webp'} target="_blank" rel="noreferrer">Open full capture ↗</a>
          <a className="text-link" href="https://billiardfactory.com/" target="_blank" rel="noreferrer">Visit Billiard Factory ↗</a>
        </div>
      </section>
    </section>

    <div className="bf-story shopify-more">
      <section id="commerce" className="bf-chapter" aria-labelledby="commerce-title">
        <div className="bf-head">
          <div>
            <img src="/images/shopify-primary.svg" width="500" height="143" alt="Shopify" className="bf-shopify-logo" loading="lazy" />
            <Chapter area="Commerce" role="I directed; the team built" />
            <h2 id="commerce-title">Help shoppers choose a table and get it home.</h2>
          </div>
          <div>
            <p>Size, finish and delivery, chosen in one place and carried to checkout.</p>
            <p className="bf-note">Checkout live October 16, 2026.</p>
          </div>
        </div>
      </section>

      <section id="shopping-experience" className="bf-chapter" aria-labelledby="shopping-title">
        <div className="bf-head"><div><Chapter area="Commerce & UX" role="I directed the customer experience" /><h2 id="shopping-title">Make the choice feel possible.</h2></div><p>Does it fit, which finish, what goes with it and how it gets home.</p></div>
        <div className="bf-room-pair"><figure><img src="/images/bf-table-finder.webp" width="1440" height="900" alt="Find your table: room, style, finish and budget guide shoppers toward three recommendations" loading="lazy" /><figcaption>The table finder. Offers shown are from that version.</figcaption></figure><figure><img src="/images/bf-skylar-product.webp" width="1200" height="750" alt="Skylar product configuration with table sizes, finishes and delivery options" loading="lazy" /><figcaption>From a room to a configured table.</figcaption></figure></div>
        <div className="bf-ux-decisions">
          <article><h3>Room first.</h3><p>See the whole room, then buy its pieces.</p><OutLink href="https://billiardfactory.com/collections">Shop the room</OutLink></article>
          <article><h3>Fit before commitment.</h3><p>Room, style and budget in, three tables out.</p><OutLink href="https://billiardfactory.com/find-your-table">Try the table finder</OutLink></article>
          <article><h3>Keep the whole room in view.</h3><p>Pairings carry the room through to checkout.</p><OutLink href="https://billiardfactory.com/cl-bailey-addison-pool-table">Explore a product</OutLink></article>
          <article><h3>Search the way people describe it.</h3><p>Everyday words find the right table.</p><p className="bf-note">AI-assisted search.</p></article>
        </div>
      </section>
    </div>
  </>);
}
