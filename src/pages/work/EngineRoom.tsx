import { Link } from 'react-router-dom';
import { CaseFilm } from '../../components/CaseFilm';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener, type CaseOpenerProps } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { clBaileyFactoryFilm } from '../../data/campaignMedia';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const opener = {
  challenge: 'Give Billiard Factory’s marketing team one place for campaign briefs, assets, owners, approvals and schedules across brands and channels, so anyone can see what is approved, who owns it and when it runs.',
  role: 'I designed and built Engine Room with Claude Code and direct the campaigns it holds.',
  collaborators: ['Billiard Factory marketing team', 'The Billiard Factory team, which implemented Content Factory'],
  scope: [
    'Rolling campaign calendar and briefs',
    'Channel rows with copy, assets, owner, status and date',
    'Human approval before anything goes out',
    'Works alongside Content Factory, the campaign landing pages and Data Studio',
    'Scale, not an outcome: one Home Field plan held 131 planned deliverables (October 3, 2026 snapshot)',
  ],
  status: [{ label: 'Working, private', kind: 'live' }],
  ai: 'Built with Claude Code. I make the campaign rooms, images and films with AI in Higgsfield, and a person approves every piece before it goes out.',
} satisfies CaseOpenerProps;

const workflow = [
  { id: 'plan', label: 'Plan', kind: 'Strategy and campaign planning',
    body: 'A rolling calendar holds the year’s campaign windows and priorities. Each campaign has one brief that sets the idea, the dates and the offer rules, with supporting briefs for each audience.' },
  { id: 'make', label: 'Make', kind: 'Creative and content production',
    body: 'I make campaign rooms, images and films with AI in Higgsfield, and Claude Code helps build the web experiences around them. Every piece stays linked to the brief and the channel where it will run.' },
  { id: 'launch', label: 'Launch', kind: 'Publishing and media',
    body: 'Each channel row carries copy, linked files, an owner, a status and a date. Paid, organic, email, website and production work share one campaign record, and a person approves every piece before it goes out.' },
  { id: 'measure', label: 'Measure', kind: 'Reporting and attribution',
    body: 'Data Studio connects campaign delivery and creative response with website behavior, lead priority, first-human-response times and recorded sales outcomes.' },
  { id: 'adjust', label: 'Adjust', kind: 'Review and adjust',
    body: 'Sales works from the customer record in the CRM. Data Studio is designed for marketing and leadership to review the evidence, approve a next step and carry that decision into the next campaign plan.' },
] as const;

const CaseLink = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="pf-link">{children} <span aria-hidden="true">→</span></Link>
);

