import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../../components/CaseNext';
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

const Shot = ({ src, alt, ratio, sizes }: { src: string; alt: string; ratio?: string; sizes: string }) => (
  <Img src={src} alt={alt} sizes={sizes} className={`block w-full bg-ink ${ratio ? `${ratio} object-cover` : 'h-auto'}`} />
);

const Step = ({ n, name, children, aside }: { n: string; name: string; children: ReactNode; aside: ReactNode }) => (
  <div className="grid items-start gap-x-10 gap-y-5 border-t-rule border-ink py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:grid-cols-[200px_minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-x-12">
    <div className="md:col-span-2 lg:col-span-1">
      <div className="name text-[64px] leading-[0.85] tracking-[-0.03em]">{n}</div>
      <h3 className="name mt-3.5 text-[26px] leading-none tracking-[-0.02em]">{name}</h3>
    </div>
    <div className="flex flex-col gap-[18px]">{children}</div>
    <div>{aside}</div>
  </div>
);

const Pull = ({ children }: { children: ReactNode }) => <p className="name text-[38px] leading-[1.02] tracking-[-0.025em] [text-wrap:balance]">{children}</p>;
const Body = ({ children }: { children: ReactNode }) => <p className="text-[18px] leading-[1.5]">{children}</p>;

const strips = [
  { path: '/new-arrivals', status: 'Live · Aug 2026', src: 'strip-new-arrivals.jpg', alt: 'The New Arrivals page, full length' },
  { path: '/designers', status: 'Live · Aug 2026', src: 'strip-designers.jpg', alt: 'The Designer Program page, full length' },
  { path: '/sitewide-sale', status: 'Live · Aug 2026', src: 'strip-sitewide-sale.jpg', alt: 'The Sitewide Sale page, full length' },
  { path: '/labor-day-sale', status: 'Live · Aug 2026', src: 'strip-labor-day-sale.jpg', alt: 'The Labor Day Sale page, full length' },
  { path: '/custom', status: 'Live · Sep 2026', src: 'strip-custom.jpg', alt: 'The Custom Built page, full length' },
  { path: '/home-field', status: 'Live · Sep 2026', src: 'strip-home-field.jpg', alt: 'The Home Field page, full length' },
  { path: '/financing', status: 'Live · Sep 2026', src: 'strip-financing.jpg', alt: 'The financing page, full length' },
  { path: '/cl-bailey-factory-event', status: 'October 2026', src: 'strip-cl-bailey-factory-event.jpg', alt: 'The C.L. Bailey Factory Event page, full length' },
];

const funnel = [
  { name: 'Campaign', job: 'A reason to arrive.' },
  { name: 'Landing page', job: 'A clear offer and next step.' },
  { name: 'Lead capture', job: 'The inquiry.' },
  { name: 'Sales CRM', job: 'The lead stays with sales.' },
  { name: 'Sales follow-up', job: 'The conversation continues.' },
];

