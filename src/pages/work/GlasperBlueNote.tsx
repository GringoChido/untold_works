import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseFilm } from '../../components/CaseFilm';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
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

type Figure = { src: string; alt: string; caption: string; frame?: 'native' };
type ExternalLink = { label: string; href: string };
type Chapter = {
  id: string;
  name: string;
  kicker: string;
  title: string;
  line: string;
  watch?: ExternalLink;
  figures: Figure[];
  film?: ReactNode;
  grid?: string;
  facts: { label: string; value: ReactNode }[];
  notes: { title: string; body: string }[];
  boundary: string;
  links: ExternalLink[];
};

const chapters: Chapter[] = [
  {
    id: 'releases',
    name: 'Album releases',
    kicker: 'Release team',
    title: 'Four releases with distinct stories and editions.',
    line: 'I was on the release team for four Robert Glasper records.',
    figures: [{ src: 'glasper-selected-cover-art.png', alt: 'Selected release artwork for Robert Glasper’s Let Go and Code Derivation, shown side by side', caption: 'Release artwork for Let Go and Code Derivation.' }],
    facts: [
      { label: 'Artist', value: 'Robert Glasper' },
      { label: 'Role', value: 'Part of the release team for all four records.' },
      { label: 'Releases', value: 'Black Radio III Supreme Edition, Let Go, Code Derivation and Keys to the City Volume One.' },
      { label: 'Physical editions', value: 'Colored 3LP · silver · gold · translucent blue vinyl. The 2024 dates mark original album releases; the vinyl editions are separate physical issues.' },
      { label: 'Release content', value: <>Behind the scenes of Code Derivation, Los Angeles: release content, as part of the Code Derivation release team. <a href="https://www.youtube.com/watch?v=jQYjpCC3cyQ" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></> },
    ],
    notes: [
      { title: 'Different projects, one artist.', body: 'The records span the Black Radio series, a meditative record, a jazz-and-hip-hop exchange and live Blue Note recordings. Black Radio III extends Robert Glasper’s Grammy-winning series. Let Go turns toward reflective listening; Code Derivation pairs live jazz ideas with producer-led flips; Keys to the City Volume One draws performances from Glasper’s Robtober nights at Blue Note New York.' },
      { title: 'A physical chapter for each release.', body: 'The public artist store lists Black Radio III Supreme Edition as a colored 3LP, Let Go on silver vinyl, Code Derivation on gold vinyl, and Keys to the City Volume One on translucent blue vinyl.' },
    ],
    boundary: 'This chapter documents my release-team role across four records; it does not assign unverified sales or production outcomes to me.',
    links: [{ label: 'See Robert Glasper’s releases', href: 'https://robertglasper.com/' }],
  },
  {
    id: 'release-films',
    name: 'Release films',
    kicker: 'Directed, shot and edited',
    title: 'Release films behind the camera.',
    line: 'I directed, shot and edited the release films for Art Science and R+R=NOW.',
    watch: { label: 'Watch Art Science', href: 'https://www.youtube.com/watch?v=wxZb1zpfM7s' },
    figures: [],
    film: <CaseFilm {...rRNowFilm} />,
    facts: [
      { label: 'Films', value: 'Art Science (the Robert Glasper Experiment) · R+R=NOW' },
      { label: 'Role', value: 'Directed, shot and edited.' },
      { label: 'Format', value: 'Record release and tour films.' },
      { label: 'Made', value: 'Before AI, with a camera.' },
    ],
    notes: [
      { title: 'The Robert Glasper Experiment.', body: 'The Art Science piece is a concise release film for the Experiment. My role covered direction, camera and edit, from what to shoot to what the final sequence communicates.' },
      { title: 'A release built to move.', body: 'The R+R=NOW film connects a record release and tour in one short piece. I again directed, shot and edited, carrying the live energy of the project into its public announcement.' },
    ],
    boundary: 'Two release films from my earlier camera-led work with Robert Glasper, within the longer collaboration.',
    links: [
      { label: 'Watch Art Science', href: 'https://www.youtube.com/watch?v=wxZb1zpfM7s' },
      { label: 'Watch R+R=NOW', href: 'https://www.youtube.com/watch?v=xxGPdk9Yj_U' },
    ],
  },
  {
    id: 'robtober',
    name: 'Robtober',
    kicker: 'Residency content',
    title: 'Robtober. A room with a changing cast.',
    line: 'Glasper’s October residency at Blue Note New York. I’ve made content around it for five years.',
    grid: 'grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]',
    figures: [
      { src: 'robtober-2026-poster-clean.png', alt: 'Robtober NYC 2026 Season 8 event poster announcing October 1 through November 1 and 11 episodes at Blue Note New York', caption: 'Robtober 2026. Supplied artwork, upscaled with AI.', frame: 'native' },
      { src: 'robtober-blue-note-nyc.jpg', alt: 'Robert Glasper and band on stage at Blue Note New York during Robtober', caption: 'From the Robtober archive. Supplied photograph.', frame: 'native' },
    ],
    facts: [
      { label: 'What it is', value: 'Glasper’s annual October residency.' },
      { label: 'Venue', value: 'Blue Note New York.' },
      { label: '2026 season', value: 'Season 8 · October 1–November 1, 2026 · 11 episodes.' },
      { label: 'Role', value: 'Residency content across five years, as part of an ongoing collaboration.' },
      { label: 'Artist', value: 'Robert Glasper.' },
    ],
    notes: [
      { title: 'Eleven episodes in New York.', body: 'The 2026 event artwork presents Robtober as Season 8, with 11 episodes across October 1–November 1. Each chapter brings a new combination of music and collaborators into the room.' },
      { title: 'Content around the room. An ongoing collaboration.', body: 'I have made content around the residency’s performances for five years. That work continues within my longer relationship with Glasper and sits alongside my release and film projects.' },
    ],
    boundary: 'A residency changes night by night. Returning content work documents collaborators and performances across the season, beyond a single announcement poster.',
    links: [{ label: 'See Robtober at Blue Note', href: 'https://www.bluenotejazz.com/nyc/tm-event/robert-glasper-9/' }],
  },
  {
    id: 'blue-note-los-angeles',
    name: 'Blue Note Los Angeles',
    kicker: 'Launch and opening content',
    title: 'A new room on Sunset.',
    line: 'I made launch and opening content for the club. Glasper headlined its August 2025 grand opening.',
    grid: 'cs-pair',
    figures: [
      { src: 'blue-note-la-glasper.jpg', alt: 'Black-and-white photograph of Robert Glasper performing at the keyboard with a DJ behind him', caption: 'On stage, opening night. Photograph: Todd Cooper.' },
      { src: 'blue-note-la-keys.jpg', alt: 'Robert Glasper at the keyboards under warm light at Blue Note Los Angeles', caption: 'At the keys, opening night. Photograph: Todd Cooper.' },
    ],
    facts: [
      { label: 'Opened', value: 'August 14, 2025, at 6372 Sunset Boulevard in Hollywood.' },
      { label: 'Grand opening', value: 'Robert Glasper, August 14–15, 2025.' },
      { label: 'Role', value: 'Launch and opening content.' },
      { label: 'Photography', value: 'Todd Cooper / @toddcoop.' },
    ],
    notes: [
      { title: 'A Blue Note room in Los Angeles.', body: 'The club’s Sunset Boulevard address gave Blue Note a Hollywood home. My content work followed the club from launch into its opening celebration.' },
      { title: 'Glasper opened the stage.', body: 'Blue Note’s own grand-opening listing names Glasper for August 14–15, 2025. My credited contribution is content for the club launch and opening.' },
    ],
    boundary: 'This chapter documents my content role around the August 2025 opening without claiming responsibility for the venue launch itself.',
    links: [{ label: 'See Blue Note’s opening listing', href: 'https://www.bluenotejazz.com/la/tm-event/robert-glasper-grand-opening-celebration/' }],
  },
  {
    id: 'black-radio-experience',
    name: 'Black Radio Experience',
    kicker: 'Content Director · Napa Valley',
    title: 'Four years with the festival.',
    line: 'Four years as Content Director for Blue Note’s Napa festival, now the Black Radio Experience.',
    grid: 'grid gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.78fr)]',
    figures: [{ src: 'black-radio-experience-stage-clean.png', alt: 'The Black Radio Experience festival stage at night with signage above the performers and a large audience', caption: 'Napa Valley. Supplied photograph, upscaled with AI.', frame: 'native' }],
    film: <CaseFilm {...blackRadioRecap} />,
    facts: [
      { label: 'Festival', value: 'Blue Note Jazz Festival, Napa Valley / Black Radio Experience.' },
      { label: 'Role', value: 'Content Director for four years.' },
      { label: 'Curated by', value: 'Robert Glasper.' },
      { label: 'Recap film', value: 'Performances, conversations and community in Napa Valley. My role across the festival was Content Director; no filming or editing credit is claimed here.' },
    ],
    notes: [
      { title: 'A name with a wider frame.', body: 'In 2024 the Napa festival became the Black Radio Experience. Blue Note’s event now brings jazz, hip-hop, R&B and soul together with food and wine experiences at the Meritage Resort & Spa.' },
      { title: 'Content direction across four years.', body: 'I served as Content Director across multiple festival editions, including the chapter in which the Napa event took on the Black Radio Experience name.' },
    ],
    boundary: 'The recap film shows the scale and setting of the event; this chapter does not claim ticket or audience-growth metrics.',
    links: [
      { label: 'Watch the 2024 recap', href: 'https://www.youtube.com/watch?v=P9wOi_TjPWs&t=7s' },
      { label: 'Watch the 2025 recap', href: 'https://www.youtube.com/watch?v=000xjrlHSnQ' },
      { label: 'See the Black Radio Experience', href: 'https://www.bluenotejazz.com/black-radio-experience/' },
    ],
  },
  {
    id: 'color-of-noize',
    name: 'Color of Noize',
    kicker: 'Tour content · Derrick Hodge',
    title: 'An orchestra on the road.',
    line: 'The Color of Noize film, which I shot and edited, as Derrick Hodge’s Blue Note album grew onto the orchestral stage.',
    figures: [{ src: 'color-of-noize.jpg', alt: 'Derrick Hodge conducting the Color of Noize orchestra on stage', caption: 'Derrick Hodge, Angélique Kidjo, Carnegie Hall. Supplied image.' }],
    facts: [
      { label: 'Artist', value: 'Derrick Hodge.' },
      { label: 'Orchestra', value: 'Color of Noize.' },
      { label: 'Role', value: 'Shot and edited the Color of Noize film; tour content.' },
      { label: 'Also', value: <Link to="/work/derrick-hodge">Derrick Hodge artist site</Link> },
    ],
    notes: [
      { title: 'A project built to expand.', body: 'Blue Note released Color of Noize in 2020 as an album, band and concept by Hodge. Its cross-genre sound later expanded onto orchestral stages.' },
      { title: 'Content around the tour.', body: 'I shot and edited the Color of Noize film and made tour content. Separately, I built Hodge’s artist site preview as part of my work with the Second Son Productions roster.' },
    ],
    boundary: 'Tour content shows how an album and band concept changes on stage, including its orchestral chapter.',
    links: [
      { label: 'Watch the Color of Noize film', href: 'https://www.youtube.com/watch?v=ba3KhYBhMys' },
      { label: 'Explore Color of Noize at Blue Note', href: 'https://www.bluenote.com/derrick-hodge-returns-with-a-new-band-concept-album-color-of-noize-out-june-26/' },
    ],
  },
];

