import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CaseNext } from '../components/CaseNext';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { PortfolioFilm } from '../components/PortfolioFilm';
import { PromptAnatomy } from '../components/PromptAnatomy';
import { StopCards, StopNav } from '../components/Stop';
import { ThroughLine } from '../components/ThroughLine';
import { stopBySlug } from '../data/categories';
import { velocityLaunchFilm } from '../data/campaignMedia';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import './PhotoVideo.css';

const assets = '/images/photo-video/';

const photographs = [
  { slug: 'tomahawk', title: 'Make the arrival the moment.', type: 'Food & hospitality', copy: 'Hands, scale and a dark background turn a dish into an entrance.', credit: 'Succabone Supper Club · Image direction', alt: 'A chef carrying a tomahawk steak to the table, its long bone rising above the board against a dark background', width: 1124, height: 1399 },
  { slug: 'pit-lane', title: 'Give the room a character.', type: 'Set design & atmosphere', copy: 'Blue-violet tweed, graphite and warm bronze. A racing reference becomes an entire room.', credit: 'Billiard Factory · AI-created imagery', alt: 'A graphite Skylar pool table beneath a sculptural bronze light, surrounded by blue-violet plaid walls and a Le Mans racing photograph', width: 2400, height: 1340 },
  { slug: 'terracotta', title: 'The light tells it.', type: 'Color & composition', copy: 'Terracotta walls, repeating arches and a low shaft of sun give a shuffleboard a different presence.', credit: 'C.L. Bailey · AI-created imagery', alt: 'A Skylar shuffleboard in a terracotta room with arched windows, warm patterned rugs and late afternoon sunlight', width: 2000, height: 1493 },
  { slug: 'shared-table', title: 'Put us in the middle of it.', type: 'Editorial storytelling', copy: 'An overhead frame full of reaching hands, shared plates and the energy of a dinner together.', credit: 'Succabone Supper Club · Image direction', alt: 'An overhead view of hands reaching across a table filled with colorful dishes and wine', width: 1025, height: 1535 },
] as const;

const process = [
  { number: '01', title: 'Start with the idea.', output: 'Audience · Product · Story', detail: 'I begin with the audience, the product and the story. What should someone notice, feel or understand, and where will the finished asset live?' },
  { number: '02', title: 'Anchor it in the product.', output: 'References · Details · Proportions', detail: 'Product photographs, details, materials and proportions give the work its foundation. I collect the references that the finished image needs to respect.' },
  { number: '03', title: 'Write the image.', output: 'Prompt · Product image', detail: 'I describe the framing, camera position, light, surfaces and atmosphere. Specific choices in the prompt give an image a direction I can review.' },
  { number: '04', title: 'Build the scene.', output: 'Product image · Lifestyle image', detail: 'I inspect the result, adjust the prompt and make another pass. A product image becomes a reference for the room, setting or lifestyle moment around it.' },
  { number: '05', title: 'Give it movement.', output: 'Copy · Storyboard · Motion', detail: 'I develop the copy, storyboard, action and camera movement. A still image becomes a starting frame for a sequence, with pacing and continuity to work through.' },
  { number: '06', title: 'Make the final edit.', output: 'Edit · Sound · Channel versions', detail: 'I choose the takes, shape the sequence and work with sound. Then I adapt the finished piece into shorter cuts, crops and assets for a page, a campaign or social media.' },
] as const;

