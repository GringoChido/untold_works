import { CaseNext } from '../../components/CaseNext';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Layout } from '../../components/Layout';
import metadata from '../../data/seo.json';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import '../ConnectedOffer.css';
import './BilliardFactoryEngagement.css';

const buyingGuides = [
  { title: 'The First Layer', subject: 'Rugs', date: 'September 24, 2026', line: 'The first guide, with video episodes inline.' },
  { title: 'Look Up', subject: 'Lighting', date: 'October 5, 2026', line: 'How high, where and how big.' },
  { title: 'Measure Twice', subject: 'Pool tables', date: 'October 5, 2026', line: 'A revision of a live page, made with the web team.' },
  { title: 'Eye Level', subject: 'Art', date: 'October 6, 2026', line: 'Every piece paired with its wall.' },
] as const;

const details = [
  { label: 'Built with', text: 'I designed the series for billiardfactory.com on one shared page system, and built the rug, lighting and art guides with Claude Code.' },
  { label: 'Why guides', text: 'A pool table rarely gets bought alone, and most people are choosing one for the first time. Each guide teaches the decision first, then points to the pieces.' },
  { label: 'The First Layer · Rugs', text: 'The first guide, live September 24, 2026, with its video episodes playing inline.' },
  { label: 'Look Up · Lighting', text: 'The light above the table and around it: height, position and scale.' },
  { label: 'Measure Twice · Pool tables', text: 'Eight chapters, a room-size tool and the anatomy of a slate table. A revision of a page that was already live, made with the web team.' },
  { label: 'Eye Level · Art', text: 'Seventeen framed pieces and a mirror, with every art-to-wall pairing from the Gallery rooms. Chapter five, Art, then wall, pairs each piece with the wallpaper or paint behind it and the designer’s reason.' },
  { label: 'Captures', text: 'Captures from the build, November 2026; offers shown are from that version. Gallery room images are AI visualizations.' },
];

/** Four guides on one shared page system, moved out of the Billiard Factory overview into their own record. */
export const BuyingGuides = () => {
  usePageMeta({ ...metadata['/work/buying-guides'], path: '/work/buying-guides' });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout className="offer-site">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Experience', to: '/experience' }, { label: 'Buying guides' }]} />
      <main id="main" className="bf-story" ref={reveal}>
        <section className="bf-chapter bf-guides-page" aria-labelledby="guides-title">
          <div className="bf-head">
            <div>
              <p className="pf-meta">Buying guides <span>I designed the series and built three of the four with AI</span></p>
              <h1 id="guides-title">Answer the question before the sale.</h1>
            </div>
            <p>Most people choose a pool table once. Each guide teaches the decision, then shows the pieces.</p>
          </div>
          <div className="bf-series">
            <ol className="bf-series-list">
              {buyingGuides.map((guide) => <li key={guide.title}>
                <h2 className="bf-series-title">{guide.title}</h2>
                <p className="bf-series-meta">{guide.subject} <span>{guide.date}</span></p>
                <p>{guide.line}</p>
              </li>)}
            </ol>
            <figure className="bf-series-devices" data-reveal>
              <div className="bf-series-set">
                <img src="/images/bf-guide-eye-level-1440.webp" srcSet="/images/bf-guide-eye-level-800.webp 800w, /images/bf-guide-eye-level-1440.webp 1440w" sizes="(max-width: 900px) 100vw, 58vw" width="1440" height="900" loading="eager" decoding="async" alt="Eye Level, the art buying guide: a pool table under two framed photographs, with the guide title and buttons to meet the pieces and shop all artwork" />
                <img className="bf-series-phone" src="/images/bf-guide-eye-level-mobile.webp" width="375" height="812" loading="lazy" decoding="async" alt="The same guide on a phone" />
              </div>
              <figcaption>Eye Level on desktop and phone. Offers are from that version; gallery rooms are AI visualizations.</figcaption>
            </figure>
          </div>
          <figure className="bf-series-detail" data-reveal>
            <img src="/images/bf-guide-art-wall-1440.webp" srcSet="/images/bf-guide-art-wall-800.webp 800w, /images/bf-guide-art-wall-1440.webp 1440w" sizes="100vw" width="1440" height="530" loading="lazy" decoding="async" alt="Chapter five of the art guide, Art, then wall: each framed piece paired with the wallpaper or paint behind it and the designer’s reason" />
            <figcaption>Art, then wall: each piece and the surface behind it.</figcaption>
          </figure>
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

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
