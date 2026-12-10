import { CaseNext } from '../../components/CaseNext';
import { CaseProblem } from '../../components/CaseProblem';
import { Header } from '../../components/Header';
import { HouseBar } from '../../components/HouseBar';
import { Img } from '../../components/Img';
import { LabelRow } from '../../components/LabelRow';
import { YouTubeFilm } from '../../components/YouTubeFilm';
import metadata from '../../data/seo.json';
import { usePageMeta } from '../../hooks/usePageMeta';

/** The four artist sites, once separate records, on one page. Each old address redirects to its section. */
const sites = [
  { id: 'elena-pinderhughes', n: '01', name: 'Elena Pinderhughes', status: 'Live', headline: 'A first album, inside a fuller body of work.', line: 'I Hope You Feel It Too opens the site. Listeners follow the release; presenters find credits, press and a direct contact.', src: 'elena-home.jpg', alt: 'The home page of elenapinderhughes.com', href: 'https://elenapinderhughes.com', link: 'Visit elenapinderhughes.com' },
  { id: 'derrick-hodge', n: '02', name: 'Derrick Hodge', status: 'Preview', headline: 'More than a discography.', line: 'A presenter can go straight to his orchestral credits. A listener can start with his three Blue Note albums.', src: 'derrick-hodge-site.jpg', alt: 'The home page of the Derrick Hodge artist site preview', href: 'https://derrickhodge.netlify.app', link: 'Explore the preview' },
  { id: 'qmillion', n: '03', name: 'Qmillion', status: 'Preview', headline: 'A producer’s credits you can hear.', line: 'See the credit, hear the record, then ask about a session.', src: 'qmillion.jpg', alt: 'The Qmillion producer and mixer site preview', href: 'https://qmillion.netlify.app', link: 'Explore the preview' },
  { id: 'second-son-productions', n: '04', name: 'Second Son Productions', status: 'Preview', headline: 'A company site with room for each artist.', line: 'A fan can open an artist, explore the records and find the next show.', src: 'second-son-roster.jpg', alt: 'The Second Son Productions roster page', href: 'https://secondsonproductions.netlify.app/', link: 'Explore the preview' },
];

const details = [
  { label: 'Elena Pinderhughes', text: 'Flutist, vocalist, composer and songwriter. The site leads with her debut album, I Hope You Feel It Too, beside her albums, featured work, film and TV credits, story, press and contact. Live, 2026. Built by Untold.works.' },
  { label: 'Derrick Hodge', text: 'Blue Note recording artist, composer and orchestrator. Inside the preview: a work archive, his albums, Color of Noize, about and contact. Built February to March 2026.' },
  { label: 'Qmillion', text: 'Mixing, production and composition. Featured albums with role, year and a listening link, credits filtered by genre, press and contact. His mixing credit on Robert Glasper Experiment’s Black Radio is one of them. Built March 2026.' },
  { label: 'Second Son Productions', text: 'A company site with seven artist pages: roster, biographies, discographies and events. Tour dates come from Bandsintown, with a fallback link when none come back. Built February to March 2026.' },
  { label: 'Color of Noize', text: 'I shot and edited the film with Derrick Hodge, Angélique Kidjo and the orchestra, from rehearsal to Carnegie Hall, and made content for the tour.' },
  { label: 'Pictures', text: 'Each picture is a capture of the site’s home or roster page.' },
];

export const ArtistSites = () => {
  usePageMeta({ ...metadata['/work/artist-sites'], path: '/work/artist-sites' });

  return (
    <div className="flex min-h-dvh flex-col bg-cream text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-14"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Websites', to: '/websites' }, { label: 'Artist sites' }]} /></div>
      <main id="main" className="mx-auto flex w-full max-w-[1440px] flex-col">
        <section className="flex flex-col gap-8 px-5 pb-12 pt-10 md:px-16 md:pb-16 md:pt-14" aria-labelledby="artist-sites-title">
          <LabelRow left="03 · Websites" right="Four sites · 2026" />
          <CaseProblem />
          <div className="grid gap-x-16 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <h1 id="artist-sites-title" className="name text-[clamp(56px,8vw,124px)] leading-[0.86] tracking-[-0.035em]">Artist sites</h1>
            <div className="flex flex-col gap-5">
              <p className="voice m-0 text-[clamp(24px,2.4vw,32px)] leading-[1.22]">Four ways into a musician’s work.</p>
              <p className="m-0 max-w-[560px] text-[18px] leading-[1.5]">An album site, an artist site, a producer’s portfolio and a roster with tour dates. Each starts from what the visitor came for. One is live; three are previews.</p>
              <nav aria-label="The four sites" className="flex flex-wrap gap-x-5 gap-y-1">
                {sites.map((site) => <a key={site.id} href={`#${site.id}`} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold underline-offset-4"><span className="text-vermilion">{site.n}</span> {site.name}</a>)}
              </nav>
            </div>
          </div>
        </section>

        <ol className="m-0 grid list-none gap-x-8 gap-y-14 border-t border-ink px-5 py-14 md:grid-cols-2 md:px-16 md:py-20" aria-label="The four sites">
          {sites.map((site) => (
            <li key={site.id} id={site.id} className="flex min-w-0 scroll-mt-6 flex-col gap-5">
              <Img src={site.src} alt={site.alt} sizes="(min-width: 1440px) 640px, (min-width: 768px) 50vw, 100vw" className="block aspect-[16/10] w-full bg-ink object-cover object-top" />
              <LabelRow left={`${site.n} · ${site.name}`} right={site.status} />
              <h2 className="name m-0 text-[clamp(30px,3vw,44px)] leading-[0.98] tracking-[-0.03em]">{site.headline}</h2>
              <p className="m-0 max-w-[560px] text-[18px] leading-[1.5]">{site.line}</p>
              <a href={site.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 w-fit items-center border-b border-ink font-semibold no-underline">{site.link} <span aria-hidden="true">&nbsp;↗</span></a>
            </li>
          ))}
        </ol>

        <section className="flex flex-col gap-8 border-t border-ink px-5 py-16 md:px-16 md:py-24" aria-labelledby="color-of-noize-title">
          <LabelRow left="02 · Derrick Hodge" right="The film" />
          <div className="grid gap-x-16 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <h2 id="color-of-noize-title" className="name m-0 text-[clamp(36px,4.2vw,60px)] leading-[0.95] tracking-[-0.03em] [text-wrap:balance]">Color of Noize, from rehearsal to Carnegie Hall.</h2>
            <p className="m-0 max-w-[560px] text-[18px] leading-[1.5]">I shot and edited the film with Derrick Hodge, Angélique Kidjo and the orchestra, and made content for the tour.</p>
          </div>
          <YouTubeFilm id="ba3KhYBhMys" title="Color of Noize: Derrick Hodge, Angélique Kidjo and Carnegie Hall" poster="color-of-noize-violin.jpg" posterAlt="A young violinist in round glasses and a pink shirt plays in rehearsal, his bow crossing the frame" caption="I shot and edited the Color of Noize film." />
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
      <HouseBar wide back={{ label: '← Websites', to: '/websites' }} />
    </div>
  );
};
