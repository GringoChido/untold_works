import type { ReactNode } from 'react';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';
import './LalahHathaway.css';

const srcSet = (name: string, widths: number[]) => widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ');

const paths = [
  { n: '01', object: 'The figurine', to: 'Contact us' },
  { n: '02', object: 'The sculpture', to: 'Socials & sign up' },
  { n: '03', object: 'The books', to: 'Bio' },
  { n: '04', object: 'The records', to: 'Music' },
  { n: '05', object: 'The neon light', to: 'Music videos' },
  { n: '06', object: 'The speaker', to: 'Tour' },
  { n: '07', object: 'The turntable', to: 'Merch' },
];

const opened = [
  { name: 'lalah-mic-object-tour', object: 'The speaker', text: 'opens Tour.', alt: 'The Tour page: a dark green panel listing an upcoming show with a Tickets button, over a softened photograph' },
  { name: 'lalah-mic-object-bio', object: 'The books', text: 'open Bio.', alt: 'The Bio page: Lalah Hathaway smiling on a bus seat beside the opening of her biography' },
  { name: 'lalah-mic-object-videos', object: 'The neon light', text: 'opens Music videos.', alt: 'The Music videos page: two film cards about Made In Chicago on a warm brown page' },
];

const orderFlow = [
  { step: 'Checkout', text: 'The store reserves vinyl or T-shirt stock while the fan pays.' },
  { step: 'Confirmation', text: 'When payment clears, the buyer gets a confirmation and the team gets the order.' },
  { step: 'Packing', text: 'Staff pack the order from a private order screen.' },
  { step: 'Handoff', text: 'They record the FedEx handoff and send tracking to the buyer.' },
];

const details: { label: string; value: ReactNode }[] = [
  { label: 'The challenge', value: 'Introduce Made in Chicago with an experience that feels like the artist’s own room, then carry her existing audience and merchandise into the new site.' },
  { label: 'My role · 2026', value: 'I designed and built the Made in Chicago site with AI around the artist’s supplied photography, video and music. Through Untold.works, the project also moved the newsletter and set up merchandise operations.' },
  { label: 'With', value: 'Lalah Hathaway’s team supplied the original media, room concept and creative feedback.' },
  { label: 'Scope', value: 'Interactive artist site · Newsletter migration · Merchandise operations · Staff order tools.' },
  { label: 'Status', value: 'Artist site live at lalahhathaway.com. Staff order tools deployed. Public vinyl and T-shirt checkout awaits launch.' },
  { label: 'AI in the work', value: 'The site was designed and built with AI. The photography, video and music are the artist’s own.' },
  {
    label: 'Where each object leads',
    value: (
      <div className="lh-paths">
        <ol>
          {paths.map((path) => (
            <li key={path.n}><span className="lh-paths-n">{path.n}</span><span>{path.object}</span><span className="lh-paths-to"><span className="sr-only">leads to </span>{path.to}</span></li>
          ))}
        </ol>
        <p className="lh-paths-note">Numbered as in the site menu. Two more objects, the amplifier and the record shelves, open the album inspiration film and Lalah’s Chicago playlist. A pointer or the keyboard lights each object and names where it leads.</p>
      </div>
    ),
  },
  { label: 'How it was made', value: 'I built the first working version in ChatGPT in about five days, so the artist’s team and I could try it together. I then refined the light and movement around each object. A mobile menu and keyboard controls give fans another way to find the music, films and live dates. I extended the visual language into vinyl and T-shirt mockups, social video cards and sharing artwork, adapting the supplied media and approved product references for each format.' },
  { label: 'The audience', value: 'Untold.works reviewed over 5,000 audience records, moved the subscribed contacts to MailerLite and tested the new signup through email confirmation. Every file of addresses was checked, and duplicates and conflicting records were reconciled. Unsubscribed, never-subscribed and unknown-status contacts stayed outside the active import.' },
  { label: 'The store', value: 'Untold.works built the checkout for vinyl and T-shirts and the staff side that follows it, with a practice environment and instructions for the artist’s team. The artist site is live. Staff tools are deployed, and public vinyl and T-shirt checkout remains closed pending launch.' },
  { label: 'Screenshots', value: 'Live site, captured November 2026. On a phone the room crops to Lalah, and the menu lists the same seven paths.' },
];

