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

type Figure = { src: string; alt: string; caption: string; frame?: 'portrait' | 'wide' };
type ExternalLink = { label: string; href: string };
type Chapter = {
  id: string;
  name: string;
  kicker: string;
  title: string;
  intro: string;
  story?: string;
  figures: Figure[];
  extra?: ReactNode;
  film?: ReactNode;
  facts: { label: string; value: ReactNode }[];
  notes: { eyebrow: string; title: string; body: string }[];
  boundary: string;
  links: ExternalLink[];
};

const chapters: Chapter[] = [
  {
    id: 'releases',
    name: 'Album releases',
    kicker: 'Release team',
    title: 'Four releases with distinct stories and editions.',
    intro: 'I was part of the release team on four Robert Glasper records. Each needed its own identity and physical edition while staying legible as part of his wider catalog.',
    story: 'The records span the Black Radio series, a meditative record, a jazz-and-hip-hop exchange and live Blue Note recordings. The artist store presents them as colored 3LP, silver, gold and translucent-blue vinyl editions. Each release has its own musical premise and physical edition.',
    figures: [{ src: 'glasper-selected-cover-art.png', alt: 'Selected release artwork for Robert Glasper’s Let Go and Code Derivation, shown side by side', caption: 'Selected release artwork for Let Go and Code Derivation. The 2024 dates mark original album releases; the vinyl editions listed are separate physical issues.' }],
    extra: (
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
    ),
    facts: [
      { label: 'Artist', value: 'Robert Glasper' },
      { label: 'Role', value: 'Part of the release team for all four records.' },
      { label: 'Releases', value: 'Black Radio III Supreme Edition, Let Go, Code Derivation and Keys to the City Volume One.' },
      { label: 'Physical editions', value: 'Colored 3LP · silver · gold · translucent blue vinyl.' },
      { label: 'Release content', value: <>Behind the scenes of Code Derivation, Los Angeles: release content, as part of the Code Derivation release team. <a href="https://www.youtube.com/watch?v=jQYjpCC3cyQ" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></> },
    ],
    notes: [
      { eyebrow: 'The arc', title: 'Different projects, one artist.', body: 'Black Radio III extends Robert Glasper’s Grammy-winning series. Let Go turns toward reflective listening; Code Derivation pairs live jazz ideas with producer-led flips; Keys to the City Volume One draws performances from Glasper’s Robtober nights at Blue Note New York.' },
      { eyebrow: 'The editions', title: 'A physical chapter for each release.', body: 'The public artist store lists Black Radio III Supreme Edition as a colored 3LP, Let Go on silver vinyl, Code Derivation on gold vinyl, and Keys to the City Volume One on translucent blue vinyl.' },
    ],
    boundary: 'Distinct release stories and physical editions help each record meet its audience as its own project. This section documents my release-team role across four records; it does not assign unverified sales or production outcomes to me.',
    links: [{ label: 'See Robert Glasper’s releases', href: 'https://robertglasper.com/' }],
  },
  {
    id: 'release-films',
    name: 'Art Science and R+R=NOW release films',
    kicker: 'Directed, shot and edited',
    title: 'Release films behind the camera.',
    intro: 'I directed, shot and edited the release film for the Robert Glasper Experiment’s Art Science and the record-release-and-tour film for R+R=NOW.',
    story: 'Two release films from my earlier camera-led work with Robert Glasper. They are where you can see my camera and editing work within the longer Glasper collaboration.',
    figures: [],
    film: <CaseFilm {...rRNowFilm} caption="I directed, shot and edited the release film. This silent preview runs 27 seconds." />,
    facts: [
      { label: 'Films', value: 'Art Science · R+R=NOW' },
      { label: 'Role', value: 'Directed, shot and edited.' },
      { label: 'Format', value: 'Record release and tour films.' },
      { label: 'Made', value: 'Before AI, with a camera.' },
    ],
    notes: [
      { eyebrow: 'Art Science', title: 'The Robert Glasper Experiment.', body: 'The Art Science piece is a concise release film for the Experiment. My role covered direction, camera and edit, covering the full path from what to shoot to what the final sequence communicates.' },
      { eyebrow: 'R+R=NOW', title: 'A release built to move.', body: 'The R+R=NOW film connects a record release and tour in one short piece. I again directed, shot and edited, carrying the live energy of the project into its public announcement.' },
    ],
    boundary: 'A short release film can translate the sound and energy of a record into something audiences and promoters can share. I carried direction, camera and edit through both pieces, giving each project a coherent visual introduction.',
    links: [
      { label: 'Watch Art Science', href: 'https://www.youtube.com/watch?v=wxZb1zpfM7s' },
      { label: 'Watch R+R=NOW', href: 'https://www.youtube.com/watch?v=xxGPdk9Yj_U' },
    ],
  },
  {
    id: 'robtober',
    name: 'Robtober',
    kicker: 'Residency content · Blue Note New York',
    title: 'Robtober. A room with a changing cast.',
    intro: 'Glasper’s October residency. The 2026 poster lists 11 episodes from October 1 to November 1. I have made content around the residency for five years, as part of my ongoing work with him.',
    story: 'The 2026 poster announces Season 8: October 1–November 1, with 11 episodes at Blue Note New York. My content work around the residency is part of a longer collaboration with Robert Glasper.',
    figures: [
      { src: 'robtober-2026-poster-clean.png', alt: 'Robtober NYC 2026 Season 8 event poster announcing October 1 through November 1 and 11 episodes at Blue Note New York', caption: 'Robtober NYC 2026. Supplied Season 8 artwork, upscaled with AI.', frame: 'portrait' },
      { src: 'robtober-blue-note-nyc.jpg', alt: 'Robert Glasper and band on stage at Blue Note New York during Robtober', caption: 'From the Robtober archive, Blue Note New York. Supplied photograph.' },
    ],
    facts: [
      { label: 'What it is', value: 'Glasper’s annual October residency.' },
      { label: 'Venue', value: 'Blue Note New York.' },
      { label: '2026 season', value: 'Season 8 · October 1–November 1, 2026 · 11 episodes.' },
      { label: 'Role', value: 'Residency content across five years, as part of an ongoing collaboration.' },
      { label: 'Artist', value: 'Robert Glasper.' },
    ],
    notes: [
      { eyebrow: 'The season', title: 'Eleven episodes in New York.', body: 'The 2026 event artwork presents Robtober as Season 8, with 11 episodes across October 1–November 1. Each chapter brings a new combination of music and collaborators into the room.' },
      { eyebrow: 'My part', title: 'Content around the room. An ongoing collaboration.', body: 'I have made content around the residency’s performances for five years. That work continues within my longer relationship with Glasper and sits alongside my release and film projects.' },
    ],
    boundary: 'A residency changes night by night. Returning content work can document collaborators and performances across the season, giving the series a visual record beyond a single announcement poster.',
    links: [{ label: 'See Robtober at Blue Note', href: 'https://www.bluenotejazz.com/nyc/tm-event/robert-glasper-9/' }],
  },
  {
    id: 'blue-note-los-angeles',
    name: 'Blue Note Los Angeles',
    kicker: 'Launch and opening content · Hollywood',
    title: 'A new room on Sunset.',
    intro: 'I made launch and opening content for the club. Glasper headlined its August 2025 grand opening.',
    story: 'Blue Note Los Angeles opened at 6372 Sunset Boulevard in Hollywood on August 14, 2025. Robert Glasper led the grand-opening celebration on August 14 and 15. I made launch and opening content for the new club.',
    figures: [
      { src: 'blue-note-la-glasper.jpg', alt: 'Black-and-white photograph of Robert Glasper performing at the keyboard with a DJ behind him', caption: 'On stage, opening night. Photograph: Todd Cooper / @toddcoop.' },
      { src: 'blue-note-la-keys.jpg', alt: 'Robert Glasper at the keyboards under warm light at Blue Note Los Angeles', caption: 'At the keys, opening night. Photograph: Todd Cooper / @toddcoop.' },
    ],
    facts: [
      { label: 'Opened', value: 'August 14, 2025, in Hollywood.' },
      { label: 'Grand opening', value: 'Robert Glasper, August 14–15, 2025.' },
      { label: 'Role', value: 'Launch and opening content.' },
      { label: 'Photography', value: 'Todd Cooper / @toddcoop.' },
    ],
    notes: [
      { eyebrow: 'The venue', title: 'A Blue Note room in Los Angeles.', body: 'The club’s Sunset Boulevard address gave Blue Note a Hollywood home. My content work followed the club from launch into its opening celebration.' },
      { eyebrow: 'The event', title: 'Glasper opened the stage.', body: 'Blue Note’s own grand-opening listing names Glasper for August 14–15, 2025. My credited contribution is content for the club launch and opening.' },
    ],
    boundary: 'Launch and opening content gave the new Hollywood venue a way to introduce its room and opening artist. This section documents my content role around the August 2025 opening without claiming responsibility for the venue launch itself.',
    links: [{ label: 'See Blue Note’s opening listing', href: 'https://www.bluenotejazz.com/la/tm-event/robert-glasper-grand-opening-celebration/' }],
  },
  {
    id: 'black-radio-experience',
    name: 'Black Radio Experience',
    kicker: 'Content Director · Napa Valley',
    title: 'Four years with the festival.',
    intro: 'Four years as Content Director for Blue Note’s Napa festival, now the Black Radio Experience. Glasper curates the festival, which took the new name in 2024.',
    story: 'I served as Content Director for four years across Blue Note’s Napa Valley festival work. The Blue Note Jazz Festival took the Black Radio Experience name in 2024, with Glasper at the center of its musical direction.',
    figures: [{ src: 'black-radio-experience-stage-clean.png', alt: 'The Black Radio Experience festival stage at night with signage above the performers and a large audience', caption: 'Napa Valley. Supplied festival photograph, upscaled with AI.' }],
    film: <CaseFilm {...blackRadioRecap} caption="The festival recap: performances, conversations and community in Napa Valley. My role across the festival was Content Director; no filming or editing credit is claimed here." />,
    facts: [
      { label: 'Festival', value: 'Blue Note Jazz Festival, Napa Valley / Black Radio Experience.' },
      { label: 'Role', value: 'Content Director for four years.' },
      { label: 'Curated by', value: 'Robert Glasper.' },
    ],
    notes: [
      { eyebrow: 'The change', title: 'A name with a wider frame.', body: 'In 2024 the Napa festival became the Black Radio Experience. Blue Note’s event now brings jazz, hip-hop, R&B and soul together with food and wine experiences at the Meritage Resort & Spa.' },
      { eyebrow: 'The role', title: 'Content direction across four years.', body: 'I served as Content Director across multiple festival editions, including the chapter in which the Napa event took on the Black Radio Experience name.' },
    ],
    boundary: 'Four years as Content Director followed an evolving festival across performances, artists and audience experience. The recap film shows the scale and setting of the event; this section does not claim ticket or audience-growth metrics.',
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
    intro: 'Tour content for Derrick Hodge’s Color of Noize project, where a Blue Note album and band idea expanded onto the orchestral stage.',
    story: 'Color of Noize began as the name of Hodge’s 2020 Blue Note album and live-band concept, and later reached orchestral stages. I made tour content for the project. Separately, I built Hodge’s artist site preview as part of my work with the Second Son Productions roster.',
    figures: [{ src: 'color-of-noize.jpg', alt: 'Derrick Hodge conducting the Color of Noize orchestra on stage', caption: 'Derrick Hodge · Angélique Kidjo · Carnegie Hall. Color of Noize on stage. Supplied image.' }],
    facts: [
      { label: 'Artist', value: 'Derrick Hodge.' },
      { label: 'Orchestra', value: 'Color of Noize.' },
      { label: 'Role', value: 'Color of Noize tour content.' },
      { label: 'Also', value: <Link to="/work/derrick-hodge">Derrick Hodge artist site</Link> },
    ],
    notes: [
      { eyebrow: 'The music', title: 'A project built to expand.', body: 'Blue Note released Color of Noize in 2020 as an album, band and concept by Hodge. Its cross-genre sound later expanded onto orchestral stages.' },
      { eyebrow: 'The work', title: 'Content around the tour.', body: 'I made tour content for Color of Noize. That work connects to the Hodge artist site and the larger Second Son Productions roster.' },
    ],
    boundary: 'Tour content helps audiences see how an album and band concept changes on stage, including its orchestral chapter. The related artist site provides a separate place to explore Hodge’s broader work.',
    links: [
      { label: 'Watch the Color of Noize film', href: 'https://www.youtube.com/watch?v=ba3KhYBhMys' },
      { label: 'Explore Color of Noize at Blue Note', href: 'https://www.bluenote.com/derrick-hodge-returns-with-a-new-band-concept-album-color-of-noize-out-june-26/' },
    ],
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

const ChapterSection = ({ chapter, index }: { chapter: Chapter; index: number }) => (
  <section id={chapter.id} className="cs-section gl-chapter" aria-labelledby={`${chapter.id}-title`}>
    <div className="cs-head">
      <div>
        <span className="cs-kicker"><span className="gl-chapter-n">{String(index + 1).padStart(2, '0')}</span> {chapter.kicker}</span>
        <h2 id={`${chapter.id}-title`} className="cs-h2">{chapter.title}</h2>
      </div>
      <p>{chapter.intro}</p>
    </div>
    <div className={`gl-chapter-body${chapter.figures.length ? '' : ' gl-chapter-body--text'}`}>
      {chapter.figures.length > 0 && (
        <div className="gl-media">
          {chapter.figures.map((figure) => (
            <figure key={figure.src} className="cs-figure" data-reveal>
              <div className={`cs-frame${figure.frame ? ` cs-frame--${figure.frame}` : ''}`}>
                <Img src={figure.src} alt={figure.alt} sizes="(min-width: 860px) 46vw, 100vw" />
              </div>
              <figcaption className="cs-cap"><span>{figure.caption}</span></figcaption>
            </figure>
          ))}
        </div>
      )}
      <div className="gl-text">
        {chapter.story && <p className="gl-story">{chapter.story}</p>}
        {chapter.extra}
        <dl className="cs-rows gl-facts">
          {chapter.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
        <div className="gl-notes">
          {chapter.notes.map((note) => (
            <div key={note.eyebrow}>
              <h3><span>{note.eyebrow}</span> {note.title}</h3>
              <p>{note.body}</p>
            </div>
          ))}
        </div>
        <p className="gl-boundary">{chapter.boundary}</p>
        <div className="cs-links">
          {chapter.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pf-link">{link.label} <span aria-hidden="true">↗</span></a>)}
        </div>
      </div>
    </div>
    {chapter.film && <div className="gl-film">{chapter.film}</div>}
  </section>
);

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
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Story', to: '/story' }, { label: 'Robert Glasper & Blue Note' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="music-work-title">
          <p className="pf-meta">Releases, films and festivals <span>With Second Son Productions</span></p>
          <div className="cs-hero-grid">
            <h1 id="music-work-title" className="cs-h1">Robert Glasper &amp; Blue Note.</h1>
            <div>
              <p className="cs-lead">Records, films and the rooms where the music lives. I worked on four Robert Glasper releases with Second Son Productions, directed release films, and made or directed content for his residency, a new club and a festival.</p>
              <nav aria-label="Six records on this page" className="gl-jump">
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
            <Img src="blue-note-la-band.jpg" alt="Robert Glasper and his band on the red-curtained stage beneath the Blue Note Los Angeles sign" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap"><span><strong>Blue Note Los Angeles, opening night, August 14, 2025.</strong> Robert Glasper and band. Photograph: Todd Cooper / @toddcoop.</span></figcaption>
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
            'Tour content: Derrick Hodge’s Color of Noize',
          ]}
          status={[
            { label: 'Four records released, 2022–2024', kind: 'complete' },
            { label: 'Release films published', kind: 'complete' },
            { label: 'Ongoing collaboration with Second Son Productions', kind: 'in-progress' },
          ]}
        />

        {chapters.map((chapter, index) => <ChapterSection key={chapter.id} chapter={chapter} index={index} />)}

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
