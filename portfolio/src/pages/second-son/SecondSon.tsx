import { Arrow } from '../home/Arrow';
import { Masthead, Symbols } from '../home/Masthead';
import { usePanels } from '../home/usePanels';
import '../HomePortfolio.css';
import './SecondSon.css';

const roster = 'https://secondsonproductions.netlify.app/';
const stories = [
  ['Lalah Hathaway', 'AI-assisted website & store', 'lalah-hathaway'],
  ['Robert Glasper & Blue Note', 'Release films & concert coverage', 'robert-glasper-blue-note'],
  ['Black Radio Experience', 'Content direction & festival site', 'black-radio-experience'],
];
const sites = [
  ['Elena Pinderhughes', 'https://elenapinderhughes.com/'],
  ['Derrick Hodge', 'https://derrickhodge.netlify.app/'],
  ['Qmillion', 'https://qmillion.netlify.app/'],
];

function Artist({ name, slug, credit, alt, width, height }: {
  name: string; slug: string; credit: string; alt: string; width: number; height: number;
}) {
  return (
    <a className="son-artist" href={roster + 'artists/' + slug}
       aria-label={name + ' — preview artist profile'} target="_blank" rel="noopener noreferrer">
      <span className="son-photo">
        <img src={'../../second-son/' + slug + '.jpg'} width={width} height={height}
          alt={alt} loading="lazy" decoding="async" />
      </span>
      <span className="son-artist-name">{name} <Arrow direction="ne" /></span>
      <span className="son-credit">{credit}</span>
    </a>
  );
}

export function SecondSon() {
  const actions = usePanels();
  return (
    <div id="uw-covers">
      <Symbols />
      <Masthead homeURL="../../index.html" actions={actions} />
      <main className="uw-in son" id="main" tabIndex={-1}>
        <header>
          <div className="son-meta">
            <span><b>02</b><i aria-hidden="true" />Second Son Productions</span>
            <a href="#selected-work">Selected work <Arrow direction="se" /></a>
          </div>
          <h1>Follow the credits.</h1>
          <figure className="son-live">
            <div className="son-stage">
              <a href="../robert-glasper-blue-note/index.html" aria-label="Explore the Robert Glasper &amp; Blue Note case study">
                <img src="../../second-son/glasper-london.webp"
                  srcSet="../../second-son/glasper-london-small.webp 640w, ../../second-son/glasper-london.webp 1320w"
                  sizes="(max-width: 680px) 45vw, 24vw" width={1320} height={1980}
                  alt="Robert Glasper in a denim jacket against blue velvet at Blue Note London."
                  fetchPriority="high" />
              </a>
              <a href="../robert-glasper-blue-note/index.html" aria-label="Explore the Robert Glasper &amp; Blue Note case study">
                <img src="../../second-son/glasper-blue-note-la.webp"
                  srcSet="../../second-son/glasper-blue-note-la-small.webp 1200w, ../../second-son/glasper-blue-note-la.webp 2400w"
                  sizes="(max-width: 680px) 91vw, 43vw" width={2400} height={1800}
                  alt="Glasper sings at the keyboard beneath the Blue Note Los Angeles sign, the band behind him."
                  fetchPriority="high" />
              </a>
              <a href="../lalah-hathaway/index.html" aria-label="Explore the Lalah Hathaway case study">
                <img src="../../second-son/lalah-hathaway.jpg" width={1200} height={1643}
                  alt="Lalah Hathaway smiling and reaching toward the audience at the microphone, in black and white."
                  fetchPriority="high" />
              </a>
            </div>
            <figcaption>
              <div>
                <a href="../robert-glasper-blue-note/index.html">Robert Glasper &amp; Blue Note <Arrow direction="ne" /></a>
              </div>
              <div>
                <a href="../lalah-hathaway/index.html">Lalah Hathaway <Arrow direction="ne" /></a>
              </div>
            </figcaption>
          </figure>
          <p className="son-intro">
            I directed release films and led live crews for Second Son’s artists. Between shows,
            their teams needed a way to reach fans directly. I built artist websites and tools
            to manage signups and merchandise orders.
          </p>
        </header>

        <section className="son-note" aria-labelledby="son-question">
          <figure className="son-record" aria-label="Two artists on the same record">
            <Artist name="Chief Adjuah" slug="chief-adjuah" credit="Bandleader"
              width={1200} height={1800} alt="Chief Adjuah in gold, holding two crossed horns." />
            <Artist name="Elena Pinderhughes" slug="elena-pinderhughes" credit="Featured artist · Flute"
              width={993} height={1440} alt="Elena Pinderhughes playing flute at a microphone." />
            <figcaption>
              <img width={500} height={500} src="../../second-son/stretch-music.jpg"
                alt="Red and black cover of the 2015 album Stretch Music." loading="lazy" />
            </figcaption>
          </figure>
          <div className="son-copy">
            <h2 id="son-question">Who’s on flute?</h2>
            <p>
              A listener can come to <em>Stretch Music</em> for Chief Adjuah and leave
              looking for Elena Pinderhughes.
            </p>
            <p>
              I built a website preview for Second Son’s management team with seven artist profiles.
              The same album appears in Adjuah’s discography and under “Featured On” for
              Pinderhughes. From either profile, a listener can explore other records and look up tour dates.
            </p>
            <a className="ulink" href={roster} target="_blank" rel="noopener noreferrer">
              Preview the roster <Arrow direction="ne" />
            </a>
          </div>
        </section>

        <section id="selected-work" aria-labelledby="son-selected">
          <h2 id="son-selected">Selected work</h2>
          <nav aria-label="Artist and festival case studies">
            {stories.map(([name, role, slug]) => (
              <a key={slug} href={'../' + slug + '/index.html'}>
                <span>{name}</span><small>{role}</small><Arrow direction="ne" />
              </a>
            ))}
          </nav>
          <div className="son-film" id="color-of-noize">
            <h3>Tour film</h3>
            <a href="https://www.youtube.com/watch?v=ba3KhYBhMys" target="_blank" rel="noopener noreferrer">
              <span>Color of Noize</span>
              <small>Derrick Hodge &amp; Angélique Kidjo</small>
              <span>Watch on YouTube <Arrow direction="ne" /></span>
            </a>
          </div>
          <div className="son-sites" id="artist-sites">
            <h3>Artist websites</h3>
            {sites.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                {name}{url.includes('netlify') && <small>Preview</small>} <Arrow direction="ne" />
              </a>
            ))}
          </div>
        </section>
        <footer>
          <a className="son-next" href="../index.html">
            All work <Arrow direction="ne" />
          </a>
          <div className="son-base">
            <a href="../../index.html#uw-second-son"><Arrow direction="u" /> Back to Home</a>
            <a href="mailto:joshua@untold.works">joshua@untold.works <Arrow direction="ne" /></a>
          </div>
        </footer>
      </main>
    </div>
  );
}
