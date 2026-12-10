import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../../components/CaseNext';
import { CaseProblem } from '../../components/CaseProblem';
import { HouseBar } from '../../components/HouseBar';
import { Img } from '../../components/Img';
import { LabelRow } from '../../components/LabelRow';
import { usePageMeta } from '../../hooks/usePageMeta';
import { Header } from '../../components/Header';

const Cap = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`wdth-62 text-[13px] font-semibold uppercase leading-[1.35] tracking-[0.1em] ${className}`}>{children}</span>
);

const Fact = ({ label, children, last = false }: { label: string; children: ReactNode; last?: boolean }) => (
  <div className={`flex justify-between gap-4 border-t-rule border-current py-3 ${last ? 'border-b-rule' : ''}`}>
    <span>{label}</span>
    <span className="text-right">{children}</span>
  </div>
);

const Step = ({ n, name, pull, body, src, alt, pos = 'object-top' }: { n: string; name: string; pull: string; body: string; src: string; alt: string; pos?: string }) => (
  <li className="grid items-center gap-x-10 gap-y-4 border-t-rule border-ink py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-x-12">
    <div className="flex items-baseline gap-4 md:col-span-2 lg:col-span-1 lg:flex-col lg:gap-2">
      <span className="name text-[48px] leading-[0.85] tracking-[-0.03em] text-vermilion">{n}</span>
      <h3 className="name text-[24px] leading-none tracking-[-0.02em]">{name}</h3>
    </div>
    <div className="flex flex-col gap-3">
      <p className="name text-[clamp(26px,2.4vw,34px)] leading-[1.02] tracking-[-0.025em] [text-wrap:balance]">{pull}</p>
      <p className="text-[17px] leading-[1.5]">{body}</p>
    </div>
    <Img src={src} alt={alt} sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw" className={`block aspect-[16/10] w-full bg-ink object-cover ${pos}`} />
  </li>
);

const strips = [
  { path: '/new-arrivals', status: 'Live · Aug 2026', src: 'strip-new-arrivals.jpg', alt: 'The top of the New Arrivals page' },
  { path: '/designers', status: 'Live · Aug 2026', src: 'strip-designers.jpg', alt: 'The top of the Designer Program page' },
  { path: '/custom', status: 'Live · Sep 2026 · Phone size', src: 'custom-built-phone.png', alt: 'The Custom Built page at phone size: Custom isn’t only pool tables, and the four categories' },
];

/** One Home Field lead, from the campaign to Data Studio. Every line comes from this project's own record. */
const leadPath: { name: string; line: string; carries: string[]; hinge?: boolean; to?: string }[] = [
  { name: 'Campaign', line: 'Home Field, September 14 to October 11. The page, the posts and the film share one look.', carries: ['Campaign tags'] },
  { name: 'Landing page', line: 'billiardfactory.com/home-field. Eight blocks, each with a job, ending at the form.', carries: ['The offer'] },
  { name: 'The form', line: 'A $150 ball set for a name, phone and email.', carries: ['Name', 'Phone', 'Email'] },
  { name: 'GoHighLevel CRM', line: 'The lead arrives with its campaign tags and contact details: a follow-up record sales can use.', carries: ['Tags', 'Contact'], hinge: true },
  { name: 'Sales follow-up', line: 'The connected sales team picks it up and follows up.', carries: ['Assigned rep'] },
  { name: 'Data Studio', line: 'Sources, reps, first human replies and recorded outcomes, in one view.', carries: ['Outcome'], to: '/data-studio' },
];

const steps = [
  { n: '01', name: 'The idea', pull: 'Every fall, one house becomes the one.', body: 'This year, everyone comes to you.', src: 'hf-hero.jpg', alt: 'The Home Field hero: HOME FIELD, This year, everyone comes to you' },
  { n: '02', name: 'The copy', pull: 'Shoot pool, not people.', body: 'The more the room needs, the more comes off. Every headline written to the brief’s guardrails.', src: 'hf-film.jpg', pos: 'object-left', alt: 'The film block: Shoot Pool, Not People, beside the campaign film' },
  { n: '03', name: 'The images', pull: 'Rooms, stills and the film, made with AI.', body: 'The same images carry the page, the posts and the film.', src: 'hf-foosball.jpg', pos: 'object-[50%_62%]', alt: 'AI-made Home Field image: two friends playing foosball on a sunlit deck' },
  { n: '04', name: 'The layout', pull: 'Eight blocks. Each one has a job.', body: 'Claim, film, offer, rooms, trust, then the form.', src: 'hf-ladder.jpg', alt: 'The ladder block: the more the room needs, the more comes off' },
  { n: '05', name: 'The build', pull: 'Hand-built HTML, at the store’s own address.', body: 'Each page wears the store’s own header and footer.', src: 'hf-climb.jpg', alt: 'The arithmetic block: the room climbs the ladder by itself' },
];

