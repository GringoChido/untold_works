import { CaseNext } from '../../components/CaseNext';
import { CaseProblem } from '../../components/CaseProblem';
import { NoxguardGallery } from '../../components/NoxguardGallery';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const delivered = [
  { name: 'Brand', detail: 'Cartons, labels and fleet vehicles.' },
  { name: 'Website', detail: 'The product, explained for distributors and fleet buyers.' },
  { name: 'Photo and video', detail: 'The people and operation behind the product.' },
  { name: 'Marketing process', detail: 'Processes that keep the brand consistent.' },
];

const details = [
  { label: 'The challenge', text: 'Distributors and fleet buyers meet one technical product on pallets, containers, trucks and screens. The brand had to be recognizable at every one of those points.' },
  { label: 'My role', text: 'Through Untold.works, I delivered the Noxguard rebrand, website, photo and video campaign and marketing-process work.' },
  { label: 'With', text: 'The Noxguard team.' },
  { label: 'Scope', text: 'Rebrand for packaged and bulk product; website; photo and video campaign; marketing-process work.' },
  { label: 'Status', text: 'Rebrand, website, photo and video campaign and process work delivered. Images on this page are concepts and mockups. The website and the photo and video campaign are not reproduced here.' },
  { label: 'The product', text: 'Noxguard supplies diesel exhaust fluid to distributors and fleet customers in packaged and bulk forms. That makes the brand a working system: it has to be recognizable in a warehouse, on the road and during a product conversation, as well as online.' },
  { label: 'The work', text: 'Packaging, label and fleet-livery concepts were designed to make the product identifiable in the field. The website and the photo and video campaign gave buyers a closer look at the people and operation behind it, and the process work linked that public brand to how the team produced and used its marketing.' },
  { label: 'Delivered', text: 'Brand: the rebrand across packaged and bulk product touchpoints, from cartons and labels to fleet vehicles. Website: a public destination that explains the product to distributors and fleet buyers. Photo and video: a campaign showing the product, people and operation buyers are asked to trust. Marketing process: business and marketing processes reorganized so the team could keep producing and using the new brand consistently.' },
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
          <CaseProblem />
          <div className="cs-hero-grid">
            <h1 id="noxguard-title" className="cs-h1">Noxguard</h1>
            <p className="cs-lead">A rebrand that works from the pallet to the sales call. I delivered the rebrand, website and a photo and video campaign for a diesel exhaust fluid supplier.</p>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--cinema cs-frame--light">
            <Img src="noxguard-truck.jpg" alt="Concept mockup of a Noxguard DEF truck and trailer in the new livery" sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap"><span><strong>Fleet-livery concept.</strong> A mockup, not a truck in service.</span></figcaption>
        </figure>

        <section className="cs-section" aria-labelledby="noxguard-context-title">
          <div className="cs-split md:!items-end">
            <h2 id="noxguard-context-title" className="cs-h2">A technical product, many points of contact.</h2>
            <div className="cs-prose">
              <p>The brand has to read in a warehouse, on the road and online.</p>
            </div>
          </div>
          <dl className="cs-rows mt-[clamp(40px,5vw,72px)]">
            {delivered.map((item) => <div key={item.name}><dt>{item.name}</dt><dd>{item.detail}</dd></div>)}
          </dl>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="noxguard-identity-title">
          <div className="cs-head">
            <h2 id="noxguard-identity-title" className="cs-h2">Identity concepts for the field.</h2>
            <p>Concepts for cartons, labels and uniforms.</p>
          </div>
          <NoxguardGallery />
        </section>

        <details className="mb-12 border-y border-current md:mb-16">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <dl className="m-0 grid gap-x-16 pb-8 md:grid-cols-2">
            {details.map((item) => <div key={item.label} className="border-t border-current py-4">
              <dt className="lbl text-[13px]">{item.label}</dt>
              <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
            </div>)}
          </dl>
        </details>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
