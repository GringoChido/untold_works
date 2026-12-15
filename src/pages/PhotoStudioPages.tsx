import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CaseFilm } from '../components/CaseFilm';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Img } from '../components/Img';
import { Layout } from '../components/Layout';
import { Billing, StudioClose, StudioLoop, StudioMore } from '../components/PhotoStudioParts';
import { CardGrid } from '../components/ProjectCard';
import { PromptAnatomy } from '../components/PromptAnatomy';
import { entryFor } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { StudioProduction, StudioQuestions, StudioScope } from '../components/StudioProduction';
import { studioServices, type StudioPath } from '../data/studioServices';
import './PhotoStudio.css';

const TEAM = 'Made by the Billiard Factory and C.L. Bailey creative team. Creative direction by Joshua Semolik.';
const cards = (...pages: string[]) => pages.map((page) => entryFor(page)!.project);

const Service = ({ path, children }: { path: StudioPath; children: ReactNode }) => {
  const { name, proof } = studioServices[path];
  usePageMeta({ ...metadata[path], path });
  return <Layout className="ps-page"><Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Studio', to: '/studio' }, { label: name }]} />
    <main id="main" className="ps-main" onPlayCapture={(event) => {
      if (!(event.target instanceof HTMLVideoElement) || event.target.muted) return;
      event.currentTarget.querySelectorAll('video').forEach((video) => { if (video !== event.target && !video.muted) video.pause(); });
    }}>
      <StudioScope path={path} />
      <StudioProduction path={path} />
      <section className="ps-proof" id="proof" aria-labelledby="ps-proof-title">
        <p className="ps-label">Selected work</p>
        <h2 id="ps-proof-title" className="ps-h2">{proof}</h2>
        {children}
      </section>
      <StudioQuestions path={path} />
      <StudioClose path={path} />
      <StudioMore current={path} />
    </main><Footer /></Layout>;
};

export const PhotoStudioCommercial = () => (
  <Service path="/studio/commercial">
    <article className="ps-piece ps-piece--tall">
      <StudioLoop src="/video/studio-succabone.mp4" poster="/images/studio-succabone-poster-1080.webp" width={720} height={1280}
        label="Succabone Supper Club’s Didn’t Cook spot: guests dance and toast at old house parties under the words Didn’t cook, then a roast and a seafood spread under We did, made with AI" />
      <div className="ps-piece-text">
        <h3>Didn’t cook. We did.</h3>
        <p>We used AI to give the party scenes the look of old home movies. We held back the food until the final reveal so the line “Didn’t cook. We did.” would land with the first shot of the spread.</p>
        <Billing rows={[
          ['Client', 'Succabone Supper Club'],
          ['Film', '0:21, vertical, for social. Shown here without sound.'],
          ['Made', 'With AI, December 2026'],
          ['Creative direction and AI production', 'Joshua Semolik'],
        ]} />
        <Link className="ps-link" to="/work/succabone-supper-club">See the Succabone launch <span aria-hidden="true">→</span></Link>
      </div>
    </article>
    <article className="ps-piece">
      <Link to="/work/c-l-bailey-factory-event" className="ps-film-link">
        <Img src="studio-fe-truck.jpg" alt="A box truck wrapped in the C.L. Bailey Factory Event ad crosses a New York street, a frame from the film made with AI" sizes="(max-width: 899px) 100vw, 62vw" />
        <span className="ps-film-link-cta"><span aria-hidden="true">▶</span> Watch the film on the Factory Event page</span>
      </Link>
      <div className="ps-piece-text">
        <h3>The table keeps finding you.</h3>
        <p>A man keeps putting off buying a pool table. He sees it in the paper, on the train and in the street before it finally appears in his game room.</p>
        <Billing rows={[
          ['Client', 'C.L. Bailey and Billiard Factory'],
          ['Film', '1:05, with sound'],
          ['Made', 'With AI'],
          ['Concept, creative direction and AI production', 'Joshua Semolik'],
          ['Note', 'The outdoor and transit placements were visualized for the film. No media space was booked for those scenes.'],
        ]} />
      </div>
    </article>
    <div className="ps-pair" aria-labelledby="ps-pair-title">
      <h3 id="ps-pair-title">The approved still, then the shot.</h3>
      <p>Watch the taxi cross the frame while the lettering on the billboard holds still. We made this motion test with AI and left it out of the final cut.</p>
      <figure>
        <Img src="studio-fe-corner-still.jpg" alt="A street corner of brick and stone buildings with a C.L. Bailey Factory Event billboard above a corner shop and a yellow taxi crossing" sizes="(max-width: 899px) 100vw, 50vw" />
        <figcaption>The approved still</figcaption>
      </figure>
      <figure>
        <StudioLoop src="/video/studio-corner.mp4" poster="/images/studio-fe-corner-poster-1600.webp" width={1280} height={548} label="The same street corner moving: traffic crosses under the still billboard, a take made with AI" />
        <figcaption>The shot it became</figcaption>
      </figure>
    </div>
    <figure className="ps-wide">
      <StudioLoop src="/video/studio-times-square.mp4" poster="/images/studio-times-square-poster-1600.webp" width={1280} height={548}
        label="Times Square at dusk with a C.L. Bailey Factory Event billboard, a take made with AI" />
      <figcaption>An unused AI take for the C.L. Bailey Factory Event. We visualized the Times Square billboard for the film. No placement was booked.</figcaption>
    </figure>
    <div className="ps-also">
      <p className="ps-label">Also made with AI</p>
      <CardGrid projects={cards('/work/paperboy', '/work/home-field')} heading="h3" />
    </div>
  </Service>
);

