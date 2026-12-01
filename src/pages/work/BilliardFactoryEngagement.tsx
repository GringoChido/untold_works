import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener, type CaseOpenerProps } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { PortfolioFilm } from '../../components/PortfolioFilm';
import { clBaileyFactoryFilm, velocityLaunchFilm } from '../../data/campaignMedia';
import { attributionLabels, studioViews, type Attribution } from '../../data/dataStudio';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import '../ConnectedOffer.css';
import './BilliardFactoryEngagement.css';

const opener = {
  challenge: 'Give two brands, Billiard Factory and C.L. Bailey, one connected creative direction across every touchpoint: showroom, storefront, campaign, sales follow-up and the review that shapes the next brief.',
  period: 'January 2025 – present',
  role: 'Head of Brand & Concept (contract). I direct brand, concept and AI-assisted creative across Billiard Factory and C.L. Bailey, direct the website rebuild and Shopify transition, and lead paid media and SEO/AEO with a contractor team.',
  collaborators: [
    'Billiard Factory’s marketing, sales and logistics teams',
    'Brady Stick and the Billiard Factory web team, who built the Shopify storefront; the team also built Content Factory',
    'A contractor team for paid media and SEO/AEO',
  ],
  scope: ['Brand and concept for two brands', 'Tierra cue collection', 'Holiday campaign', 'Showroom plan and room stories', 'Website rebuild and Shopify direction', 'Buying guide series', 'Campaigns, AI film and streaming TV', 'Paid media and SEO/AEO', 'Engine Room, Content Factory and Data Studio'],
  status: [
    { label: 'Tierra: all three designs approved, launching February', kind: 'complete' },
    { label: 'Shopify checkout launch documented October 16, 2026', kind: 'complete' },
    { label: '27 room stories on billiardfactory.com', kind: 'live' },
    { label: 'ERP transition', kind: 'in-progress' },
    { label: 'Physical showroom redesign', kind: 'in-progress' },
  ],
  ai: 'AI room visualizations, the C.L. Bailey Factory Event film, the Velocity launch concept film and Higgsfield campaign imagery. I also teach colleagues to use AI for images, film and daily work.',
} satisfies CaseOpenerProps;

const guides = [
  { title: 'Holiday Gift Guide', image: 'bf-holiday-guide-cover.webp', alt: 'Holiday Gift Guide cover with four AI-visualized game rooms', href: 'https://bf-landing-pages.netlify.app/holiday-gift-guide/' },
  { title: 'Cyber Week Gift Guide', image: 'gift-cyber.webp', alt: 'Cyber Week Gift Guide title card: Who’s on your list? Find their gift at billiardfactory.com/cyber-week', href: 'https://bf-landing-pages.netlify.app/cyber-week/' },
  { title: 'Black Friday Gift Guide', image: 'bf-black-friday-guide-cover.webp', alt: 'Black Friday Gift Guide cover with AI-visualized gifts for players, hosts and families', href: 'https://billiardfactory.com/black-friday#list' },
];

const buyingGuides = [
  { title: 'The First Layer', subject: 'Rugs', date: 'September 24, 2026', line: 'The first guide, with its video episodes playing inline.' },
  { title: 'Look Up', subject: 'Lighting', date: 'October 5, 2026', line: 'The light above the table and around it: height, position and scale.' },
  { title: 'Measure Twice', subject: 'Pool tables', date: 'October 5, 2026', line: 'Eight chapters, a room-size tool and the anatomy of a slate table. A revision of a page that was already live, made with the web team.' },
  { title: 'Eye Level', subject: 'Art', date: 'October 6, 2026', line: 'Seventeen framed pieces and a mirror, with every art-to-wall pairing from the Gallery rooms.' },
] as const;

const evidence: ReadonlyArray<{ kind: Attribution; means: string }> = [
  { kind: 'platform', means: 'What an ad, social or email platform reports.' },
  { kind: 'recorded', means: 'An order in Shopify or a win recorded in the CRM.' },
  { kind: 'tentative', means: 'A possible match, such as a name, that a person checks.' },
  { kind: 'decision', means: 'What the team chose, who owns it and when it is reviewed.' },
];