const contextPhotos = [
  { src: 'blue-note-london-arrivals.jpg', alt: 'Guests and a black taxi outside Blue Note London on opening night', caption: 'Opening-night arrivals.', credit: 'Rob Jones' },
  { src: 'blue-note-london-marquee.jpg', alt: 'The illuminated Blue Note London marquee announcing the grand opening', caption: 'The new marquee.', credit: 'Rob Jones' },
  { src: 'blue-note-london-opening.jpg', alt: 'Opening remarks on stage beneath the Blue Note London sign', caption: 'Inside the room.', credit: 'Rob Jones' },
  { src: 'glasper-london-portrait.jpg', alt: 'Robert Glasper in a denim jacket and cap, arms crossed, in front of a blue velvet curtain', caption: 'Glasper in London.', credit: 'Rob Jones' },
];

const artistSites = [
  { name: 'Second Son Productions', line: 'Company and roster site', status: 'Preview', to: '/work/second-son-productions' },
  { name: 'Lalah Hathaway', line: 'Made in Chicago artist site', status: 'Live', to: '/work/lalah-hathaway' },
  { name: 'Derrick Hodge', line: 'Artist site', status: 'Preview', to: '/work/derrick-hodge' },
];

const otherCollaborations = [
  { name: 'Elena Pinderhughes', line: 'Debut album site', status: 'Live', to: '/work/elena-pinderhughes' },
  { name: 'Qmillion', line: 'Producer and mixer portfolio', status: 'Preview', to: '/work/qmillion' },
];

