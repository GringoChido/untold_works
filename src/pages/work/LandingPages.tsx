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

const Node = ({ children, small, plain = false }: { children: ReactNode; small: string; plain?: boolean }) => (
  <div className={`node min-w-0 gap-1 border-cream px-2.5 py-3 text-[14px] leading-[1.15] [overflow-wrap:anywhere] xl:px-1.5 ${plain ? 'normal-case tracking-normal' : ''}`}>
    {children}
    <span className="text-[13px] font-normal normal-case tracking-[0.02em]">{small}</span>
  </div>
);

const Arrow = ({ children }: { children: string }) => (
  <span aria-hidden="true" className="flex rotate-90 items-center justify-center text-[18px] font-semibold xl:rotate-0">
    {children}
  </span>
);

const strips = [
  { n: '01', path: '/new-arrivals', credit: 'Untold.works original · adapted by the Billiard Factory team', status: 'Live · Aug 2026', src: 'strip-new-arrivals.jpg', alt: 'The New Arrivals page, full length' },
  { n: '02', path: '/designers', credit: 'Untold.works original · adapted by the Billiard Factory team', status: 'Live · Aug 2026', src: 'strip-designers.jpg', alt: 'The Designer Program page, full length' },
  { n: '03', path: '/sitewide-sale', credit: 'Untold.works original · adapted by the Billiard Factory team', status: 'Live · Aug 2026', src: 'strip-sitewide-sale.jpg', alt: 'The Sitewide Sale page, full length' },
  { n: '04', path: '/labor-day-sale', credit: 'Untold.works template · build and search copy by the Billiard Factory team', status: 'Live · Aug 2026', src: 'strip-labor-day-sale.jpg', alt: 'The Labor Day Sale page, full length' },
  { n: '05', path: '/custom', credit: 'Untold.works original · adapted by the Billiard Factory team', status: 'Live · Sep 2026', src: 'strip-custom.jpg', alt: 'The Custom Built page, full length' },
  { n: '06', path: '/home-field', credit: 'Untold.works original · adapted by the Billiard Factory team', status: 'Live · Sep 2026', src: 'strip-home-field.jpg', alt: 'The Home Field page, full length' },
  { n: '07', path: '/financing', credit: 'By Untold.works', status: 'Live · Sep 2026', src: 'strip-financing.jpg', alt: 'The financing page, full length' },
  { n: '08', path: '/cl-bailey-factory-event', credit: 'By Untold.works', status: 'October 2026', src: 'strip-cl-bailey-factory-event.jpg', alt: 'The C.L. Bailey Factory Event page, full length' },
];

const blocks = [
  ['01', 'Claim', 'Home Field'],
  ['02', 'Film', 'Shoot pool, not people'],
  ['03', 'Ladder', 'The more the room needs'],
  ['04', 'Breath', 'From here, it’s every weekend'],
  ['05', 'Arithmetic', 'The room climbs the ladder by itself'],
  ['06', 'Rooms', 'Every home field looks different'],
  ['07', 'Trust', 'What it takes to get it in the room'],
  ['08', 'Capture', 'We’ll give you a $150 ball set'],
];