const decisions = [
  { title: 'Sell the room, not only the table.', choice: 'Room concepts went online as shoppable collections while the Spring showroom redesign was still underway.', tradeoff: 'The rooms online are AI visualizations of the design direction, not finished installations.', status: 'Showroom redesign continues', kind: 'in-progress', tag: 'In progress' },
  { title: 'Launch checkout, then move the ERP.', choice: 'Shopify checkout went live as its own stage; the Xorosoft ERP transition follows.', tradeoff: 'Until that transition is done, staff re-key Shopify orders into STORIS by hand.', status: 'ERP transition continues', kind: 'in-progress', tag: 'In progress' },
  { title: 'Keep the evidence types apart.', choice: 'Data Studio shows platform attribution, recorded sales and tentative matches separately, with match quality visible.', tradeoff: 'There is no single blended number. The views are designed so people weigh the evidence and decide what changes.', status: 'Shown on this site with synthetic examples', kind: 'live', tag: 'Working, private' },
] as const;

const related = [
  ['Trade showroom for interior designers', '/work/game-room-furniture-partners'],
  ['Tierra cue line', '/work/tierra-cue-line'],
  ['Billiard Factory Brand Hub', '/work/brand-hub'],
  ['C.L. Bailey Brand Bible', '/work/c-l-bailey-brand-bible'],
  ['Content Factory', '/work/content-factory'],
  ['Campaign landing pages', '/work/landing-pages'],
  ['Home Field', '/work/home-field'],
  ['C.L. Bailey Factory Event', '/work/c-l-bailey-factory-event'],
  ['Season Opener', '/work/season-opener'],
  ['Labor Day Sale', '/work/labor-day-sale'],
] as const;

const CaseLink = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="pf-link">{children} <span aria-hidden="true">→</span></Link>
);

const OutLink = ({ href, children }: { href: string; children: string }) => (
  <a href={href} className="pf-link">{children} <span aria-hidden="true">↗</span></a>
);

const Chapter = ({ area, role }: { area: string; role: string }) => <p className="pf-meta">{area} <span>{role}</span></p>;

