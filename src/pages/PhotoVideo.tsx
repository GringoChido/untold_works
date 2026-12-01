import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Layout } from '../components/Layout';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { EMAIL } from '../site';
import metadata from '../data/seo.json';
import './PhotoVideo.css';

const assets = '/images/photo-video/';
const projectEmail = `mailto:${EMAIL}?subject=${encodeURIComponent('Photo / video project')}&body=${encodeURIComponent('Hi Joshua,\n\nHere’s what we’re looking to make:\n\nBrand / agency:\nExisting assets:\nTiming and budget:\n\n')}`;
const services = [{ name: 'AI-assisted brand imagery and film', description: 'Creative direction and AI-assisted production for brands and agencies, from existing photography or simple product references to campaign imagery and finished films.', url: '/photography-and-video' }];

const photographs = [
  { slug: 'tomahawk', title: 'Make the arrival the moment.', type: 'Food & hospitality', copy: 'Hands, scale and a dark background turn a dish into an entrance.', credit: 'Succabone Supper Club · Image direction', alt: 'A chef carrying a tomahawk steak to the table, its long bone rising above the board against a dark background', width: 1124, height: 1399 },
  { slug: 'pit-lane', title: 'Give the room a character.', type: 'Set design & atmosphere', copy: 'Blue-violet tweed, graphite and warm bronze. A racing reference becomes an entire room.', credit: 'Billiard Factory · AI-created imagery', alt: 'A graphite Skylar pool table beneath a sculptural bronze light, surrounded by blue-violet plaid walls and a Le Mans racing photograph', width: 2400, height: 1340 },
  { slug: 'terracotta', title: 'Let the light tell it.', type: 'Color & composition', copy: 'Terracotta walls, repeating arches and a low shaft of sun give a shuffleboard a different presence.', credit: 'C.L. Bailey · AI-created imagery', alt: 'A Skylar shuffleboard in a terracotta room with arched windows, warm patterned rugs and late afternoon sunlight', width: 2000, height: 1493 },
  { slug: 'shared-table', title: 'Put us in the middle of it.', type: 'Editorial storytelling', copy: 'An overhead frame full of reaching hands, shared plates and the energy of a dinner together.', credit: 'Succabone Supper Club · Image direction', alt: 'An overhead view of hands reaching across a table filled with colorful dishes and wine', width: 1025, height: 1535 },
] as const;

const process = [
  ['Bring what you have.', 'An idea, a brief, photos or a product. We define what you need and agree on scope and budget.'],
  ['Find the look.', 'I develop the visual direction and an initial selection. We review it together before going further.'],
  ['Make and refine.', 'I create the imagery or film, then refine the product details, consistency and finish.'],
  ['Put it to work.', 'You receive the agreed stills, films, cutdowns and formats, ready for your site and campaign.'],
] as const;

function Photograph({ slug, alt, width, height, eager = false }: { slug: string; alt: string; width: number; height: number; eager?: boolean }) {
  return <img src={`${assets}${slug}-900.webp`} srcSet={`${assets}${slug}-480.webp 480w, ${assets}${slug}-900.webp 900w, ${assets}${slug}-1600.webp 1600w`} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 60vw, 800px" width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />;
}

