import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Arrow } from '../home/Arrow';
import { films, type Film, FilmLink, Shell, Transport, Screening } from './Films';
import { ProductReview } from './ProductReview';
import './Story.css';

const root = '../cut/';
const chapters = ['Campaign film', 'Product imagery', 'Content Factory', 'More AI films'];
function Marker({ number, children }: { number: number; children?: ReactNode }) {
  return (
    <div className="cut-kicker">
      <span>
        <b>0{number}</b>
        <i />
        {chapters[number - 1]}
      </span>
      {children}
    </div>
  );
}

function Corner({playFilm}: {playFilm: () => void}) {
  const clip = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<'still' | 'playing' | 'paused' | 'ended'>('still');
  const [failed, setFailed] = useState(false);
  const meter = useRef<HTMLSpanElement>(null);
  const still = mode === 'still',
    playing = mode === 'playing',
    ended = mode === 'ended';
  const label = playing
    ? 'Pause motion test'
    : ended
      ? 'Replay motion test'
      : still
        ? 'Motion test'
        : 'Resume motion test';
  useEffect(() => {
    const node = clip.current!;
    function pauseWhenHidden() {
      if (document.hidden || document.querySelector('dialog[open]')) node.pause();
    }
    const modal = new MutationObserver(pauseWhenHidden);
    modal.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['open']});
    document.addEventListener('visibilitychange', pauseWhenHidden);
    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) node.pause();
    });
    view.observe(node);
    return () => {
      view.disconnect();
      modal.disconnect();
      document.removeEventListener('visibilitychange', pauseWhenHidden);
    };
  }, []);
  function toggle() {
    const node = clip.current!;
    if (!node.paused) {
      node.pause();
      return;
    }
    if (ended || still) node.currentTime = 0;
    node.play().catch((e) => {
      if (e.name !== 'AbortError') setFailed(true);
    });
  }
  function reset() {
    const node = clip.current!;
    node.pause();
    node.currentTime = 0;
    setMode('still');
  }
  return (
    <figure className="cut-corner">
      <div className="cut-take">
        <img
          fetchPriority="high"
          alt="A yellow cab beneath an imagined C.L. Bailey billboard on a New York street corner."
          src={root + 'corner-1600.webp'}
          sizes="91vw"
          srcSet={[900, 1600, 2400].map((n) => root + 'corner-' + n + '.webp ' + n + 'w').join(', ')}
          width="3168"
          height="1344"
        />
        <video
          ref={clip}
          muted
          playsInline
          preload="none"
          src={root + 'studio-corner.mp4'}
          aria-label="AI motion test of the same corner. Traffic moves under the stationary sign."
          className={still ? 'is-still' : ''}
          onPlaying={() => setMode('playing')}
          onEnded={() => setMode('ended')}
          onPause={() => setMode((old) => (old === 'playing' ? 'paused' : old))}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (meter.current && v.duration)
              meter.current.style.transform = 'scaleX(' + v.currentTime / v.duration + ')';
          }}
        />
        <button onClick={toggle} aria-label={label} className="cut-playframe">
          <Transport pause={playing} replay={ended} />
        </button>
        <span ref={meter} hidden={still} className="cut-meter" />
      </div>
      <figcaption className="cut-line">
        <button type="button" aria-pressed={still} onClick={reset}>
          Still
        </button>
        {failed ? (
          <a className="cut-textlink" href={root + 'studio-corner.mp4'}>
            Open test <Arrow direction="ne" />
          </a>
        ) : (
          <button type="button" onClick={toggle} aria-pressed={!still}>
            {label} &nbsp; / &nbsp; 0:05
          </button>
        )}
        <button type="button" className="cut-feature" aria-haspopup="dialog" onClick={playFilm}>
          Watch film &nbsp; 1:05 <Arrow direction="ne" />
        </button>
      </figcaption>
    </figure>
  );
}