export const BilliardFactoryEngagement = () => {
  usePageMeta({
    title: 'Billiard Factory & C.L. Bailey | Untold.works',
    description: 'Billiard Factory and C.L. Bailey: one creative direction carried from showroom and storefront to campaigns, dealer tools and Data Studio. Joshua Semolik, Head of Brand & Concept (contract).',
    path: '/work/billiard-factory-and-c-l-bailey',
  });
  const reveal = useReveal<HTMLElement>();
  const chapters = useRef<HTMLElement>(null);
  useEffect(() => {
    const links = [...(chapters.current?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [])];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        }
      }
    }, { rootMargin: '-25% 0px -65% 0px' });
    for (const link of links) {
      const target = document.getElementById(link.hash.slice(1));
      if (target) observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <Layout className="offer-site">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Billiard Factory & C.L. Bailey' }]} />
      <main id="main" className="bf-story" ref={reveal}>
        <section className="bf-opening" aria-labelledby="engagement-title">
          <div className="bf-opening-copy">
            <p className="pf-meta">Billiard Factory &amp; C.L. Bailey <span>January 2025 – present</span></p>
            <h1 id="engagement-title">One direction. From product to customer.</h1>
            <p>I direct the full creative and marketing program across Billiard Factory and C.L. Bailey: product design, room styling, campaigns, film, commerce and the systems behind the customer journey. I designed the Tierra cue collection, directed the Holiday Gift Guide and website experience, and lead the Data Studio work that brings the response into our next decision.</p>
            <CaseLink to="/resume">Résumé</CaseLink>
          </div>
          <div className="bf-program-visual"><figure><Img src="tierra-cover.png" alt="The three approved Tierra cues I designed for Billiard Factory" eager /><figcaption>Tierra · Product design · AI-assisted render · Approved for February</figcaption></figure><figure><img src="/images/holiday-teen.webp" width="864" height="1080" alt="Holiday Gift Guide social campaign: Warning, may cause rematches" /><figcaption>Holiday · Campaign direction · AI imagery</figcaption></figure></div>
        </section>

        <nav className="bf-nav bf-nav--sticky" aria-label="Chapters in this case" ref={chapters}>
          <a href="#tierra">Tierra cues</a>
          <a href="#holiday-gift-guides">Holiday campaign</a>
          <a href="#retail-experience">Room stories</a>
          <a href="#commerce">Storefront</a>
          <a href="#shopping-experience">Shopping</a>
          <a href="#buying-guides">Buying guides</a>
          <a href="#velocity-launch">Velocity film</a>
          <a href="#factory-event-film">Factory Event film</a>
          <a href="#data-studio">Data Studio</a>
          <a href="#tools">Team tools</a>
          <a href="#decisions">Decisions</a>
        </nav>

        <CaseOpener {...opener} />

        <section id="tierra" className="bf-chapter" aria-labelledby="tierra-title">
          <div className="bf-head"><div><Chapter area="Tierra cue collection" role="I designed the line" /><h2 id="tierra-title">Three designs. All approved for February.</h2></div><div><p>I designed Cascabel, Brasa and Cauce as one collection: a shared form with three distinct patterns. AI helped me develop, render and pitch the line. I carried the selected designs into dimensioned factory artwork, protecting the geometry and color through the handoff.</p><CaseLink to="/work/tierra-cue-line">Explore the Tierra collection</CaseLink></div></div>
          <figure className="bf-tierra-line"><Img src="tierra-line.png" alt="The Cascabel, Brasa and Cauce cue designs at full length" /><figcaption>Tierra · Designed by Joshua Semolik · AI-assisted design renders · February launch</figcaption></figure>
        </section>

        <section id="holiday-gift-guides" className="bf-chapter" aria-labelledby="gift-guides-title">
          <div className="bf-guides" id="campaign-work">
            <div className="bf-guides-copy">
              <Chapter area="Seasonal campaigns" role="I directed the creative" />
              <h2 id="gift-guides-title">Holiday Gift Guide.<br />Who’s on your list?</h2>
              <p>I directed one campaign across eight recipient stories, three seasonal editions, shoppable family editorial, social, email and streaming TV. The Stick family gives the guide its voice; the people on a shopper’s list give it a useful way in. Inventory, product selection and pricing were worked through with logistics.</p>
              <p>Three landing pages each got their own motion: a split-flap savings board for Black Friday, a checklist for Cyber Week and a ribbon tying into a bow for Holiday. I created the imagery with AI in Higgsfield and directed the editorial, blog posts and organic and paid social creative.</p>
              <CaseLink to="/work/holiday-gift-guide">See the complete Holiday campaign</CaseLink>
            </div>
            <figure className="bf-guide-photo" data-reveal>
              <img src="/images/bf-gift-guide-grandparents.webp" width="1120" height="840" loading="lazy" decoding="async" alt="Holiday Gift Guide page: the grandparents’ chapter, with an AI visualization of a family around a pool table" />
              <figcaption>The grandparents’ chapter of the Holiday Gift Guide. Imagery in all three guides was made with AI in Higgsfield.</figcaption>
            </figure>
          </div>
          <ul className="bf-guide-row" aria-label="The three gift guides">
            {guides.map((guide) => <li key={guide.href} data-reveal><a className="bf-guide" href={guide.href} target="_blank" rel="noopener noreferrer"><img src={'/images/' + guide.image} width="800" height="800" alt={guide.alt} loading="lazy" decoding="async" /><span>Open the {guide.title} <span aria-hidden="true">↗</span></span></a></li>)}
          </ul>
          <section id="paid-media-ctv" className="bf-holiday-tv" aria-labelledby="holiday-tv-title">
            <div>
              <Chapter area="Streaming TV" role="I direct the Vibe campaign" />
              <h3 id="holiday-tv-title">The gift guide, cut for TV.</h3>
              <p>The Holiday Gift Guide became a 30-second spot for streaming TV, made with AI. It follows the guide’s shopping lists, from a new cue for Dad to a game room rug for Mom.</p>
              <p>I direct Billiard Factory’s Vibe streaming TV campaign, build its ads and manage the account.</p>
            </div>
            <PortfolioFilm
              id="bf-holiday-tv-film" src="/video/bf-holiday-tv.mp4" poster="/images/bf-holiday-tv-title.webp"
              width={1280} height={720} label="Billiard Factory Holiday Gift Guide streaming TV spot"
              controlLabel="holiday TV spot" caption="Holiday Gift Guide · 30-second TV spot"
              nativeControls autoPlayWhenVisible={false}
            />
          </section>
        </section>

        <section id="retail-experience" className="bf-chapter" aria-labelledby="gallery-title">
          <div className="bf-head">
            <div><Chapter area="Showroom" role="I directed the plan" /><h2 id="gallery-title">Let people shop the whole room.</h2></div>
            <p>A table looks different once you see the rug under it, the light above it and the space to take a shot. I directed a plan that maps 34 showroom stations and used AI with the Billiard Factory team to try out combinations. The team brought 27 room concepts online as shoppable collections while the physical redesign continues.</p>
          </div>
          <div className="bf-room-pair" id="seasonal-storefront">
            <figure data-reveal><div className="bf-plan-mat"><Img src="spring-stuebner-plot.svg" alt="Spring showroom floor plan with numbered display stations" /></div><figcaption>The working floor plan for Spring, Texas, with 34 coded stations. Station 1A is Skylar Pit Lane.</figcaption></figure>
            <figure data-reveal><Img src="spring-gallery-skylar-live.jpg" sizes="(max-width: 720px) 100vw, 62vw" alt="The shoppable Skylar Pit Lane room on billiardfactory.com: a graphite pool table, gray cloth and bronze chandelier, with product hotspots" /><figcaption>Station 1A online: the shoppable Skylar Pit Lane room. Site screenshot of an AI room visualization.</figcaption></figure>
          </div>
          <div className="bf-links"><CaseLink to="/work/spring-stuebner-store">Explore the showroom design</CaseLink><OutLink href="https://billiardfactory.com/collections">Shop the live collections</OutLink></div>
        </section>

        <section className="bf-commerce" aria-labelledby="commerce-title" id="commerce">
          <figure data-reveal><img src="/images/bf-shopify/catalog.webp" width="2082" height="1868" loading="lazy" decoding="async" alt="Billiard Factory storefront: pool tables organized by size and style, with room and product imagery" /><figcaption>Pool tables in the rebuilt storefront. Site screenshot; pricing and offers are from that version.</figcaption></figure>
          <div className="bf-commerce-copy">
            <img src="/images/shopify-primary.svg" width="500" height="143" alt="Shopify" className="bf-shopify-logo" loading="lazy" />
            <Chapter area="Commerce" role="I directed; the team built" />
            <h2 id="commerce-title">Help shoppers choose a table and get it home.</h2>
            <p>Buying a pool table means choosing a size, finish and delivery option. I directed the move to headless Shopify Plus. Brady Stick and the Billiard Factory web team built the storefront, integrated Shopify and brought the catalog online: 1,235 mapped product records, including drafts, in the October 2026 snapshot. The team also built a four-question finder that explains which tables fit, and connected those choices to checkout.</p>
            <p className="bf-note">Shopify checkout launched October 16, 2026. The Xorosoft ERP transition continues.</p>
            <CaseLink to="/work/off-storis">Inside the Shopify rebuild</CaseLink>
          </div>
        </section>

        <section id="shopping-experience" className="bf-chapter" aria-labelledby="shopping-title">
          <div className="bf-head"><div><Chapter area="Commerce & UX" role="I directed the customer experience" /><h2 id="shopping-title">Make the choice feel possible.</h2></div><p>The creative direction reaches into the decisions a shopper has to make: whether the table fits, which finish belongs in the room, what goes with it and how it gets home. I directed the experience with the team that built and connected it.</p></div>
          <div className="bf-room-pair"><figure><img src="/images/bf-table-finder.webp" width="1440" height="900" alt="Find your table: room, style, finish and budget guide shoppers toward three recommendations" loading="lazy" /><figcaption>The four-question finder. Project screenshot; offers shown are from that version.</figcaption></figure><figure><img src="/images/bf-skylar-product.webp" width="1200" height="750" alt="Skylar product configuration with table sizes, finishes and delivery options" loading="lazy" /><figcaption>From the look of a room to a configured product and delivery choice.</figcaption></figure></div>
          <div className="bf-ux-decisions">
            <article><h3>Room first.</h3><p>Named collections pair the table with lighting, rugs, art and wall finishes. A shopper can see a complete idea, then buy its pieces.</p><OutLink href="https://billiardfactory.com/collections">Shop the room</OutLink></article>
            <article><h3>Fit before commitment.</h3><p>The finder considers room dimensions, style, finish and budget, then explains three recommendations and the cue clearance they need.</p><OutLink href="https://billiardfactory.com/find-your-table">Try the table finder</OutLink></article>
            <article><h3>Keep the whole room in view.</h3><p>Product views, size and cloth choices, delivery guidance and curated “Goes great with” pairings carry the room direction through to checkout.</p><OutLink href="https://billiardfactory.com/cl-bailey-addison-pool-table">Explore a product</OutLink></article>
            <article><h3>Search the way people describe it.</h3><p>The search work maps everyday descriptions to product attributes, including style, finish and felt. Matching imagery helps the result answer the visual question as well as the words.</p><p className="bf-note">AI-assisted catalog and search development in the BF website projects.</p></article>
          </div>
        </section>

        <section id="buying-guides" className="bf-chapter" aria-labelledby="guides-title">
          <div className="bf-head">
            <div><Chapter area="Buying guides" role="I designed the series and built three of the four" /><h2 id="guides-title">Answer the question before the sale.</h2></div>
            <p>A pool table rarely gets bought alone, and most people are choosing one for the first time. I designed a series of buying guides for billiardfactory.com on one shared page system, and built the rug, lighting and art guides with Claude Code. Each one teaches the decision first, then points to the pieces.</p>
          </div>
          <div className="bf-series">
            <ol className="bf-series-list">
              {buyingGuides.map((guide) => <li key={guide.title}>
                <h3>{guide.title}</h3>
                <p className="bf-series-meta">{guide.subject} <span>{guide.date}</span></p>
                <p>{guide.line}</p>
              </li>)}
            </ol>
            <figure className="bf-series-devices" data-reveal>
              <div className="bf-series-set">
                <img src="/images/bf-guide-eye-level-1440.webp" srcSet="/images/bf-guide-eye-level-800.webp 800w, /images/bf-guide-eye-level-1440.webp 1440w" sizes="(max-width: 900px) 100vw, 58vw" width="1440" height="900" loading="lazy" decoding="async" alt="Eye Level, the art buying guide: a pool table under two framed photographs, with the guide title and buttons to meet the pieces and shop all artwork" />
                <img className="bf-series-phone" src="/images/bf-guide-eye-level-mobile.webp" width="375" height="812" loading="lazy" decoding="async" alt="The same guide on a phone" />
              </div>
              <figcaption>Eye Level on desktop and phone. Captures from the build, November 2026; offers shown are from that version. Gallery room images are AI visualizations.</figcaption>
            </figure>
          </div>
          <figure className="bf-series-detail" data-reveal>
            <img src="/images/bf-guide-art-wall-1440.webp" srcSet="/images/bf-guide-art-wall-800.webp 800w, /images/bf-guide-art-wall-1440.webp 1440w" sizes="100vw" width="1440" height="530" loading="lazy" decoding="async" alt="Chapter five of the art guide, Art, then wall: each framed piece paired with the wallpaper or paint behind it and the designer’s reason" />
            <figcaption>Art, then wall: each piece paired with the surface behind it and the reason for the pairing.</figcaption>
          </figure>
        </section>

        <section id="velocity-launch" className="bf-launch" aria-labelledby="velocity-title">
          <PortfolioFilm
            {...velocityLaunchFilm}
            id="bf-velocity-film"
            caption="Velocity launch film · 0:28"
            nativeControls
            autoPlayWhenVisible={false}
            className="bf-launch-film"
          />
          <div className="bf-launch-copy">
            <Chapter area="Product launch" role="AI-created concept film" />
            <h2 id="velocity-title">Launching the Velocity ball set.</h2>
            <p>An AI-created product concept film for Billiard Factory’s Velocity Premium Billiard Ball Set. A branded shipping container opens and oversized billiard balls roll out one by one, so a product you can hold in one hand makes an entrance you can’t miss.</p>
            <dl className="bf-launch-facts">
              <div><dt>Film</dt><dd>0:28, vertical</dd></div>
              <div><dt>Type</dt><dd>AI-created product concept</dd></div>
              <div><dt>Product</dt><dd>Velocity Premium Billiard Ball Set</dd></div>
            </dl>
            <OutLink href="https://billiardfactory.com/velocity-ball-set">See the ball set</OutLink>
          </div>
        </section>

        <section id="factory-event-film" className="bf-cinema" aria-labelledby="factory-event-title">
          <div className="bf-cinema-head">
            <div>
              <Chapter area="C.L. Bailey Factory Event" role="Campaign film, created with AI" />
              <h2 id="factory-event-title">A city, a train, then the game room.</h2>
            </div>
            <div className="bf-cinema-copy">
              <p>For C.L. Bailey’s Factory Event, I took one creative direction from the first image to the final cut with AI: a city, a newspaper, a train and, finally, the game room. The film was prepared for the October 16–31, 2026 event.</p>
              <dl className="bf-cinema-credits">
                <div><dt>Film</dt><dd>The Factory Event, 1:05</dd></div>
                <div><dt>Made with</dt><dd>AI image and film tools</dd></div>
                <div><dt>Note</dt><dd>Outdoor and transit ads are creative visualizations</dd></div>
              </dl>
            </div>
          </div>
          <PortfolioFilm
            id="bf-factory-event-film"
            src={clBaileyFactoryFilm.src}
            mobileSrc={clBaileyFactoryFilm.mobileSrc}
            poster="/images/cl-bailey-storefront-poster.jpg"
            width={clBaileyFactoryFilm.width}
            height={clBaileyFactoryFilm.height}
            label="C.L. Bailey Factory Event campaign film created with AI"
            controlLabel="C.L. Bailey Factory Event AI film"
            caption="C.L. Bailey · The Factory Event · AI-created campaign film · 1:05"
            nativeControls
            autoPlayWhenVisible={false}
            className="bf-cinema-film"
          />
          <div className="bf-links"><CaseLink to="/work/c-l-bailey-factory-event">See the Factory Event campaign</CaseLink><CaseLink to="/art-of-prompting#films">The film and the creative process</CaseLink></div>
        </section>

        <section id="data-studio" className="bf-chapter bf-evidence" aria-labelledby="data-studio-title">
          <div className="bf-evidence-copy">
            <Chapter area="Evidence" role="I directed the working system" />
            <h2 id="data-studio-title">See what needs action, from first interest to recorded sale.</h2>
            <p>I build and direct Data Studio through Untold.works to connect the work across marketing, commerce and sales. Its fourteen working views include live activity, 99 KPI tiles, campaign and TV analysis, email forecasts, customer journeys, heatmaps and an executive decision ledger, alongside Shopify orders and GoHighLevel records. Sales can review lead priority, known product interests, assigned reps and waiting times for a first human reply. Marketing can compare social formats, email links, paid campaigns and TV delivery, then feed the response into the next brief.</p>
            <p>It checks abandoned checkouts against later online purchases and CRM-recorded wins, with match quality visible. Lead scores reflect known activity and fade over time. First-human-reply timers expose waiting inquiries. Briefings name actions, owners and review points, and the prediction ledger checks expectations against outcomes. The CRM remains the customer record, and people decide what changes. Coverage depends on connected sources and maintained records.</p>
          </div>
          <div className="bf-ledger" data-reveal>
            <p className="bf-ledger-title">Four kinds of evidence, kept apart</p>
            <dl>
              {evidence.map((item) => <div key={item.kind} className="bf-ledger-row">
                <dt><span className={`bf-swatch bf-swatch--${item.kind}`} aria-hidden="true" />{attributionLabels[item.kind]}</dt>
                <dd>{item.means}</dd>
              </div>)}
            </dl>
            <div className="bf-ledger-views">
              <p>Fourteen views</p>
              <ul>{studioViews.map((view) => <li key={view.name}>{view.name}</li>)}</ul>
            </div>
            <Link to="/data-studio#working-system" className="bf-ledger-link"><span>Explore the working system and a public example</span><span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section id="tools" className="bf-chapter" aria-labelledby="dealer-title">
          <div className="bf-head">
            <div><Chapter area="Dealer and team tools" role="I designed and built Engine Room" /><h2 id="dealer-title">Give the people selling it what they need.</h2></div>
            <p>C.L. Bailey dealers needed a better way to present the tables. At Billiard Factory, the marketing team needed one place to get campaigns out the door. Each got its own tool.</p>
          </div>
          <div className="bf-tools">
            <article>
              <figure data-reveal><div className="bf-tool-frame"><img src="/images/cl-bailey-pocket-detail.webp" width="1050" height="700" loading="lazy" decoding="async" alt="C.L. Bailey product imagery showing the wood rail and leather pocket of a table" /></div><figcaption>C.L. Bailey product imagery: the rail and leather pocket.</figcaption></figure>
              <h3>A sales kit for every dealer.</h3>
              <p>I directed the product imagery. The bilingual C.L. Bailey site and private dealer portal let dealers pull current images, specs and brand materials for their next conversation.</p>
              <CaseLink to="/work/c-l-bailey-portal-and-concierge">Explore the dealer experience</CaseLink>
            </article>
            <article id="marketing-engine">
              <figure data-reveal><div className="bf-tool-frame"><Img src="home-field-shot.jpg" sizes="(max-width: 720px) 100vw, 45vw" alt="Home Field campaign image made with AI: a player lining up a pool shot" /></div><figcaption>Home Field campaign image, made with AI in Higgsfield.</figcaption></figure>
              <h3>A place to run the campaign.</h3>
              <p>I designed and built Engine Room with Claude Code to put briefs, artwork, approvals and publishing dates together. The team can see what’s missing and who needs it next.</p>
              <CaseLink to="/work/engine-room">Explore Engine Room</CaseLink>
            </article>
          </div>
        </section>

        <section id="decisions" className="bf-chapter bf-decisions" aria-labelledby="decisions-title">
          <div className="bf-head">
            <h2 id="decisions-title">Decisions, tradeoffs and open work.</h2>
            <p>The engagement is still moving. These choices shaped it, each one asked something of the team, and two of them are not finished.</p>
          </div>
          <ol className="bf-decision-list">
            {decisions.map((item) => <li key={item.title} className="bf-decision">
              <h3>{item.title}</h3>
              <dl>
                <div><dt>The choice</dt><dd>{item.choice}</dd></div>
                <div><dt>The tradeoff</dt><dd>{item.tradeoff}</dd></div>
              </dl>
              <p className="bf-decision-status"><span className={`pf-tag pf-tag--${item.kind}`}>{item.tag}</span>{item.status}</p>
            </li>)}
          </ol>
          <div className="bf-learned">
            <h3>What I learned</h3>
            <p>Connect the people before the pages. The sales team was working in the GoHighLevel CRM before the campaign pages went up, so interest had somewhere to go. And label everything: a room visualization, a prepared campaign, a live page and a recorded sale are different things, and the team decides better when each one says which it is.</p>
          </div>
        </section>

        <section className="bf-more" aria-labelledby="more-title">
          <h2 id="more-title">More from this engagement</h2>
          <ul>{related.map(([label, to]) => <li key={to}><CaseLink to={to}>{label}</CaseLink></li>)}</ul>
          <p>I designed all three Tierra cues. The collection is approved and launches in February.</p>
        </section>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