export const PhotoStudioCatalog = () => (
  <Service path="/studio/catalog">
    <figure className="ps-split">
      <Img src="studio-cards-catalog.jpg" alt="A leather card case with two decks, a score pad and pencil, photographed on white" sizes="(max-width: 767px) 100vw, 50vw" />
      <Img src="studio-cards-table.jpg" alt="The same card case on a wooden table between three friends laughing over a hand of cards" sizes="(max-width: 767px) 100vw, 50vw" />
      <figcaption>The catalog photo, and the frame we made from it. Made with AI.</figcaption>
    </figure>
    <div id="correction" className="ps-triple">
      <h3>The correction pass.</h3>
      <p>The first pass looked right at a glance. It added a leg in the middle and a cut-out in the side rail. We checked it against the catalog photo, took both out, and only then moved on.</p>
      <figure><Img src="studio-airhockey-catalog.jpg" alt="A rustic wood air hockey table with a black playing surface and two dark trestle legs, photographed on white" sizes="(max-width: 899px) 100vw, 33vw" /><figcaption>The catalog photo</figcaption></figure>
      <figure><Img src="studio-airhockey-first.jpg" alt="Three teenagers play air hockey in a holiday game room; the table has an extra leg in the middle and a cut-out in its side rail" sizes="(max-width: 899px) 100vw, 33vw" /><figcaption>First pass</figcaption></figure>
      <Link to="/work/holiday-gift-guide" className="ps-shipped"><span className="ps-label">Corrected, then approved</span><strong>The fixed frame went live in the Holiday Gift Guide.</strong><span className="ps-link">See it in the campaign <span aria-hidden="true">→</span></span></Link>
    </div>
    <div className="ps-barcart" aria-label="Industrial Bar Cart: product reference, written scene direction and the finished frame">
      <h3>From a product shot to a place in the room.</h3>
      <figure><Img src="prompting-bar-cart-reference.jpg" alt="Industrial Bar Cart product reference with three wood shelves, metal pipe uprights, bottle cradles and casters on a plain background" sizes="(max-width: 899px) 100vw, 33vw" /><figcaption>Product reference</figcaption></figure>
      <blockquote><p className="ps-label">Written scene direction</p>“Pale grey veined marble panels on one wall, smooth grey plaster elsewhere, a herringbone oak floor, tall steel-framed windows.”</blockquote>
      <figure><Img src="prompting-bar-cart-lifestyle.jpg" alt="The Industrial Bar Cart stocked with bottles and glasses beside a black leather sofa in a marble and plaster living room made with AI" sizes="(max-width: 899px) 100vw, 33vw" /><figcaption>The finished frame</figcaption></figure>
    </div>
    <div id="anatomy" className="ps-anatomy">
      <h3>One frame, taken apart.</h3>
      <PromptAnatomy />
    </div>
    <p className="ps-team">{TEAM}</p>
  </Service>
);