const studies = [
  { id: 'aberdeen', src: 'prompting-aberdeen-kitchen.jpg', alt: 'Three pale upholstered Aberdeen stools beside a kitchen island, with white timber walls, brass lighting and soft daylight', kind: 'Furniture / AI lifestyle study', title: 'Aberdeen / Morning light.', detail: 'Upholstery, pale oak and daylight give a stool a setting around everyday use.', to: '/work/billiard-factory-and-c-l-bailey', action: 'Explore the furniture work' },
  { id: 'astra', src: 'prompting-astra-bar.jpg', alt: 'A wood Astra home bar in a richly layered room with dark paneling, brass pendants, green seating and a checkerboard floor', kind: 'Furniture / AI lifestyle study', title: 'Astra / After hours.', detail: 'Wood, brass, velvet and warm light build the atmosphere around a home bar.', to: '/work/billiard-factory-and-c-l-bailey', action: 'Explore the furniture work' },
  { id: 'shelf', src: 'prompting-industrial-shelf.jpg', alt: 'An industrial wall shelf in a warm living room with concrete, timber, lounge seating and a green terrace beyond', kind: 'Furniture / AI lifestyle study', title: 'A shelf in the life of a room.', detail: 'Placement, materials and the surrounding furniture make a product feel at home.', to: '/work/billiard-factory-and-c-l-bailey', action: 'Explore the furniture work' },
  { id: 'home-field', src: 'hf-foosball.jpg', alt: 'Two people playing foosball on a sunlit deck beside a home', kind: 'Home Field / AI campaign image', title: 'A game in the afternoon.', detail: 'A Home Field lifestyle scene brings people, a product and an everyday moment together.', to: '/work/home-field', action: 'Explore Home Field' },
] as const;

function Photograph({ slug, alt, width, height, eager = false }: { slug: string; alt: string; width: number; height: number; eager?: boolean }) {
  return <img src={`${assets}${slug}-900.webp`} srcSet={`${assets}${slug}-480.webp 480w, ${assets}${slug}-900.webp 900w, ${assets}${slug}-1600.webp 1600w`} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 60vw, 800px" width={width} height={height} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />;
}