const details = [
  { label: 'Stack', text: 'HTML · Netlify · Cloudflare Worker.' },
  { label: 'Built with', text: 'Claude Code · Higgsfield. Images served through ImageKit.' },
  { label: 'The sales path', text: 'Billiard Factory’s sales team was connected to the GoHighLevel CRM before the campaign pages and the broader marketing system were built. Each page gets a next action suited to its purpose: shop an offer, find a showroom, ask an expert or submit a lead form. Where GoHighLevel captures the inquiry, campaign tags and contact details give the sales team a usable follow-up record. Data Studio brings the available inquiry sources, assigned reps, first-human-response times and recorded outcomes into view, so the team can see where follow-up needs attention.' },
  { label: 'Forms', text: 'Home Field, Sitewide Sale and Labor Day share one GoHighLevel capture form. Custom Built uses a separate Ask an Expert form. The Home Field breakdown follows that campaign’s own route.' },
  { label: '01 · The idea', text: 'The savings were already standing. The brief gave them a claim: September is the last month anyone has the bandwidth to change the house before everybody shows up to use it. Home Field. This year, everyone comes to you.' },
  { label: '02 · The copy', text: 'Written to the brief’s guardrails: brands credited by name, no end date on the savings, no league or team names anywhere, and $1,000 always with the comma. Headlines as they run: Shoot pool, not people. The more the room needs, the more comes off. From here, it’s every weekend. What it takes to get it in the room.' },
  { label: '03 · The images', text: 'Rooms, stills and the film, made in Higgsfield to the brief’s direction: the room mid-game-night, warm and lived-in, people standing around the table. The same images carry the page, the social posts and the film.' },
  { label: '04 · The layout', text: 'Eight blocks, each with a job: 01 Claim, Home Field. 02 Film, Shoot pool, not people. 03 Ladder, The more the room needs. 04 Breath, From here, it’s every weekend. 05 Arithmetic, The room climbs the ladder by itself. 06 Rooms, Every home field looks different. 07 Trust, What it takes to get it in the room. 08 Capture, We’ll give you a $150 ball set.' },
  { label: '05 · The build', text: 'Each page is static HTML on Netlify, wearing billiardfactory.com’s own header and footer. A Cloudflare Worker (bf-page-proxy) serves it at billiardfactory.com/home-field, and Google Tag Manager brings the store’s chat, call tracking and analytics along. Eight campaign routes; the URL never changes. Built with Claude Code.' },
  { label: '06 · The lead', text: 'A GoHighLevel form offers a $150 ball set in exchange for a name, phone and email. The lead enters the GoHighLevel CRM, where the connected sales team can follow up. The page reads campaign tags and includes a thank-you conversion hook. Labor Day and Sitewide Sale use the same form; Custom Built uses an Ask an Expert form.' },
  { label: 'Page credits', text: '/new-arrivals, /designers, /sitewide-sale, /custom and /home-field: Untold.works originals, adapted by the Billiard Factory team. /labor-day-sale: Untold.works template; build and search copy by the Billiard Factory team. /financing and /cl-bailey-factory-event: by Untold.works.' },
  { label: 'Not pictured', text: '/financing-splash, the in-store financing kiosk, built by the Billiard Factory team. /preferred-customer-event, prepared for October 15.' },
  { label: 'Engine Room', text: 'In Engine Room, a page belongs to the same campaign record as its brief, assets, owners and channel schedule. That helps the team see what each page promises, when it runs and where customer interest goes next.' },
];