const monthFrames = [
  { month: '06', name: 'June', project: 'Custom Built', alt: 'A showroom vignette: a walnut pool table on a striped rug in front of a carved cue rack and a patterned feature wall', stills: 12, clips: 0 },
  { month: '07', name: 'July', project: 'Custom Built', alt: 'A grey pool table with black legs in a showroom, under a bold patchwork painting on a white wall', stills: 203, clips: 1 },
  { month: '08', name: 'August', project: 'Shuffleboard', alt: 'A metal-based pool table and a shuffleboard in a room papered in navy plaid', stills: 252, clips: 59 },
  { month: '09', name: 'September', project: 'Factory Event', alt: 'Two friends laughing on a subway bench under a C.L. Bailey Factory Event poster', stills: 274, clips: 88 },
  { month: '10', name: 'October', project: 'Dining', alt: 'An oak dining pool table set for dinner with a leather bench, in a room of dark floral wallpaper', stills: 342, clips: 87 },
  { month: '11', name: 'November', project: 'Holiday', alt: 'A family passes dishes across a holiday dinner table under string lights', stills: 48, clips: 30 },
];

const rooms = [
  { slug: 'finish-room', alt: 'A black pool table with navy cloth under a cluster of brass and glass pendants, set against dark botanical wallpaper beside a tall window', credit: 'Billiard Factory', width: 1080, height: 603 },
  { slug: 'fall-wall', alt: 'Dark botanical wallpaper in rust and green around a framed landscape painting, with dried oak branches in a stoneware jar beside a pool table', credit: 'Billiard Factory', width: 1100, height: 615 },
  { slug: 'terracotta', alt: 'A Skylar shuffleboard in a terracotta room with arched windows, warm patterned rugs and late afternoon sunlight', credit: 'C.L. Bailey', width: 2000, height: 1493 },
];

export const PhotoStudioEveryMonth = () => (
  <Service path="/studio/every-month">
    <figure className="ps-months">
      <ol>
        {monthFrames.map((frame) => <li key={frame.month}>
          <Img src={`studio-month-${frame.month}.jpg`} alt={frame.alt} sizes="(max-width: 767px) 50vw, 17vw" />
          <span><strong>{frame.name} 2026</strong><em>{frame.project}</em>{frame.stills.toLocaleString('en-US')} stills{frame.clips ? `, ${frame.clips} ${frame.clips === 1 ? 'clip' : 'clips'}` : ''}</span>
        </li>)}
      </ol>
      <figcaption>One AI frame per month for Billiard Factory and C.L. Bailey. The counts cover everything generated in one Higgsfield account, drafts and other projects included.</figcaption>
    </figure>
    <div className="ps-count">
      <p><strong>1,159</strong> stills</p>
      <p><strong>276</strong> clips</p>
      <p>Generated in one Higgsfield account from June 25 to December 8, 2026, drafts included. These totals include work that never went to publication.</p>
    </div>
    <div className="ps-films">
      <h3>One gift list, two launches.</h3>
      <p>We cut the same gift list for two different moments. Compare how the opening, titles and closing offer change between Black Friday and the holiday spot for streaming TV.</p>
      <CaseFilm id="studio-black-friday-film" src="/video/bf-black-friday-tv.mp4" poster="/images/bf-black-friday-tv-title.webp" width={1280} height={720} title="Black Friday Gift Guide" caption="0:30, with sound" />
      <CaseFilm id="studio-holiday-tv-film" src="/video/bf-holiday-tv.mp4" poster="/images/bf-holiday-tv-gift-board.webp" width={1280} height={720} title="Holiday Gift Guide" caption="0:30, with sound, cut for streaming TV" />
      <Billing rows={[
        ['Client', 'Billiard Factory'],
        ['Made', 'With AI'],
        ['Directed by', 'Joshua Semolik'],
      ]} />
    </div>
    <div className="ps-rooms">
      <h3>Rooms that give each launch its look.</h3>
      {rooms.map((room) => <figure key={room.slug}>
        <img src={`/images/photo-video/${room.slug}-900.webp`} srcSet={`/images/photo-video/${room.slug}-480.webp 480w, /images/photo-video/${room.slug}-900.webp 900w, /images/photo-video/${room.slug}-1600.webp 1600w`} sizes="(max-width: 899px) 100vw, 33vw" width={room.width} height={room.height} alt={room.alt} loading="lazy" decoding="async" />
        <figcaption>{room.credit} · Made with AI</figcaption>
      </figure>)}
    </div>
    <div className="ps-also">
      <p className="ps-label">The launches</p>
      <CardGrid projects={cards('/work/c-l-bailey-factory-event', '/work/holiday-gift-guide', '/work/home-field', '/work/content-factory')} heading="h3" max={4} />
    </div>
    <p className="ps-team">{TEAM}</p>
  </Service>
);