function Film({ src, poster, title }: { src: string; poster: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  return <div className="pv-player">
    <video ref={video} controls playsInline preload="none" poster={assets + poster} width={1280} height={720} aria-label={title} onPlay={() => { setStarted(true); setFailed(false); }} onEnded={() => setStarted(false)} onError={() => setFailed(true)}>
      <source src={src} type="video/mp4" />
      <a href={src}>Watch {title}</a>
    </video>
    {!started && !failed && <button className="pv-film-play" aria-label={`Play ${title}`} onClick={() => { void video.current?.play().catch(() => setFailed(true)); }}><span aria-hidden="true">▷</span>Play film</button>}
    {failed && <p role="status">The player could not load. <a href={src}>Open the film directly</a>.</p>}
  </div>;
}

/** Stop 02. Photography and film, the projects filed here, and how the images and films are made. */
export const PhotoVideo = () => {
  const story = stopBySlug('story');
  usePageMeta({ ...metadata['/story'], path: '/story' });
  const main = useReveal<HTMLElement>();
  const [youtube, setYoutube] = useState<string | null>(null);
  const stopLocalFilms = () => main.current?.querySelectorAll('video').forEach((video) => video.pause());

  return <Layout className="pv-page stop-page"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Story' }]} />
    <main id="main" ref={main} onPlayCapture={(event) => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      main.current?.querySelectorAll('video').forEach((video) => { if (video !== event.target) video.pause(); });
      setYoutube(null);
    }}>
      <section className="pv-hero" aria-labelledby="pv-title">
        <header className="stop-head pv-stop-head">
          <div>
            <span className="stop-head-n">{story.index} / 06 · {story.name}</span>
            <h1 id="pv-title">Make them<br /><em>feel something.</em></h1>
            <p className="pv-second">A photographer’s eye. A filmmaker’s instinct.</p>
          </div>
          <div>
            <p className="stop-head-line">{story.line}</p>
            <p className="stop-head-ai">{story.aiLine}</p>
            <p className="stop-head-count">{story.projects.length} projects</p>
            <p className="pv-byline">Directed by Joshua Semolik<br /><span>Photography. Film. Brand. A new set of tools.</span></p>
          </div>
        </header>
        <div className="pv-opening-scenes">
          <figure className="pv-scene pv-scene--room"><Photograph slug="skylar-evening" alt="Three people playing pool in a dramatic modern room, their movement caught around the dark Skylar table" width={2000} height={1493} eager /><figcaption><strong>After hours.</strong><span>C.L. Bailey · AI-created imagery</span></figcaption></figure>
          <figure className="pv-scene pv-scene--food"><Photograph slug="chef-hands" alt="A chef’s hands carefully finishing a plate beside a pan, photographed from overhead in directional light" width={1025} height={1534} eager /><figcaption><strong>In good hands.</strong><span>Succabone · Image direction</span></figcaption></figure>
          <figure className="pv-scene pv-scene--character"><Photograph slug="paperboy-ride" alt="PaperBoy in a yellow cap and blue shirt riding a red bicycle through golden evening light" width={1080} height={1920} eager /><figcaption><strong>Meet PaperBoy.</strong><span>Big Al’s · AI-assisted film</span></figcaption></figure>
        </div>
        <ThroughLine stop={story} />
      </section>

      <nav className="pv-section-nav" aria-label="On this page"><a href="#projects">The projects</a><a href="#films">Campaign films</a><a href="#imagery">Photography &amp; imagery</a><a href="#how-its-made">How it’s made</a></nav>

      <section id="projects" className="pv-projects" aria-labelledby="pv-projects-title">
        <h2 id="pv-projects-title" className="sr-only">Projects filed under Story</h2>
        <StopCards stop={story} />
      </section>

      <section id="films" className="pv-films pv-section" aria-labelledby="pv-films-title">
        <div className="pv-section-heading" data-reveal><div><p className="pv-kicker">Selected films</p><h2 id="pv-films-title">Give the story<br />somewhere to go.</h2></div><p>Across a city. Into a living room.<br />One direction, carried through a campaign.</p></div>
        <article className="pv-feature-film" data-reveal>
          <Film src="/video/cl-bailey-factory-event.mp4" poster="factory-character.webp" title="C.L. Bailey — The Factory Event" />
          <div className="pv-film-info"><div><p className="pv-kicker">C.L. Bailey · 1:05 · AI-created film</p><h3>The table keeps finding you.</h3></div><div><p>A newspaper. A subway ride. A city full of reminders. A campaign idea carried all the way to the game room.</p><p className="pv-credit">Concept, creative direction &amp; AI production: Joshua Semolik. Outdoor and transit scenes are creative visualizations.</p><Link className="pv-text-link" to="/work/c-l-bailey-factory-event">Explore the campaign</Link></div></div>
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

      <section id="how-its-made" className="pv-made pv-section creative-collection" aria-labelledby="pv-made-title">
        <div className="pv-section-heading" data-reveal>
          <div><p className="pv-kicker">Creative practice <span>Image making with AI</span></p><h2 id="pv-made-title">How the images and films are made.</h2></div>
          <p>I start with the actual product. My years behind a camera guide where the light falls, what the lens sees and when to cut. Here’s how those choices shape an AI-made campaign. Creative direction carries through the making, editing and delivery, then the response informs the next brief.</p>
        </div>

        <div className="prompting-practice-intro">
          <h3 className="name">From an idea to an image.<br />Then into motion.</h3>
          <div><p>The brief called for a bar cart someone might actually reach for. I placed it beside the sofa and checked the shelves, metalwork and casters against the original.</p><p>On the Tierra cue line, the factory’s first renders shifted clay toward burgundy and lost fine details in the patterns. Untold.works supplied full-scale artwork and color targets for the next round.</p><Link to="/work/tierra-cue-line" className="text-link">See the three cue designs ↗</Link></div>
        </div>
        <div className="prompting-furniture-study" aria-label="Industrial Bar Cart: product reference, written scene direction and AI lifestyle image">
          <figure>
            <Img src="prompting-bar-cart-reference.jpg" alt="Industrial Bar Cart product reference with three wood shelves, metal pipe uprights, bottle cradles and casters on a plain background" sizes="(max-width: 899px) 100vw, 35vw" />
            <figcaption><span className="lbl">Product reference</span><strong>Industrial Bar Cart</strong></figcaption>
          </figure>
          <div className="prompting-furniture-direction">
            <p className="lbl">Written scene direction</p>
            <blockquote>“Pale grey veined marble panels on one wall, smooth grey plaster elsewhere, a herringbone oak floor, tall steel-framed windows.”</blockquote>
            <p>The room brief places the cart at the end of a black leather sofa, where it can be used. Materials, light and placement give the product a setting.</p>
            <span className="prompting-furniture-source">Excerpt from the furniture study’s room brief.</span>
          </div>
          <figure>
            <Img src="prompting-bar-cart-lifestyle.jpg" alt="The Industrial Bar Cart stocked with bottles and glasses beside a black leather sofa in an AI-created marble and plaster living room" sizes="(max-width: 899px) 100vw, 35vw" />
            <figcaption><span className="lbl">AI lifestyle image</span><strong>A place in the room</strong></figcaption>
          </figure>
        </div>
        <ol className="creative-collection-process prompting-process" aria-label="Six steps from an idea to a finished film">
          {process.map((step) => <li key={step.number} className="creative-collection-step"><span className="lbl">{step.number}</span><h3 className="name">{step.title}</h3><p>{step.detail}</p><span className="prompting-step-output">{step.output}</span></li>)}
        </ol>

        <div className="creative-collection-section" id="inside-the-prompt">
          <div className="creative-collection-section-head"><div><p className="lbl">Inside the direction</p><h3 className="name">What a precise prompt carries.</h3></div><p>The eye for an image becomes a set of choices I can put into words, test and improve.</p></div>
          <PromptAnatomy />
        </div>

        <div className="creative-collection-section" id="product-to-place">
          <div className="creative-collection-section-head"><div><p className="lbl">Image studies / Product and atmosphere</p><h3 className="name">From product to place.</h3></div><p>Selected AI-made and AI-assisted room studies and campaign scenes explore light, materials, composition and the life around a product.</p></div>
          <div className="creative-collection-images">
            {studies.map((item) => <figure key={item.id} className="creative-collection-image"><Img src={item.src} alt={item.alt} sizes="(max-width: 767px) 100vw, 50vw" className="creative-collection-image-media" /><figcaption className="creative-collection-image-caption"><span className="lbl">{item.kind}</span><h4 className="name creative-collection-item-title">{item.title}</h4><p className="creative-collection-item-detail">{item.detail}</p><Link to={item.to} className="text-link creative-collection-item-link">{item.action}<span aria-hidden="true">↗</span></Link></figcaption></figure>)}
          </div>
        </div>

        <div className="creative-collection-section pv-velocity" id="velocity">
          <div className="creative-collection-section-head"><div><p className="lbl">Product concept film</p><h3 className="name">The Velocity concept film.</h3></div><p>An AI-created product concept film for Billiard Factory’s Velocity Premium Billiard Ball Set.</p></div>
          <article className="creative-collection-film creative-collection-film--portrait pv-velocity-film" aria-labelledby="story-velocity-title">
            <div className="creative-collection-meta"><span className="lbl">Velocity / AI-created product concept film</span><span>0:28</span></div>
            <PortfolioFilm id="story-velocity-ball-launch" src={velocityLaunchFilm.src} mobileSrc={velocityLaunchFilm.mobileSrc} poster={velocityLaunchFilm.poster} width={velocityLaunchFilm.width} height={velocityLaunchFilm.height} label={velocityLaunchFilm.label} controlLabel={velocityLaunchFilm.controlLabel} caption="Velocity / Ball-set reveal" nativeControls autoPlayWhenVisible={false} className="creative-collection-player" />
            <div className="pv-velocity-copy">
              <h4 id="story-velocity-title" className="name creative-collection-item-title">A reveal at a different scale.</h4>
              <p className="creative-collection-item-detail">A branded shipping container opens and oversized billiard balls roll out one by one, so a product you can hold in one hand makes an entrance you can’t miss. The container establishes the scale; when the doors open, the first billiard ball fills the frame.</p>
              <dl className="pv-velocity-facts">
                <div><dt>Film</dt><dd>0:28, vertical</dd></div>
                <div><dt>Type</dt><dd>AI-created product concept</dd></div>
                <div><dt>Product</dt><dd>Velocity Premium Billiard Ball Set</dd></div>
              </dl>
              <a href="https://billiardfactory.com/velocity-ball-set" className="text-link creative-collection-item-link">See the ball set<span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
      </section>

      <StopNav stop={story} />
      <CaseNext next={null} />
    </main><Footer /></Layout>;
};