export const LalahHathaway = () => {
  usePageMeta({
    title: 'Lalah Hathaway: Artist Experience & Commerce | Untold.works',
    description:
      'Made in Chicago: an immersive artist website, newsletter migration and custom merchandise operations. Artist site live; public merchandise checkout awaiting launch.',
    path: '/work/lalah-hathaway',
  });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Experience', to: '/experience' }, { label: 'Lalah Hathaway' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="lalah-title">
          <p className="pf-meta">Lalah Hathaway <span>Made in Chicago · 2026</span></p>
          <div className="cs-hero-grid">
            <h1 id="lalah-title" className="cs-h1">One room.<br />A whole world.</h1>
            <p className="cs-lead">Objects hidden in a portrait lead fans into Lalah Hathaway’s new album.</p>
          </div>
        </section>

        <div className="cs-pair" aria-label="From the supplied photograph to the live interface" role="group">
          <figure className="cs-figure">
            <p className="cs-pair-step">The photograph <span>as supplied</span></p>
            <div className="cs-frame">
              <img src="/images/lalah-original-room.webp" width="1500" height="1000" loading="eager" decoding="async" fetchPriority="high" alt="Lalah Hathaway leaning on a weathered table with turntables in front of shelves of records and two tall speakers" />
            </div>
            <figcaption className="cs-cap"><span>Photograph supplied by the artist’s team.</span></figcaption>
          </figure>
          <figure className="cs-figure">
            <p className="cs-pair-step">The interface <span>as it went live</span></p>
            <div className="cs-frame">
              <Img src="lalah-made-in-chicago-live.png" alt="The same room as the Made in Chicago home page, with the album title, a listen button and room navigation over the photograph" sizes="(min-width: 1440px) 650px, (min-width: 620px) 50vw, 100vw" eager />
            </div>
            <figcaption className="cs-cap">
              <span>The live site.</span>
              <a href="https://lalahhathaway.com" target="_blank" rel="noopener noreferrer">Explore lalahhathaway.com ↗</a>
            </figcaption>
          </figure>
        </div>

        <CaseOpener
          challenge="Make a new album feel like the artist’s own room."
          role="I designed and built the site with AI."
          collaborators={['Lalah Hathaway’s team supplied the original media, room concept and creative feedback']}
          scope={['Artist site', 'Newsletter move', 'Merch and order tools']}
          status={[
            { label: 'Artist site', kind: 'live' },
            { label: 'Staff order tools', kind: 'complete' },
            { label: 'Public merch checkout', kind: 'in-progress' },
          ]}
          period="2026"
          ai="The photography, video and music are the artist’s own."
        />

        <section className="cs-section" aria-labelledby="lalah-idea-title">
          <div className="lh-room">
            <div className="lh-room-text">
              <h2 id="lalah-idea-title" className="cs-h2">The photograph became the interface.</h2>
              <p>My idea: hide the navigation in her photograph, so each object in the room leads somewhere.</p>
              <h3 className="cs-h3">Try it together, then refine.</h3>
              <p>A first working version took about five days. Then I refined the light and movement.</p>
            </div>
            <figure className="cs-figure">
              <div className="cs-frame">
                <img src="/images/lalah-mic-room-speaker-lit-1200.webp" srcSet={srcSet('lalah-mic-room-speaker-lit', [800, 1200, 1600])} sizes="(min-width: 1440px) 860px, (min-width: 1001px) 62vw, 100vw" width="1600" height="1067" loading="lazy" decoding="async" alt="Detail of the Made in Chicago home page: the speaker behind Lalah Hathaway outlined in warm light, with a Tour label beside it" />
              </div>
              <figcaption className="cs-cap"><span><strong>The speaker, lit.</strong> Each object lights up and names where it leads.</span></figcaption>
            </figure>
          </div>

          <div className="cs-trio lh-opened">
            {opened.map((item) => (
              <figure key={item.name} className="cs-figure" data-reveal>
                <div className="cs-frame">
                  <img src={`/images/${item.name}-800.webp`} srcSet={srcSet(item.name, [800, 1200, 1600])} sizes="(min-width: 1440px) 420px, (min-width: 861px) 30vw, 100vw" width="1600" height="1067" loading="lazy" decoding="async" alt={item.alt} />
                </div>
                <figcaption className="cs-cap"><span><strong>{item.object}</strong> {item.text}</span></figcaption>
              </figure>
            ))}
          </div>
          <p className="cs-cap lh-credit">Live site, November 2026. Photography and music supplied by the artist’s team.</p>

          <figure className="cs-figure lh-devices" data-reveal>
            <div className="lh-devices-set">
              <div className="cs-frame">
                <img src="/images/lalah-mic-desktop-menu-1200.webp" srcSet={srcSet('lalah-mic-desktop-menu', [800, 1200, 1600])} sizes="(min-width: 1440px) 800px, (min-width: 861px) 56vw, 100vw" width="1600" height="1067" loading="lazy" decoding="async" alt="The room on desktop with the site menu open, listing Contact us, Socials & sign up, Bio, Music, Music videos, Tour and Merch" />
              </div>
              <div className="lh-phone">
                <img src="/images/lalah-mic-mobile-room-480.webp" srcSet={srcSet('lalah-mic-mobile-room', [480, 800])} sizes="(min-width: 1440px) 250px, (min-width: 861px) 17vw, (min-width: 500px) 230px, 46vw" width="800" height="1731" loading="lazy" decoding="async" alt="The home page on a phone: the room cropped around Lalah Hathaway, the album title and a line inviting fans to use the menu" />
              </div>
              <div className="lh-phone">
                <img src="/images/lalah-mic-mobile-menu-480.webp" srcSet={srcSet('lalah-mic-mobile-menu', [480, 800])} sizes="(min-width: 1440px) 250px, (min-width: 861px) 17vw, (min-width: 500px) 230px, 46vw" width="800" height="1731" loading="lazy" decoding="async" alt="The phone menu open over the room, listing the same seven sections" />
              </div>
            </div>
            <figcaption className="cs-cap"><span><strong>Desktop and phone.</strong> On a phone, the menu becomes the way in.</span></figcaption>
          </figure>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="lalah-behind-title">
          <div className="cs-head">
            <h2 id="lalah-behind-title" className="cs-h2">Behind the site: an audience and a store.</h2>
            <p>Existing fans came along, and real orders reach real people.</p>
          </div>
          <div className="lh-behind">
            <div className="lh-behind-text">
              <div>
                <h3 className="cs-h3">Bring the existing audience with you.</h3>
                <p>Untold.works moved the subscribed contacts to a new list and tested the sign-up.</p>
              </div>
              <div>
                <h3 className="cs-h3">Build the process behind the purchase.</h3>
                <p>Untold.works built the merch checkout and staff order tools. Public vinyl and T-shirt checkout remains closed until launch.</p>
              </div>
            </div>
            <figure className="cs-figure" data-reveal>
              <div className="cs-frame">
                <img src="/images/lalah-mic-signup-1200.webp" srcSet={srcSet('lalah-mic-signup', [800, 1200, 1600])} sizes="(min-width: 1440px) 740px, (min-width: 861px) 55vw, 100vw" width="1600" height="1067" loading="lazy" decoding="async" alt="The Socials & sign up page: links to Instagram, Facebook, TikTok and YouTube beside an email sign-up form" />
              </div>
              <figcaption className="cs-cap"><span><strong>Socials &amp; sign up.</strong> New subscribers confirm by email.</span></figcaption>
            </figure>
          </div>
        </section>

        <details className="mb-12 border-y border-current md:mb-16">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <dl className="m-0 grid gap-x-16 md:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className="border-t border-current py-4">
                <dt className="lbl text-[13px]">{item.label}</dt>
                <dd className="m-0 mt-2 text-[17px] leading-[1.45]">{item.value}</dd>
              </div>
            ))}
          </dl>
          <ol className="cs-flow mb-8 mt-4" aria-label="How a merchandise order moves">
            {orderFlow.map((item) => <li key={item.step}><strong>{item.step}</strong>{item.text}</li>)}
          </ol>
        </details>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
