import './ConnectedOffer.css';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { StopCards, StopHeader, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug, stopPath } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';

const pages = metadata as Record<string, { title: string; description: string }>;

/** A stop page: the stop, its line and AI line, the Holiday thread, lead cards, records, then the next stop. */
export const Category = ({ slug }: { slug: string }) => {
  const stop = stopBySlug(slug);
  const path = stopPath(stop.slug);
  usePageMeta({ ...pages[path], path });

  return (
    <Layout className="offer-site stop-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main" className="flex flex-col">
        <StopHeader stop={stop} />
        <ThroughLine stop={stop} />
        <StopCards stop={stop} />
        <StopNav stop={stop} />
        <CaseNext next={null} />
      </main>
      <Footer />
    </Layout>
  );
};