const details = [
  { label: 'Stack', text: 'HTML · Netlify · Cloudflare Worker.' },
  { label: 'Built with', text: 'Claude Code · Higgsfield. Images served through ImageKit.' },
  { label: 'The sales path', text: 'Billiard Factory’s sales team was connected to the GoHighLevel CRM before the campaign pages and the broader marketing system were built. Each page gets a next action suited to its purpose: shop an offer, find a showroom, ask an expert or submit a lead form. Where GoHighLevel captures the inquiry, campaign tags and contact details give the sales team a usable follow-up record. Data Studio brings the available inquiry sources, assigned reps, first-human-response times and recorded outcomes into view, so the team can see where follow-up needs attention.' },
  { label: 'Forms', text: 'Home Field, Sitewide Sale and Labor Day share one GoHighLevel capture form. Custom Built uses a separate Ask an Expert form. The Home Field breakdown follows that campaign’s own route.' },
  { label: '01 · The idea', text: 'The savings were already standing. The brief gave them a claim: September is the last month anyone has the bandwidth to change the house before everybody shows up to use it. Home Field. This year, everyone comes to you.' },
  { label: '02 · The copy', text: 'Written to the brief’s guardrails: brands credited by name, no end date on the savings, no league or team names anywhere, and $1,000 always with the comma.' },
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
            <p className="lbl">Billiard Factory · August–October 2026</p>
            <div className="flex flex-col gap-[18px]">
              <h1 className="name break-words text-[clamp(40px,6vw,84px)] leading-[0.9] tracking-[-0.035em]">Landing pages</h1>
              <p className="voice text-[26px] leading-[1.3]">Untold.works worked on ten Billiard Factory campaign pages. On Home Field, shoppers could claim a $150 ball-set offer and reach a sales rep. <a className="text-link -mt-5 pt-5" href="#how-headline">Follow that handoff ↓</a></p>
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
            <div className="grid grid-cols-3 gap-3.5 text-cream">
              <div className="flex flex-col gap-2">
                <Shot src="labor-day-page.jpg" alt="The Labor Day Sale landing page" ratio="aspect-[16/10]" sizes="15vw" />
                <Cap>/labor-day-sale</Cap>
              </div>
              <div className="flex flex-col gap-2">
                <Shot src="designers-page.jpg" alt="The Designer Program landing page" ratio="aspect-[16/10]" sizes="15vw" />
                <Cap>/designers</Cap>
              </div>
              <div className="flex flex-col gap-2">
                <Shot src="financing-page.jpg" alt="The financing landing page" ratio="aspect-[16/10]" sizes="15vw" />
                <Cap>/financing</Cap>
              </div>
            </div>
          </div>
        </section>

        {/* The sequence that connects the pages to sales */}
        <section className="flex flex-col gap-9 border-b border-ink px-5 py-16 md:px-16 md:py-24" aria-labelledby="funnel-headline">
          <LabelRow left="The sales path" right="CRM first · pages next" />
          <div className="grid gap-x-16 gap-y-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-end">
            <h2 id="funnel-headline" className="name m-0 max-w-[530px] text-[clamp(38px,4.4vw,64px)] leading-[0.98] tracking-[-0.03em]">The CRM came first.</h2>
            <div className="flex max-w-[730px] flex-col gap-5">
              <p className="voice m-0 text-[clamp(23px,2.3vw,31px)] leading-[1.32]">
                The sales team was on the CRM before the first campaign page went up.
              </p>
            </div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="A campaign lead's path to sales follow-up">
            {funnel.map((stage, index) => (
              <li key={stage.name} className="flex flex-col gap-4 border-t sm:min-h-[136px] border-ink bg-ink/5 px-4 py-4">
                <span className="lbl text-[13px]">{`${String(index + 1).padStart(2, '0')} / 05`}</span>
                <strong className="name text-[27px] leading-[1.05] tracking-[-0.02em]">{stage.name}</strong>
                <span className="mt-auto text-[15px] leading-[1.35]">{stage.job}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* How a page gets made */}
        <section className="flex flex-col px-5 py-16 md:px-16 md:py-24" aria-labelledby="how-headline">
          <LabelRow left="How a page gets made" right="Worked example · /home-field" />
          <div className="flex max-w-[980px] flex-col gap-4 pb-12 pt-7">
            <h2 id="how-headline" className="name text-[clamp(36px,4.2vw,56px)] leading-[0.95] tracking-[-0.03em]">
              From the idea to the handoff, in six steps.
            </h2>
            <p className="voice text-[24px] leading-[1.35]">Home Field, September 14–October 11, 2026.</p>
          </div>

          <Step
            n="01"
            name="The idea"
            aside={<Shot src="hf-hero.jpg" alt="The Home Field hero: HOME FIELD, This year, everyone comes to you" ratio="aspect-[16/10]" sizes="(min-width: 768px) 40vw, 100vw" />}
          >
            <Pull>Every fall, one house becomes the one.</Pull>
            <Body>This year, everyone comes to you.</Body>
          </Step>

          <Step n="02" name="The copy" aside={<Shot src="hf-film.jpg" alt="The film block: Shoot Pool, Not People, beside the campaign film" sizes="(min-width: 768px) 40vw, 100vw" />}>
            <div className="name flex flex-col gap-2.5 text-[24px] leading-[1.08] tracking-[-0.015em]">
              <span>Shoot pool, not people.</span>
              <span>The more the room needs, the more comes off.</span>
              <span>From here, it’s every weekend.</span>
              <span>What it takes to get it in the room.</span>
            </div>
            <Cap>Headlines as they run on the page</Cap>
          </Step>

          <Step
            n="03"
            name="The images"
            aside={
              <Shot src="hf-shuffleboard.jpg" alt="AI-made Home Field image: two friends playing shuffleboard in a loft" ratio="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 100vw" />
            }
          >
            <Pull>Rooms, stills and the film, made with AI.</Pull>
            <Body>The same images carry the page, the posts and the film.</Body>
          </Step>

          <Step
            n="04"
            name="The layout"
            aside={<Shot src="hf-ladder.jpg" alt="The ladder block: the more the room needs, the more comes off" sizes="(min-width: 768px) 40vw, 100vw" />}
          >
            <Pull>Eight blocks. Each one has a job.</Pull>
            <Body>Claim, film, offer, rooms, trust, then the form.</Body>
          </Step>

          <Step
            n="05"
            name="The build"
            aside={<Shot src="hf-climb.jpg" alt="The arithmetic block: the room climbs the ladder by itself" sizes="(min-width: 768px) 40vw, 100vw" />}
          >
            <Pull>Hand-built HTML, at the store’s own address.</Pull>
            <Body>Each page wears the store’s own header and footer.</Body>
          </Step>

          <Step
            n="06"
            name="The lead"
            aside={<Shot src="hf-capture.jpg" alt="The capture block: We’ll give you a $150 ball set, beside the GoHighLevel form" sizes="(min-width: 768px) 40vw, 100vw" />}
          >
            <Pull>The lead has to reach a person.</Pull>
            <Body>A $150 ball set for a name, phone and email. The lead goes straight to sales.</Body>
          </Step>
        </section>

        {/* Every page */}
        <section className="flex flex-col gap-8 px-5 py-16 md:px-16 md:py-24" aria-labelledby="every-headline">
          <LabelRow left={<span id="every-headline">Campaign pages</span>} right="August–October 2026" />
          <ol className="grid grid-cols-2 items-start gap-x-3.5 gap-y-7 sm:grid-cols-4 lg:grid-cols-8">
            {strips.map((strip) => (
              <li key={strip.path} className="flex flex-col gap-3">
                <div className="flex min-h-[64px] flex-col gap-1.5">
                  <Cap className="text-[14px] [overflow-wrap:anywhere]">{strip.path}</Cap>
                  <Cap className="mt-auto">{strip.status}</Cap>
                </div>
                <Img src={strip.src} alt={strip.alt} sizes="(min-width: 1024px) 12vw, (min-width: 640px) 25vw, 50vw" className="block h-auto w-full shadow-[0_0_0_1px_rgba(20,18,16,0.18)]" />
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-ink pt-3.5">
            <Cap className="text-[14px]">By Untold.works, most adapted by the Billiard Factory team</Cap>
            <Cap className="text-[14px]">Full pages, top to bottom</Cap>
          </div>
        </section>
        <section className="flex flex-col gap-5 border-t border-ink px-5 py-12 md:px-16" aria-labelledby="engine-link-title">
          <h2 id="engine-link-title" className="name m-0 text-[clamp(30px,4vw,48px)] leading-[1.05] tracking-[-0.03em]">Keep the customer destination attached to its campaign.</h2>
          <p className="m-0 max-w-[800px] text-[19px] leading-[1.5]">In Engine Room, each page sits with its brief.</p>
          <Link to="/work/engine-room" className="text-link -mt-3 min-h-[44px] items-end self-start">Explore Engine Room <span aria-hidden="true">→</span></Link>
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
