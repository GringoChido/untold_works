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
  challenge: 'One creative direction for two brands, from showroom to storefront to sales.',
  period: 'June 2026 – present',
  role: 'Head of Brand & Concept (contract). I direct brand, concept, the website rebuild, paid media and search.',
  collaborators: [
    'Billiard Factory marketing, sales and logistics',
    'Brady Stick and the web team, who built the storefront',
    'Contractors for paid media and search',
  ],
  scope: ['Brand and product design', 'Showrooms and room stories', 'Website and commerce', 'Campaigns, film and TV', 'Planning and reporting systems'],
  status: [
    { label: 'Tierra approved, launching February', kind: 'complete' },
    { label: 'Checkout live October 16, 2026', kind: 'complete' },
    { label: '27 room stories live', kind: 'live' },
    { label: 'ERP transition', kind: 'in-progress' },
    { label: 'Showroom redesign', kind: 'in-progress' },
  ],
  ai: 'Room visualizations, campaign imagery and film. I also teach colleagues the tools.',
} satisfies CaseOpenerProps;

const decisions = [
  { title: 'Sell the room, not only the table.', choice: 'Room concepts went online before the showroom redesign.', tradeoff: 'The rooms online are AI visualizations, not installations.', status: 'Showroom redesign continues', kind: 'in-progress', tag: 'In progress' },
  { title: 'Launch checkout, then move the ERP.', choice: 'Checkout went live as its own stage.', tradeoff: 'Until the ERP move, staff re-key orders by hand.', status: 'ERP transition continues', kind: 'in-progress', tag: 'In progress' },
  { title: 'Keep the evidence types apart.', choice: 'Data Studio keeps platform attribution, recorded sales and tentative matches apart.', tradeoff: 'No single blended number. People weigh the evidence.', status: 'Shown here with synthetic examples', kind: 'live', tag: 'Working, private' },
] as const;

const details = [
  { label: 'Role', text: 'Head of Brand & Concept (contract). I direct brand, concept and AI-assisted creative across Billiard Factory and C.L. Bailey, direct the website rebuild and Shopify transition, and lead paid media and SEO/AEO with a contractor team.' },
  { label: 'With', text: 'Billiard Factory’s marketing, sales and logistics teams. Brady Stick and the Billiard Factory web team built the Shopify storefront; the team also built Content Factory. A contractor team works on paid media and SEO/AEO.' },
  { label: 'Scope', text: 'Brand and concept for two brands; the Tierra cue collection; the Holiday campaign; the showroom plan and room stories; website rebuild and Shopify direction; the buying guide series; campaigns, AI film and streaming TV; paid media and SEO/AEO; Engine Room, Content Factory and Data Studio.' },
  { label: 'AI in the work', text: 'AI room visualizations, the C.L. Bailey Factory Event film, the Velocity launch concept film and campaign imagery made in Higgsfield. I also teach colleagues to use AI for images, film and daily work.' },
  { label: 'The first six months', text: 'What the Billiard Factory and C.L. Bailey teams shipped and prepared since June 2026, dated as each project records it. The full calendar has its own page.' },
  { label: 'Sell the room', text: 'Room concepts went online as shoppable collections while the Spring showroom redesign was still underway. The rooms online are AI visualizations of the design direction, not finished installations.' },
  { label: 'Checkout, then ERP', text: 'Shopify checkout went live as its own stage; the Xorosoft ERP transition follows. Until that transition is done, staff re-key Shopify orders into STORIS by hand.' },
  { label: 'Evidence types', text: 'Data Studio shows platform attribution, recorded sales and tentative matches separately, with match quality visible. There is no single blended number. The views are designed so people weigh the evidence and decide what changes.' },
  { label: 'What I learned, in full', text: 'The sales team was working in the GoHighLevel CRM before the campaign pages went up, so interest had somewhere to go. A room visualization, a prepared campaign, a live page and a recorded sale are different things, and the team decides better when each one says which it is.' },
  { label: 'Credits', text: 'Each project page credits what I made, what I directed and what the team built.' },
];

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
      <main id="main" className="bf-story bf-engagement" ref={reveal}>
        <section className="bf-opening" aria-labelledby="engagement-title">
          <div className="bf-opening-copy">
            <p className="pf-meta">Billiard Factory &amp; C.L. Bailey <span>June 2026 – present</span></p>
            <h1 id="engagement-title">One direction. From product to customer.</h1>
            <p>I direct brand, product, campaigns, commerce and the systems behind them for two brands.</p>
            <CaseLink to="/resume">Résumé</CaseLink>
          </div>
          <div className="bf-program-visual"><figure><Img src="bf-fall-tunbridge.webp" alt="A Tunbridge pool table with a matching bench in a sunlit plaster room, autumn branches on the console behind" eager /><figcaption>Fall storefront · AI-created room imagery</figcaption></figure><figure><Img src="bf-fall-light.webp" alt="A pool table under a candlelit iron chandelier, the room dark around it as dusk shows through the window" /><figcaption>After hours · AI-created room imagery</figcaption></figure></div>
        </section>

        <CaseOpener {...opener} />

        <SixMonths>
          <p>What the teams shipped and prepared since June 2026, dated as each project records it, on one calendar.</p>
        </SixMonths>

        <section id="by-stop" className="bf-chapter" aria-labelledby="by-stop-title">
          <div className="bf-head">
            <div><Chapter area="The work" role="Stop by stop" /><h2 id="by-stop-title">From the first concept to the results.</h2></div>
            <p>Every Billiard Factory and C.L. Bailey project, by stop.</p>
          </div>
          <ol className="bf-stops">
            {byStop.map(({ stop, projects }) => <li key={stop.slug} className="bf-stop">
              <Link to={stopPath(stop.slug)} className="bf-stop-name"><span>{stop.index}</span> {stop.name}</Link>
              <ul>{projects.map((project) => <li key={project.projectPage}>
                <Link to={project.projectPage}><strong>{project.name}</strong><span className="bf-stop-arrow" aria-hidden="true">→</span></Link>
              </li>)}</ul>
            </li>)}
          </ol>
        </section>

        <section id="decisions" className="bf-chapter bf-decisions" aria-labelledby="decisions-title">
          <div className="bf-head">
            <h2 id="decisions-title">Decisions, tradeoffs and open work.</h2>
            <p>Three choices shaped the work. Two are still open.</p>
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
            <p>Connect the people before the pages: sales had the CRM before the first campaign page. And label everything, so a visualization never passes for a live page or a sale.</p>
          </div>
        </section>

        <details className="bf-panel border-y border-current">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <dl className="m-0 grid gap-x-16 pb-8 md:grid-cols-2">
            {details.map((item) => <div key={item.label} className="border-t border-current py-4">
              <dt className="lbl text-[13px]">{item.label}</dt>
              <dd className="m-0 pt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
            </div>)}
          </dl>
        </details>

        <CaseNext next={entryFor('/work/tierra-cue-line')} />
      </main>
      <Footer />
    </Layout>
  );
};
