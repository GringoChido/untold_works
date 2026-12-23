import { Masthead, Symbols } from './home/Masthead';
import { Arrow } from './home/Arrow';
import { MotionMark } from './home/MotionMark';
import { Globe } from './home/Globe';
import { usePanels, type PanelActions } from './home/usePanels';
import { FilmLink } from './home/FilmLink';
import './HomePortfolio.css';
import './home/Identity.css';
import './home/LalahFeature.css';
import './home/GlasperFeature.css';
import './home/ChapterLinks.css';

export function Home() {
  const actions = usePanels();
  return (
    <div id="uw-covers" onClick={actions.follow}>
      <Symbols />
      <Masthead actions={actions} />
      <div id="main" tabIndex={-1}>
        <Identity />
        <main id="uw-work" tabIndex={-1} className="uwork uw-in">
          <WorkIndex />
          <BilliardFactory actions={actions} />
          <SecondSon actions={actions} />
          <BigAls actions={actions} />
        </main>
        <aside className="uw-in u-method" aria-labelledby="uw-method">
          <div>
            <div className="ulittle">How I Work</div>
            <h2 className="uopening" id="uw-method">Where does AI belong?</h2>
          </div>
          <div className="ubackstory">
            <p>I look at how generative AI fits into modern application architectures. Which enterprise data should LLMs draw on through RAG? What can AI agents do through APIs, and when should they ask a person first?</p>
            <a className="ulink" href="./how-i-work/index.html">
              See how I work <Arrow direction="ne" />
            </a>
          </div>
        </aside>
        <About actions={actions} />
      </div>
      <Contact />
    </div>
  );
}
function Identity() {
  return (
    <>
      <div className="ucover">
        <div className="uintro uw-in">
          <h1 className="uname" aria-label="Joshua Semolik, AI Transformation Lead">
            <span className="uj">Joshua Semolik</span>
            <span className="uai">
              AI Transformation <i>Lead</i>
            </span>
          </h1>
        </div>
        <div className="uhero">
          <div className="upic">
            <MotionMark />

            <div className="uband" aria-hidden="true"></div>
            <a href="#uw-work" className="ubandlink" aria-label="Go to selected work">
              <Arrow direction="se" />
            </a>
          </div>
          <div className="uposition">
            <p>I lead AI transformation across marketing, sales and ecommerce. My ongoing creative work with some of the world’s most accomplished musicians continues to shape how I think about technology, creativity and human judgment.</p>
            <p>At Billiard Factory, the sales team now runs its own reviews in software I built.</p>
            <a className="ulink" href="#uw-billiard">
              Explore Data Studio <Arrow direction="d" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

const chapters = [
  {number: '01', name: 'Billiard Factory', scope: 'AI transformation', href: './work/billiard-factory-and-c-l-bailey/index.html'},
  {number: '02', name: 'Second Son Productions', scope: 'Digital products & entertainment', href: './work/second-son-productions/index.html'},
  {number: '03', name: 'Big Al’s', scope: 'Brand & AI filmmaking', href: './work/paperboy/index.html'},
];

function WorkIndex() {
  return (
    <div className="uwh">
      <div className="u-work-title">
        <h2 className="ucondensed">Work<sup>(03)</sup></h2>
        <a href="./work/index.html" className="ulink">
          View all work <Arrow direction="ne" />
        </a>
      </div>
      <nav className="uindexnav" aria-label="Featured work">
        {chapters.map(({number, name, scope, href}) => (
          <a key={number} href={href}>
            <span className="uchapterid">{number}</span>
            <span className="uindexname">{name}</span>
            <span className="uindexscope">{scope}</span>
            <Arrow direction="ne" />
          </a>
        ))}
      </nav>
    </div>
  );
}

function ChapterHeading({ id, index }: { id: string; index: number }) {
  const { number, name, href, scope } = chapters[index];
  return (
    <h3 id={id}>
      <a className="umarker" href={href}>
        <span className="uordinal">{number}</span>
        <span className="udash" aria-hidden="true" />
        <span className="uclient">{name} <Arrow direction="ne" /></span>
        <span className="uscope"><span aria-hidden="true">/</span>{scope}</span>
      </a>
    </h3>
  );
}

function BilliardFactory({ actions }: { actions: PanelActions }) {
  return (
    <>
      <section className="ustory" id="uw-billiard" tabIndex={-1} aria-labelledby="uw-first">
        <ChapterHeading id="uw-first" index={0} />
        <article className="uproduct" id="uw-studio" aria-label="Data Studio">
          <Globe />
          <span className="udata-brand">
            <img src="./assignment/bf-logo.webp" alt="Billiard Factory" width="570" height="158" loading="lazy" />
          </span>
          <div className="udark">
            <div>
              <h4 className="udata">Data Studio</h4>
              <p>Which ads were actually selling pool tables?</p>
              <p>
                Data Studio connects campaigns to online orders and showroom sales. Managers can ask Claude
                to record a decision. At the next review, they can see how it turned out.
              </p>
              <div className="ucase-links">
                <a className="ulink" href="./data-studio/index.html">
                  Read the case <Arrow direction="ne" />
                </a>
                <button type="button" className="ulink" {...actions.trigger('uw-data')}>
                  Trace a sale <Arrow direction="ne" />
                </button>
              </div>
            </div>
          </div>
          <span className="umaplabel">Site activity / Sample data</span>
        </article>
        <section className="uextra" {...actions.details('uw-data')}>
          <h3 id="uw-data-heading">Where did the sale come from?</h3>
          <div>
            <p>
              A shopper clicked an ad. By the time they reached Shopify checkout, the campaign tags
              were gone. I asked the web team to carry the first and last source through the cart
              and respect each shopper’s privacy choices.
            </p>
            <p>
              Before the fix, no online orders had a recorded source. Afterward, 92.7% did, including
              direct visits. The comparison covers October 21–November 8 and November 10–December 18, 2026.
            </p>
            <button className="ulink" type="button" onClick={actions.close}>
              Close <Arrow direction="u" />
            </button>
          </div>
        </section>
        <section className="uchapters" aria-labelledby="uw-other">
          <h3 id="uw-other">
            <a className="u-engagement" href="./work/billiard-factory-and-c-l-bailey/index.html">
              <span>Billiard Factory &amp; C.L. Bailey</span>
              <span>Inside the transformation <Arrow direction="ne" /></span>
            </a>
          </h3>
          <div className="ubranches">
            <button type="button" className="uproject" {...actions.trigger('uw-engine')}>
              <span className="ustill">
                <img
                  src="./home/engine-room-cover-2026-1200.webp"
                  width={1200}
                  height={751}
                  loading="lazy"
                  decoding="async"
                  alt="Marketing Engine campaign calendar and creative assets"
                />
              </span>
              <span className="ucaption">
                <span className="uprojectname">
                  Marketing Engine <Arrow direction="ne" />
                </span>
                <span className="uabstract">One campaign plan connects AI drafts, creative review and the sales team’s follow-up.</span>
              </span>
            </button>
            <section className="uextra ucase" {...actions.details('uw-engine')}>
              <h3 id="uw-engine-heading">Campaign approvals</h3>
              <div>
                <p>
                  For the Preferred Customer Event, the team reviewed a week of Facebook and Instagram
                  posts together. AI drafted copy. People checked the artwork and approved each post.
                </p>
                <p>
                  After the click, the landing page carries the offer through to the inquiry.
                  The CRM gives Sales the context for the first call.
                </p>
                <p>
                  <a className="ulink" href="./work/engine-room/index.html">
                    Explore the campaigns <Arrow direction="ne" />
                  </a>
                </p>
                <button className="ulink" type="button" onClick={actions.close}>
                  Close <Arrow direction="u" />
                </button>
              </div>
            </section>
            <button type="button" className="uproject" {...actions.trigger('uw-gallery')}>
              <span className="ustill">
                <img
                  src="./home/bf-mercer-room-1200.webp"
                  width={1200}
                  height={670}
                  loading="lazy"
                  decoding="async"
                  alt="The Mercer room concept with a pale ash pool table and sculptural chandelier"
                />
              </span>
              <span className="ucaption">
                <span className="uprojectname">
                  Spring Showroom <Arrow direction="ne" />
                </span>
                <span className="uabstract">
                  AI-assisted design across 34 showroom stations. Five new product categories.
                </span>
              </span>
            </button>
            <section className="uextra ucase" {...actions.details('uw-gallery')}>
              <h3 id="uw-gallery-heading">The Spring, Texas, store</h3>
              <div>
                <p>
                  What else in the room could a customer take home? The redesign brought rugs,
                  lighting, wallpaper, art and books into the product line.
                </p>
                <p>
                  I led the redesign and negotiated trade agreements with rug, lighting and art suppliers.
                </p>
                <p>
                  <a className="ulink" href="./work/spring-stuebner-store/index.html">
                    Explore the showroom <Arrow direction="ne" />
                  </a>
                </p>
                <button className="ulink" type="button" onClick={actions.close}>
                  Close <Arrow direction="u" />
                </button>
              </div>
            </section>
            <button type="button" className="uproject" {...actions.trigger('uw-commerce')}>
              <span className="ustill">
                <img
                  src="./home/web-scene-bf-trade-1200.webp"
                  width={1200}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  alt="The Billiard Factory trade experience on a laptop at a designer’s desk"
                />
              </span>
              <span className="ucaption">
                <span className="uprojectname">
                  Headless Shopify Plus <Arrow direction="ne" />
                </span>
                <span className="uabstract">
                  A custom storefront handles complex product choices. Shopify Plus handles checkout.
                </span>
              </span>
            </button>
            <section className="uextra ucase" {...actions.details('uw-commerce')}>
              <h3 id="uw-commerce-heading">What belongs in the cart?</h3>
              <div>
                <p>
                  A shopper can choose a table, finish and cloth before checkout. The challenge was
                  getting that exact combination into Shopify.
                </p>
                <p>
                  I directed the buying experience. Brady Stick and the web team used Claude Code
                  to connect the product options to the storefront.
                </p>
                <p>
                  <a className="ulink" href="./work/off-storis/index.html">
                    Read the Shopify Plus case <Arrow direction="ne" />
                  </a>
                </p>
                <button className="ulink" type="button" onClick={actions.close}>
                  Close <Arrow direction="u" />
                </button>
              </div>
            </section>
          </div>
        </section>
      </section>
    </>
  );
}

function SecondSon({ actions }: { actions: PanelActions }) {
  return (
    <>
      <section id="uw-second-son" tabIndex={-1} className="usstory ustory" aria-labelledby="uw-second">
        <ChapterHeading id="uw-second" index={1} />
        <header className="usintro">
          <div className="usopening">
            <p>
              Years behind the camera with Second Son’s artists led to building the places where
              fans hear a new record, find a show or order the vinyl.
            </p>
            <button type="button" className="ulink" {...actions.trigger('uw-credits')}>
              View music credits <Arrow direction="se" />
            </button>
          </div>
        </header>
        <MusicCredits actions={actions} />
        <LalahHathaway actions={actions} />
        <RobertGlasper actions={actions} />
        <ArtistDirectory actions={actions} />
      </section>
    </>
  );
}

function MusicCredits({ actions }: { actions: PanelActions }) {
  return (
    <>
      <section className="uextra ussdetail" {...actions.details('uw-credits')}>
        <div>
          <div className="ulittle">Music &amp; live events</div>
          <h3 id="uw-credits-heading">Selected credits</h3>
        </div>
        <div className="ussnotes">
          <div>
            <strong>Robert Glasper at Blue Note New York</strong>
            <p>
              For five years, I covered Glasper’s October residency, Robtober. Those shows became{' '}
              <i>Keys to the City Volume One</i>, one of four records I worked on as part of his release
              team.
            </p>
            <a className="ulink" href="./work/robert-glasper-blue-note/index.html#releases">
              See the four records <Arrow direction="ne" />
            </a>
          </div>
          <div>
            <strong>Release films with Second Son Productions</strong>
            <p>I directed, shot and edited both films.</p>
            <a
              className="ulink"
              href="https://www.youtube.com/watch?v=wxZb1zpfM7s"
              target="_blank"
              rel="noopener noreferrer"
            >
              ArtScience <Arrow direction="ne" />
            </a>
            <a
              className="ulink"
              href="https://www.youtube.com/watch?v=xxGPdk9Yj_U"
              target="_blank"
              rel="noopener noreferrer"
            >
              R+R=NOW <Arrow direction="ne" />
            </a>
          </div>
          <div>
            <strong>Blue Note Los Angeles &amp; London</strong>
            <p>I made launch content for Los Angeles. Glasper headlined both openings.</p>
            <a className="ulink" href="./work/robert-glasper-blue-note/index.html#blue-note-los-angeles">
              See both openings <Arrow direction="ne" />
            </a>
          </div>
          <div>
            <strong>Black Radio Experience</strong>
            <p>
              I served as Content Director for Blue Note’s Napa festival for four years. When it became
              Black Radio Experience, I ran the website and social channels.
            </p>
            <a className="ulink" href="./work/black-radio-experience/index.html">
              See the festival coverage <Arrow direction="ne" />
            </a>
          </div>
          <div>
            <strong>Derrick Hodge &amp; Angélique Kidjo</strong>
            <p>
              I filmed and edited <i>Color of Noize</i>, following the orchestra from rehearsal to Carnegie
              Hall. The site preview puts Hodge’s orchestral work alongside his Blue Note records.
            </p>
            <a
              className="ulink"
              href="https://www.youtube.com/watch?v=ba3KhYBhMys"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch the film <Arrow direction="ne" />
            </a>
          </div>
          <div>
            <strong>Lalah Hathaway</strong>
            <p>
              Lalah’s team supplied the room concept and original photograph. I built the first interactive
              version in ChatGPT and moved subscribed fans to MailerLite.
            </p>
            <a className="ulink" href="./work/lalah-hathaway/index.html">
              Inside <i>Made in Chicago</i> <Arrow direction="ne" />
            </a>
          </div>
          <button className="ulink" type="button" onClick={actions.close}>
            Close credits <Arrow direction="u" />
          </button>
        </div>
      </section>
    </>
  );
}

function LalahHathaway({ actions }: { actions: PanelActions }) {
  return (
    <>
      <article id="uw-fans" className="uartist" aria-labelledby="uw-lalah">
        <div className="uartisthead">
          <div className="ulittle uscategory">Direct-to-fan commerce</div>
          <h4 className="unewtitle" id="uw-lalah">
            Lalah Hathaway
          </h4>
        </div>
        <a
          className="ulisten"
          aria-label="Explore the Lalah Hathaway case study"
          href="./work/lalah-hathaway/index.html"
        >
          <img
            src="./home/lalah-bus.webp"
            width={2400}
            height={1600}
            loading="lazy"
            decoding="async"
            alt="Lalah Hathaway on a bus for Made in Chicago"
          />
          <span className="uspot">
            <Arrow direction="ne" />
          </span>
        </a>
        <div className="uartistwords">
          <p>
            One photograph became the interactive site for <i>Made in Chicago</i>. I used AI to
            build the room, move the mailing list and give Lalah’s team a way to manage merchandise orders.
          </p>
          <div className="umerch">
            <a className="ulink" href="./work/lalah-hathaway/index.html">
              Enter the room <Arrow direction="ne" />
            </a>
            <button type="button" className="ulink" {...actions.trigger('uw-vinyl')}>
              Preview an order <Arrow direction="ne" />
            </button>
          </div>
        </div>
      </article>
      <section className="uextra ufans" {...actions.details('uw-vinyl')}>
        <div>
          <div className="ulittle">Made in Chicago &nbsp; / &nbsp; Store</div>
          <h3 id="uw-vinyl-heading">Sample order</h3>
          <p className="uacknowledge">
            I built a staff view so the team could follow an order from payment to packing. This example
            shows how it works.
          </p>
        </div>
        <div>
          <p>
            A $40 record and a $50 T-shirt share one $8 shipping charge. The total is $98 before tax.
            Checkout holds both items, including the shirt in the selected size.
          </p>
          <p>
            Payment confirmation updates the inventory and triggers emails to the fan and the fulfillment
            team.
          </p>
          <p>
            The team enters the tracking number at handoff. The fan receives a link to follow the parcel.
          </p>
          <a
            className="ulink ureal"
            rel="noopener noreferrer"
            target="_blank"
            href="https://lalahhathaway.com/"
          >
            Visit Lalah’s site <Arrow direction="ne" />
          </a>
          <button className="ulink" type="button" onClick={actions.close}>
            Close <Arrow direction="u" />
          </button>
        </div>
      </section>
    </>
  );
}

function RobertGlasper({ actions }: { actions: PanelActions }) {
  return (
    <>
      <article id="uw-jazz" className="urecord" aria-labelledby="uw-glasper">
        <div className="usectionhead">
          <div>
            <div className="ulittle uscategory">Release films &amp; live events</div>
            <h4 id="uw-glasper" className="unewtitle">
              <a
                href="./work/robert-glasper-blue-note/index.html"
                aria-label="Robert Glasper, Turn the camera around"
              >
                Robert Glasper <Arrow direction="ne" />
              </a>
            </h4>
          </div>
          <div className="unight">
            <p>
              Blue Note London, Covent Garden
              <br />
              September 23, 2026
            </p>
            <button type="button" className="ulink" {...actions.trigger('uw-night')}>
              View opening night <Arrow direction="ne" />
            </button>
          </div>
        </div>
        <div className="uphotos">
          <figure>
            <a href="./work/robert-glasper-blue-note/index.html" aria-label="Explore the Robert Glasper &amp; Blue Note case study">
              <img
                src="./home/glasper-from-stage.webp"
                width={1800}
                height={1201}
                loading="lazy"
                decoding="async"
                alt="Robert Glasper looking out from the keyboard toward the crowd at Blue Note Los Angeles"
              />
            </a>
            <figcaption>
              Blue Note Los Angeles<span className="ublong"> &nbsp; / &nbsp; </span>
              <span className="ubcredit">Todd Cooper</span>
            </figcaption>
          </figure>
          <figure>
            <a href="./work/robert-glasper-blue-note/index.html" aria-label="Explore the Robert Glasper &amp; Blue Note case study">
              <img
                src="./home/blue-note-london-arrivals-1600.webp"
                width={1600}
                height={1067}
                loading="lazy"
                decoding="async"
                alt="A black cab and guests outside the Blue Note London marquee announcing Robert Glasper on opening night"
              />
            </a>
            <figcaption>
              Blue Note London<span className="ublong">, opening night &nbsp; / &nbsp; </span>
              <span className="ubcredit">Rob Jones</span>
            </figcaption>
          </figure>
        </div>
      </article>
      <section className="uextra uopeningnight" {...actions.details('uw-night')}>
        <div className="unighthead">
          <h3 id="uw-night-heading">Blue Note London</h3>
          <p>
            Robert Glasper headlined the club’s first night in Covent Garden. I led the team that filmed the
            opening and delivered the edits.
          </p>
        </div>
        <div className="uclubshots">
          <figure>
            <img
              src="./home/blue-note-london-marquee-1200.webp"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              alt="Blue Note London’s illuminated grand opening sign"
            />
            <figcaption>Covent Garden &nbsp; / &nbsp; Rob Jones</figcaption>
          </figure>
          <figure>
            <img
              src="./home/blue-note-london-opening-1200.webp"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              alt="Opening remarks on the Blue Note London stage"
            />
            <figcaption>Opening remarks &nbsp; / &nbsp; Rob Jones</figcaption>
          </figure>
        </div>
        <button className="ulink" type="button" onClick={actions.close}>
          Close <Arrow direction="u" />
        </button>
      </section>
    </>
  );
}

function ArtistDirectory({ actions }: { actions: PanelActions }) {
  return (
    <>
      <section className="ussblock" aria-labelledby="uw-directory">
        <div className="usslead">
          <h4 id="uw-directory">Artist roster</h4>
          <p>
            The Second Son website brings together biographies, records and tour dates for seven artists.
          </p>
          <a
            className="usstablet"
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/"
            aria-label="Preview the Second Son Productions website"
          >
            <img
              src="./home/web-scene-ssp-ipad-1200.webp"
              width={1200}
              height={1080}
              loading="lazy"
              decoding="async"
              alt="Derrick Hodge’s profile on the Second Son Productions website, seen on a tablet"
            />
          </a>
          <div className="ussactions">
            <button type="button" className="ulink" {...actions.trigger('uw-roster')}>
              All 7 artists <Arrow direction="se" />
            </button>
            <a
              className="ulink"
              href="https://secondsonproductions.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview site <Arrow direction="ne" />
            </a>
          </div>
        </div>
        <nav className="usssites" aria-labelledby="uw-artist-index">
          <h4 id="uw-artist-index">Artist &amp; festival sites</h4>
          <a href="https://lalahhathaway.com/" target="_blank" rel="noopener noreferrer">
            <img
              src="./home/web-scene-lalah-phone-480.webp"
              width={480}
              height={480}
              loading="lazy"
              decoding="async"
              alt=""
            />
            <span>
              Lalah Hathaway<small>Album, videos &amp; fan signup</small>
            </span>
            <em>Live</em>
            <Arrow direction="ne" />
          </a>
          <a href="https://elenapinderhughes.com/" target="_blank" rel="noopener noreferrer">
            <img
              src="./home/elena-home-480.webp"
              width={480}
              height={300}
              loading="lazy"
              decoding="async"
              alt=""
            />
            <span>
              Elena Pinderhughes<small>Debut album &amp; screen credits</small>
            </span>
            <em>Live</em>
            <Arrow direction="ne" />
          </a>
          <a href="https://derrickhodge.netlify.app/" target="_blank" rel="noopener noreferrer">
            <img
              src="./home/derrick-hodge-site-480.webp"
              width={480}
              height={300}
              loading="lazy"
              decoding="async"
              alt=""
            />
            <span>
              Derrick Hodge<small>Records &amp; orchestral work</small>
            </span>
            <em>Preview</em>
            <Arrow direction="ne" />
          </a>
          <a href="https://qmillion.netlify.app/" target="_blank" rel="noopener noreferrer">
            <img
              src="./home/qmillion-480.webp"
              width={480}
              height={300}
              loading="lazy"
              decoding="async"
              alt=""
            />
            <span>
              Qmillion<small>Production &amp; mixing credits</small>
            </span>
            <em>Preview</em>
            <Arrow direction="ne" />
          </a>
          <a href="./work/black-radio-experience/index.html">
            <img
              src="./home/bre-site-desktop-480.webp"
              width={480}
              height={612}
              loading="lazy"
              decoding="async"
              alt=""
            />
            <span>
              Black Radio Experience<small>Festival lineup &amp; recap films</small>
            </span>
            <em>Story</em>
            <Arrow direction="ne" />
          </a>
        </nav>
      </section>
      <section className="uextra ussdetail" {...actions.details('uw-roster')}>
        <div>
          <div className="ulittle">Second Son Productions</div>
          <h3 id="uw-roster-heading">Artist roster</h3>
          <a
            className="ulink"
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/"
          >
            Preview the site <Arrow direction="ne" />
          </a>
        </div>
        <div className="ussartists">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/artists/robert-glasper"
          >
            Robert Glasper<small>Piano &amp; production</small>
            <Arrow direction="ne" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/artists/lalah-hathaway"
          >
            Lalah Hathaway<small>Vocals</small>
            <Arrow direction="ne" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/artists/chief-adjuah"
          >
            Chief Adjuah<small>Trumpet &amp; composition</small>
            <Arrow direction="ne" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/artists/derrick-hodge"
          >
            Derrick Hodge<small>Bass &amp; composition</small>
            <Arrow direction="ne" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/artists/kendrick-scott"
          >
            Kendrick Scott<small>Drums</small>
            <Arrow direction="ne" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/artists/taylor-mcferrin"
          >
            Taylor McFerrin<small>Keys &amp; production</small>
            <Arrow direction="ne" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://secondsonproductions.netlify.app/artists/elena-pinderhughes"
          >
            Elena Pinderhughes<small>Flute &amp; vocals</small>
            <Arrow direction="ne" />
          </a>
          <button className="ulink" type="button" onClick={actions.close}>
            Close roster <Arrow direction="u" />
          </button>
        </div>
      </section>
    </>
  );
}

function BigAls({ actions }: { actions: PanelActions }) {
  return (
    <>
      <section className="ustory" id="uw-big-als" tabIndex={-1} aria-labelledby="uw-third">
        <ChapterHeading id="uw-third" index={2} />
        <article className="ublaunch" id="uw-paperboy" aria-labelledby="uw-pb-title">
          <div className="ubintro">
            <div className="ubname">
              <h4 id="uw-pb-title" className="unewtitle">
                <a href="./work/paperboy/index.html" aria-label="PaperBoy, Got a quarter?">
                  PaperBoy <Arrow direction="ne" />
                </a>
              </h4>
              <p>
                The arcade cabinet on the box sets the scene for the film. The rider on the bag plays the
                lead.
              </p>
            </div>
            <div className="ubcredits">
              <div>
                Concept &amp; direction<span>Joshua Semolik</span>
              </div>
              <div>
                Packaging artwork<span>Supplied by Big Al’s</span>
              </div>
            </div>
          </div>
          <div className="ubpictures">
            <button type="button" className="ubstill" {...actions.trigger('uw-artwork')}>
              <span className="ubshot">
                <img
                  src="./home/carton-full.webp"
                  width={1086}
                  height={1448}
                  loading="lazy"
                  decoding="async"
                  alt="PaperBoy box mockup with the illustrated bag visible through the arcade cabinet window"
                />
              </span>
              <span className="ubwatch">
                Box &amp; bag artwork <Arrow direction="se" />
              </span>
            </button>
            <FilmLink>
              <span className="ubshot">
                <img
                  src="./home/studio-paperboy-tile-poster-1080.webp"
                  width={1080}
                  height={1920}
                  loading="lazy"
                  decoding="async"
                  alt="The rider in a yellow cap with a basket full of PaperBoy bags"
                />
                <span className="ubplayicon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 3 21 12 6 21Z" fill="currentColor" />
                  </svg>
                </span>
              </span>
              <span className="ubwatch">
                Play AI-assisted film <span>0:56</span>
              </span>
            </FilmLink>
          </div>
        </article>
        <section className="uextra ubproof" {...actions.details('uw-artwork')}>
          <div className="ubproofhead">
            <h3 id="uw-artwork-heading">Packaging artwork</h3>
            <a href="./work/paperboy/index.html#arcade" className="ulink">
              See how the film was made <Arrow direction="ne" />
            </a>
          </div>
          <div className="ubflats">
            <figure>
              <img
                src="./home/box-full.webp"
                width={1790}
                height={1351}
                loading="lazy"
                decoding="async"
                alt="Flat box artwork with cut and fold lines, illustrated side panels and a window in the front arcade screen"
              />
              <figcaption>Box &nbsp; / &nbsp; Big Al’s</figcaption>
            </figure>
            <figure>
              <img
                src="./home/paperboy-packaging-artwork.webp"
                width={1200}
                height={846}
                loading="lazy"
                decoding="async"
                alt="Original production artwork showing the front, back, inside and gusset of Big Al’s PaperBoy bag"
              />
              <figcaption>Bag &nbsp; / &nbsp; Big Al’s</figcaption>
            </figure>
          </div>
          <button className="ulink" type="button" onClick={actions.close}>
            Close artwork <Arrow direction="u" />
          </button>
        </section>
      </section>
    </>
  );
}

function About({ actions }: { actions: PanelActions }) {
  return (
    <>
      <section className="uw-in uabout" id="uw-about" tabIndex={-1}>
        <div className="uorigin">
          <h2 className="uopening">
            <a href="./about/index.html">About Joshua <Arrow direction="ne" /></a>
          </h2>
          <div className="ubackstory">
            <p>Open to full-time roles leading AI transformation.</p>
            <div className="ucase-links">
              <button type="button" className="ulink" {...actions.trigger('uw-career')}>
                View experience <Arrow direction="ne" />
              </button>
              <a className="ulink" href="./studio/index.html">
                Studio <Arrow direction="ne" />
              </a>
            </div>
          </div>
        </div>
        <section className="uextra" {...actions.details('uw-career')}>
          <div>
            <h3 id="uw-career-heading">Selected experience</h3>
            <a className="ulink u-full-resume" href="./resume/index.html">Full résumé <Arrow direction="ne" /></a>
          </div>
          <div className="ubio">
            <p>
              <strong>Billiard Factory &amp; C.L. Bailey</strong>AI Transformation Lead (contract)
              leading AI adoption across marketing, sales and commerce.
            </p>
            <p>
              <strong>Second Son Productions</strong>Artist campaigns, digital products and festival content
              direction.
            </p>
            <p>
              <strong>Big Al’s</strong>Creative lead for the PaperBoy launch.
            </p>
            <p>
              <strong>
                <a
                  href="./work/coca-cola-femsa/index.html"
                  aria-label="Ingenia, Coca-Cola FEMSA corporate redesign"
                >
                  Ingenia <Arrow direction="ne" />
                </a>
              </strong>
              Agency project lead for Coca-Cola FEMSA’s corporate site redesign.
            </p>
            <p>
              <strong>Lowepro &amp; DayMen</strong>Global product launches for photographers and filmmakers.
            </p>
            <p>
              <strong>Sacramento Kings &amp; NBA Entertainment</strong>Broadcast production and film
              editing.
            </p>
            <button className="ulink" type="button" onClick={actions.close}>
              Close <Arrow direction="u" />
            </button>
          </div>
        </section>
      </section>
    </>
  );
}

function Contact() {
  return (
    <>
      <footer className="uw-in ufin" id="uw-contact" tabIndex={-1}>
        <a href="./contact/index.html" className="uhello">
          <span className="ucondensed">Let’s talk</span>
          <Arrow direction="ne" />
        </a>
        <div className="utext">
          <a href="mailto:joshua@untold.works">joshua@untold.works</a>
          <a href="https://www.linkedin.com/in/semolik/" rel="noopener noreferrer" target="_blank">
            LinkedIn <Arrow direction="ne" />
          </a>
        </div>
        <div className="ubase">
          <a className="usign" href="#uw-start" aria-label="Untold Works home">
            untold<em></em>
            <i>works</i>
          </a>
          <a className="uprivacy" href="./privacy/index.html">Privacy</a>
          <a className="utotop" href="#uw-start">
            Back to top <Arrow direction="u" />
          </a>
        </div>
      </footer>
    </>
  );
}
