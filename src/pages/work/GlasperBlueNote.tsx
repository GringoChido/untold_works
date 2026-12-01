import { Link } from 'react-router-dom';
import { CaseFilm } from '../../components/CaseFilm';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { categoryBySlug } from '../../data/categories';
import { blackRadioRecap, rRNowFilm } from '../../data/musicMedia';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const records = [
  { date: 'Oct 14, 2022', title: 'Black Radio III Supreme Edition', edition: '3LP colored vinyl', note: 'The album won Robert Glasper the Grammy for Best R&B Album.' },
  { date: 'Jun 7, 2024', title: 'Let Go', edition: 'Limited edition silver vinyl', note: '' },
  { date: 'Aug 28, 2024', title: 'Code Derivation', edition: 'Limited edition gold vinyl', note: '' },
  { date: 'Oct 11, 2024', title: 'Keys to the City Volume One', edition: 'Limited edition translucent blue vinyl', note: 'Recorded at Blue Note New York during Robtober.' },
];

const contentFilms = [
  {
    title: 'Behind the scenes of Code Derivation',
    context: 'Robert Glasper · Los Angeles',
    role: 'Release content, as part of the Code Derivation release team.',
    image: 'glasper-code-derivation-cover.png',
    alt: 'The Code Derivation album cover: a portrait of Robert Glasper surrounded by handwritten notation',
    caption: 'Album artwork.',
    href: 'https://www.youtube.com/watch?v=jQYjpCC3cyQ',
    detail: '/work/robert-glasper-album-releases',
  },
  {
    title: 'Color of Noize',
    context: 'Derrick Hodge · Angélique Kidjo · Carnegie Hall',
    role: 'Tour content for Derrick Hodge’s Color of Noize.',
    image: 'color-of-noize.jpg',
    alt: 'Derrick Hodge conducting the Color of Noize orchestra on stage',
    caption: 'Color of Noize on stage. Supplied image.',
    href: 'https://www.youtube.com/watch?v=ba3KhYBhMys',
    detail: '/work/color-of-noize',
  },
];

const rooms = [
  {
    name: 'Robtober',
    place: 'Blue Note New York',
    image: 'robtober-2026-poster-clean.png',
    alt: 'Robtober NYC 2026 Season 8 event poster announcing October 1 through November 1 and 11 episodes',
    credit: 'Supplied Season 8 artwork, upscaled with AI.',
    text: 'Glasper’s October residency. The 2026 poster lists 11 episodes from October 1 to November 1. I have made content around the residency for five years, as part of my ongoing work with him.',
    to: '/work/robtober',
    link: 'Explore Robtober',
    position: '50% 50%',
  },
  {
    name: 'Blue Note Los Angeles',
    place: 'Hollywood · August 2025',
    image: 'blue-note-la-glasper.jpg',
    alt: 'Black-and-white photograph of Robert Glasper at the keyboards on opening night at Blue Note Los Angeles',
    credit: 'Photograph: Todd Cooper / @toddcoop.',
    text: 'I made launch and opening content for the club. Glasper headlined its August 2025 grand opening.',
    to: '/work/blue-note-los-angeles',
    link: 'Explore the launch content',
    position: '30% 50%',
  },
  {
    name: 'Black Radio Experience',
    place: 'Napa Valley',
    image: 'black-radio-experience-stage-clean.png',
    alt: 'The Black Radio Experience festival stage at night with signage above the performers and a large audience',
    credit: 'Supplied festival photograph, upscaled with AI.',
    text: 'Four years as Content Director for Blue Note’s Napa festival, now the Black Radio Experience. Glasper curates the festival, which took the new name in 2024.',
    to: '/work/black-radio-experience',
    link: 'Explore the festival work',
    position: '58% 50%',
  },
];

const contextPhotos = [
  { src: 'blue-note-london-arrivals.jpg', alt: 'Guests and a black taxi outside Blue Note London on opening night', caption: 'Blue Note London, opening-night arrivals.', credit: 'Rob Jones' },
  { src: 'blue-note-london-marquee.jpg', alt: 'The illuminated Blue Note London marquee announcing the grand opening', caption: 'The new marquee in London.', credit: 'Rob Jones' },
  { src: 'blue-note-london-opening.jpg', alt: 'Opening remarks on stage beneath the Blue Note London sign', caption: 'Inside the London room.', credit: 'Rob Jones' },
  { src: 'chief-adjuah-live.jpg', alt: 'Chief Adjuah singing on stage with a gold-toned stringed instrument', caption: 'Chief Adjuah, on the Second Son Productions roster.', credit: 'Frédérique Ménard-Aubin' },
];

const artistSites = [
  { name: 'Second Son Productions', line: 'Company and roster site', status: 'Project preview', to: '/work/second-son-productions' },
  { name: 'Lalah Hathaway', line: 'Made in Chicago artist experience', status: 'Live; merchandise checkout awaits launch', to: '/work/lalah-hathaway' },
  { name: 'Derrick Hodge', line: 'Artist site and Color of Noize tour content', status: 'Site preview', to: '/work/derrick-hodge' },
];

