import { Link } from 'react-router-dom';
import type { Stop } from '../data/categories';
import { EMAIL, STUDIO_BRIEF_HREF } from '../site';
import { StudioLoop } from './PhotoStudioParts';

const idea = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Studio idea');
const Talk = () => <a className="ps-btn" href={idea}>Let’s talk about your idea <span aria-hidden="true">↗</span></a>;

export function StudioOpening({ stop }: { stop: Stop }) {
  return <header className="stop-head">
    <div className="story-title">
      <div className="ps-label"><span>{stop.index} / 06</span><h1 id="stop-studio-title">{stop.name}</h1><span className="story-by">Joshua Semolik</span></div>
      <p className="story-question">{stop.pageLine}</p>
    </div>
    <figure className="story-reel" id="reel">
      <StudioLoop eager className="ps-camera-reel" src="/video/studio-story.mp4" poster="/images/studio-story/reel.webp"
        width={1280} height={720} label="Silent Studio reel. Musicians laugh in the studio, a grower walks through a field, a table takes shape, a game comes to life, a rider takes a tumble and a couple toast on their porch." />
      <figcaption>
        <details>
          <summary><span>Studio reel · 0:15</span><span className="story-credits">Film credits</span></summary>
          <p><strong>On camera</strong> · <Link to="/work/robert-glasper-blue-note#release-films">R+R=NOW</Link> for Robert Glasper and Blue Note, directed, shot and edited by Joshua Semolik with Second Son Productions. <Link to="/work/we-were-here">We Were Here</Link> for NorCal Cannabis Company, directed by Joshua Semolik.</p>
          <p><strong>Made with AI</strong> · <Link to="/work/product-films">Custom Built</Link> and <Link to="/work/home-field">Shoot Pool, Not People!</Link> for Billiard Factory. <Link to="/work/paperboy">PaperBoy</Link> for Big Al’s.</p>
        </details>
      </figcaption>
    </figure>
    <div className="story-lead">
      <p>{stop.lead}</p>
      <div className="ps-actions">
        <Talk />
        <a className="ps-link" href="#films">Watch the work ↓</a>
        <a className="ps-link" href="#process">How I work ↓</a>
      </div>
    </div>
  </header>;
}

export function StudioSpot({ onPlay }: { onPlay: () => void }) {
  return <section className="story-spot" id="succabone" aria-labelledby="spot-title">
    <div className="story-spot-text">
      <p className="ps-label">Succabone Supper Club · Film</p>
      <h2 className="ps-h2" id="spot-title">How do you sell a private chef without showing the food?</h2>
      <p>Think about the last time you had people over. How much of the night did you spend in the kitchen?</p>
      <p>I wanted the host in the conga line. So I gave the film the look of an old home movie and saved the food for the punch line.</p>
      <p className="story-payoff">“Didn’t cook. We did.”</p>
      <Link className="ps-link" to="/work/succabone-supper-club">See the Succabone launch <span aria-hidden="true">→</span></Link>
    </div>
    <figure>
      <button className="story-play" type="button" aria-label="Play Didn’t Cook. We Did. for Succabone Supper Club, 21 seconds" onClick={onPlay}>
        <img loading="lazy" decoding="async" width="720" height="1280" src="/images/studio-story/conga.webp" alt="Guests in party hats dance in a conga line through a living room." />
        <span><b aria-hidden="true">▶</b> Play the film · 0:21</span>
      </button>
      <figcaption>Creative direction and AI production by Joshua Semolik</figcaption>
    </figure>
  </section>;
}

const frames = [
  ['strawberry', 'Pink strawberry ice cream melts down the side of a waffle cone in the sun.', 'The craving.', 'For the sidewalk poster, wait for that first drip. Now you can feel how hot it is.'],
  ['window', 'A customer at the window of a turquoise ice cream shop under a striped awning.', 'The place.', 'For the map listing, step back. “Look for the striped awning.”'],
  ['joy', 'A woman in red sunglasses laughs with a pink ice cream cone in her hand.', 'The invitation.', 'This is the one you send to the family group chat. “Same time next Sunday?”'],
];

export function StudioStudy() {
  return <section className="story-study" id="photography" aria-labelledby="study-title">
    <p className="ps-label">Photography · An art direction study made with AI</p>
    <div className="ps-section-head">
      <h2 id="study-title" className="ps-h2">A photograph has a job to do.</h2>
      <p>You run a neighborhood ice cream shop. It’s four o’clock on a hot afternoon. How do you get people to walk over?</p>
    </div>
    <div className="story-frames">
      {frames.map(([name, alt, title, copy], i) => <figure key={name}>
        <img src={'/images/studio-story/' + name + '-960.webp'} width="960" height="1200" alt={alt}
          srcSet={[480, 960].map(w => '/images/studio-story/' + name + '-' + w + '.webp ' + w + 'w').join(', ')}
          sizes="(max-width: 680px) 94vw, (min-width: 1440px) 422px, 31vw" loading="lazy" decoding="async" />
        <figcaption>
          <h3><span className="ps-label">0{i + 1}</span>{title}</h3>
          <p>{copy}</p>
        </figcaption>
      </figure>)}
    </div>
  </section>;
}

export function CameraChoice({ line }: { line?: string }) {
  return <section className="story-camera" id="camera" aria-labelledby="ps-camera-title">
    <figure>
      <img src="/images/studio-story/crew-1200.webp" srcSet="/images/studio-story/crew-640.webp 640w, /images/studio-story/crew-1200.webp 1200w"
        width="1200" height="1500" sizes="(max-width: 860px) 94vw, (min-width: 1440px) 550px, 40vw" loading="lazy" decoding="async"
        alt="From track level, a crew guides a camera dolly across a brick-walled set as a boom operator holds a microphone overhead." />
    </figure>
    <div>
      <p className="ps-label">Camera and AI</p>
      <h2 className="ps-h2" id="ps-camera-title">What deserves to be real?</h2>
      <p>I wanted you in the room with Robert Glasper and R+R=NOW. That shared laugh at the start of the reel is why I keep the camera rolling.</p>
      <p>For Succabone, I wanted a party straight out of a family photo album. AI let me build that world down to the paper hats.</p>
      <p>{line}</p>
    </div>
  </section>;
}

export function StudioInvitation() {
  return <section className="ps-close" aria-labelledby="ps-close-title">
    <div className="ps-close-circle">
      <h2 id="ps-close-title">You don’t need a finished brief.</h2>
      <p>Tell me what you’re making, who it’s for and what you hope they’ll feel. We’ll figure out the first shot together.</p>
      <div className="ps-close-actions">
        <Talk />
        <a className="ps-btn ps-btn--line" href={STUDIO_BRIEF_HREF}>Send a brief <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}