const funnel = [
  { name: 'Campaign', job: 'Give someone a reason to arrive.' },
  { name: 'Landing page', job: 'Make the offer and next step clear.' },
  { name: 'Lead capture', job: 'Collect the inquiry.' },
  { name: 'GoHighLevel', job: 'Keep the lead in the sales CRM.' },
  { name: 'Sales follow-up', job: 'Continue the conversation.' },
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
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-14"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Billiard Factory', to: '/work/billiard-factory-and-c-l-bailey' }, { label: 'Landing pages' }]} /></div>
      <main id="main" className="mx-auto flex w-full max-w-[1440px] flex-col">
        {/* The spread */}
        <section className="grid bg-cream text-ink md:grid-cols-2" aria-label="Landing pages">
          <div className="flex min-w-0 flex-col justify-between gap-7 px-5 py-10 md:px-14">
            <p className="lbl">Billiard Factory · August–October 2026</p>
            <div className="flex flex-col gap-[18px]">
              <h1 className="name break-words text-[clamp(40px,6vw,84px)] leading-[0.9] tracking-[-0.035em]">Landing pages</h1>
              <p className="voice text-[26px] leading-[1.3]">Untold.works worked on ten Billiard Factory campaign pages. On Home Field, a shopper could claim a $150 ball-set offer and send their details to a sales rep. <a className="text-link -mt-5 pt-5" href="#how-headline">Follow that handoff ↓</a></p>
            </div>
            <div className="wdth-62 flex flex-col text-[16px] font-semibold uppercase leading-[1.1] tracking-[0.05em] md:text-[18px]">
              <Fact label="Live">
                <a href="https://billiardfactory.com/home-field" target="_blank" rel="noopener noreferrer" className="-my-3 inline-flex min-h-[44px] items-center py-3 no-underline">
                  See the Home Field page ↗
                </a>
              </Fact>
              <Fact label="Stack">HTML · Netlify · Cloudflare Worker</Fact>
              <Fact label="Built with">Claude Code · Higgsfield</Fact>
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
          <div className="grid gap-x-16 gap-y-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <h2 id="funnel-headline" className="name m-0 max-w-[530px] text-[clamp(38px,4.4vw,64px)] leading-[0.98] tracking-[-0.03em]">The CRM came first.</h2>
            <div className="flex max-w-[730px] flex-col gap-5">
              <p className="voice m-0 text-[clamp(23px,2.3vw,31px)] leading-[1.32]">
                Billiard Factory’s sales team was connected to the GoHighLevel CRM before the campaign pages and the broader marketing system were built.
              </p>
              <p className="m-0 text-[18px] leading-[1.55]">
                Each page gets a next action suited to its purpose: shop an offer, find a showroom, ask an expert or submit a lead form. Where GoHighLevel captures the inquiry, campaign tags and contact details give the sales team a usable follow-up record. Data Studio brings the available inquiry sources, assigned reps, first-human-response times and recorded outcomes into view, so the team can see where follow-up needs attention.
              </p>
            </div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="A campaign lead's path to sales follow-up">
            {funnel.map((stage, index) => (
              <li key={stage.name} className="flex min-h-[160px] flex-col gap-4 border-t border-ink bg-ink/5 px-4 py-4">
                <span className="lbl text-[13px]">{`${String(index + 1).padStart(2, '0')} / 05`}</span>
                <strong className="name text-[27px] leading-[1.05] tracking-[-0.02em]">{stage.name}</strong>
                <span className="mt-auto text-[15px] leading-[1.35]">{stage.job}</span>
              </li>
            ))}
          </ol>
          <p className="m-0 max-w-[900px] text-[16px] leading-[1.5]">
            Home Field, Sitewide Sale and Labor Day share one GoHighLevel capture form. Custom Built uses a separate Ask an Expert form. The Home Field breakdown below follows that campaign’s own route.
          </p>
        </section>

        {/* How a page gets made */}
        <section className="flex flex-col px-5 py-16 md:px-16 md:py-24" aria-labelledby="how-headline">
          <LabelRow left="How a page gets made" right="Worked example · /home-field" />
          <div className="flex max-w-[980px] flex-col gap-4 pb-12 pt-7">
            <h2 id="how-headline" className="name text-[clamp(36px,4.2vw,56px)] leading-[0.95] tracking-[-0.03em]">
              From the idea to the handoff, in six steps.
            </h2>
            <p className="voice text-[24px] leading-[1.35]">
              Home Field, September 14–October 11, 2026.
            </p>
          </div>

          <Step
            n="01"
            name="The idea"
            aside={<Shot src="hf-hero.jpg" alt="The Home Field hero: HOME FIELD, This year, everyone comes to you" ratio="aspect-[16/10]" sizes="(min-width: 768px) 40vw, 100vw" />}
          >
            <Pull>Every fall, one house becomes the one.</Pull>
            <Body>
              The savings were already standing. The brief gave them a claim: September is the last month anyone has the bandwidth to change
              the house before everybody shows up to use it. Home Field. This year, everyone comes to you.
            </Body>
          </Step>

          <Step n="02" name="The copy" aside={<Shot src="hf-film.jpg" alt="The film block: Shoot Pool, Not People, beside the campaign film" sizes="(min-width: 768px) 40vw, 100vw" />}>
            <div className="name flex flex-col gap-2.5 text-[24px] leading-[1.08] tracking-[-0.015em]">
              <span>Shoot pool, not people.</span>
              <span>The more the room needs, the more comes off.</span>
              <span>From here, it’s every weekend.</span>
              <span>What it takes to get it in the room.</span>
            </div>
            <Body>
              Written to the brief’s guardrails: brands credited by name, no end date on the savings, no league or team names anywhere, and
              $1,000 always with the comma.
            </Body>
            <Cap>Headlines as they run on the page</Cap>
          </Step>

          <Step
            n="03"
            name="The images"
            aside={
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <Shot src="hf-shuffleboard.jpg" alt="AI-made Home Field image: two friends playing shuffleboard in a loft" ratio="aspect-[4/5]" sizes="20vw" />
                  <Shot src="hf-foosball.jpg" alt="AI-made Home Field image: two people playing foosball on a deck at golden hour" ratio="aspect-[4/5]" sizes="20vw" />
                </div>
                <Shot src="hf-filmstill.jpg" alt="A still from the AI-made Home Field film: a player lining up a shot" ratio="aspect-video" sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
            }
          >
            <Pull>Rooms, stills and the film, made in Higgsfield.</Pull>
            <Body>
              Made to the brief’s direction: the room mid-game-night, warm and lived-in, people standing around the table. The same images
              carry the page, the social posts and the film.
            </Body>
            <Cap>Higgsfield · served through ImageKit</Cap>
          </Step>

          <Step
            n="04"
            name="The layout"
            aside={
              <div className="flex flex-col gap-3">
                <Shot src="hf-ladder.jpg" alt="The ladder block: the more the room needs, the more comes off" sizes="(min-width: 768px) 40vw, 100vw" />
                <Shot src="hf-climb.jpg" alt="The arithmetic block: the room climbs the ladder by itself" sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
            }
          >
            <Pull>Eight blocks. Each one has a job.</Pull>
            <div className="wdth-62 grid grid-cols-[34px_120px_minmax(0,1fr)] text-[15px] font-semibold uppercase leading-[1.15] tracking-[0.05em]">
              {blocks.map(([n, name, line], i) => {
                const cell = `border-t-rule border-ink py-[9px] ${i === blocks.length - 1 ? 'border-b-rule' : ''}`;
                return (
                  <div key={n} className="contents">
                    <span className={cell}>{n}</span>
                    <span className={cell}>{name}</span>
                    <span className={cell}>{line}</span>
                  </div>
                );
              })}
            </div>
          </Step>

          <Step
            n="05"
            name="The build"
            aside={
              <div className="flex flex-col gap-3.5 bg-ink px-7 py-8 text-cream">
                <div className="grid grid-cols-1 gap-2 xl:grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)_28px_minmax(0,1fr)] xl:gap-0">
                  <Node small="/home-field" plain>billiardfactory<wbr />.com</Node>
                  <Arrow>→</Arrow>
                  <Node small="bf-page-proxy">Cloudflare Worker</Node>
                  <Arrow>→</Arrow>
                  <Node small="the page itself">Netlify</Node>
                </div>
                <div className="mt-4 grid gap-3 border-t border-cream/35 pt-4 sm:grid-cols-2">
                  <Node small="header and footer">Store chrome</Node>
                  <Node small="chat, calls, analytics">Tag Manager</Node>
                </div>
                <div className="mt-1.5 flex justify-between gap-4 border-t border-cream/35 pt-3">
                  <Cap>Eight campaign routes</Cap>
                  <Cap>The URL never changes</Cap>
                </div>
              </div>
            }
          >
            <Pull>Hand-built HTML, at the store’s own address.</Pull>
            <Body>
              Each page is static HTML on Netlify, wearing billiardfactory.com’s own header and footer. A Cloudflare Worker serves it at
              billiardfactory.com/home-field, and Google Tag Manager brings the store’s chat, call tracking and analytics along.
            </Body>
            <Cap>Built with Claude Code</Cap>
          </Step>

          <Step
            n="06"
            name="The lead"
            aside={<Shot src="hf-capture.jpg" alt="The capture block: We’ll give you a $150 ball set, beside the GoHighLevel form" sizes="(min-width: 768px) 40vw, 100vw" />}
          >
            <Pull>The lead has to reach a person.</Pull>
            <Body>
              A GoHighLevel form offers a $150 ball set in exchange for a name, phone and email. The lead enters the CRM, where the connected sales team can follow up. The page reads campaign tags and includes a thank-you conversion hook.
            </Body>
            <div className="rows text-[15px]">
              <div>
                <span>Form</span>
                <span>GoHighLevel</span>
              </div>
              <div>
                <span>After capture</span>
                <span>GoHighLevel CRM · sales follow-up</span>
              </div>
              <div>
                <span>Page tracking</span>
                <span>Campaign-tag reader · thank-you hook</span>
              </div>
              <div>
                <span>Same form</span>
                <span>Labor Day · Sitewide Sale</span>
              </div>
              <div>
                <span>Custom Built</span>
                <span>Ask an Expert form</span>
              </div>
            </div>
          </Step>
        </section>

        {/* Every page */}
        <section className="flex flex-col gap-8 px-5 py-16 md:px-16 md:py-24" aria-labelledby="every-headline">
          <LabelRow left={<span id="every-headline">Campaign pages</span>} right="August–October 2026" />
          <ol className="grid grid-cols-2 items-start gap-x-3.5 gap-y-7 sm:grid-cols-4 lg:grid-cols-8">
            {strips.map((strip) => (
              <li key={strip.path} className="flex flex-col gap-3">
                <div className="flex min-h-[150px] flex-col gap-1.5">
                  <Cap>{strip.n}</Cap>
                  <Cap className="text-[14px]">{strip.path}</Cap>
                  <span className="voice text-[15px] leading-[1.3]">{strip.credit}</span>
                  <Cap className="mt-auto">{strip.status}</Cap>
                </div>
                <Img src={strip.src} alt={strip.alt} sizes="(min-width: 1024px) 12vw, (min-width: 640px) 25vw, 50vw" className="block h-auto w-full shadow-[0_0_0_1px_rgba(20,18,16,0.18)]" />
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-ink pt-3.5">
            <Cap className="text-[14px]">
              Not pictured · /financing-splash, the in-store financing kiosk, built by the Billiard Factory team · /preferred-customer-event, prepared for October 15
            </Cap>
            <Cap className="whitespace-nowrap text-[14px]">Full pages, top to bottom</Cap>
          </div>
        </section>
        <section className="flex flex-col gap-5 border-t border-ink px-5 py-12 md:px-16" aria-labelledby="engine-link-title">
          <h2 id="engine-link-title" className="name m-0 text-[clamp(30px,4vw,48px)] leading-[1.05] tracking-[-0.03em]">Keep the customer destination attached to its campaign.</h2>
          <p className="m-0 max-w-[800px] text-[19px] leading-[1.5]">In Engine Room, a page belongs to the same campaign record as its brief, assets, owners and channel schedule. That helps the team see what each page promises, when it runs and where customer interest goes next.</p>
          <Link to="/work/engine-room" className="text-link -mt-3 min-h-[44px] items-end self-start">Explore Engine Room <span aria-hidden="true">→</span></Link>
        </section>
        <div className="pf-site px-5 md:px-16"><CaseNext /></div>
      </main>
      <HouseBar wide back={{ label: '← Billiard Factory', to: '/work/billiard-factory-and-c-l-bailey' }} />
    </div>
  );
};
