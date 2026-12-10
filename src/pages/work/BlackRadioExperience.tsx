import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseFilm, type CaseFilmProps } from '../../components/CaseFilm';
import { CaseNext } from '../../components/CaseNext';
import { CaseProblem } from '../../components/CaseProblem';
import { Header } from '../../components/Header';
import { HouseBar } from '../../components/HouseBar';
import { Img } from '../../components/Img';
import { LabelRow } from '../../components/LabelRow';
import { blackRadioRecap } from '../../data/musicMedia';
import metadata from '../../data/seo.json';
import { usePageMeta } from '../../hooks/usePageMeta';

const SITE = 'https://blackradioexperience.com';

const Cap = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`wdth-62 text-[13px] font-semibold uppercase leading-[1.35] tracking-[0.1em] ${className}`}>{children}</span>
);

const Fact = ({ label, children, last = false }: { label: string; children: ReactNode; last?: boolean }) => (
  <div className={`flex justify-between gap-4 border-t-rule border-current py-3 ${last ? 'border-b-rule' : ''}`}>
    <span>{label}</span>
    <span className="text-right">{children}</span>
  </div>
);

const jobs = [
  { n: '01', name: 'The site', line: 'One address for the whole weekend: passes, the daily schedule, experiences, the wine garden, the map, hotels and FAQs. blackradioexperience.com points straight to it.' },
  { n: '02', name: 'The content', line: 'The lineup, the festival’s story and the recap films that close the 2024 and 2025 editions.' },
  { n: '03', name: 'The socials', line: 'The festival’s Instagram and Facebook, run with the site so every channel tells the same weekend.' },
];

/** Three of the reels made for the festival's socials over the 2025 weekend, from Joshua's Black Radio folder. */
const reels: CaseFilmProps[] = [
  { id: 'bre-reel-friday-hip-hop', src: '/video/bre-reel-friday-hip-hop.mp4', poster: '/images/bre-reel-friday-hip-hop-poster.jpg', width: 720, height: 1280, title: 'Friday, hip-hop night', caption: 'August 29, 2025 · 0:36' },
  { id: 'bre-reel-glasper-set', src: '/video/bre-reel-glasper-set.mp4', poster: '/images/bre-reel-glasper-set-poster.jpg', width: 720, height: 1280, title: 'Saturday, Robert Glasper’s set', caption: 'August 30, 2025 · 0:45' },
  { id: 'bre-reel-saturday-recap', src: '/video/bre-reel-saturday-recap.mp4', poster: '/images/bre-reel-saturday-recap-poster.jpg', width: 720, height: 1280, title: 'Saturday, the recap', caption: 'August 31, 2025 · 0:50' },
];

const details = [
  { label: 'Festival', text: 'Blue Note Jazz Festival, Napa Valley. In 2024 the Napa festival became the Black Radio Experience.' },
  { label: 'Artist in residence', text: 'Robert Glasper.' },
  { label: 'Where and when', text: 'The Meritage Resort and Spa, Napa. Three days over Labor Day weekend.' },
  { label: 'My role', text: 'I built and managed the festival’s digital: the site, the content and the socials. I was also Content Director across four years of Blue Note’s Napa festival, including the year it took the Black Radio Experience name.' },
  { label: 'Socials', text: 'Instagram and Facebook, @bluenotejazzfestival, linked from the festival site.' },
  { label: 'Reels', text: 'Three of the reels made for the festival’s socials over the 2025 weekend, August 29 to 31, shown at 720 by 1280 with their sound. No filming credit is claimed.' },
  { label: 'Recap films', text: 'The recap shows the scale and setting of the weekend. My role was Content Director; no filming or editing credit is claimed.' },
  { label: 'Benefiting', text: 'Aldea Children and Family Services, through a portion of the proceeds.' },
  { label: 'Pictures', text: 'The stage at night is a supplied photograph, upscaled with AI. The desktop and phone views are captures of the live page in December 2026, with the floating accessibility button hidden.' },
  { label: 'Not claimed', text: 'Ticket sales, audience size or growth.' },
];

