import { FemsaNavigation, TekniPlexCardFlow } from '../../components/IngeniaDiagrams';
import { HomeFieldFilm } from '../../components/HomeFieldFilm';
import { Link, useLocation } from 'react-router-dom';
import { ShopifyShowcase } from './ShopifyShowcase';
import { NotFound } from '../NotFound';
import { CaseFilm } from '../../components/CaseFilm';
import { CaseNext } from '../../components/CaseNext';
import { CaseOpener } from '../../components/CaseOpener';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Img } from '../../components/Img';
import { LabelRow } from '../../components/LabelRow';
import { Layout } from '../../components/Layout';
import { Visual } from '../../components/visuals/Visual';
import { caseCopy } from '../../data/caseCopy';
import { cardClasses, factHref, isExternal, projectEntries, slugify, type Project } from '../../data/categories';
import manifest from '../../data/images.json';
import { caseSequence } from '../../data/portfolio';
import { usePageMeta } from '../../hooks/usePageMeta';
import './CasePages.css';

const images = manifest as Record<string, { base: string; widths: number[] } | { svg: true }>;
const frameUrl = (src: string) => {
  const entry = images[src];
  return entry && 'base' in entry ? `/images/${entry.base}-${entry.widths.includes(800) ? 800 : entry.widths[entry.widths.length - 1]}.webp` : `/images/${src}`;
};

/** The next case for the close: the portfolio sequence when the page is in it, otherwise the page's own next. */
const closingNext = (pathname: string, target: { label: string; to: string }) => {
  if (caseSequence.some((item) => item.to === pathname)) return undefined;
  const sequenced = caseSequence.find((item) => item.to === target.to);
  if (sequenced) return sequenced;
  const entry = projectEntries.find(({ project }) => project.projectPage === target.to);
  const line = entry ? caseCopy[`${entry.category.slug}/${slugify(entry.project.name)}`]?.headline ?? '' : '';
  const image = entry?.project.visual.type === 'image' ? frameUrl(entry.project.visual.src) : undefined;
  return { to: target.to, label: target.label, line, image };
};

const creditLabels = ['Role', 'Credit', 'Credits', 'Built by', 'Hired through', 'Status'];

const ProjectVisual = ({ project, poster = false }: { project: Project; poster?: boolean }) => {
  const visual = project.visual;
  if (visual.type === 'image') {
    return (
      <div className={`overflow-hidden bg-ink ${poster ? 'p-3 md:p-8' : ''}`}>
        <Img
          src={visual.src}
          alt={visual.alt}
          sizes={poster ? '(min-width: 768px) 700px, 100vw' : '(min-width: 1440px) 1312px, 100vw'}
          eager
          className={poster ? 'mx-auto block h-auto w-full max-w-[700px] object-contain' : `block aspect-[16/10] w-full ${visual.fit === 'contain' ? 'bg-cream object-contain p-4 md:p-10' : 'object-cover'}`}
        />
      </div>
    );
  }

  return (
    <div className={`flex min-h-[360px] items-center justify-center p-5 md:min-h-[640px] md:p-16 ${cardClasses[project.color]}`}>
      <div className="w-full max-w-[960px]">
        <Visual visual={visual} sizes="(min-width: 768px) 960px, 100vw" size="home" eager />
      </div>
    </div>
  );
};

