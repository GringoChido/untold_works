import { CaseFilm } from '../../components/CaseFilm';
import { CaseNext } from '../../components/CaseNext';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Layout } from '../../components/Layout';
import metadata from '../../data/seo.json';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';
import './PaperBoy.css';

const assets = '/images/photo-video/';

const steps = [
  { key: 'reference', step: '01 / The reference', title: 'Start with the game.', copy: 'The cabinet, the bike and the delivery route set the reference.', src: 'paperboy-game-reference.webp', alt: 'Supplied reference photograph of the original Paperboy arcade cabinet', width: 547, height: 1080 },
  { key: 'artwork', step: '02 / The brand assets', title: 'Bring the packaging in.', copy: 'Supplied bag and box files inform the product details throughout the film.', src: 'paperboy-packaging-artwork.webp', alt: 'Supplied Big Al’s PaperBoy bag artwork showing the front, back, inside and gusset designs', width: 1200, height: 846 },
  { key: 'arcade', step: '03 / The world', title: 'Build Big Al’s an arcade.', copy: 'A new setting, with Big Al’s neon and a familiar machine at its heart.', src: 'paperboy-created-arcade.webp', alt: 'Created arcade setting with Big Al’s neon, a Paperboy machine and the lead character entering the scene', width: 941, height: 1672 },
  { key: 'character', step: '04 / The reinterpretation', title: 'Make the character Big Al’s own.', copy: 'A new lead, wardrobe and neighborhood cast give the story its own personality.', src: 'paperboy-created-character.webp', alt: 'Created PaperBoy character in a yellow cap and gold chain riding a red bicycle loaded with Big Al’s product through a neighborhood', width: 1080, height: 1920 },
] as const;

const facts = [
  { label: 'Client', value: 'Big Al’s' },
  { label: 'Film', value: '0:56 launch film, vertical' },
  { label: 'Credit', value: 'Concept, creative direction & AI-assisted film' },
] as const;

/** PaperBoy for Big Al’s: an arcade classic, carried from the reference to a finished launch film. */
export const PaperBoy = () => {
  usePageMeta({ ...metadata['/work/paperboy'], path: '/work/paperboy' });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Story', to: '/story' }, { label: 'PaperBoy for Big Al’s' }]} />
      <main id="main" ref={reveal} className="cs-page pb-page flex flex-col">
        <section className="pb-story" aria-labelledby="paperboy-title">
          <div className="pb-story-copy">
            <p className="pf-meta">Big Al’s / PaperBoy <span>0:56 · Launch film</span></p>
            <h1 id="paperboy-title" className="cs-h1">An arcade classic, with a new spin.</h1>
            <p className="cs-lead">The original Paperboy game was the spark. I built an arcade, created a character and gave Big Al’s a neighborhood story, with the supplied packaging woven into the action.</p>
            <p className="pb-direction">Yellow cap. Red bike. Gold chain. A new kind of delivery.</p>
            <p className="pb-credit">Concept, creative direction &amp; AI-assisted film: Joshua Semolik.<br />Game references and packaging artwork supplied.</p>
            <dl className="pb-facts">
              {facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
          </div>
          <div className="pb-player">
            <CaseFilm id="paperboy-launch-film" src="/video/photo-video/paperboy-final.mp4" poster={`${assets}paperboy-character.webp`} width={720} height={1280} title="PaperBoy / Final launch film" caption="The finished story · Play with sound" />
          </div>
        </section>

        <section className="cs-section pb-development" aria-labelledby="paperboy-development-title">
          <div className="cs-head">
            <div>
              <span className="cs-kicker">From reference to reinvention</span>
              <h2 id="paperboy-development-title" className="cs-h2">The decisions behind the film.</h2>
            </div>
            <p>Two supplied starting points, the game and the packaging, then the world and the character built around them.</p>
          </div>
          <div className="pb-frames">
            {steps.map((item) => (
              <figure key={item.key} className={`pb-frame pb-frame--${item.key}`} data-reveal>
                <div className="pb-frame-media"><img src={assets + item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" /></div>
                <figcaption>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