export const BlackRadioExperience = () => {
  usePageMeta({ ...metadata['/work/black-radio-experience'], path: '/work/black-radio-experience' });

  return (
    <div className="flex min-h-dvh flex-col bg-cream text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-14"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Campaign', to: '/campaign' }, { label: 'Black Radio Experience' }]} /></div>
      <main id="main" className="mx-auto flex w-full max-w-[1440px] flex-col">
        {/* The spread */}
        <section className="grid bg-cream text-ink md:grid-cols-2" aria-label="Black Radio Experience">
          <div className="flex min-w-0 flex-col justify-between gap-7 px-5 py-10 md:px-14">
            <p className="lbl">Blue Note Jazz Festival · Napa Valley</p>
            <div className="flex flex-col gap-[18px]">
              <CaseProblem />
              <h1 className="name break-words text-[clamp(40px,6vw,84px)] leading-[0.9] tracking-[-0.035em]">Black Radio Experience</h1>
              <p className="voice text-[clamp(24px,2.3vw,30px)] leading-[1.25]">Three days of music in Napa, and the site, content and socials that bring people there.</p>
              <p className="text-[18px] leading-[1.5]">Robert Glasper’s Labor Day weekend at the Meritage Resort and Spa: jazz, hip-hop, R&amp;B, soul, spoken word and DJ sets, with food and wine around the stages. I built and managed the festival’s digital.</p>
            </div>
            <div className="wdth-62 flex flex-col text-[16px] font-semibold uppercase leading-[1.1] tracking-[0.05em] md:text-[18px]">
              <Fact label="Role">Site, content, socials</Fact>
              <Fact label="Four years as">Content Director</Fact>
              <Fact label="Live" last>
                <a href={SITE} target="_blank" rel="noopener noreferrer" className="-my-3 inline-flex min-h-[44px] items-center py-3 no-underline">See the festival site ↗</a>
              </Fact>
            </div>
          </div>
          <figure className="m-0 flex flex-col justify-center gap-2 bg-ink p-5 md:p-10">
            <Img
              src="black-radio-experience-stage-clean.png"
              alt="The Black Radio Experience stage at night, the festival’s name lit above the performers and a full lawn of people in front"
              sizes="(min-width: 768px) 45vw, 100vw"
              eager
              className="block aspect-[16/10] w-full object-cover"
            />
            <figcaption className="flex justify-between gap-4 text-cream"><Cap>Napa Valley, at night</Cap><Cap>Supplied photograph</Cap></figcaption>
          </figure>
        </section>

        {/* Three jobs */}
        <section className="flex flex-col gap-10 bg-ink px-5 py-16 text-cream md:px-16 md:py-20" aria-labelledby="jobs-headline">
          <LabelRow left="Three jobs, one festival" right="Before, during and after the weekend" className="border-cream/40" />
          <h2 id="jobs-headline" className="name max-w-[1000px] text-[clamp(40px,5.4vw,84px)] leading-[0.9] tracking-[-0.04em] [text-wrap:balance]">The festival, <span className="text-vermilion">everywhere people find it.</span></h2>
          <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-3 md:gap-6">
            {jobs.map((job) => (
              <li key={job.n} className="flex flex-col gap-3 border-t-[3px] border-vermilion pt-5">
                <span className="name text-[56px] leading-[0.85] tracking-[-0.03em] text-vermilion">{job.n}</span>
                <h3 className="name text-[clamp(28px,2.4vw,36px)] leading-none tracking-[-0.025em]">{job.name}</h3>
                <p className="text-[17px] leading-[1.5]">{job.line}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* The site */}
        <section className="flex flex-col gap-8 px-5 py-16 md:px-16 md:py-24" aria-labelledby="site-headline">
          <LabelRow left="01 · The site" right="As it reads between editions" />
          <div className="grid gap-x-16 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <h2 id="site-headline" className="name text-[clamp(36px,4.2vw,60px)] leading-[0.95] tracking-[-0.03em]">The lineup does the selling.</h2>
            <p className="max-w-[560px] text-[18px] leading-[1.5]">Robert Glasper sits at the top as artist in residence, then three nights of names, each one a reason to buy a pass. The same page works as the weekend’s guide on a phone.</p>
          </div>
          <div className="grid grid-cols-[minmax(0,1.74fr)_minmax(0,1fr)] items-start gap-3.5 md:gap-6">
            <figure className="m-0 flex flex-col gap-2">
              <Img src="bre-site-desktop.jpg" alt="The Black Radio Experience page at desktop size: a vineyard hero thanking everyone for attending, then the lineup with Robert Glasper as artist in residence" sizes="(min-width: 768px) 58vw, 62vw" className="block aspect-[1440/1836] h-auto w-full object-cover object-top shadow-[0_0_0_1px_rgba(20,18,16,0.18)]" />
              <figcaption><Cap>Desktop</Cap></figcaption>
            </figure>
            <figure className="m-0 flex flex-col gap-2">
              <Img src="bre-site-phone.jpg" alt="The same page at phone size, from the hero through the full lineup" sizes="(min-width: 768px) 34vw, 36vw" className="block aspect-[390/870] h-auto w-full object-cover object-top shadow-[0_0_0_1px_rgba(20,18,16,0.18)]" />
              <figcaption><Cap>Phone</Cap></figcaption>
            </figure>
          </div>
        </section>

        {/* The content */}
        <section className="flex flex-col gap-8 border-t border-ink px-5 py-16 md:px-16 md:py-24" aria-labelledby="content-headline">
          <LabelRow left="02 · The content" right="The recap film" />
          <div className="grid gap-x-16 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <h2 id="content-headline" className="name text-[clamp(36px,4.2vw,60px)] leading-[0.95] tracking-[-0.03em]">One weekend, carried into the next year.</h2>
            <p className="max-w-[560px] text-[18px] leading-[1.5]">A recap closes each edition with the performances, the conversations and the people who came.</p>
          </div>
          <CaseFilm {...blackRadioRecap} />
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <a className="text-link" href="https://www.youtube.com/watch?v=P9wOi_TjPWs&t=7s" target="_blank" rel="noopener noreferrer">Watch the 2024 recap ↗</a>
            <a className="text-link" href="https://www.youtube.com/watch?v=000xjrlHSnQ" target="_blank" rel="noopener noreferrer">Watch the 2025 recap ↗</a>
            <a className="text-link" href="https://www.instagram.com/bluenotejazzfestival/" target="_blank" rel="noopener noreferrer">See the socials ↗</a>
          </div>
        </section>

        {/* The socials */}
        <section className="flex flex-col gap-8 border-t border-ink px-5 py-16 md:px-16 md:py-24" aria-labelledby="socials-headline">
          <LabelRow left="03 · The socials" right="Three reels from the 2025 weekend" />
          <div className="grid gap-x-16 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <h2 id="socials-headline" className="name text-[clamp(36px,4.2vw,60px)] leading-[0.95] tracking-[-0.03em] [text-wrap:balance]">Friday night’s reel was ready on Friday night.</h2>
            <p className="max-w-[560px] text-[18px] leading-[1.5]">Three of the reels made for the festival’s Instagram and Facebook over the 2025 weekend. Friday’s and Saturday’s were finished the same night as the sets they show. No filming credit is claimed.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {reels.map((reel) => <CaseFilm key={reel.id} {...reel} />)}
          </div>
        </section>

        {/* Where it connects */}
        <section className="px-5 pb-12 md:px-16 md:pb-16" aria-label="The longer collaboration">
          <Link to="/work/robert-glasper-blue-note" className="group flex flex-col gap-3 bg-ink p-6 text-cream no-underline md:flex-row md:items-end md:justify-between md:gap-10 md:p-10">
            <span className="flex flex-col gap-3">
              <span className="lbl">Part of a longer run</span>
              <span className="name text-[clamp(30px,3.4vw,48px)] leading-[0.98] tracking-[-0.03em]">Robert Glasper &amp; Blue Note <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
            </span>
            <span className="max-w-[520px] text-[17px] leading-[1.45]">Four records, release films I directed, shot and edited, Robtober, and content for the Blue Note Los Angeles opening.</span>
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
      <HouseBar wide back={{ label: '← Campaign', to: '/campaign' }} />
    </div>
  );
};
