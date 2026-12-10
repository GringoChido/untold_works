import { Link } from 'react-router-dom';
import { CaseNext } from '../../components/CaseNext';
import { CaseProblem } from '../../components/CaseProblem';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { StudioFilmCard } from '../../components/PhotoStudioParts';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const workflow = [
  { label: 'Plan', body: 'A calendar and one brief per campaign.' },
  { label: 'Make', body: 'Images, films and pages, tied to the brief.' },
  { label: 'Launch', body: 'Every channel gets an owner, status and date.' },
  { label: 'Measure', body: 'Delivery, response and sales in one view.' },
  { label: 'Adjust', body: 'The evidence shapes the next plan.' },
] as const;

const homeField = ['One central brief', 'Supporting briefs for each audience', '131 planned deliverables on October 3', 'Paid, Organic, Email, Production and SEO lanes'] as const;

const details = [
  { label: 'The challenge', text: 'Give Billiard Factory’s marketing team one place for campaign briefs, assets, owners, approvals and schedules across brands and channels, so anyone can see what is approved, who owns it and when it runs.' },
  { label: 'My role', text: 'I designed and built Engine Room with Claude Code and direct the campaigns it holds.' },
  { label: 'With', text: 'Billiard Factory marketing team. The Billiard Factory team implemented Content Factory.' },
  { label: 'Scope', text: 'Rolling campaign calendar and briefs; channel rows with copy, assets, owner, status and date; human approval before anything goes out; works alongside Content Factory, the campaign landing pages and Data Studio. Scale, not an outcome: one Home Field plan held 131 planned deliverables (October 3, 2026 snapshot).' },
  { label: 'AI in the work', text: 'Built with Claude Code. I make the campaign rooms, images and films with AI in Higgsfield, and a person approves every piece before it goes out. Reusable campaign kits set out channel requirements early; product checks and human approval decide what gets published.' },
  { label: 'Status', text: 'Working, private. Engine Room holds Billiard Factory’s real campaigns, so it stays private. For a hiring conversation, I can walk you through it with sample data.' },
  { label: 'Plan · Strategy and campaign planning', text: 'A rolling calendar holds the year’s campaign windows and priorities. Each campaign has one brief that sets the idea, the dates and the offer rules, with supporting briefs for each audience.' },
  { label: 'Make · Creative and content production', text: 'I make campaign rooms, images and films with AI in Higgsfield, and Claude Code helps build the web experiences around them. Every piece stays linked to the brief and the channel where it will run.' },
  { label: 'Launch · Publishing and media', text: 'Each channel row carries copy, linked files, an owner, a status and a date. Paid, organic, email, website and production work share one campaign record, and a person approves every piece before it goes out.' },
  { label: 'Measure · Reporting and attribution', text: 'Data Studio connects campaign delivery and creative response with website behavior, lead priority, first-human-response times and recorded sales outcomes.' },
  { label: 'Adjust · Review and adjust', text: 'Sales works from the customer record in the CRM. Data Studio is designed for marketing and leadership to review the evidence, approve a next step and carry that decision into the next campaign plan.' },
  { label: 'Home Field', text: '“This year, everyone comes to you.” Home Field’s central brief sets the claim, the dates and the offer rules. Supporting briefs address distinct audiences and product stories. Each connects to files, owners, dates and a destination, so the team can trace a deliverable back to the campaign decision it serves.' },
  { label: 'Channel rows', text: 'Marketers can spot missing files, teammates can open or download the assets tied to a deliverable, and reviewers can see scheduled or published social in the campaign context.' },
  { label: 'Content Factory', text: 'The Organic view shows published and scheduled Content Factory records beside the campaign plan, so the team can see what actually went out without losing the brief and assets behind it. I designed and directed Content Factory; the Billiard Factory team built it. Posts still require human approval.' },
  { label: 'Lead path', text: 'Home Field’s landing page connects the campaign story to a GoHighLevel lead form. The sales team was connected to the CRM before this campaign system was built, so interest has a path to sales follow-up.' },
  { label: 'C.L. Bailey Factory Event', text: 'Planned for October 16 to 31, 2026, with a 10% offer on C.L. Bailey and Velocity in showrooms and online. Its creative, film and campaign destination were prepared for the October 16 opening. “The Table Is Open,” “The Long Game” and “On The Floor” are the page’s editorial lanes. I took one creative direction from the first image to the final cut with AI; outdoor and transit ads are creative visualizations.' },
];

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
          <CaseProblem />
          <div className="cs-hero-grid">
            <h1 id="engine-room-title" className="cs-h1 cs-h1--compact">Engine Room.<br />Built with AI.</h1>
            <p className="cs-lead">Which artwork is approved, who owns it and when does it run? I designed and built Engine Room so the marketing team can answer from the brief.</p>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--native">
            <Img src="engine-room-studio-artwork.png" alt="The Engine Room studio view: a campaign’s briefs, assets, owners and dates on one screen" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap"><span>Engine Room’s studio view. App screenshot.</span></figcaption>
        </figure>

        <section id="workflow" className="cs-section rb-band rb-band--ink mt-12 scroll-mt-8 md:mt-16" aria-labelledby="workflow-title">
          <div className="cs-head">
            <div className="flex flex-col gap-3">
              <p className="pf-meta">From strategy to delivery <span>Five steps</span></p>
              <h2 id="workflow-title" className="cs-h2">One brief carries through every channel.</h2>
            </div>
            <div className="flex flex-col gap-2">
              <p className="m-0 text-[18px] leading-[1.55]">It holds real campaigns, so it stays private.</p>
              <p className="m-0"><CaseLink to="/contact">Ask for a walkthrough with sample data</CaseLink></p>
            </div>
          </div>
          <figure className="cs-figure er-still" data-reveal>
            <div className="cs-frame">
              <Img src="hf-filmstill.jpg" alt="A frame from the Home Field film made with AI: a player in a wide-brimmed hat lines up a shot under a low lamp" sizes="(min-width: 1440px) 1312px, 100vw" />
            </div>
            <figcaption className="cs-cap"><span>One brief, then the film. A frame from Home Field, made with AI.</span></figcaption>
          </figure>
          <ol className="er-steps">
            {workflow.map((item, index) => (
              <li key={item.label}>
                <span className="er-step-n">{String(index + 1).padStart(2, '0')}</span>
                <span className="cs-h3">{item.label}</span>
                <span className="text-[17px] leading-[1.5]">{item.body}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="home-field" className="cs-section rb-band rb-band--orange scroll-mt-8" aria-labelledby="home-field-example-title">
          <div className="cs-head rb-side !mb-0">
            <div className="rb-copy">
              <p className="pf-meta">Worked example: Home Field <span>September 14 to October 11, 2026</span></p>
              <h2 id="home-field-example-title" className="cs-h2"><span className="block">One campaign.</span><span className="block">A connected body of work.</span></h2>
              <p className="rb-line">One brief sets the claim, the dates and the offer.</p>
              <ul className="rb-chips">{homeField.map((chip) => <li key={chip}>{chip}</li>)}</ul>
              <p className="m-0"><CaseLink to="/work/home-field">Explore the Home Field creative</CaseLink></p>
            </div>
            <figure className="cs-figure" data-reveal>
              <div className="cs-frame">
                <Img src="home-field-shot.jpg" alt="Home Field campaign image made with AI: a player in a cap lines up a shot in a wood-panelled game room" sizes="(min-width: 860px) 55vw, 100vw" />
              </div>
              <figcaption className="cs-cap"><span>Home Field, made with AI in Higgsfield.</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="cs-section rb-band rb-band--sage" aria-labelledby="channel-title">
          <div className="cs-head">
            <h2 id="channel-title" className="cs-h2">Make every handoff visible.</h2>
            <p>Every channel row shows copy, assets, owner, status and date.</p>
          </div>
          <div className="er-handoffs">
            <div className="er-handoff" data-reveal>
              <Link to="/work/content-factory" data-tile="/work/content-factory" className="er-tile" aria-label="Content Factory">
                <Img src="content-factory-table-is-set.png" alt="A C.L. Bailey Content Factory post, The table is set: a candlelit dinner on a hardwood dining top" sizes="(min-width: 1100px) 22vw, (min-width: 560px) 40vw, 100vw" />
                <span className="er-tile-tag">A Content Factory post</span>
              </Link>
              <div>
                <h3 className="cs-h3">Engine Room coordinates. Content Factory publishes.</h3>
                <p className="mb-0 mt-5 max-w-[56ch] text-[18px] leading-[1.55]">I designed and directed Content Factory; the Billiard Factory team built it.</p>
                <p className="mb-0 mt-4"><CaseLink to="/work/content-factory">Explore Content Factory</CaseLink></p>
              </div>
            </div>
            <div className="er-handoff" data-reveal>
              <Link to="/work/landing-pages" data-tile="/work/landing-pages" className="er-tile" aria-label="Landing pages">
                <Img src="hf-foosball.jpg" alt="AI-made Home Field image: two friends play foosball on a sunny deck" sizes="(min-width: 1100px) 22vw, (min-width: 560px) 40vw, 100vw" />
                <span className="er-tile-tag">On the Home Field page</span>
              </Link>
              <div>
                <h3 className="cs-h3">The page carries the next conversation.</h3>
                <p className="mb-0 mt-5 max-w-[56ch] text-[18px] leading-[1.55]">Home Field’s lead form feeds the sales CRM.</p>
                <p className="mb-0 mt-4"><CaseLink to="/work/landing-pages">Explore the customer handoff</CaseLink></p>
              </div>
            </div>
          </div>
        </section>

        <section id="ai-campaign-film" className="cs-section rb-band rb-band--oxblood scroll-mt-8" aria-labelledby="factory-event-title">
          <div className="cs-head">
            <div className="flex flex-col gap-3">
              <p className="pf-meta">C.L. Bailey Factory Event <span>Prepared for October 16 to 31, 2026</span></p>
              <h2 id="factory-event-title" className="cs-h2">A new campaign uses the same structure.</h2>
            </div>
            <p><CaseLink to="/work/c-l-bailey-factory-event">See the Factory Event campaign</CaseLink></p>
          </div>
          <StudioFilmCard to="/work/c-l-bailey-factory-event" image="engine-room-street-dog.jpg" alt="A terrier on an orange leash trots past a C.L. Bailey Factory Event billboard, a frame from the film made with AI" title="The Factory Event film, made with AI." kicker="The film · 1:05" cta="Watch it on the Factory Event page" />
        </section>

        <details className="mb-12 mt-12 border-y border-current md:mb-16 md:mt-16">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <dl className="m-0 grid gap-x-16 pb-8 md:grid-cols-2">
            {details.map((item) => <div key={item.label} className="border-t border-current py-4">
              <dt className="lbl text-[13px]">{item.label}</dt>
              <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
            </div>)}
          </dl>
        </details>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
