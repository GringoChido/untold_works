import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseFilm } from '../../components/CaseFilm';
import { CaseNext } from '../../components/CaseNext';
import { CaseProblem } from '../../components/CaseProblem';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { StudioLoop } from '../../components/PhotoStudioParts';
import { ProjectCard } from '../../components/ProjectCard';
import { entryFor } from '../../data/categories';
import { rRNowFilm } from '../../data/musicMedia';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const records = [
  { date: 'Oct 14, 2022', title: 'Black Radio III Supreme Edition', edition: '3LP colored vinyl', tone: 'colored', note: 'The album won Robert Glasper the Grammy for Best R&B Album.' },
  { date: 'Jun 7, 2024', title: 'Let Go', edition: 'Limited edition silver vinyl', tone: 'silver', note: '' },
  { date: 'Aug 28, 2024', title: 'Code Derivation', edition: 'Limited edition gold vinyl', tone: 'gold', note: '' },
  { date: 'Oct 11, 2024', title: 'Keys to the City Volume One', edition: 'Limited edition translucent blue vinyl', tone: 'blue', note: 'Recorded at Blue Note New York during Robtober.' },
];

const festival = entryFor('/work/black-radio-experience');

type Figure = { src: string; alt: string; caption: string; frame?: 'native' };
type ExternalLink = { label: string; href: string };
/** Each chapter prints on its own riso band. */
type Plate = 'paper' | 'ink' | 'orange' | 'oxblood' | 'blue' | 'sage' | 'teal';
type Chapter = {
  id: string;
  name: string;
  kicker: string;
  title: string;
  line: string;
  plate: Plate;
  chips: string[];
  watch?: ExternalLink;
  figures: Figure[];
  film?: ReactNode;
  /** A silent loop that runs full width above the chapter's pictures. */
  loop?: ReactNode;
  /** A chapter that has its own case page shows that case's card. */
  card?: ReactNode;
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
    plate: 'paper',
    chips: ['Release team', 'Four records', '2022 to 2024'],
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
    plate: 'ink',
    chips: ['Directed, shot and edited', 'Art Science', 'R+R=NOW', 'Made with a camera'],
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
    plate: 'orange',
    chips: ['Season 8', 'October 1 to November 1, 2026', '11 episodes', 'Blue Note New York'],
    grid: 'gl-stretch grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]',
    figures: [
      { src: 'robtober-2026-poster-clean.png', alt: 'Robtober NYC 2026 Season 8 event poster announcing October 1 through November 1 and 11 episodes at Blue Note New York', caption: 'Robtober 2026. Supplied artwork, upscaled with AI.', frame: 'native' },
      { src: 'robtober-blue-note-nyc.jpg', alt: 'Robert Glasper and band on stage at Blue Note New York during Robtober', caption: 'From the Robtober archive. Supplied photograph.', frame: 'native' },
    ],
    facts: [
      { label: 'What it is', value: 'Glasper’s annual October residency.' },
      { label: 'Venue', value: 'Blue Note New York.' },
      { label: '2026 season', value: 'Season 8 · October 1 to November 1, 2026 · 11 episodes.' },
      { label: 'Role', value: 'Residency content across five years, as part of an ongoing collaboration.' },
      { label: 'Artist', value: 'Robert Glasper.' },
    ],
    notes: [
      { title: 'Eleven episodes in New York.', body: 'The 2026 event artwork presents Robtober as Season 8, with 11 episodes across October 1 to November 1. Each chapter brings a new combination of music and collaborators into the room.' },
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
    plate: 'oxblood',
    chips: ['Opened August 14, 2025', '6372 Sunset Boulevard, Hollywood', 'Glasper headlined August 14 and 15'],
    grid: 'gl-club',
    figures: [
      { src: 'blue-note-la-band.jpg', alt: 'The Blue Note Los Angeles stage on opening night: the club’s sign above the band, red velvet curtains and a full room', caption: 'The room on Sunset, opening night. Photograph: Todd Cooper.' },
      { src: 'blue-note-la-glasper.jpg', alt: 'Black-and-white photograph of Robert Glasper performing at the keyboard with a DJ behind him', caption: 'On stage, opening night. Photograph: Todd Cooper.' },
      { src: 'blue-note-la-keys.jpg', alt: 'Robert Glasper at the keyboards under warm light at Blue Note Los Angeles', caption: 'At the keys, opening night. Photograph: Todd Cooper.' },
    ],
    facts: [
      { label: 'Opened', value: 'August 14, 2025, at 6372 Sunset Boulevard in Hollywood.' },
      { label: 'Grand opening', value: 'Robert Glasper, August 14 and 15, 2025.' },
      { label: 'Role', value: 'Launch and opening content.' },
      { label: 'Photography', value: 'Todd Cooper / @toddcoop.' },
    ],
    notes: [
      { title: 'A Blue Note room in Los Angeles.', body: 'The club’s Sunset Boulevard address gave Blue Note a Hollywood home. My content work followed the club from launch into its opening celebration.' },
      { title: 'Glasper opened the stage.', body: 'Blue Note’s own grand-opening listing names Glasper for August 14 and 15, 2025. My credited contribution is content for the club launch and opening.' },
    ],
    boundary: 'This chapter documents my content role around the August 2025 opening without claiming responsibility for the venue launch itself.',
    links: [{ label: 'See Blue Note’s opening listing', href: 'https://www.bluenotejazz.com/la/tm-event/robert-glasper-grand-opening-celebration/' }],
  },
  {
    id: 'blue-note-london',
    name: 'Blue Note London',
    kicker: 'Launch content · Covent Garden',
    title: 'Blue Note London, opening night.',
    line: 'Blue Note opened its first U.K. room in Covent Garden on September 23, 2026, John Coltrane’s 100th birthday. I managed the team behind the launch content, from capture to delivery.',
    plate: 'blue',
    chips: ['Opened September 23, 2026', 'Covent Garden, London', 'John Coltrane’s 100th birthday', 'Glasper headlined opening night'],
    loop: (
      <figure className="cs-figure gl-loop" data-reveal>
        <StudioLoop src="/video/blue-note-london-opening-night.mp4" poster="/images/blue-note-london-opening-night-poster-1280.webp" width={1280} height={640}
          label="A silent loop of opening night at Blue Note London: the marquee, the line outside, the doors, the staff before doors, the band and the crowd filming" />
        <figcaption className="cs-cap"><span>Opening night in twenty seconds: the marquee, the line, the staff before doors, the band. Footage from the launch team I managed.</span></figcaption>
      </figure>
    ),
    grid: 'cs-quad',
    figures: [
      { src: 'blue-note-london-arrivals.jpg', alt: 'Guests and a black taxi outside Blue Note London on opening night', caption: 'Opening-night arrivals. Photograph: Rob Jones.' },
      { src: 'blue-note-london-marquee.jpg', alt: 'The illuminated Blue Note London marquee announcing the grand opening', caption: 'The new marquee. Photograph: Rob Jones.' },
      { src: 'blue-note-london-opening.jpg', alt: 'Opening remarks on stage beneath the Blue Note London sign', caption: 'Inside the room. Photograph: Rob Jones.' },
      { src: 'glasper-london-portrait.jpg', alt: 'Robert Glasper in a denim jacket and cap, arms crossed, in front of a blue velvet curtain', caption: 'Glasper in London. Photograph: Rob Jones.' },
    ],
    facts: [
      { label: 'Opened', value: 'September 23, 2026, in Covent Garden: Blue Note’s first U.K. venue, on John Coltrane’s 100th birthday.' },
      { label: 'Grand opening', value: 'Robert Glasper headlined opening night.' },
      { label: 'Role', value: 'Managed the team that captured, produced and delivered the launch content.' },
      { label: 'Photography', value: 'Rob Jones.' },
    ],
    notes: [
      { title: 'A major push.', body: 'A new club, a new country and a landmark date. The launch content had to be captured, produced and delivered on the night, and my team carried it.' },
    ],
    boundary: 'Photographs by Rob Jones. Film from the launch content team.',
    links: [{ label: 'Read the Jazzwise opening-night review', href: 'https://www.jazzwise.com/content/review/robert-glasper-puts-the-g-in-blue-note-london-s-grand-opening-night' }],
  },
  {
    id: 'black-radio-experience',
    name: 'Black Radio Experience',
    kicker: 'Site, content and socials · Napa Valley',
    title: 'Four years with the festival.',
    line: 'Four years as Content Director for Blue Note’s Napa festival, and the site, content and socials of the Black Radio Experience it became.',
    plate: 'sage',
    chips: ['Four years', 'Content Director', 'Napa Valley'],
    card: festival && <ProjectCard project={festival.project} />,
    figures: [],
    facts: [
      { label: 'Role', value: 'Content Director for four years; the festival’s site, content and socials.' },
      { label: 'Case', value: <Link to="/work/black-radio-experience">Black Radio Experience</Link> },
    ],
    notes: [],
    boundary: 'The festival’s own page carries the site, the recap film and the credits.',
    links: [],
  },
  {
    id: 'color-of-noize',
    name: 'Color of Noize',
    kicker: 'Tour content · Derrick Hodge',
    title: 'An orchestra on the road.',
    line: 'The Color of Noize film, which I shot and edited, as Derrick Hodge’s Blue Note album grew onto the orchestral stage.',
    plate: 'teal',
    chips: ['Shot and edited the film', 'Tour content', 'Derrick Hodge'],
    figures: [{ src: 'color-of-noize.jpg', alt: 'Derrick Hodge conducting the Color of Noize orchestra on stage', caption: 'Derrick Hodge, Angélique Kidjo, Carnegie Hall. Supplied image.' }],
    facts: [
      { label: 'Artist', value: 'Derrick Hodge.' },
      { label: 'Orchestra', value: 'Color of Noize.' },
      { label: 'Role', value: 'Shot and edited the Color of Noize film; tour content.' },
      { label: 'Also', value: <Link to="/work/artist-sites#derrick-hodge">Derrick Hodge artist site</Link> },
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

const artistSites = [
  { name: 'Second Son Productions', line: 'Company and roster site', status: 'Preview', to: '/work/artist-sites#second-son-productions' },
  { name: 'Lalah Hathaway', line: 'Made in Chicago artist site', status: 'Live', to: '/work/lalah-hathaway' },
  { name: 'Derrick Hodge', line: 'Artist site', status: 'Preview', to: '/work/artist-sites#derrick-hodge' },
];

const otherCollaborations = [
  { name: 'Elena Pinderhughes', line: 'Debut album site', status: 'Live', to: '/work/artist-sites#elena-pinderhughes' },
  { name: 'Qmillion', line: 'Producer and mixer portfolio', status: 'Preview', to: '/work/artist-sites#qmillion' },
];

const glance = [
  { label: 'The challenge', value: 'Give each record, residency, venue and festival its own story while keeping Robert Glasper recognizable across all of them.' },
  { label: 'My role', value: 'Several distinct roles across a long collaboration, from the release team to the camera to festival content direction.' },
  { label: 'With', value: 'Second Son Productions · Blue Note · Photography: Todd Cooper, Rob Jones, Frédérique Ménard-Aubin.' },
  { label: 'Status', value: 'Four records released, 2022 to 2024. Release films published. Ongoing collaboration with Second Son Productions.' },
  { label: 'Blue Note London', value: 'Blue Note London opened on September 23, 2026, and I managed the team behind its launch content. Chief Adjuah is a Second Son Productions artist I continue to work with.' },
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
          <span className={`pf-more-role gl-status gl-status--${item.status.toLowerCase()}`}>{item.status}</span>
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

const Vinyl = () => (
  <ol className="gl-vinyl" aria-label="The four records">
    {records.map((record) => (
      <li key={record.title} className={`gl-vinyl--${record.tone}`}>
        <span className="gl-disc" aria-hidden="true" />
        <span className="gl-vinyl-date">{record.date}</span>
        <strong>{record.title}</strong>
        <span>{record.edition}</span>
        {record.note && <span className="gl-vinyl-note">{record.note}</span>}
      </li>
    ))}
  </ol>
);

const ChapterSection = ({ chapter, index }: { chapter: Chapter; index: number }) => {
  const kicker = <span className="cs-kicker rb-tag"><span>{String(index + 1).padStart(2, '0')}</span> {chapter.kicker}</span>;
  const title = <h2 id={`${chapter.id}-title`} className="cs-h2">{chapter.title}</h2>;
  const line = <p className="rb-line">{chapter.line}</p>;
  const chips = <ul className="rb-chips">{chapter.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>;
  const [single] = chapter.figures;
  const side = chapter.card ?? (chapter.figures.length === 1 && !chapter.film ? <ChapterFigure figure={single} sizes="(min-width: 860px) 50vw, 100vw" /> : null);

  return (
    <section id={chapter.id} className={`cs-section gl-chapter rb-band rb-band--${chapter.plate}`} aria-labelledby={`${chapter.id}-title`}>
      {side ? (
        <div className="cs-head rb-side">
          <div className="rb-copy">{kicker}{title}{line}{chips}</div>
          {side}
        </div>
      ) : (
        <>
          <div className="cs-head">
            <div>{kicker}{title}</div>
            <div className="rb-copy">{line}{chips}{chapter.watch && <OutLinks links={[chapter.watch]} />}</div>
          </div>
          {chapter.loop}
          <div className={chapter.grid ?? 'grid'}>
            {chapter.figures.map((figure) => <ChapterFigure key={figure.src} figure={figure} sizes="(min-width: 860px) 50vw, 100vw" />)}
            {chapter.film}
          </div>
        </>
      )}
      {chapter.id === 'releases' && <Vinyl />}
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
          <CaseProblem />
          <div className="cs-hero-grid">
            <h1 id="music-work-title" className="cs-h1">Robert Glasper &amp; Blue Note.</h1>
            <div>
              <p className="cs-lead">Records, films and the rooms where the music lives.</p>
              <nav aria-label="Seven chapters on this page" className="gl-jump">
                <ol>
                  {chapters.map((chapter, index) => (
                    <li key={chapter.id}><a href={`#${chapter.id}`}><i className={`gl-swatch rb-band--${chapter.plate}`} aria-hidden="true" /><span>{String(index + 1).padStart(2, '0')}</span> {chapter.name}</a></li>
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
          role="Six roles across a long collaboration, each credited below."
          collaborators={['Second Son Productions', 'Blue Note', 'Photographers credited on each image']}
          scope={['Releases', 'Release films', 'Residency, club and festival content']}
          status={[
            { label: 'Four records, 2022\u00a0to\u00a02024', kind: 'complete' },
            { label: 'Release films', kind: 'complete' },
            { label: 'Ongoing with Second Son Productions', kind: 'in-progress' },
          ]}
        />

        {chapters.map((chapter, index) => <ChapterSection key={chapter.id} chapter={chapter} index={index} />)}

        <section className="cs-section" aria-labelledby="artist-sites-title">
          <div className="cs-head">
            <h2 id="artist-sites-title" className="cs-h2">Artist sites around the same circle.</h2>
            <p>Built through Untold.works.</p>
          </div>
          <div className="gl-circle">
            <div className="gl-circle-group rb-band--oxblood">
              <h3 className="cs-kicker">Second Son Productions and its artists</h3>
              <IndexList items={artistSites} />
            </div>
            <div className="gl-circle-group rb-band--orange">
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