function Background({open}: {open: (film: Film) => void}) {
  const details = useRef<HTMLDetailsElement>(null);
  const reel = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = details.current!;
    function anchor() {
      if (['#we-were-here', '#reel', '#show-robert-glasper'].includes(location.hash)) {
        node.open = true;
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
      }
    }
    anchor();
    window.addEventListener('hashchange', anchor);
    return () => window.removeEventListener('hashchange', anchor);
  }, []);
  return (
    <details ref={details} className="cut-background" onToggle={e=>{
      if(!e.currentTarget.open) reel.current?.pause();
    }}>
      <summary>Studio reel &amp; live action</summary>
      <div className="cut-archive">
        <figure id="reel">
          <video ref={reel} src={root+'reel.mp4'} poster={root+'reel.webp'} controls
            preload="none" muted playsInline aria-label="Studio reel, live action and AI work, silent" />
          <figcaption>Studio reel · 0:15</figcaption>
          <p>Live footage from R+R=NOW and We Were Here alongside AI films for Billiard Factory and Big Al’s.</p>
        </figure>
        <FilmLink film={films[1]} open={f=>{reel.current?.pause();open(f)}} />
        <figure id="we-were-here">
          <a className="cut-poster" href="https://www.youtube.com/watch?v=iQBpjgxBET4"
            target="_blank" rel="noreferrer" aria-label="Watch We Were Here on YouTube, 1 minute 39 seconds">
            <img loading="lazy" decoding="async" width="1280" height="720" src={root+'norcal-1800.webp'}
              srcSet={root+'norcal-900.webp 900w, '+root+'norcal-1800.webp 1280w'}
              sizes="(max-width: 680px) 91vw, 29vw" alt="A grower walks past a red barn at the NorCal farm." />
            <Transport />
          </a>
          <figcaption>We Were Here · 1:39</figcaption>
          <p>NorCal Cannabis Company · Direction</p>
          <a className="cut-textlink" href="https://vimeo.com/353405354" target="_blank" rel="noreferrer">
            Watch on Vimeo <Arrow direction="ne" />
          </a>
        </figure>
      </div>
    </details>
  );
}

export function Studio() {
  const [screen, setScreen] = useState<{film: Film; startAt: number} | null>(null);
  function showFilm(film: Film, startAt = 0) {
    setScreen({film, startAt});
  }
  return (
    <>
      <Shell root="../" />
      <main className="cut cut-stories" id="main" tabIndex={-1}>
        <header>
          <div className="cut-kicker">
            <span>Studio <i /> Images &amp; video</span>
            <a href="#films">More films <Arrow direction="se" /></a>
          </div>
          <div className="cut-title">
            <h1>Storytelling <em>with AI.</em></h1>
            <a href="#motion-test" aria-label="Explore the C.L. Bailey campaign film">
              <Arrow direction="se" />
            </a>
          </div>
          <p className="cut-lead">
            I direct AI films and teach marketing teams to check generated images against the
            products they sell. At Billiard Factory, I designed Content Factory and led the team
            that built it. Marketers now create, review and publish their own posts.
          </p>
        </header>
        <section id="motion-test" aria-labelledby="take-title">
          <Marker number={1}><span>C.L. Bailey</span></Marker>
          <Corner playFilm={() => showFilm(films[0])} />
          <div className="cut-decision">
            <div>
              <h2 id="take-title">He wants a pool table. Now he sees it everywhere.</h2>
              <p>
                For <i>The Factory Event</i>, I used AI to put the same offer in a commuter’s
                morning paper, on the waterfront and inside his train. The ads existed only in the film.
              </p>
              <p>
                The five-second test above started with an approved still. The brief was to move the
                traffic and keep every letter on the billboard in place. This shot stayed out of the final edit.
              </p>
            </div>
            <FilmLink film={films[0]} open={showFilm} />
          </div>
        </section>
        <section id="photography" aria-labelledby="photo-title">
          <Marker number={2}><span>Billiard Factory</span></Marker>
          <h2 id="photo-title">From catalog to connected TV.</h2>
          <ProductReview playSpot={() => showFilm(films[4], 15.8)} />
        </section>
        <section id="production" aria-labelledby="production-title">
          <Marker number={3}><span>C.L. Bailey</span></Marker>
          <div className="cut-production">
            <div>
              <h2 id="production-title">Would you give up your dining room for a pool table?</h2>
              <p>
                The team answered in 16 seconds. The camera stays put as the Viking goes
                from a game of pool to a table set for dinner.
              </p>
              <h3>What the team can repeat</h3>
              <p>
                Content Factory starts with a product reference and a still image. AI generates the
                motion. The software adds the real logo and lettering afterward, keeping both consistent
                across videos.
              </p>
              <p>A team member reviewed and approved this reel before it ran.</p>
              <a className="cut-textlink" href="../work/engine-room/index.html#operation">
                How the team runs a campaign <Arrow direction="ne" />
              </a>
            </div>
            <FilmLink film={films[6]} open={showFilm} />
          </div>
        </section>
        <section id="films" aria-label="More AI films">
          <Marker number={4} />
          <div className="cut-program">
            {[films[2], films[3], films[4], films[5]].map(f=>(
              <FilmLink key={f.id} film={f} open={showFilm} />
            ))}
          </div>
          <Background open={showFilm} />
        </section>
        <footer>
          <a href="../work/index.html"><Arrow direction="u" /> Back to work</a>
          <a href="../contact/index.html">Contact <Arrow direction="ne" /></a>
        </footer>
        {screen && <Screening {...screen} clear={() => setScreen(null)} />}
      </main>
    </>
  );
}
