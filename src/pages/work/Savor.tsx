import { CaseNext } from '../../components/CaseNext';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const savorImagery = [
  { src: 'savor-butter.webp', alt: 'Hands slicing blocks of butter on a white cutting board', caption: 'Butter on the board.' },
  { src: 'savor-plated-dish.webp', alt: 'A chef presenting a plated fish dish on a dark speckled ceramic plate', caption: 'A chef’s plate.' },
];

const details = [
  { label: 'The challenge', value: 'Savor makes fats from carbon. Visitors meeting an unfamiliar ingredient need a familiar way in before the process, mission and evidence.' },
  { label: 'My role', value: 'Website and content storytelling, in close work with Savor.' },
  { label: 'Hired through', value: 'IDW Studio' },
  { label: 'Credit', value: 'IDW Studio led the brief, production and post; I worked on the website, content and storytelling.' },
  { label: 'With', value: 'IDW Studio · Savor’s team · Chef Series kitchens: Atelier Crenn, SingleThread, ONE65 and Jane the Bakery.' },
  { label: 'Scope', value: 'Website story and structure · Content storytelling · Chef Series content.' },
  { label: 'Status', value: 'Website live at savor.it.' },
  { label: 'The website', value: 'The site moves from what Savor makes to how it works, where it can be used and why the company exists. A visitor can begin with a culinary use, then explore process, mission and evidence at their own pace. Food comes before chemistry, so the technical story arrives once there is a reason to read it.' },
  { label: 'Imagery', value: 'Website and food imagery are Savor’s own, as published on savor.it. Chef Series frames are from IDW Studio’s production.' },
];

const chefDetails = [
  { eyebrow: 'The idea', title: 'Show it, don’t claim it.', body: 'Savor makes fats from carbon rather than conventional agricultural inputs. The published Chef Series shows chefs using Savor in working kitchens, rather than asking viewers to accept a technical claim on its own.' },
  { eyebrow: 'The format', title: 'Proof through preparation.', body: 'Each episode follows a chef’s own process, from interviews and kitchen footage to close views of demanding preparations such as laminated pastry, ganache and sabayon. The food gives the ingredient a tangible test.' },
  { eyebrow: 'The series', title: 'Four kitchens, four voices.', body: 'The published series features Juan Contreras at Atelier Crenn, Kyle and Katina Connaughton at SingleThread, Clement Goyffon at ONE65, and Amanda Michael and Drake Jones at Jane the Bakery.' },
  { eyebrow: 'The wider campaign', title: 'Built to travel beyond an episode.', body: 'IDW Studio’s case study also documents short social cuts, motion graphics and a color treatment for the wider series. Shorter social pieces can carry the proof beyond a full episode; the wider production belongs to IDW Studio’s team.' },
];

export const Savor = () => {
  usePageMeta({
    title: 'Savor, Untold.works',
    description: 'Website and content storytelling for Savor through IDW Studio, including work alongside its Chef Series team.',
    path: '/work/savor',
  });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Experience', to: '/experience' }, { label: 'Savor' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="savor-title">
          <p className="pf-meta">Savor <span>Agency collaboration with IDW Studio</span></p>
          <div className="cs-hero-grid">
            <h1 id="savor-title" className="cs-h1 cs-h1--statement">Explain unfamiliar food technology through familiar food.</h1>
            <p className="cs-lead">Savor makes fats from carbon. The site starts with food people know, then explains the process.</p>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--native">
            <Img src="savor-site.jpg" alt="The live Savor home page introducing fats made from carbon" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap">
            <span><strong>The live website.</strong> Savor’s own imagery.</span>
            <a href="https://www.savor.it/" target="_blank" rel="noopener noreferrer">Visit savor.it ↗</a>
          </figcaption>
        </figure>

        <CaseOpener
          challenge="Give visitors a familiar way into an unfamiliar ingredient."
          role="Website and content storytelling. IDW Studio led the brief, production and post."
          collaborators={['IDW Studio', 'Savor’s team', 'Chef Series kitchens']}
          scope={['Website story', 'Content storytelling', 'Chef Series content']}
          status={[{ label: 'Website at savor.it', kind: 'live' }]}
        />

        <section className="cs-section" aria-labelledby="savor-story-title">
          <div className="cs-head">
            <h2 id="savor-story-title" className="cs-h2">Start with something people know.</h2>
            <p>Visitors start with a culinary use, then explore process, mission and evidence.</p>
          </div>
          <div className="cs-pair">
            {savorImagery.map((image) => (
              <figure key={image.src} className="cs-figure" data-reveal>
                <div className="cs-frame">
                  <Img src={image.src} alt={image.alt} sizes="(min-width: 1440px) 650px, (min-width: 620px) 50vw, 100vw" />
                </div>
                <figcaption className="cs-cap"><span>{image.caption} Imagery: Savor.</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="chef-series" className="cs-section cs-section--flush" aria-labelledby="chef-title">
          <div className="cs-head !mb-0">
            <figure className="cs-figure" data-reveal>
              <div className="cs-frame">
                <Img src="savor-chef-series.jpg" alt="Three frames from the Savor Chef Series: croissants, Clement Goyffon at ONE65 and a plated dish" sizes="(min-width: 860px) 45vw, 100vw" />
              </div>
              <figcaption className="cs-cap"><span>Chef Series frames. Production by IDW Studio.</span></figcaption>
            </figure>
            <div className="flex flex-col gap-4">
              <div>
                <span className="cs-kicker">The Chef Series</span>
                <h2 id="chef-title" className="cs-h2">The kitchen shows the product.</h2>
              </div>
              <p className="m-0 max-w-[52ch] text-[18px] leading-[1.55]">Chefs cook with Savor in working kitchens: Atelier Crenn, SingleThread, ONE65 and Jane the Bakery.</p>
              <div className="cs-links">
                <a href="https://idw.studio/cs/savor" target="_blank" rel="noopener noreferrer" className="pf-link">Watch IDW Studio’s case study <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <details className="mb-12 border-y border-current md:mb-16">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <dl className="m-0 grid gap-x-16 md:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className="border-t border-current py-4">
                <dt className="lbl text-[13px]">{item.label}</dt>
                <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mb-8 mt-4 border-b border-current">
            {chefDetails.map((detail) => (
              <article key={detail.eyebrow} className="grid gap-3 border-t border-current py-6 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.82fr)_minmax(0,1.1fr)] md:gap-10">
                <span className="lbl pt-1 text-[13px]">Chef Series · {detail.eyebrow}</span>
                <h3 className="name m-0 text-[clamp(22px,2vw,30px)] leading-[1.08]">{detail.title}</h3>
                <p className="m-0 max-w-[620px] text-[17px] leading-[1.55]">{detail.body}</p>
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