const otherCollaborations = [
  { name: 'Elena Pinderhughes', line: 'Site for her debut album and wider practice', status: 'Live', to: '/work/elena-pinderhughes' },
  { name: 'Qmillion', line: 'Producer and mixer portfolio', status: 'Project preview', to: '/work/qmillion' },
];

const IndexList = ({ items }: { items: typeof artistSites }) => (
  <ul className="pf-more">
    {items.map((item) => (
      <li key={item.name}>
        <Link to={item.to}>
          <strong>{item.name}</strong>
          <span className="pf-more-line">{item.line}</span>
          <span className="pf-more-role">{item.status}</span>
          <span className="pf-more-arrow" aria-hidden="true">→</span>
        </Link>
      </li>
    ))}
  </ul>
);

export const GlasperBlueNote = () => {
  usePageMeta({
    title: 'Robert Glasper & Blue Note, Untold.works',
    description:
      'Release team on four Robert Glasper records, release films I directed, shot and edited, Robtober and Blue Note Los Angeles content, and four years as Content Director of Blue Note’s Napa festival.',
    path: '/work/robert-glasper-blue-note',
  });
  const albumVisual = categoryBySlug('campaigns').music[0].visual;
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Robert Glasper & Blue Note' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="music-work-title">
          <p className="pf-meta">Releases, films and festivals <span>With Second Son Productions</span></p>
          <div className="cs-hero-grid">
            <h1 id="music-work-title" className="cs-h1">Robert Glasper &amp; Blue Note.</h1>
            <div>
              <p className="cs-lead">Records, films and the rooms where the music lives. I worked on four Robert Glasper releases with Second Son Productions, directed release films, and made or directed content for his residency, a new club and a festival.</p>
              <nav aria-label="Explore the music work" className="cs-jump">
                <a className="pf-link" href="#records-title">Records <span aria-hidden="true">↓</span></a>
                <a className="pf-link" href="#films-title">Films <span aria-hidden="true">↓</span></a>
                <a className="pf-link" href="#rooms-title">Rooms and festival <span aria-hidden="true">↓</span></a>
              </nav>
            </div>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--wide">
            <Img src="blue-note-la-band.jpg" alt="Robert Glasper and his band on the red-curtained stage beneath the Blue Note Los Angeles sign" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap"><span><strong>Blue Note Los Angeles, opening night, August 2025.</strong> Robert Glasper and band. Photograph: Todd Cooper / @toddcoop.</span></figcaption>
        </figure>

        <CaseOpener
          challenge="Give each record, residency, venue and festival its own story while keeping Robert Glasper recognizable across all of them."
          role="Several distinct roles across a long collaboration, from the release team to the camera to festival content direction. Each is credited separately below."
          collaborators={['Second Son Productions', 'Blue Note', 'Photography: Todd Cooper, Rob Jones, Frédérique Ménard-Aubin']}
          scope={[
            'Release team: Black Radio III Supreme Edition, Let Go, Code Derivation, Keys to the City Vol. One',
            'Directed, shot and edited: Art Science and R+R=NOW films',
            'Content for five years of the Robtober residency',
            'Launch and opening content: Blue Note Los Angeles',
            'Content Director: four years of Blue Note’s Napa festival, now the Black Radio Experience',
          ]}
          status={[
            { label: 'Four records released, 2022–2024', kind: 'complete' },
            { label: 'Release films published', kind: 'complete' },
            { label: 'Ongoing collaboration with Second Son Productions', kind: 'in-progress' },
          ]}
        />

        <section className="cs-section" aria-labelledby="records-title">
          <div className="cs-head">
            <div>
              <span className="cs-kicker">Release team</span>
              <h2 id="records-title" className="cs-h2">Four releases with distinct stories and editions.</h2>
            </div>
            <p>I was part of the release team on four Robert Glasper records. Each needed its own identity and physical edition while staying legible as part of his wider catalog.</p>
          </div>
          <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <ol className="cs-records">
              {records.map((record) => (
                <li key={record.title}>
                  <span className="cs-records-date">{record.date}</span>
                  <span className="cs-records-title">{record.title}</span>
                  <span className="cs-records-edition">{record.edition}</span>
                  {record.note && <span className="cs-records-note">{record.note}</span>}
                </li>
              ))}
            </ol>
            {albumVisual.type === 'image' && (
              <figure className="cs-figure" data-reveal>
                <div className="cs-frame">
                  <Img src={albumVisual.src} alt={albumVisual.alt} sizes="(min-width: 768px) 40vw, 100vw" />
                </div>
                <figcaption className="cs-cap"><span>Selected release artwork for Let Go and Code Derivation. The 2024 dates mark original album releases; the vinyl editions listed are separate physical issues.</span></figcaption>
              </figure>
            )}
          </div>
          <div className="cs-links mt-6">
            <Link to="/work/robert-glasper-album-releases" className="pf-link">Explore the four releases <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="films-title">
          <div className="cs-head">
            <div>
              <span className="cs-kicker">Directed, shot and edited</span>
              <h2 id="films-title" className="cs-h2">Release films behind the camera.</h2>
            </div>
            <p>I directed, shot and edited release films for the Robert Glasper Experiment’s <em>Art Science</em> and for R+R=NOW.</p>
          </div>
          <CaseFilm {...rRNowFilm} caption="I directed, shot and edited the release film. This silent preview runs 27 seconds." />
          <div className="cs-links mt-4">
            <a href="https://www.youtube.com/watch?v=wxZb1zpfM7s" target="_blank" rel="noopener noreferrer" className="pf-link">Watch Art Science <span aria-hidden="true">↗</span></a>
            <Link to="/work/art-science-and-r-r-now-release-films" className="pf-link">Explore the film project <span aria-hidden="true">→</span></Link>
          </div>

          <div className="cs-split mt-[clamp(56px,7vw,104px)] border-t-2 border-ink pt-4">
            <div>
              <span className="cs-kicker">Release and tour content</span>
              <h3 className="cs-h3">Material artists can use to introduce a record or a tour.</h3>
              <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.55]">Public pieces from the release and touring side of the work. The role on each differs from the films above, so each is credited on its own.</p>
            </div>
            <div className="cs-pair">
              {contentFilms.map((film) => (
                <article key={film.href} className="cs-figure" data-reveal>
                  <a href={film.href} target="_blank" rel="noopener noreferrer" className="cs-frame" aria-label={`Watch ${film.title} on YouTube`}>
                    <Img src={film.image} alt={film.alt} sizes="(min-width: 860px) 28vw, (min-width: 620px) 50vw, 100vw" />
                  </a>
                  <p className="cs-cap"><span>{film.context}. {film.caption}</span></p>
                  <h4 className="cs-h3 mt-3 text-[clamp(22px,1.8vw,28px)]">{film.title}</h4>
                  <p className="mt-2 text-[16px] leading-[1.5]">{film.role}</p>
                  <div className="cs-links mt-2">
                    <a href={film.href} target="_blank" rel="noopener noreferrer" className="pf-link">Watch on YouTube <span aria-hidden="true">↗</span></a>
                    <Link to={film.detail} className="pf-link">Context <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="rooms-title">
          <div className="cs-head">
            <h2 id="rooms-title" className="cs-h2">The rooms where the music lives.</h2>
            <p>Three separate projects with Robert Glasper and Blue Note, each with its own role: residency content in New York, launch content in Los Angeles and content direction in Napa.</p>
          </div>
          <div className="cs-trio">
            {rooms.map((room) => (
              <article key={room.name} className="flex flex-col" data-reveal>
                <div className="cs-frame cs-frame--portrait">
                  <Img src={room.image} alt={room.alt} sizes="(min-width: 860px) 30vw, 100vw" style={{ objectPosition: room.position }} />
                </div>
                <p className="cs-cap"><span>{room.place}. {room.credit}</span></p>
                <h3 className="cs-h3 mt-3">{room.name}</h3>
                <p className="mt-3 text-[17px] leading-[1.55]">{room.text}</p>
                <Link to={room.to} className="pf-link mt-auto self-start">{room.link} <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
          <div className="mt-[clamp(48px,6vw,88px)]">
            <CaseFilm {...blackRadioRecap} caption="The festival recap: performances, conversations and community in Napa Valley. My role across the festival was Content Director; no filming or editing credit is claimed here." />
          </div>
        </section>

        <section className="cs-dark cs-section" aria-labelledby="context-title">
          <div className="cs-head">
            <div>
              <span className="cs-kicker">Context, not a production credit</span>
              <h2 id="context-title" className="cs-h2">Blue Note London and the wider roster.</h2>
            </div>
            <p>Blue Note London held its grand opening on September 23, 2026, and Chief Adjuah is a Second Son Productions artist I continue to work with. These photographs place the work above in context; I don’t claim a production role in them.</p>
          </div>
          <div className="cs-quad">
            {contextPhotos.map((photo) => (
              <figure key={photo.src} className="cs-figure" data-reveal>
                <div className="cs-frame">
                  <Img src={photo.src} alt={photo.alt} sizes="(min-width: 1000px) 24vw, (min-width: 420px) 50vw, 100vw" />
                </div>
                <figcaption className="cs-cap"><span>{photo.caption} Photograph: {photo.credit}.</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="cs-section" aria-labelledby="artist-sites-title">
          <div className="cs-head">
            <h2 id="artist-sites-title" className="cs-h2">Artist sites around the same circle.</h2>
            <p>Artist and company sites built through Untold.works for people in the same musical circle. Each has its own scope and status.</p>
          </div>
          <div className="grid gap-y-12">
            <div>
              <h3 className="cs-kicker">Second Son Productions and roster artists</h3>
              <IndexList items={artistSites} />
            </div>
            <div>
              <h3 className="cs-kicker">Other artist collaborations</h3>
              <IndexList items={otherCollaborations} />
            </div>
          </div>
        </section>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
