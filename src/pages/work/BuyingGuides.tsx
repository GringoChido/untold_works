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
  { title: 'The First Layer', subject: 'Rugs', date: 'September 24, 2026', line: 'The first guide, with its video episodes playing inline.' },
  { title: 'Look Up', subject: 'Lighting', date: 'October 5, 2026', line: 'The light above the table and around it: height, position and scale.' },
  { title: 'Measure Twice', subject: 'Pool tables', date: 'October 5, 2026', line: 'Eight chapters, a room-size tool and the anatomy of a slate table. A revision of a page that was already live, made with the web team.' },
  { title: 'Eye Level', subject: 'Art', date: 'October 6, 2026', line: 'Seventeen framed pieces and a mirror, with every art-to-wall pairing from the Gallery rooms.' },
] as const;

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
              <p className="pf-meta">Buying guides <span>I designed the series and built three of the four</span></p>
              <h1 id="guides-title">Answer the question before the sale.</h1>
            </div>
            <p>A pool table rarely gets bought alone, and most people are choosing one for the first time. I designed a series of buying guides for billiardfactory.com on one shared page system, and built the rug, lighting and art guides with Claude Code. Each one teaches the decision first, then points to the pieces.</p>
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
              <figcaption>Eye Level on desktop and phone. Captures from the build, November 2026; offers shown are from that version. Gallery room images are AI visualizations.</figcaption>
            </figure>
          </div>
          <figure className="bf-series-detail" data-reveal>
            <img src="/images/bf-guide-art-wall-1440.webp" srcSet="/images/bf-guide-art-wall-800.webp 800w, /images/bf-guide-art-wall-1440.webp 1440w" sizes="100vw" width="1440" height="530" loading="lazy" decoding="async" alt="Chapter five of the art guide, Art, then wall: each framed piece paired with the wallpaper or paint behind it and the designer’s reason" />
            <figcaption>Art, then wall: each piece paired with the surface behind it and the reason for the pairing.</figcaption>
          </figure>
        </section>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
