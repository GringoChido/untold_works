import { Link } from 'react-router-dom';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { caseSequence } from '../../data/portfolio';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const savorImagery = [
  { src: 'savor-butter.webp', alt: 'Hands slicing blocks of butter on a white cutting board', caption: 'Familiar food first: butter on the board.' },
  { src: 'savor-plated-dish.webp', alt: 'A chef presenting a plated fish dish on a dark speckled ceramic plate', caption: 'A chef’s plate, from the same visual story.' },
];

const succabone = caseSequence.find((item) => item.to === '/work/succabone-supper-club');

export const Savor = () => {
  usePageMeta({
    title: 'Savor, Untold.works',
    description: 'Website and content storytelling for Savor through IDW Studio, including work alongside its Chef Series team.',
    path: '/work/savor',
  });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Savor' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="savor-title">
          <p className="pf-meta">Savor <span>Agency collaboration with IDW Studio</span></p>
          <div className="cs-hero-grid">
            <h1 id="savor-title" className="cs-h1 cs-h1--statement">Explain unfamiliar food technology through familiar food.</h1>
            <p className="cs-lead">Through IDW Studio, I worked on Savor’s website and the story behind its ingredients. The site starts with foods people know, then explains the company’s process and applications so visitors can evaluate an unfamiliar ingredient.</p>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--native">
            <Img src="savor-site.jpg" alt="The live Savor home page introducing fats made from carbon" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap">
            <span><strong>The live website.</strong> Site screenshot; Savor’s imagery, as published on savor.it.</span>
            <a href="https://www.savor.it/" target="_blank" rel="noopener noreferrer">Visit savor.it ↗</a>
          </figcaption>
        </figure>

        <CaseOpener
          challenge="Savor makes fats from carbon. Visitors meeting an unfamiliar ingredient need a familiar way in before the process, mission and evidence."
          role="Website and content storytelling. IDW Studio led the brief, production and post; I worked on the website, content and storytelling."
          collaborators={['IDW Studio led the brief, production and post', 'Savor’s team', 'Chef Series kitchens: Atelier Crenn, SingleThread, ONE65 and Jane the Bakery']}
          scope={['Website story and structure', 'Content storytelling', 'Chef Series content']}
          status={[{ label: 'Website at savor.it', kind: 'live' }]}
        />

        <section className="cs-section" aria-labelledby="savor-story-title">
          <div className="cs-split">
            <h2 id="savor-story-title" className="cs-h2">Start with something people know.</h2>
            <div className="cs-prose">
              <p className="text-[clamp(21px,2vw,27px)] leading-[1.38]">The site moves from what Savor makes to how it works, where it can be used and why the company exists.</p>
              <p>A visitor can begin with a culinary use, then explore process, mission and evidence at their own pace. Food comes before chemistry, so the technical story arrives once there is a reason to read it.</p>
            </div>
          </div>
          <div className="cs-pair mt-[clamp(40px,5vw,72px)]">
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

        <section className="cs-section cs-section--flush" aria-labelledby="chef-title">
          <div className="cs-split">
            <figure className="cs-figure" data-reveal>
              <div className="cs-frame">
                <Img src="savor-chef-series.jpg" alt="Three frames from the Savor Chef Series: croissants, a chef at work and a plated dish" sizes="(min-width: 860px) 45vw, 100vw" />
              </div>
              <figcaption className="cs-cap"><span>Chef Series frames. Production by IDW Studio.</span></figcaption>
            </figure>
            <div>
              <span className="cs-kicker">The wider story</span>
              <h2 id="chef-title" className="cs-h2">Let the kitchen show the product.</h2>
              <div className="cs-prose mt-6">
                <p>The published Chef Series shows chefs using Savor in working kitchens at Atelier Crenn, SingleThread, ONE65 and Jane the Bakery. IDW Studio led the brief, production and post; I worked on the website, content and storytelling.</p>
              </div>
              <div className="cs-links mt-3">
                <Link to="/work/savor-chef-series" className="pf-link">Explore the Chef Series work <span aria-hidden="true">→</span></Link>
                <a href="https://idw.studio/cs/savor" target="_blank" rel="noopener noreferrer" className="pf-link">See IDW Studio’s case <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>

        <CaseNext next={succabone} />
      </main>
      <Footer />
    </Layout>
  );
};
