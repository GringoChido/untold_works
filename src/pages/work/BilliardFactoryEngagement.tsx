import { Link } from 'react-router-dom';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener, type CaseOpenerProps } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { SixMonths } from '../../components/SixMonths';
import { entryFor, stopPath, stops } from '../../data/categories';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import '../ConnectedOffer.css';
import './BilliardFactoryEngagement.css';

const opener = {
  challenge: 'Give two brands, Billiard Factory and C.L. Bailey, one connected creative direction across every touchpoint: showroom, storefront, campaign, sales follow-up and the review that shapes the next brief.',
  period: 'June 2026 – present',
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

const decisions = [
  { title: 'Sell the room, not only the table.', choice: 'Room concepts went online as shoppable collections while the Spring showroom redesign was still underway.', tradeoff: 'The rooms online are AI visualizations of the design direction, not finished installations.', status: 'Showroom redesign continues', kind: 'in-progress', tag: 'In progress' },
  { title: 'Launch checkout, then move the ERP.', choice: 'Shopify checkout went live as its own stage; the Xorosoft ERP transition follows.', tradeoff: 'Until that transition is done, staff re-key Shopify orders into STORIS by hand.', status: 'ERP transition continues', kind: 'in-progress', tag: 'In progress' },
  { title: 'Keep the evidence types apart.', choice: 'Data Studio shows platform attribution, recorded sales and tentative matches separately, with match quality visible.', tradeoff: 'There is no single blended number. The views are designed so people weigh the evidence and decide what changes.', status: 'Shown on this site with synthetic examples', kind: 'live', tag: 'Working, private' },
] as const;

/** Every Billiard Factory and C.L. Bailey project, by the stop it calls home. */
const byStop = stops
  .map((stop) => ({ stop, projects: stop.projects.filter((project) => /Billiard Factory|C\.L\. Bailey/.test(project.client)) }))
  .filter((row) => row.projects.length > 0);

const CaseLink = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="pf-link">{children} <span aria-hidden="true">→</span></Link>
);

const Chapter = ({ area, role }: { area: string; role: string }) => <p className="pf-meta">{area} <span>{role}</span></p>;

export const BilliardFactoryEngagement = () => {
  usePageMeta({
    title: 'Billiard Factory & C.L. Bailey | Untold.works',
    description: 'Billiard Factory and C.L. Bailey: one creative direction carried from showroom and storefront to campaigns, dealer tools and Data Studio. Joshua Semolik, Head of Brand & Concept (contract).',
    path: '/work/billiard-factory-and-c-l-bailey',
  });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout className="offer-site">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Billiard Factory & C.L. Bailey' }]} />
      <main id="main" className="bf-story" ref={reveal}>
        <section className="bf-opening" aria-labelledby="engagement-title">
          <div className="bf-opening-copy">
            <p className="pf-meta">Billiard Factory &amp; C.L. Bailey <span>June 2026 – present</span></p>
            <h1 id="engagement-title">One direction. From product to customer.</h1>
            <p>I direct the full creative and marketing program across Billiard Factory and C.L. Bailey: product design, room styling, campaigns, film, commerce and the systems behind the customer journey. I designed the Tierra cue collection, directed the Holiday Gift Guide and website experience, and lead the Data Studio work that brings the response into the team’s next decision.</p>
            <CaseLink to="/resume">Résumé</CaseLink>
          </div>
          <div className="bf-program-visual"><figure><Img src="tierra-line.png" alt="The three approved Tierra cues I designed for Billiard Factory, Cascabel, Brasa and Cauce, at full length" eager /><figcaption>Tierra · Product design · AI-assisted render · Approved for February</figcaption></figure><figure><img src="/images/holiday-teen.webp" width="864" height="1080" alt="Holiday Gift Guide social campaign: Warning, may cause rematches" /><figcaption>Holiday · Campaign direction · AI imagery</figcaption></figure></div>
        </section>

        <CaseOpener {...opener} />

        <SixMonths>
          <p>What the Billiard Factory and C.L. Bailey teams shipped and prepared since June 2026, dated as each project records it; Brady Stick and the Billiard Factory web team built the storefront I directed.</p>
        </SixMonths>

        <section id="by-stop" className="bf-chapter" aria-labelledby="by-stop-title">
          <div className="bf-head">
            <div><Chapter area="The work" role="Stop by stop" /><h2 id="by-stop-title">From the first concept to Data Studio.</h2></div>
            <p>Every Billiard Factory and C.L. Bailey project on this site, filed under the stop it calls home. Each page credits what I made, what I directed and what the team built.</p>
          </div>
          <ol className="bf-stops">
            {byStop.map(({ stop, projects }) => <li key={stop.slug} className="bf-stop">
              <Link to={stopPath(stop.slug)} className="bf-stop-name"><span>{stop.index}</span> {stop.name}</Link>
              <ul>{projects.map((project) => <li key={project.projectPage}>
                <Link to={project.projectPage}><strong>{project.name}</strong><span>{project.line}</span><span className="bf-stop-arrow" aria-hidden="true">→</span></Link>
              </li>)}</ul>
            </li>)}
          </ol>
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

        <CaseNext next={entryFor('/work/tierra-cue-line')} />
      </main>
      <Footer />
    </Layout>
  );
};