export const EngineRoom = () => {
  usePageMeta({
    title: 'Engine Room: Campaign Planning Built with Claude Code | Untold.works',
    description: 'Engine Room, designed and built by Joshua Semolik with Claude Code, gives Billiard Factory’s marketing team one place to plan campaigns, review assets and track delivery.',
    path: '/work/engine-room',
  });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Systems', to: '/systems' }, { label: 'Engine Room' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="engine-room-title">
          <p className="pf-meta">Billiard Factory <span>Campaign platform</span></p>
          <div className="cs-hero-grid">
            <h1 id="engine-room-title" className="cs-h1 cs-h1--compact">Engine Room.<br />Built with AI.</h1>
            <div>
              <p className="cs-lead">Which artwork is approved, who owns it and when does it run? I designed and built Engine Room with Claude Code so the marketing team can answer those questions from the campaign brief.</p>
              <nav className="cs-jump" aria-label="Explore the Engine Room case">
                <a href="#workflow" className="pf-link">The workflow <span aria-hidden="true">↓</span></a>
                <a href="#home-field" className="pf-link">Home Field <span aria-hidden="true">↓</span></a>
                <a href="#ai-campaign-film" className="pf-link">AI campaign film <span aria-hidden="true">↓</span></a>
              </nav>
            </div>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--native">
            <Img src="engine-room-studio-artwork.png" alt="The Engine Room studio view: a campaign’s briefs, assets, owners and dates on one screen" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap"><span>Engine Room’s studio view. App screenshot; designed and built with Claude Code.</span></figcaption>
        </figure>

        <CaseOpener {...opener} />

        <section id="workflow" className="cs-section scroll-mt-8" aria-labelledby="workflow-title">
          <div className="cs-head">
            <div className="flex flex-col gap-3">
              <p className="pf-meta">From strategy to delivery <span>Plan. Make. Launch. Measure. Adjust.</span></p>
              <h2 id="workflow-title" className="cs-h2">One brief carries through every channel.</h2>
            </div>
            <p>Reusable campaign kits set out channel requirements early. AI helps build the platform and produce creative options; product checks and human approval decide what gets published.</p>
          </div>
          <ol className="m-0 list-none border-b border-ink p-0">
            {workflow.map((item) => (
              <li key={item.id} className="grid items-baseline gap-x-10 gap-y-1 border-t border-ink py-4 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.2fr)_minmax(0,2.6fr)]">
                <span className="cs-h3">{item.label}</span>
                <span className="text-[15px] font-bold">{item.kind}</span>
                <span className="text-[17px] leading-[1.5]">{item.body}</span>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-8 max-w-[640px] text-[17px] leading-[1.5]">Engine Room holds Billiard Factory’s real campaigns, so it stays private. For a hiring conversation, I can walk you through it with sample data.</p>
          <p className="m-0 mt-2"><CaseLink to="/contact">Ask for a walkthrough</CaseLink></p>
        </section>

        <section id="home-field" className="cs-section cs-section--flush scroll-mt-8" aria-labelledby="home-field-example-title">
          <div className="cs-head">
            <div className="flex flex-col gap-3">
              <p className="pf-meta">Worked example: Home Field <span>September 14 – October 11, 2026</span></p>
              <h2 id="home-field-example-title" className="cs-h2"><span className="block">One campaign.</span><span className="block">A connected body of work.</span></h2>
              <p className="mt-3 text-[clamp(20px,1.9vw,24px)] leading-[1.35]">“This year, everyone comes to you.”</p>
            </div>
            <p>Home Field’s central brief sets the claim, the dates and the offer rules. Supporting briefs address distinct audiences and product stories. Each connects to files, owners, dates and a destination, so the team can trace a deliverable back to the campaign decision it serves.</p>
          </div>
          <div className="cs-links"><CaseLink to="/work/home-field">Explore the Home Field creative</CaseLink><CaseLink to="/work/landing-pages">Follow the landing page and lead capture</CaseLink></div>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="channel-title">
          <div className="cs-head">
            <div className="flex flex-col gap-3">
              <p className="pf-meta">Parallel channels <span>One shared campaign context</span></p>
              <h2 id="channel-title" className="cs-h2">Make every handoff visible.</h2>
            </div>
            <p>Each channel row shows copy, linked assets, an owner, a status and a date. Marketers can spot missing files, teammates can open or download the assets tied to a deliverable, and reviewers can see scheduled or published social in the campaign context.</p>
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div data-reveal>
              <h3 className="cs-h3">Engine Room coordinates. Content Factory publishes.</h3>
              <p className="mb-0 mt-5 max-w-[56ch] text-[18px] leading-[1.55]">The Organic view shows published and scheduled Content Factory records beside the campaign plan. The team can see what actually went out without losing the brief and assets behind it. I designed and directed Content Factory; the Billiard Factory team built it. Posts still require human approval.</p>
              <p className="mb-0 mt-4"><CaseLink to="/work/content-factory">Explore Content Factory</CaseLink></p>
            </div>
            <div data-reveal>
              <h3 className="cs-h3">The page carries the next conversation.</h3>
              <p className="mb-0 mt-5 max-w-[56ch] text-[18px] leading-[1.55]">Home Field’s landing page connects the campaign story to a GoHighLevel lead form. The sales team was connected to the CRM before this campaign system was built, so interest has a path to sales follow-up.</p>
              <p className="mb-0 mt-4"><CaseLink to="/work/landing-pages">Explore the customer handoff</CaseLink></p>
            </div>
          </div>
        </section>

        <section id="ai-campaign-film" className="cs-section cs-section--flush scroll-mt-8" aria-labelledby="factory-event-title">
          <div className="cs-head">
            <div className="flex flex-col gap-3">
              <p className="pf-meta">Campaign film: C.L. Bailey Factory Event <span>Prepared for October 16–31, 2026</span></p>
              <h2 id="factory-event-title" className="cs-h2">A new campaign uses the same structure.</h2>
            </div>
            <div className="flex flex-col gap-4">
              <p className="m-0 text-[18px] leading-[1.55]">The Factory Event campaign was planned for October 16–31, with a 10% offer on C.L. Bailey and Velocity in showrooms and online. Its creative, film and campaign destination were prepared for the October 16 opening.</p>
              <p className="m-0 text-[16px] leading-[1.5]">“The Table Is Open,” “The Long Game” and “On The Floor” are the page’s editorial lanes. Outdoor advertising scenes are creative concepts.</p>
            </div>
          </div>
          <CaseFilm
            {...clBaileyFactoryFilm}
            id="engine-room-factory-event-film"
            poster="/images/cl-bailey-storefront-poster.jpg"
            caption="I took one creative direction from the first image to the final cut with AI. The film runs 1:05 and was prepared for the October 16–31, 2026 event; the outdoor and transit ads are creative visualizations."
          />
          <div className="cs-links mt-4"><CaseLink to="/work/c-l-bailey-factory-event">See the Factory Event campaign</CaseLink></div>
        </section>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