export const ProjectDetail = () => {
  const { pathname } = useLocation();
  const index = projectEntries.findIndex(({ project }) => project.projectPage === pathname);
  const entry = projectEntries[index];
  const copy = entry && caseCopy[`${entry.category.slug}/${slugify(entry.project.name)}`];

  usePageMeta({
    title: entry ? `${entry.project.name}, Untold.works` : 'Page not found | Untold.works',
    description: copy?.lead ?? 'This page could not be found. Explore our work or get in touch.',
    path: pathname,
    noindex: !entry || !copy,
  });

  if (!entry || !copy) return <NotFound />;

  const { category, project } = entry;
  const parent = copy.parent ?? { label: category.name, to: `/${category.slug}` };
  const next = projectEntries[(index + 1) % projectEntries.length];
  const nextTarget = copy.next ?? { label: next.project.name, to: next.project.projectPage };
  const live = project.facts.find((fact) => fact.href && isExternal(fact.href));
  const credits = copy.opener ? [] : creditLabels.flatMap((label) => {
    const text = copy.focus.find((item) => item.label === label)?.text ?? project.facts.find((fact) => fact.label === label)?.value;
    return text ? [{ label, text: text.replace(/\s*↗$/, '') }] : [];
  });
  const destinationLabel = live?.label === 'Preview' ? 'View preview ↗' : live?.value.startsWith('Live') ? 'View live work ↗' : 'View project ↗';

  return (
    <Layout>
      <Header crumbs={[{ label: 'Work', to: '/work' }, parent, { label: project.name }]} />
      <main id="main" className="cs-page flex flex-col">
        {project.projectPage === '/work/off-storis' ? <ShopifyShowcase /> : (
          <>
            <section className="pb-8 pt-10 md:pb-10 md:pt-14" aria-labelledby="project-title">
              <p className="lbl m-0 text-[13px]">{project.name}</p>
              <h1 id="project-title" className="cs-h1 cs-h1--compact mt-5 break-words">
                {copy.headline}
              </h1>
              <div className="mt-6 flex max-w-[890px] flex-col items-start gap-4">
                <p className="voice m-0 text-[clamp(21px,2vw,28px)] leading-[1.32]">{copy.lead}</p>
                {copy.pitch && <a href={copy.pitch.href} className="pf-link">{copy.pitch.label} <span aria-hidden="true">↗</span></a>}
                {copy.films?.length ? <a href="#project-films" className="pf-link">{copy.films.length > 1 ? 'Watch the films' : 'Watch the film'} <span aria-hidden="true">↓</span></a> : null}
              </div>
              {credits.length > 0 && (
                <dl className="cs-credits" aria-label="Role and credits">
                  {credits.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.text}</dd></div>)}
                </dl>
              )}
            </section>

            {project.projectPage === '/work/home-field' ? <HomeFieldFilm /> : !copy.photoStory && (
            <figure className="m-0">
              <ProjectVisual project={project} poster={copy.visualLayout === 'poster'} />
              <figcaption className="lbl flex flex-wrap items-center justify-between gap-4 border-b border-current py-4 text-[13px]">
                <span className="flex flex-col gap-2">
                  <span>{`${project.name} / ${category.name}${project.visual.tag ? ` / ${project.visual.tag}` : ''}`}</span>
                  {copy.visualCredit && <span>{copy.visualCredit}</span>}
                </span>
                {live && <a href={live.href} target="_blank" rel="noopener noreferrer" className="-my-3 inline-flex min-h-11 items-center underline underline-offset-4">{destinationLabel}</a>}
              </figcaption>
            </figure>
            )}
          </>
        )}

        {copy.opener && <CaseOpener {...copy.opener} />}

        {copy.photoStory && project.visual.type === 'image' ? (
          <section id="project-story" className="case-photo-story" aria-labelledby="project-story-title">
            <figure>
              <Img src={project.visual.src} alt={project.visual.alt} eager sizes="(max-width: 800px) 100vw, (min-width: 1440px) 830px, 62vw" />
              <figcaption className="lbl">{copy.photoStory.caption}</figcaption>
            </figure>
            <div>
              <h2 id="project-story-title" className="name">{copy.storyTitle}</h2>
              <p>{copy.story}</p>
            </div>
          </section>
        ) : (
        <section className="py-10 md:py-14" aria-labelledby="project-story-title">
          <div>
            <h2 id="project-story-title" className="name m-0 max-w-[930px] text-[clamp(38px,4.2vw,64px)] leading-[0.98]">
              {copy.storyTitle}
            </h2>
            <p className="voice m-0 mt-7 max-w-[850px] text-[clamp(19px,1.8vw,24px)] leading-[1.48]">{copy.story}</p>
          </div>
        </section>
        )}

        {project.projectPage === '/work/coca-cola-femsa' && <FemsaNavigation />}
        {project.projectPage === '/work/tekniplex' && <TekniPlexCardFlow />}

        {copy.films && copy.films.length > 0 && (
          <section id="project-films" className="flex scroll-mt-6 flex-col gap-7 pb-20 md:pb-28" aria-labelledby="project-films-title">
            <LabelRow left={<span id="project-films-title">Watch the work</span>} right="Selected films" />
            {copy.films.map((film) => <CaseFilm key={film.id} {...film} />)}
          </section>
        )}

        {copy.gallery && copy.gallery.length > 0 && (
          <section className="flex flex-col gap-7 pb-20 md:pb-28" aria-labelledby="project-gallery-title">
            <LabelRow left={<span id="project-gallery-title">The visual record</span>} right={copy.galleryNote ?? 'Project imagery'} />
            <div className={`grid gap-6 ${copy.galleryColumns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
              {copy.gallery.map((item) => (
                <figure key={item.src} className={`m-0 min-w-0 ${item.layout === 'wide' ? 'md:col-span-full' : ''}`}>
                  <div className={`overflow-hidden bg-cream ${item.layout === 'wide' ? 'aspect-[16/9]' : item.layout === 'landscape' ? 'aspect-[3/2]' : 'aspect-[4/5]'}`}>
                    <Img
                      src={item.src}
                      alt={item.alt}
                      sizes={item.layout === 'wide' ? '(min-width: 1440px) 1312px, 100vw' : copy.galleryColumns === 2 ? '(min-width: 768px) 48vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
                      className={`block h-full w-full ${item.fit === 'contain' || item.layout === 'wide' || item.layout === 'landscape' ? 'object-contain' : 'object-cover'}`}
                    />
                  </div>
                  <figcaption className="lbl border-b border-current py-4 text-[13px]">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {copy.details && copy.details.length > 0 && (
          <section className="flex flex-col gap-7 pb-20 md:pb-28" aria-labelledby="project-details-title">
            <LabelRow left={<span id="project-details-title">A closer look</span>} />
            <div className="border-b border-current">
              {copy.details.map((detail, detailIndex) => (
                <article key={`${detail.eyebrow}-${detailIndex}`} className="grid gap-5 border-t border-current py-8 first:border-t-0 first:pt-2 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.82fr)_minmax(0,1.1fr)] md:gap-10 md:py-10 md:first:pt-4">
                  <span className="lbl pt-1 text-[13px]">{detail.eyebrow}</span>
                  <h3 className="name m-0 max-w-[440px] text-[clamp(28px,2.8vw,42px)] leading-[1.06]">{detail.title}</h3>
                  <p className="m-0 max-w-[620px] text-[18px] leading-[1.55]">{detail.body}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <details className="mb-12 border-y border-current md:mb-16">
          <summary id="project-record-title" className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
          <div className="grid gap-8 pb-8 md:grid-cols-2 md:gap-16">
            <dl id="project-focus-title" className="m-0">
              {copy.focus.map((item) => (
                <div key={item.label} className="border-t border-current py-4">
                  <dt className="lbl text-[13px]">{item.label}</dt>
                  <dd className="m-0 mt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
                </div>
              ))}
            </dl>
            <dl className="m-0 border-b border-current">
              {project.facts.map((fact) => (
                <div key={fact.label} className="grid gap-2 border-t border-current py-4 sm:grid-cols-[minmax(130px,0.65fr)_minmax(0,1.35fr)] sm:gap-8">
                  <dt className="lbl text-[13px]">{fact.label}</dt>
                  <dd className="m-0 text-[18px] leading-[1.4]">
                    {fact.href ? (
                      isExternal(fact.href) ?
                        <a href={fact.href} target="_blank" rel="noopener noreferrer" className="-my-3 inline-flex min-h-11 items-center underline underline-offset-4">{fact.value}</a> :
                        <Link to={factHref(fact.href)} className="-my-3 inline-flex min-h-11 items-center underline underline-offset-4">{fact.value}</Link>
                    ) : fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </details>

        {copy.links && copy.links.length > 0 && (
          <section className="flex flex-col gap-4 pb-10 md:pb-14" aria-labelledby="project-links-title">
            <LabelRow left={<span id="project-links-title">See the work</span>} right="Projects & destinations" />
            <div className="grid gap-x-12 md:grid-cols-2">
              {copy.links.map((link) => isExternal(link.href) ? (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="name flex items-baseline justify-between gap-6 border-b border-current py-4 text-[clamp(20px,2vw,28px)] leading-[1.08] no-underline">
                  <span>{link.label.replace(/\s*↗$/, '')}</span><span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link key={link.href} to={link.href} className="name flex items-baseline justify-between gap-6 border-b border-current py-4 text-[clamp(20px,2vw,28px)] leading-[1.08] no-underline">
                  <span>{link.label}</span><span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </section>
        )}
        <CaseNext next={closingNext(pathname, nextTarget)} />
      </main>
      <Footer />
    </Layout>
  );
};
