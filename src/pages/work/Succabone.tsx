import { CaseNext } from '../../components/CaseNext';
import { CaseProblem } from '../../components/CaseProblem';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { Layout } from '../../components/Layout';
import { succaboneCase, succaboneMedia, succaboneSections } from '../../data/caseCopySuccabone';
import metadata from '../../data/seo.json';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useReveal } from '../../hooks/useReveal';
import './CasePages.css';

const [liveSite, journal] = succaboneCase.links;
const { opener } = succaboneCase;
const statusKinds = { live: 'Live', prepared: 'Prepared', 'in-progress': 'In progress' } as const;
const glance = [
  { label: 'The challenge', text: 'A new private-chef business needed people to understand what it offers, who will cook and how to start planning a dinner at home.' },
  { label: 'With', text: opener.collaborators.join('. ') + '.' },
  { label: 'Scope', text: opener.scope.join(' · ') },
  { label: 'AI in the work', text: opener.ai },
];

type Shot = { src: string; alt: string; step: string; note: string; caption: string };

const PairFigure = ({ shot, frame, link }: { shot: Shot; frame: string; link?: { label: string; href: string } }) => (
  <figure className="cs-figure" data-reveal>
    <p className="cs-pair-step">{shot.step} <span>{shot.note}</span></p>
    <div className={`cs-frame ${frame}`}>
      <Img src={shot.src} alt={shot.alt} sizes="(min-width: 1440px) 650px, (min-width: 620px) 50vw, 100vw" />
    </div>
    <figcaption className="cs-cap">
      <span>{shot.caption}</span>
      {link && <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>}
    </figcaption>
  </figure>
);

export const Succabone = () => {
  usePageMeta({ ...metadata['/work/succabone-supper-club'], path: '/work/succabone-supper-club' });
  const reveal = useReveal<HTMLElement>();
  const { site, mark, journal: journalShot, cocktails, carousel, inquiry } = succaboneMedia;

  return (
    <Layout className="offer-site">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: 'Websites', to: '/websites' }, { label: 'Succabone Supper Club' }]} />
      <main id="main" ref={reveal} className="cs-page flex flex-col">
        <section className="cs-hero" aria-labelledby="succabone-title">
          <p className="pf-meta">Succabone Supper Club <span>{succaboneSections.meta} · {opener.period}</span></p>
          <CaseProblem />
          <div className="cs-hero-grid">
            <h1 id="succabone-title" className="cs-h1">{succaboneCase.headline}</h1>
            <p className="cs-lead">{succaboneCase.lead}</p>
          </div>
        </section>

        <figure className="cs-figure">
          <div className="cs-frame cs-frame--screen">
            <Img src={site.src} alt={site.alt} sizes="(min-width: 1440px) 1312px, 100vw" eager fetchPriority="high" />
          </div>
          <figcaption className="cs-cap">
            <span>{site.caption}</span>
            <a href={liveSite.href} target="_blank" rel="noopener noreferrer">Explore succabonesupperclub.com ↗</a>
          </figcaption>
        </figure>

        <CaseOpener {...succaboneSections.opener} />

        <section className="cs-section" aria-labelledby="succabone-invitation-title">
          <div className="cs-head !mb-0">
            <div className="flex flex-col gap-4">
              <h2 id="succabone-invitation-title" className="cs-h2">{succaboneCase.storyTitle}</h2>
              <h3 className="cs-h3 mt-2">{succaboneSections.invitation.title}</h3>
              <p className="m-0 max-w-[52ch] text-[18px] leading-[1.55]">{succaboneCase.story}</p>
            </div>
            <figure className="cs-figure" data-reveal>
              <div className="cs-frame cs-frame--screen">
                <Img src={inquiry.src} alt={inquiry.alt} sizes="(min-width: 1440px) 740px, (min-width: 860px) 55vw, 100vw" />
              </div>
              <figcaption className="cs-cap"><span>{inquiry.caption}</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="succabone-identity-title">
          <div className="cs-head">
            <h2 id="succabone-identity-title" className="cs-h2">{succaboneSections.identity.title}</h2>
            <p>{succaboneSections.identity.text}</p>
          </div>
          <div className="cs-pair cs-pair--aligned" role="group" aria-label="The Marrow mark and the At the Table journal">
            <PairFigure shot={mark} frame="cs-frame--screen cs-frame--light cs-frame--mark" />
            <PairFigure shot={journalShot} frame="cs-frame--screen" link={journal} />
          </div>
        </section>

        <section className="cs-section cs-section--flush" aria-labelledby="succabone-launch-title">
          <div className="cs-head !mb-0">
            <div className="flex flex-col gap-4">
              <h2 id="succabone-launch-title" className="cs-h2">{succaboneSections.launch.title}</h2>
              <p className="m-0 max-w-[52ch] text-[18px] leading-[1.55]">{succaboneSections.launch.text}</p>
              <p className="cs-cap m-0 border-t border-[var(--pf-rule)]">{succaboneSections.launch.note}</p>
            </div>
            <div className="cs-pair cs-pair--aligned" role="group" aria-label="Two social posts prepared for launch">
              <PairFigure shot={cocktails} frame="cs-frame--portrait" />
              <PairFigure shot={carousel} frame="cs-frame--portrait" />
            </div>
          </div>
        </section>

        <details className="mb-12 border-y border-current md:mb-16">
          <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <h3 className="cs-h3 mb-4">{succaboneSections.credits.title}</h3>
          <div className="grid gap-8 pb-8 md:grid-cols-2 md:gap-16">
            <dl className="m-0">
              {succaboneCase.focus.map((item) => (
                <div key={item.label} className="border-t border-current py-4">
                  <dt className="lbl text-[13px]">{item.label}</dt>
                  <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
                </div>
              ))}
            </dl>
            <dl className="m-0">
              {glance.map((item) => (
                <div key={item.label} className="border-t border-current py-4">
                  <dt className="lbl text-[13px]">{item.label}</dt>
                  <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
                </div>
              ))}
              <div className="border-t border-current py-4">
                <dt className="lbl text-[13px]">Status</dt>
                <dd className="m-0 mt-2">
                  <ul className="m-0 list-none p-0 text-[17px] leading-[1.45]">
                    {opener.status.map((item) => <li key={item.label}><strong>{statusKinds[item.kind]}:</strong> {item.label}</li>)}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
          <div className="mb-8 border-b border-current">
            {succaboneCase.details.map((detail) => (
              <article key={detail.eyebrow} className="grid gap-3 border-t border-current py-6 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.82fr)_minmax(0,1.1fr)] md:gap-10">
                <span className="lbl pt-1 text-[13px]">{detail.eyebrow}</span>
                <h4 className="name m-0 text-[clamp(22px,2vw,30px)] leading-[1.08]">{detail.title}</h4>
                <p className="m-0 max-w-[620px] text-[17px] leading-[1.55]">{detail.body}</p>
              </article>
            ))}
          </div>
          <div className="cs-links mb-8">
            {succaboneCase.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pf-link">{link.label} <span aria-hidden="true">↗</span></a>
            ))}
          </div>
        </details>

        <CaseNext />
      </main>
      <Footer />
    </Layout>
  );
};