function Film({ src, poster, title, portrait = false }: { src: string; poster: string; title: string; portrait?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  return <div className={`pv-player${portrait ? ' pv-player--portrait' : ''}`}>
    <video ref={video} controls playsInline preload="none" poster={assets + poster} width={portrait ? 720 : 1280} height={portrait ? 1280 : 720} aria-label={title} onPlay={() => { setStarted(true); setFailed(false); }} onEnded={() => setStarted(false)} onError={() => setFailed(true)}>
      <source src={src} type="video/mp4" />
      <a href={src}>Watch {title}</a>
    </video>
    {!started && !failed && <button className="pv-film-play" aria-label={`Play ${title}`} onClick={() => { void video.current?.play().catch(() => setFailed(true)); }}><span aria-hidden="true">▷</span>Play film</button>}
    {failed && <p role="status">The player could not load. <a href={src}>Open the film directly</a>.</p>}
  </div>;
}

export const PhotoVideo = () => {
  usePageMeta({ ...metadata['/photography-and-video'], path: '/photography-and-video', services });
  const main = useReveal<HTMLElement>();
  const [youtube, setYoutube] = useState<string | null>(null);
  const stopLocalFilms = () => main.current?.querySelectorAll('video').forEach((video) => video.pause());

  return <Layout className="pv-page"><Header crumbs={[{ label: 'Photo / Video' }]} />
    <main id="main" ref={main} onPlayCapture={(event) => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      main.current?.querySelectorAll('video').forEach((video) => { if (video !== event.target) video.pause(); });
      setYoutube(null);
    }}>
      <section className="pv-hero" aria-labelledby="pv-title">
        <div className="pv-hero-copy">
          <p className="pv-kicker">Photo / Video <span>Creative direction × AI</span></p>
          <h1 id="pv-title">Make them<br /><em>feel something.</em></h1>
        </div>
        <div className="pv-hero-brief">
          <p className="pv-intro">Fresh imagery and films for brands and agencies. Bring what you have. I’ll help you see what it can become.</p>
          <div className="pv-actions"><a className="pv-button" href="#paperboy">Explore the work</a><a className="pv-text-link" href={projectEmail}>Talk about a project</a></div>
          <p className="pv-byline">Directed by Joshua Semolik<br /><span>Photography. Film. Brand. A new set of tools.</span></p>
        </div>
        <div className="pv-opening-scenes">
          <figure className="pv-scene pv-scene--room"><Photograph slug="skylar-evening" alt="Three people playing pool in a dramatic modern room, their movement caught around the dark Skylar table" width={2000} height={1493} eager /><figcaption><strong>After hours.</strong><span>C.L. Bailey · AI-created imagery</span></figcaption></figure>
          <figure className="pv-scene pv-scene--food"><Photograph slug="chef-hands" alt="A chef’s hands carefully finishing a plate beside a pan, photographed from overhead in directional light" width={1025} height={1534} eager /><figcaption><strong>In good hands.</strong><span>Succabone · Image direction</span></figcaption></figure>
          <figure className="pv-scene pv-scene--character"><Photograph slug="paperboy-ride" alt="PaperBoy in a yellow cap and blue shirt riding a red bicycle through golden evening light" width={1080} height={1920} eager /><figcaption><strong>Meet PaperBoy.</strong><span>Big Al’s · AI-assisted film</span></figcaption></figure>
        </div>
      </section>

      <nav className="pv-section-nav" aria-label="On this page"><a href="#starting-point">Your starting point</a><a href="#paperboy">From reference to film</a><a href="#films">Campaign films</a><a href="#imagery">Photography &amp; imagery</a><a href="#process">The process</a><a href="#working-together">Working together</a></nav>

      <section id="starting-point" className="pv-start pv-section" aria-labelledby="pv-start-title">
        <div className="pv-heading"><p className="pv-kicker">Start where you are</p><h2 id="pv-start-title">You don’t need<br />it all figured out.</h2></div>
        <div className="pv-start-options">
          <article><h3>Have photos?<br />Let’s take them further.</h3><p>Your studio shoots, lifestyle photography and product images can become new settings, seasonal creative and motion.</p></article>
          <article><h3>Starting fresh?<br />Start simple.</h3><p>I’ll guide you through the references we need. Clear photos from your phone can be enough to get started.</p></article>
          <article><h3>Big idea.<br />Real-world budget.</h3><p>We find a scope that makes sense, establish the look, and build from there. You don’t need to learn the tools.</p></article>
        </div>
      </section>

      <section id="paperboy" className="pv-paperboy" aria-labelledby="pv-paperboy-title">
        <div className="pv-paperboy-story" data-reveal>
          <p className="pv-kicker">Big Al’s / PaperBoy <span>0:56 · Launch film</span></p>
          <h2 id="pv-paperboy-title">An arcade classic.<br />Our own spin.</h2>
          <p>The original Paperboy game was the spark. We built an arcade, created a character and gave Big Al’s a neighborhood story—with the supplied packaging woven into the action.</p>
          <p className="pv-paperboy-direction">Yellow cap. Red bike. Gold chain. A new kind of delivery.</p>
          <p className="pv-credit">Concept, creative direction &amp; AI-assisted film: Joshua Semolik.<br />Game references and packaging artwork supplied.</p>
        </div>
        <div className="pv-paperboy-player" data-reveal><Film src="/video/photo-video/paperboy-final.mp4" poster="paperboy-character.webp" title="PaperBoy — final launch film, directed by Joshua Semolik" portrait /><p className="pv-credit">The finished story · Play with sound</p></div>
        <div className="pv-paperboy-development" aria-label="The creative development of PaperBoy">
          <div className="pv-development-heading"><p className="pv-kicker">From reference to reinvention</p><p>The decisions behind the film.</p></div>
          <div className="pv-development-frames">
            <figure className="pv-development-frame pv-development-frame--reference" data-reveal><img src={`${assets}paperboy-game-reference.webp`} alt="Supplied reference photograph of the original Paperboy arcade cabinet" width={547} height={1080} loading="lazy" /><figcaption><span>01 / The reference</span><h3>Start with the game.</h3><p>The cabinet, the bike and the delivery route set the reference.</p></figcaption></figure>
            <figure className="pv-development-frame pv-development-frame--artwork" data-reveal><img src={`${assets}paperboy-packaging-artwork.webp`} alt="Supplied Big Al’s PaperBoy bag artwork showing the front, back, inside and gusset designs" width={1200} height={846} loading="lazy" /><figcaption><span>02 / The brand assets</span><h3>Bring the packaging in.</h3><p>Supplied bag and box files inform the product details throughout the film.</p></figcaption></figure>
            <figure className="pv-development-frame pv-development-frame--arcade" data-reveal><img src={`${assets}paperboy-created-arcade.webp`} alt="Created arcade setting with Big Al’s neon, a Paperboy machine and the lead character entering the scene" width={941} height={1672} loading="lazy" /><figcaption><span>03 / The world</span><h3>Build our own arcade.</h3><p>A new setting, with Big Al’s neon and a familiar machine at its heart.</p></figcaption></figure>
            <figure className="pv-development-frame pv-development-frame--character" data-reveal><img src={`${assets}paperboy-created-character.webp`} alt="Created PaperBoy character in a yellow cap and gold chain riding a red bicycle loaded with Big Al’s product through a neighborhood" width={1080} height={1920} loading="lazy" /><figcaption><span>04 / The reinterpretation</span><h3>Make the character ours.</h3><p>A new lead, wardrobe and neighborhood cast give the story its own personality.</p></figcaption></figure>
          </div>
        </div>
      </section>

      <section id="films" className="pv-films pv-section" aria-labelledby="pv-films-title">
        <div className="pv-section-heading" data-reveal><div><p className="pv-kicker">Selected films</p><h2 id="pv-films-title">Give the story<br />somewhere to go.</h2></div><p>Across a city. Into a living room.<br />One direction, carried through a campaign.</p></div>
        <article className="pv-feature-film" data-reveal>
          <Film src="/video/cl-bailey-factory-event.mp4" poster="factory-character.webp" title="C.L. Bailey — The Factory Event" />
          <div className="pv-film-info"><div><p className="pv-kicker">C.L. Bailey · 1:05 · AI-created film</p><h3>The table keeps finding you.</h3></div><div><p>A newspaper. A subway ride. A city full of reminders. A campaign idea carried all the way to the game room.</p><p className="pv-credit">Concept, creative direction &amp; AI production: Joshua Semolik. Outdoor and transit scenes are creative visualizations.</p></div></div>
        </article>

        <div className="pv-film-duo">
          <article className="pv-holiday" data-reveal>
            <Film src="/video/bf-holiday-tv.mp4" poster="holiday-family.webp" title="Billiard Factory — Holiday Gift Guide" />
            <p className="pv-kicker">Billiard Factory · 0:30 · AI-created film</p><h3>One idea. More ways to use it.</h3><p>The Holiday Gift Guide, cut for streaming TV. The same direction across imagery, shoppable editorial, social and film.</p><p className="pv-credit">Directed by Joshua Semolik.</p><Link className="pv-text-link" to="/work/holiday-gift-guide">Explore the campaign</Link>
          </article>
          <div className="pv-more-films" data-reveal><p className="pv-kicker">More ways to tell the story</p>
            {[
              { id: 'a6SBB8zyits', title: 'New Arrivals', line: 'A new collection, seen in a new light.', time: '0:31' },
              { id: 'PQPKLvWnTHc', title: 'Shoot Pool, Not People!', line: 'The people and the moments around the table.', time: '0:42' },
            ].map((film) => <article className="pv-youtube" key={film.id}>
              {youtube === film.id ? <iframe src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&playsinline=1&rel=0`} title={film.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button className="pv-youtube-play" onClick={() => { stopLocalFilms(); setYoutube(film.id); }} aria-label={`Play ${film.title}`}><span className="pv-play-symbol" aria-hidden="true">▷</span><span><strong>{film.title}</strong><small>{film.line}</small></span><span className="pv-duration">{film.time}</span></button>}
              <a className="pv-source" href={`https://www.youtube.com/watch?v=${film.id}`} target="_blank" rel="noopener noreferrer">Watch {film.title} on YouTube</a>
            </article>)}
            <p className="pv-credit">Billiard Factory · Film &amp; creative direction</p>
          </div>
        </div>
      </section>

      <section id="imagery" className="pv-imagery pv-section" aria-labelledby="pv-imagery-title">
        <div className="pv-section-heading" data-reveal><div><p className="pv-kicker">Photography &amp; imagery</p><h2 id="pv-imagery-title">Every frame<br />has a job.</h2></div><p>Create an appetite. Set a mood. Invite someone in.<br />The choices in the image do the talking.</p></div>
        <div className="pv-photo-grid">{photographs.map((photo) => <figure key={photo.slug} className={`pv-photo pv-photo--${photo.slug}`} data-reveal><Photograph {...photo} /><figcaption><span>{photo.type}</span><h3>{photo.title}</h3><p>{photo.copy}</p><small>{photo.credit}</small></figcaption></figure>)}</div>
        <div className="pv-library-note" data-reveal><h3>A complete visual language.</h3><p>Every photograph and video on the C.L. Bailey website was created with AI. One direction, carried across an entire site.</p><a className="pv-text-link" href="https://clbailey.com/" target="_blank" rel="noopener noreferrer">Explore C.L. Bailey</a></div>
        <p className="pv-related">Succabone combines supplied photography, AI-assisted image work and finishing. <Link to="/work/succabone-supper-club">Explore the creative direction</Link>.</p>
      </section>

      <section id="process" className="pv-process pv-section" aria-labelledby="pv-process-title">
        <div className="pv-section-heading" data-reveal><div><p className="pv-kicker">The process</p><h2 id="pv-process-title">Here’s how<br />we get there.</h2></div><p>We agree on the direction first.<br />Then I carry it through the details.</p></div>
        <ol className="pv-process-steps">{process.map(([title, copy]) => <li key={title} data-reveal><h3>{title}</h3><p>{copy}</p></li>)}</ol>
        <p className="pv-process-note">Higgsfield, Adobe Premiere and the tools the idea calls for. Direction and finishing by me.</p>
      </section>

      <section id="working-together" className="pv-together pv-section" aria-labelledby="pv-together-title">
        <div className="pv-about" data-reveal><p className="pv-kicker">Why work with me</p><h2 id="pv-together-title">A photographer’s eye.<br />A filmmaker’s instinct.</h2><p>I’m Joshua Semolik. I bring photography, filmmaking and brand experience to the composition, the light, the story—and the details that make the work yours.</p><Link className="pv-text-link" to="/about">More about Joshua</Link></div>
        <div className="pv-partnerships" data-reveal><article><h3>For brands</h3><p>A direct creative partner, from the first idea to the finished images and films.</p></article><article><h3>For agencies</h3><p>Bring me into your team to develop a direction or produce work within an established campaign.</p></article></div>
      </section>
      <section id="imagine" className="pv-close" aria-labelledby="pv-close-title">
        <img className="pv-close-image" src={`${assets}meadow-invitation-1200.webp`} srcSet={`${assets}meadow-invitation-640.webp 640w, ${assets}meadow-invitation-1200.webp 1200w, ${assets}meadow-invitation-1920.webp 1920w`} sizes="100vw" width={1920} height={1080} alt="A dining table set for guests in an open meadow, with trees and evening light beyond" loading="lazy" decoding="async" />
        <div className="pv-close-inner">
          <div className="pv-close-copy" data-reveal><p className="pv-kicker">Your story comes next.</p><h2 id="pv-close-title">What are<br />you imagining?</h2><p className="pv-close-invitation">Bring the photos. Bring the product.<br />Or bring the idea you haven’t quite figured out.</p><a className="pv-button" href={projectEmail}>Tell me about your project</a></div>
          <div className="pv-close-colophon"><a className="pv-close-email" href={`mailto:${EMAIL}`}>{EMAIL}</a><span>Succabone Supper Club · Image direction</span></div>
        </div>
      </section>
    </main><Footer /></Layout>;
};
