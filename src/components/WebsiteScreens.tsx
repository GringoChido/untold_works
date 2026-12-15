import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './WebsiteScreens.css';

type Screen = {
  project: string;
  section?: string;
  title: string;
  caption: string;
  file: string;
  alt: string;
  width: number;
  height: number;
};

// Each pair comes from the linked case studies. Keep the whole interface available at its original size.
const screens: Record<string, [Screen, Screen]> = {
  '/websites': [
    {
      title: 'Billiard Factory · Storefront',
      caption: 'Shoppers can start with size or style, then compare the tables in the collection. Brady Stick and the web team built the storefront under my direction.',
      project: '/work/off-storis', file: 'bf-shopify/catalog', width: 2082, height: 1868,
      alt: 'Billiard Factory’s pool table catalog with categories above a grid of products',
    },
    {
      title: 'Home Field · Sales inquiry',
      caption: 'The campaign offer sits beside a GoHighLevel form. A submission goes to the CRM where the sales team can follow up.',
      project: '/work/landing-pages', section: '#crm', file: 'hf-capture-1440', width: 1440, height: 945,
      alt: 'The Home Field offer and contact form side by side on the campaign page',
    },
  ],
  '/websites/rebuild': [
    {
      title: 'Billiard Factory · Room planner',
      caption: 'Change the table size and see how much space a player needs to take a shot. The diagram makes the measurements useful before someone orders.',
      project: '/work/off-storis', file: 'bf-shopify/room', width: 1282, height: 838,
      alt: 'The room planner shows cue clearance and room dimensions for a selected table size',
    },
    {
      title: 'Billiard Factory · Product page',
      caption: 'The shopper can choose the cloth, see which options affect the price and compare delivery services before adding the table to the cart.',
      project: '/work/off-storis', file: 'bf-shopify/orbis', width: 1990, height: 1860,
      alt: 'The Orbis product page with cloth swatches, pricing and local delivery options',
    },
  ],
  '/websites/launch': [
    {
      title: 'C.L. Bailey · Digital showroom',
      caption: 'The homepage introduces the collection and opens a conversation with the AI concierge. Buyers can check room fit before contacting a dealer.',
      project: '/work/c-l-bailey-portal-and-concierge', file: 'clbailey-concierge-1600', width: 1600, height: 860,
      alt: 'C.L. Bailey’s bilingual website with the showroom concierge open over a shuffleboard scene',
    },
    {
      title: 'Factory Event · Campaign page',
      caption: 'I built the landing page for the campaign. The opening carries the film’s city imagery into the offer. The billboard is an AI visualization.',
      project: '/work/landing-pages', file: 'clb-factory-event-page-1600', width: 1600, height: 1000,
      alt: 'The prepared Factory Event landing page with the campaign artwork and offer',
    },
  ],
  '/websites/musicians': [
    {
      title: 'Elena Pinderhughes · Artist site',
      caption: 'I built the site around the debut album, with a way into Elena’s other recordings, screen credits, press and booking information.',
      project: '/work/artist-sites', section: '#elena-pinderhughes', file: 'elena-home-1600', width: 1600, height: 1000,
      alt: 'Elena Pinderhughes’ homepage with her portrait and name set across the image',
    },
    {
      title: 'Lalah Hathaway · Fan signup',
      caption: 'Behind the room is a direct route to the fan list. Untold.works moved subscribed contacts to MailerLite and tested signup through confirmation.',
      project: '/work/lalah-hathaway', section: '#lalah-behind-title', file: 'lalah-mic-signup-1600', width: 1600, height: 1067,
      alt: 'The Socials and sign up screen on Lalah Hathaway’s site with the Stay in Touch form',
    },
  ],
  '/websites/your-team': [
    {
      title: 'Labor Day · Team build',
      caption: 'The campaign page the Billiard Factory team built from my template. Their team wrote the search copy and took the layout into later campaigns.',
      project: '/work/labor-day-sale', file: 'labor-day-page-960', width: 960, height: 600,
      alt: 'Billiard Factory’s Labor Day Sale page with the offer and two shopping options',
    },
    {
      title: 'C.L. Bailey · Dealer guidelines',
      caption: 'Eleven modules give dealers a shared reference for pairing logos, choosing product imagery and writing in English and Spanish.',
      project: '/work/c-l-bailey-brand-bible', file: 'clb-brand-bible-1600', width: 1600, height: 1000,
      alt: 'The C.L. Bailey Guidelines Engine homepage and its eleven-module brand reference',
    },
  ],
};

function Capture({ screen }: { screen: Screen }) {
  return <img src={`/images/${screen.file}.webp`} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" decoding="async" />;
}

export function WebsiteScreens({ path }: { path: string }) {
  const pair = screens[path];
  const viewer = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Screen | null>(null);

  return (
    <section className="ws-screens" aria-labelledby="screens-heading">
      <h3 className="ws-kicker" id="screens-heading">Inside the work · Website captures</h3>
      <div className="ws-screen-pair">
        {pair.map(screen => (
          <figure key={screen.file}>
            <Link to={screen.project + (screen.section ?? '')} data-tile={screen.project}>
              <span className="ws-screen-picture"><Capture screen={screen} /></span>
              <strong>{screen.title} <span aria-hidden="true">→</span></strong>
            </Link>
            <figcaption>
              <p>{screen.caption}</p>
              <button type="button" aria-label={`Enlarge ${screen.title}`} aria-haspopup="dialog" onClick={() => {
                setSelected(screen);
                viewer.current?.showModal();
              }}>Enlarge screen <span aria-hidden="true">⤢</span></button>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={viewer} aria-label={selected?.title ?? 'Website capture'} className="ws-screen-viewer" onClose={() => setSelected(null)}>
        <div>
          <strong>{selected?.title}</strong>
          <button type="button" onClick={() => viewer.current?.close()}>Close <span aria-hidden="true">✕</span></button>
        </div>
        {selected && <a href={`/images/${selected.file}.webp`} target="_blank" rel="noopener noreferrer">
          <Capture screen={selected} />
          <span>Open at full size ↗</span>
        </a>}
      </dialog>
    </section>
  );
}
