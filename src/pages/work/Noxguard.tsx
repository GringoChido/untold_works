import { CaseNext } from '../../components/CaseNext';
import { CaseOpener } from '../../components/CaseOpener';
import { NoxguardGallery } from '../../components/NoxguardGallery';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const delivered = [
  { name: 'Brand', detail: 'The rebrand across packaged and bulk product touchpoints, from cartons and labels to fleet vehicles.' },
  { name: 'Website', detail: 'A public destination that explains the product to distributors and fleet buyers.' },
  { name: 'Photo and video', detail: 'A campaign showing the product, people and operation buyers are asked to trust.' },
  { name: 'Marketing process', detail: 'Business and marketing processes reorganized so the team could keep producing and using the new brand consistently.' },
];

export const Noxguard = () => {
  usePageMeta({
    title: 'Noxguard, Untold.works',
    description:
      'Through Untold.works, I delivered Noxguard’s rebrand, website, photo and video campaign and marketing-process work. Images shown are concepts.',
    path: '/work/noxguard',
  });
  const reveal = useReveal<HTMLElement>();

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Concept', to: '/concept' }, { label: 'Noxguard' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="noxguard-title">
          <p className="pf-meta">Noxguard <span>Through Untold.works</span></p>
          <div className="cs-hero-grid">
            <h1 id="noxguard-title" className="cs-h1">Noxguard</h1>
            <p className="cs-lead">A rebrand that had to work from the pallet to the sales conversation. Through Untold.works, I delivered the rebrand, website, photo and video campaign and marketing-process work for a diesel exhaust fluid supplier.</p>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--cinema cs-frame--light">
            <Img src="noxguard-truck.jpg" alt="Concept mockup of a Noxguard DEF truck and trailer in the new livery" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap"><span><strong>Fleet-livery concept.</strong> A mockup of the identity on the road, not a photograph of a vehicle in service.</span></figcaption>
        </figure>

        <CaseOpener
          challenge="Distributors and fleet buyers meet one technical product on pallets, containers, trucks and screens. The brand had to be recognizable at every one of those points."
          role="Through Untold.works, I delivered the Noxguard rebrand, website, photo and video campaign and marketing-process work."
          collaborators={['The Noxguard team']}
          scope={['Rebrand for packaged and bulk product', 'Website', 'Photo and video campaign', 'Marketing-process work']}
          status={[
            { label: 'Rebrand, website, photo and video campaign and process work', kind: 'complete' },
            { label: 'Images on this page are concepts and mockups', kind: 'concept' },
          ]}
        />

        <section className="cs-section" aria-labelledby="noxguard-context-title">
          <div className="cs-split">
            <h2 id="noxguard-context-title" className="cs-h2">A technical product, many points of contact.</h2>
            <div className="cs-prose">
              <p>Noxguard supplies diesel exhaust fluid to distributors and fleet customers in packaged and bulk forms. That makes the brand a working system: it has to be recognizable in a warehouse, on the road and during a product conversation, as well as online.</p>
              <p>Packaging, label and fleet-livery concepts were designed to make the product identifiable in the field. The website and the photo and video campaign gave buyers a closer look at the people and operation behind it, and the process work linked that public brand to how the team produced and used its marketing.</p>
            </div>
          </div>
          <dl className="cs-rows mt-[clamp(40px,5vw,72px)]">
            {delivered.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.detail}</dd></div>)}
          </dl>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="noxguard-identity-title">
          <div className="cs-head">
            <h2 id="noxguard-identity-title" className="cs-h2">Identity concepts for the field.</h2>
            <p>Concepts for cartons, labels and uniforms. The website and the photo and video campaign are not reproduced here.</p>
          </div>
          <NoxguardGallery />
        </section>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
