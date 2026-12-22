import { useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import { Locator } from './Locator';
import { Review } from './Review';
import { Tierra } from './Tierra';
import '../HomePortfolio.css';
import './Assignment.css';

const art = '../../assignment/';
const home = '../../index.html';
const more = [
  ['Data Studio', '../../data-studio/index.html'],
  ['Marketing Engine', '../engine-room/index.html'],
  ['Headless Shopify Plus', '../off-storis/index.html'],
  ['Spring Showroom', '../spring-stuebner-store/index.html'],
];

function Marker({ number, children }: { number: string; children: string }) {
  return (
    <h2>
      <span aria-hidden="true">{number}</span>
      <i aria-hidden="true" />
      {children}
    </h2>
  );
}

function Manuals() {
  const [retail, switchBrand] = useState(true);
  return (
    <figure className="eg-rules">
      <div>
        <img
          src={art + 'hub.webp'}
          loading="lazy"
          width="1480"
          height="925"
          alt="The Billiard Factory brand hub with the original storefront on its cover."
          hidden={!retail}
        />
        <img
          src={art + 'rules.webp'}
          loading="lazy"
          width="1480"
          height="1104"
          alt="C.L. Bailey’s Skylar in a room from the brand manual."
          hidden={retail}
        />
        <strong aria-live="polite" key={String(retail)} className="eg-in">
          {retail ? 'Shop Now' : 'Find a Dealer'}
        </strong>
      </div>
      <figcaption role="group" aria-label="Compare the two buying paths">
        <button type="button" aria-pressed={retail} onClick={() => switchBrand(true)}>
          Billiard Factory
        </button>
        <button type="button" aria-pressed={!retail} onClick={() => switchBrand(false)}>
          C.L. Bailey
        </button>
      </figcaption>
    </figure>
  );
}

export function Assignment() {
  const actions = usePanels();
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main id="main" tabIndex={-1} className="eg">
        <header>
          <div className="eg-kicker">
            <span>
              Billiard Factory &amp; C.L. Bailey <i />
              <span>Joshua Semolik · Head of Brand &amp; Concept (Contract)</span>
            </span>
            <a href="#july">
              Try the review tool <Arrow direction="se" />
            </a>
          </div>
          <div className="eg-title">
            <h1>
              AI adoption across <span>two brands.</span>
            </h1>
            <a href="#first-six-months" aria-label="Explore the transformation">
              <Arrow direction="se" />
            </a>
          </div>
          <div className="eg-lead">
            <p>
              Billiard Factory hired me in June 2026 to bring AI into marketing and ecommerce.
              The four-month assignment grew to include dealer support, showroom design and
              product development.
            </p>
            <p>
              I designed Content Factory and led the team that built it. AI drafts the copy and
              staff decide what goes live. Across both brands, Marketing published
              {' '}<strong>786 posts in 79 days</strong>.
            </p>
          </div>
          <p className="eg-source">October 1–December 18, 2026 · Billiard Factory 651 posts · C.L. Bailey 135 · Cross-posts counted once.</p>
          <div className="eg-pair">
            <figure>
              <img
                src={art + 'factory.webp'}
                width="1264"
                height="848"
                fetchPriority="high"
                alt="The Billiard Factory storefront at golden hour, an AI campaign study."
              />
              <figcaption>
                Billiard Factory <span>Retail &amp; ecommerce</span>
              </figcaption>
            </figure>
            <figure>
              <img
                src={art + 'pocket.webp'}
                width="1050"
                height="700"
                fetchPriority="high"
                alt="Detail of a C.L. Bailey pool table’s wood rail and leather pocket."
              />
              <figcaption>
                C.L. Bailey <span>Manufacturing &amp; dealer sales</span>
              </figcaption>
            </figure>
          </div>
        </header>
        <section className="eg-section" id="first-six-months">
          <Marker number="01">Protect the dealer relationship.</Marker>
          <article id="june" className="eg-feature">
            <div className="eg-story">
              <h3>Two brands.<br />Two ways to buy.</h3>
              <p>
                “Shop now” works for Billiard Factory. On a C.L. Bailey campaign, the same button
                would bypass the dealer who makes the sale.
              </p>
              <p>
                I wrote a guide for each brand so AI drafts would send buyers to the right place.
                For Spanish copy, a fluent reviewer had the final say.
              </p>
            </div>
            <Manuals />
          </article>
          <article id="september" className="eg-feature eg-reverse">
            <div className="eg-story">
              <p className="eg-date">C.L. Bailey · Dealer search</p>
              <h3>Try 78701.</h3>
              <p>
                The AI concierge could help a buyer choose a table. Then the dealer finder
                said there was nowhere to buy it.
              </p>
              <p>
                It was looking for an exact ZIP code match. I rebuilt the search around distance.
                The closest dealer was 13 miles away.
              </p>
            </div>
            <Locator />
          </article>
        </section>
        <section className="eg-section" id="build">
          <Marker number="02">Give each decision an owner.</Marker>
          <div className="eg-lead">
            <p>
              In Engine Room, the planning tool I built, each campaign task has an owner and a
              deadline. In Content Factory, a reviewer checks Claude’s draft against the offer
              and artwork before approving it.
            </p>
            <p>
              What if Instagram publishes a post but never confirms it? To avoid a duplicate,
              Content Factory checks whether the post is live. If the check fails, it holds the
              post for human review.
            </p>
          </div>
          <article id="july" className="eg-feature" tabIndex={-1} aria-labelledby="review-tool-title">
            <div className="eg-story">
              <p className="eg-date">Inside Engine Room · Franchise website</p>
              <h3 id="review-tool-title">From comment to task.</h3>
              <p>
                A note like “add both names” needs the photograph beside it. I built a review tool
                into the site so anyone on the team could pin a note to the image and choose an owner.
              </p>
              <p>
                Engine Room puts the task on the roadmap with a seven-day deadline. Mark it done
                and the pin disappears.
              </p>
            </div>
            <Review />
          </article>
        </section>
        <section className="eg-section" id="team">
          <Marker number="03">Test the design before ordering.</Marker>
          <div className="eg-lead">
            <p>
              For the Spring showroom, I led the design team through a review of the AI room
              studies. In several rooms, the images and the designer’s specifications disagreed.
            </p>
            <p>
              I built a dashboard that put the alternatives side by side for each room.
              The team recorded which item to order and when the choice was made.
            </p>
          </div>
          <article id="august" className="eg-feature eg-reverse">
            <div className="eg-story">
              <p className="eg-date">Spring Showroom · Design review</p>
              <h3>Which light do you order?</h3>
              <p>
                The AI study shows a linear fixture above the dining table. The designer proposed a
                chandelier. Both were in the plans for Station 1B.
              </p>
              <p>
                On August 27, the team chose the Khan Extra-Large Chandelier.
              </p>
              <p>
                By September 25, the team had recorded decisions on <strong>26 of 28</strong>
                {' '}design conflicts. Two choices about pool tables and felt remained open.
              </p>
            </div>
            <figure>
              <img
                src={art + 'august.webp'}
                width="1376"
                height="768"
                loading="lazy"
                alt="A wide landscape hangs over a dining table in the station 1B design study."
              />
              <figcaption>
                Station 1B <span>Spring · Original AI room study</span>
              </figcaption>
            </figure>
          </article>
        </section>
        <section className="eg-section" id="products">
          <Marker number="04">Beyond the screen.</Marker>
          <article id="october" className="eg-products">
            <div className="eg-feature eg-trade" id="trade-showroom">
              <div className="eg-story">
                <p className="eg-date">Billiard Factory · Gameroom Furniture Partners</p>
                <h3>A shortlist for Dallas.</h3>
                <p>
                  Billiard Factory sells directly to homeowners. Its trade showroom, Gameroom
                  Furniture Partners, serves designers buying for clients.
                </p>
                <p>
                  Designers could browse 421 pieces across 19 collections online, then bring
                  a shortlist to Dallas Market Center for pricing.
                </p>
              </div>
              <a
                href="https://gameroomfurniturepartners.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the Gameroom Furniture Partners trade website (opens in a new tab)"
              >
                <img
                  src={art + 'trade.webp'}
                  width="1440"
                  height="900"
                  loading="lazy"
                  alt="The Gameroom Furniture Partners website with options to browse the floor or plan a visit."
                />
                <span>
                  Visit the trade website <Arrow direction="ne" />
                </span>
              </a>
            </div>
            <Tierra />
          </article>
        </section>
        <section className="eg-section" id="impact">
          <Marker number="05">What changed.</Marker>
          <article id="november" className="eg-feature">
            <div className="eg-story">
              <h3>In the team’s hands.</h3>
              <p>
                At Billiard Factory, a marketer can correct an offer, change its publication
                date or pull the post before it goes live.
              </p>
              <p>
                At C.L. Bailey, a dealer can send a customer a photo of the Skylar pool table
                while they’re still in the showroom. The dealer portal offers
                {' '}<strong>162 photos of 41 products</strong>, ready to use without a request
                to the creative team.
              </p>
            </div>
            <figure>
              <img
                src={art + 'november.webp'}
                width="1376"
                height="688"
                loading="lazy"
                alt="A family with a team member at a Billiard Factory showroom."
              />
              <figcaption>
                Billiard Factory <span>On the showroom floor</span>
              </figcaption>
            </figure>
          </article>
          <nav className="eg-deeper" aria-label="Related case studies">
            {more.map(([title, href]) => (
              <a href={href} key={href}>
                {title}
                <Arrow direction="ne" />
              </a>
            ))}
          </nav>
        </section>
        <footer>
          <div className="eg-closing">
            <p>Joshua Semolik · AI Transformation Lead</p>
            <a href="../../resume/index.html">View résumé <Arrow direction="ne" /></a>
          </div>
          <div className="eg-end">
            <a href="../index.html#billiard-factory">
              <Arrow direction="u" /> Back to work
            </a>
            <a href="mailto:joshua@untold.works">
              joshua@untold.works <Arrow direction="ne" />
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}
