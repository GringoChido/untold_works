import { type ReactNode, useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import '../HomePortfolio.css';
import { Film } from './Film';
import { Residency } from './Residency';
import './Glasper.css';

const home = '../../index.html';

function Chapter({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rg-chapter" id={id} aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>
        <span aria-hidden="true">{index}</span>
        <i aria-hidden="true" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Watch({ video, children }: { video: string; children: ReactNode }) {
  return (
    <a href={'https://www.youtube.com/watch?v=' + video} target="_blank" rel="noopener noreferrer">
      {children} <Arrow direction="ne" />
    </a>
  );
}

function Releases({ visit }: { visit: number }) {
  return (
    <Chapter id="release-films" index="01" title="Between the notes.">
      <div className="rg-pair rg-intro">
        <Film
          key={visit}
          id="band"
          name="R+R=NOW"
          length={51}
          width={1920}
          height={1080}
          file="rr-now.mp4"
          poster="band.webp"
          description="In the R+R=NOW release film, three musicians gather around a phone for a selfie in the studio."
        >
          <Watch video="xxGPdk9Yj_U">Watch with sound</Watch>
        </Film>
        <div>
          <p className="rg-selfie">
            Thirty-two seconds into <i>R+R=NOW</i>, a phone goes up. Three musicians lean in for a selfie.
            You can see the chemistry with the sound off.
          </p>
          <p>
            For Second Son Productions, I directed, shot and edited the release films for{' '}
            <i>ArtScience</i> and <i>R+R=NOW</i>. The job was to introduce the people you hear on the
            records.
          </p>
          <div className="rg-watch">
            <Watch video="wxZb1zpfM7s">Watch ArtScience</Watch>
          </div>
        </div>
      </div>
      <div className="rg-pair rg-releases" id="releases">
        <div>
          <h3>On Glasper’s release team</h3>
          <ul>
            <li>
              Black Radio III Supreme Edition <time>2022</time>
            </li>
            <li>
              Let Go <time>2024</time>
            </li>
            <li>
              Code Derivation <time>2024</time>
            </li>
            <li>
              Keys to the City Volume One <time>2024</time>
            </li>
          </ul>
        </div>
        <figure>
          <div className="rg-sleeves">
            <img
              src="../../glasper/let-go.webp"
              width="500"
              height="500"
              loading="lazy"
              alt="Let Go album cover with the outline of a hand behind pink and blue streaks"
            />
            <img
              src="../../glasper/code-derivation.webp"
              width="500"
              height="500"
              loading="lazy"
              alt="Code Derivation album cover with handwritten equations across Glasper’s face"
            />
          </div>
          <figcaption className="rg-bar">
            <Watch video="jQYjpCC3cyQ">Behind the scenes of Code Derivation</Watch>
          </figcaption>
        </figure>
      </div>
    </Chapter>
  );
}

function Robtober() {
  return (
    <Chapter id="robtober" index="02" title="Robtober.">
      <div className="rg-spread">
        <figure className="rg-brief">
          <blockquote>
            <span>PLEASE GET</span> <span>CROWD</span> <span>SHOTS</span>
          </blockquote>
          <figcaption>
            From the crew brief <span>2023</span>
          </figcaption>
        </figure>
        <figure className="rg-portrait">
          <img
            src="../../glasper/dinner-party.jpg"
            width="2560"
            height="1710"
            loading="lazy"
            alt="A low angle on Robert Glasper behind the keys during Dinner Party’s set"
          />
          <figcaption className="rg-bar">
            <span>Dinner Party, Blue Note New York</span>
            <span>Jamie Sandel</span>
          </figcaption>
        </figure>
      </div>
      <div className="rg-pair rg-coverage">
        <p>
          For Robert Glasper’s October residency at Blue Note New York, the crew covered two sets a night.
          When a surprise guest walked onstage, the shot I wanted was the instant someone in the crowd
          recognized them.
        </p>
        <div>
          <p>
            I used ChatGPT to turn my production notes into a brief for photographers, camera operators
            and editors. It covered everything from rehearsals and backstage conversations to the next
            morning’s photo delivery.
          </p>
          <details>
            <summary>
              Inside the crew brief <Arrow direction="d" />
            </summary>
            <dl>
              <dt>Both sets</dt>
              <dd>
                Get the full band with the Blue Note sign, tight shots of each player and reactions in the
                room. Keep the audio clean and hold each shot for at least ten seconds.
              </dd>
              <dt>Before noon the next day</dt>
              <dd>Deliver 40 edited photographs, 20 vertical and 20 horizontal.</dd>
              <dt>After each block of shows</dt>
              <dd>
                Send Second Son a 90-second vertical cut for social. Collect the raw files, soundboard
                audio and house camera feeds in Google Drive.
              </dd>
            </dl>
          </details>
        </div>
      </div>
      <Residency />
    </Chapter>
  );
}

function Openings({ backToBand }: { backToBand: () => void }) {
  return (
    <Chapter id="blue-note-los-angeles" index="03" title="Opening night happens once.">
      <div className="rg-pair rg-city">
        <h3>A new room on Sunset.</h3>
        <p>
          Robert Glasper headlined the grand opening of Blue Note Los Angeles on August 14 and 15, 2025. I
          created content for the club’s launch and opening night.
        </p>
      </div>
      <figure className="rg-sunset">
        <div className="rg-la-photos">
          <img
            src="../../glasper/los-angeles.webp"
            width="2400"
            height="1800"
            loading="lazy"
            alt="Robert Glasper and the band framed by red curtains at Blue Note Los Angeles"
          />
          <img
            src="../../glasper/los-angeles-glasper.webp"
            width="2400"
            height="1800"
            loading="lazy"
            alt="Glasper smiling at the keyboard with a DJ behind him, in black and white"
          />
          <img
            src="../../glasper/los-angeles-keys.webp"
            width="2400"
            height="1800"
            loading="lazy"
            alt="A side view of Glasper leaning into the keys under blue and amber light"
          />
        </div>
        <figcaption className="rg-bar">
          <span>6372 Sunset Boulevard, Hollywood</span>
          <span>Photographs by Todd Cooper</span>
        </figcaption>
      </figure>
      <div className="rg-pair rg-city">
        <h3>Twenty seconds in London.</h3>
        <div>
          <p>
            A year later, Glasper headlined the opening of Blue Note London. I led the team through
            filming, editing and delivery.
          </p>
          <p>
            The film takes you from the marquee in Covent Garden, past the staff posing for a group photo
            and into the crowd.
          </p>
        </div>
      </div>
      <p className="rg-last">Another phone goes up. This time, it’s pointed at the band.</p>
      <Film
        id="blue-note-london"
        name="Blue Note London"
        length={20}
        width={1280}
        height={640}
        file="london.mp4"
        poster="london-opening-night.jpg"
        endPoster="audience.jpg"
        description="The London launch team’s film follows the queue, staff and band on opening night. It ends on a fan holding a phone up to record the performance."
      >
        <a href="#band" onClick={backToBand}>
          Back to the band <Arrow direction="u" />
        </a>
      </Film>
    </Chapter>
  );
}

export function Glasper() {
  const actions = usePanels();
  const [visit, setVisit] = useState(0);
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main className="rg" id="main" tabIndex={-1}>
        <header>
          <div className="rg-kicker">
            <span>
              Robert Glasper <i /> Blue Note
            </span>
            <span>Second Son Productions</span>
          </div>
          <div className="rg-title">
            <h1>
              Turn the camera <span>around.</span>
            </h1>
            <a href="#release-films" aria-label="Read the story behind the films">
              <Arrow direction="se" />
            </a>
          </div>
          <figure className="rg-hero">
            <img
              src="../../glasper/blue-note-at-sea.webp"
              width="2640"
              height="1760"
              alt="Robert Glasper in profile at the piano under blue and pink light, his name in neon behind him"
              fetchPriority="high"
            />
            <figcaption className="rg-bar">
              <span>Blue Note at Sea</span>
              <span>John Abbott / Jazz Cruises</span>
            </figcaption>
          </figure>
        </header>
        <Releases visit={visit} />
        <Robtober />
        <Openings backToBand={() => setVisit((previous) => previous + 1)} />
        <footer className="rg-bar">
          <a href="../second-son-productions/index.html#selected-work">
            <Arrow direction="u" /> Back to Second Son
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </>
  );
}