const glance = [
  { label: 'The challenge', value: 'Give each record, residency, venue and festival its own story while keeping Robert Glasper recognizable across all of them.' },
  { label: 'My role', value: 'Several distinct roles across a long collaboration, from the release team to the camera to festival content direction.' },
  { label: 'With', value: 'Second Son Productions · Blue Note · Photography: Todd Cooper, Rob Jones, Frédérique Ménard-Aubin.' },
  { label: 'Status', value: 'Four records released, 2022–2024. Release films published. Ongoing collaboration with Second Son Productions.' },
  { label: 'Context photographs', value: 'Blue Note London held its grand opening on September 23, 2026, and Chief Adjuah is a Second Son Productions artist I continue to work with. These photographs place the work in context; I don’t claim a production role in them.' },
  { label: 'Other artist sites', value: 'Built through Untold.works for people in the same musical circle. Lalah Hathaway’s site is live; its merchandise checkout awaits launch. Each site has its own scope and status.' },
];

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="border-t border-current py-3">
    <dt className="lbl text-[13px]">{label}</dt>
    <dd className="m-0 mt-1 text-[17px] leading-[1.45]">{children}</dd>
  </div>
);

const OutLinks = ({ links }: { links: ExternalLink[] }) => (
  <div className="cs-links">
    {links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pf-link">{link.label} <span aria-hidden="true">↗</span></a>)}
  </div>
);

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

const ChapterFigure = ({ figure, sizes }: { figure: Figure; sizes: string }) => (
  <figure className="cs-figure" data-reveal>
    <div className={`cs-frame${figure.frame ? ` cs-frame--${figure.frame}` : ''}`}>
      <Img src={figure.src} alt={figure.alt} sizes={sizes} />
    </div>
    <figcaption className="cs-cap"><span>{figure.caption}</span></figcaption>
  </figure>
);

const ChapterSection = ({ chapter, index }: { chapter: Chapter; index: number }) => {
  const kicker = <span className="cs-kicker"><span className="gl-chapter-n">{String(index + 1).padStart(2, '0')}</span> {chapter.kicker}</span>;
  const title = <h2 id={`${chapter.id}-title`} className="cs-h2">{chapter.title}</h2>;
  const line = <p className="m-0 max-w-[52ch] text-[18px] leading-[1.55]">{chapter.line}</p>;
  const [single] = chapter.figures;

  if (chapter.figures.length === 1 && !chapter.film) {
    return (
      <section id={chapter.id} className="cs-section gl-chapter" aria-labelledby={`${chapter.id}-title`}>
        <div className="cs-head !mb-0">
          <div className="flex flex-col gap-5">
            <div>{kicker}{title}</div>
            {line}
          </div>
          <ChapterFigure figure={single} sizes="(min-width: 860px) 54vw, 100vw" />
        </div>
      </section>
    );
  }

  return (
    <section id={chapter.id} className="cs-section gl-chapter" aria-labelledby={`${chapter.id}-title`}>
      <div className="cs-head">
        <div>{kicker}{title}</div>
        <div className="flex flex-col gap-2">
          {line}
          {chapter.watch && <OutLinks links={[chapter.watch]} />}
        </div>
      </div>
      <div className={chapter.grid ?? 'grid'}>
        {chapter.figures.map((figure) => <ChapterFigure key={figure.src} figure={figure} sizes="(min-width: 860px) 50vw, 100vw" />)}
        {chapter.film}
      </div>
    </section>
  );
};

export const GlasperBlueNote = () => {
  usePageMeta({
    title: 'Robert Glasper & Blue Note, Untold.works',
    description:
      'Release team on four Robert Glasper records, release films I directed, shot and edited, Robtober and Blue Note Los Angeles content, and four years as Content Director of Blue Note’s Napa festival.',
    path: '/work/robert-glasper-blue-note',
  });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Studio', to: '/studio' }, { label: 'Robert Glasper & Blue Note' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="music-work-title">
          <p className="pf-meta">Releases, films and festivals <span>With Second Son Productions</span></p>
          <div className="cs-hero-grid">
            <h1 id="music-work-title" className="cs-h1">Robert Glasper &amp; Blue Note.</h1>
            <div>
              <p className="cs-lead">Records, films and the rooms where the music lives.</p>
              <nav aria-label="Six chapters on this page" className="gl-jump">
                <ol>
                  {chapters.map((chapter, index) => (
                    <li key={chapter.id}><a href={`#${chapter.id}`}><span>{String(index + 1).padStart(2, '0')}</span> {chapter.name}</a></li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--wide">
            <Img src="robert-glasper-blue-note-at-sea-john-abbott.jpg" alt="Robert Glasper at the piano under pink and blue stage light, his name in neon letters on the screen behind him" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap"><span><strong>Robert Glasper at the piano, Blue Note at Sea.</strong> Photograph: John Abbott / Jazz Cruises.</span></figcaption>
        </figure>

        <CaseOpener
          challenge="Give each record, room and festival its own story, with Glasper recognizable in all of them."
          role="Six roles across a long collaboration, each credited below."
          collaborators={['Second Son Productions', 'Blue Note', 'Photographers credited on each image']}
          scope={['Releases', 'Release films', 'Residency, club and festival content']}
          status={[
            { label: 'Four records, 2022–2024', kind: 'complete' },
            { label: 'Release films', kind: 'complete' },
            { label: 'Ongoing with Second Son Productions', kind: 'in-progress' },
          ]}
        />

        {chapters.map((chapter, index) => <ChapterSection key={chapter.id} chapter={chapter} index={index} />)}

        <section className="cs-dark cs-section" aria-labelledby="context-title">
          <div className="cs-head">
            <div>
              <span className="cs-kicker">Context, not a production credit</span>
              <h2 id="context-title" className="cs-h2">Blue Note London, opening night.</h2>
            </div>
            <p>Blue Note London opened on September 23, 2026, with the Robert Glasper Quartet.</p>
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
            <p>Built through Untold.works.</p>
          </div>
          <div className="grid gap-y-12">
            <div>
              <h3 className="cs-kicker">Second Son Productions and its artists</h3>
              <IndexList items={artistSites} />
            </div>
            <div>
              <h3 className="cs-kicker">Other artists</h3>
              <IndexList items={otherCollaborations} />
            </div>
          </div>
        </section>

        <details className="mb-12 border-y border-current md:mb-16">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <dl className="m-0 grid gap-x-16 md:grid-cols-2">
            {glance.map((item) => <Row key={item.label} label={item.label}>{item.value}</Row>)}
          </dl>
          <div className="mt-6 grid gap-x-16 pb-8 md:grid-cols-2">
            {chapters.map((chapter) => (
              <article key={chapter.id} className="border-t-2 border-current py-6">
                <h3 className="name m-0 text-[clamp(22px,2vw,30px)] leading-[1.08]">{chapter.name}</h3>
                {chapter.id === 'releases' && (
                  <ol className="cs-records mt-4">
                    {records.map((record) => (
                      <li key={record.title}>
                        <span className="cs-records-date">{record.date}</span>
                        <span className="cs-records-title">{record.title}</span>
                        <span className="cs-records-edition">{record.edition}</span>
                        {record.note && <span className="cs-records-note">{record.note}</span>}
                      </li>
                    ))}
                  </ol>
                )}
                <dl className="m-0 mt-4">
                  {chapter.facts.map((fact) => <Row key={fact.label} label={fact.label}>{fact.value}</Row>)}
                </dl>
                {chapter.notes.map((note) => <p key={note.title} className="mt-4 text-[17px] leading-[1.55]"><strong>{note.title}</strong> {note.body}</p>)}
                <p className="mt-4 text-[17px] leading-[1.55]">{chapter.boundary}</p>
                <div className="mt-2"><OutLinks links={chapter.links} /></div>
              </article>
            ))}
          </div>
        </details>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