export const LandingPages = () => {
  usePageMeta({
    title: 'Billiard Factory Landing Pages & CRM | Untold.works',
    description:
      'Ten Billiard Factory campaign pages in a program that connects creative to sales. The sales team was connected to GoHighLevel first, and the pages were built around what customers needed to do next.',
    path: '/work/landing-pages',
  });

  return (
    <div className="flex min-h-dvh flex-col bg-cream text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-14"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Campaign', to: '/campaign' }, { label: 'Landing pages' }]} /></div>
      <main id="main" className="mx-auto flex w-full max-w-[1440px] flex-col">
        {/* The spread */}
        <section className="grid bg-cream text-ink md:grid-cols-2" aria-label="Landing pages">
          <div className="flex min-w-0 flex-col justify-between gap-7 px-5 py-10 md:px-14">
            <p className="lbl">Billiard Factory · August to October 2026</p>
            <div className="flex flex-col gap-[18px]">
              <CaseProblem />
              <h1 className="name break-words text-[clamp(40px,6vw,84px)] leading-[0.9] tracking-[-0.035em]">Landing pages</h1>
              <p className="voice text-[clamp(24px,2.3vw,30px)] leading-[1.25]">A campaign is only as good as the page it lands on.</p>
              <p className="text-[18px] leading-[1.5]">Untold.works worked on ten Billiard Factory campaign pages, each built around what happens after the click. On Home Field, a $150 ball set brought the lead straight to sales. <a className="text-link" href="#crm">Follow one lead ↓</a></p>
            </div>
            <div className="wdth-62 flex flex-col text-[16px] font-semibold uppercase leading-[1.1] tracking-[0.05em] md:text-[18px]">
              <Fact label="Live">
                <a href="https://billiardfactory.com/home-field" target="_blank" rel="noopener noreferrer" className="-my-3 inline-flex min-h-[44px] items-center py-3 no-underline">
                  See the Home Field page ↗
                </a>
              </Fact>
              <Fact label="With" last>
                The Billiard Factory team
              </Fact>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-4 bg-ink p-5 md:p-10">
            <div className="flex flex-col gap-2">
              <Img
                src="clb-factory-event-page.jpg"
                alt="The C.L. Bailey Factory Event landing page, hero and offer"
                sizes="(min-width: 768px) 45vw, 100vw"
                eager
                className="block aspect-[16/10] w-full object-cover"
              />
              <div className="flex justify-between gap-4 text-cream">
                <Cap>/cl-bailey-factory-event</Cap>
                <Cap>October 2026</Cap>
              </div>
            </div>
          </div>
        </section>

        {/* The hinge: one lead from the campaign to Data Studio */}
        <section id="crm" className="flex flex-col gap-10 bg-ink px-5 py-16 text-cream md:px-16 md:py-24" aria-labelledby="crm-headline">
          <LabelRow left="The hinge" right="One Home Field lead, start to finish" className="border-cream/40" />
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
            <div className="flex flex-col gap-6">
              <h2 id="crm-headline" className="name m-0 text-[clamp(48px,6.6vw,104px)] leading-[0.88] tracking-[-0.045em]">The CRM came <span className="text-vermilion">first.</span></h2>
              <p className="voice m-0 max-w-[620px] text-[clamp(20px,1.9vw,26px)] leading-[1.35]">Sales was on GoHighLevel before the first campaign page went up, so the pages were built around the hand-off. Every lead lands with a person, and every outcome lands in Data Studio.</p>
            </div>
            <figure className="m-0 flex flex-col gap-2">
              <Img src="hf-capture.jpg" alt="The capture block: We’ll give you a $150 ball set, beside the GoHighLevel form" sizes="(min-width: 1024px) 40vw, 100vw" className="block aspect-[16/9] w-full object-cover object-top" />
              <figcaption className="flex justify-between gap-4"><Cap>The form on /home-field</Cap><Cap>$150 ball set</Cap></figcaption>
            </figure>
          </div>
          <ol className="m-0 grid list-none gap-0 p-0 lg:grid-cols-6" aria-label="One Home Field lead, from the campaign to Data Studio">
            {leadPath.map((step, index) => (
              <li
                key={step.name}
                className={`relative flex flex-col gap-3 border-l-[3px] py-6 pl-6 lg:border-l-0 lg:border-t-[3px] ${step.hinge ? 'border-vermilion bg-vermilion pr-5 text-ink lg:-mt-5 lg:mr-5 lg:px-5 lg:pb-6 lg:pt-12' : 'border-cream/40 pr-4 lg:pb-2 lg:pl-0 lg:pr-5 lg:pt-8'}`}
              >
                <span className={`absolute -left-[9px] top-7 h-[15px] w-[15px] rounded-full ${step.hinge ? 'bg-ink lg:left-5 lg:top-[11px]' : 'bg-cream lg:-top-[9px] lg:left-0'}`} aria-hidden="true" />
                {index < leadPath.length - 1 && <span className={`absolute right-3 hidden text-[20px] leading-none lg:block ${step.hinge ? 'top-[7px] text-ink' : '-top-[14px] text-cream/60'}`} aria-hidden="true">→</span>}
                <span className={`lbl text-[12px] ${step.hinge ? '' : 'text-cream/60'}`}>{step.hinge ? '04 · The hinge' : String(index + 1).padStart(2, '0')}</span>
                <strong className="name text-[clamp(26px,2vw,32px)] leading-[0.98] tracking-[-0.025em]">
                  {step.to ? <Link to={step.to} className="no-underline hover:text-vermilion">{step.name} <span aria-hidden="true">→</span></Link> : step.name}
                </strong>
                <span className="text-[15px] leading-[1.45]">{step.line}</span>
                <span className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {step.carries.map((item) => <span key={item} className="wdth-62 border border-current px-2 py-[3px] text-[12px] font-semibold uppercase tracking-[0.08em]">{item}</span>)}
                </span>
              </li>
            ))}
          </ol>
          <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-cream/40 pt-4 text-[17px]">
            <span><span aria-hidden="true">↺ </span>What comes back shapes the next brief.</span>
            <Link to="/data-studio" className="text-link">See Data Studio <span aria-hidden="true">→</span></Link>
          </p>
        </section>

        {/* One page, start to finish */}
        <section className="flex flex-col px-5 py-16 md:px-16 md:py-24" aria-labelledby="how-headline">
          <LabelRow left="One page, start to finish" right="Home Field · September 14 to October 11, 2026" />
          <h2 id="how-headline" className="name max-w-[900px] pb-10 pt-7 text-[clamp(36px,4.2vw,56px)] leading-[0.95] tracking-[-0.03em]">From the idea to the form, in five steps.</h2>
          <ol className="m-0 list-none border-b-rule border-ink p-0">
            {steps.map((step) => <Step key={step.n} {...step} />)}
          </ol>
        </section>

        {/* The pages */}
        <section className="flex flex-col gap-8 px-5 pb-16 md:px-16 md:pb-24" aria-labelledby="every-headline">
          <LabelRow left="The pages" right="August and September 2026" />
          <h2 id="every-headline" className="name text-[clamp(32px,3.6vw,48px)] leading-[0.98] tracking-[-0.03em]">Ten pages. Three of them, from the top.</h2>
          <ol className="m-0 grid list-none grid-cols-3 items-start gap-x-3.5 gap-y-7 p-0">
            {strips.map((strip) => (
              <li key={strip.path} className="flex flex-col gap-3">
                <div className="flex min-h-[64px] flex-col gap-1.5">
                  <Cap className="text-[14px] [overflow-wrap:anywhere]">{strip.path}</Cap>
                  <Cap className="mt-auto">{strip.status}</Cap>
                </div>
                <Img src={strip.src} alt={strip.alt} sizes="33vw" className="block aspect-[320/760] h-auto w-full object-cover object-top shadow-[0_0_0_1px_rgba(20,18,16,0.18)]" />
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-ink pt-3.5">
            <Cap className="text-[14px]">By Untold.works, most adapted by the Billiard Factory team</Cap>
            <Cap className="text-[14px]">Every route and credit is in the project details</Cap>
          </div>
        </section>

        {/* Where the pages connect */}
        <section className="grid gap-3 px-5 pb-12 md:grid-cols-2 md:px-16 md:pb-16" aria-label="Where the pages connect">
          <Link to="/data-studio" className="group flex flex-col gap-3 bg-ink p-6 text-cream no-underline md:p-8">
            <span className="lbl">Where the leads are read</span>
            <span className="name text-[clamp(30px,3vw,42px)] leading-[0.98] tracking-[-0.03em]">Data Studio <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
            <span className="text-[17px] leading-[1.45]">See what the pages brought in, and where follow-up needs attention.</span>
          </Link>
          <Link to="/work/engine-room" className="group flex flex-col gap-3 border-rule border-ink p-6 no-underline md:p-8">
            <span className="lbl">Where each page is planned</span>
            <span className="name text-[clamp(30px,3vw,42px)] leading-[0.98] tracking-[-0.03em]">Engine Room <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
            <span className="text-[17px] leading-[1.45]">Each page sits with its brief, assets, owners and channel schedule.</span>
          </Link>
        </section>

        <div className="px-5 md:px-16">
          <details className="mb-12 border-y border-current md:mb-16">
            <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
            <dl className="m-0 grid gap-x-16 pb-8 md:grid-cols-2">
              {details.map((item) => (
                <div key={item.label} className="border-t border-current py-4">
                  <dt className="lbl text-[13px]">{item.label}</dt>
                  <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
        <div className="pf-site px-5 md:px-16"><CaseNext /></div>
      </main>
      <HouseBar wide back={{ label: '← Billiard Factory', to: '/work/billiard-factory-and-c-l-bailey' }} />
    </div>
  );
};
