import './ConnectedOffer.css';
import './WorkIndex.css';
import { Link } from 'react-router-dom';
import editorial from '../data/editorial.json';
import { Card } from '../components/Card';
import { CaseNext } from '../components/CaseNext';
import { CategoryHero } from '../components/CategoryHero';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { categories, categoryBySlug, projectCount, type Project } from '../data/categories';
import { caseSequence } from '../data/portfolio';
import { recordRole, recordStatus } from '../data/projectRecords';
import { usePageMeta } from '../hooks/usePageMeta';

type Editorial = { featured: string[]; engagements: { name: string; to: string; detail: string }[] };
const selection = editorial as Record<string, Editorial>;

/** The case that best continues each discipline. */
const nextCaseFor: Record<string, string> = {
  'brand-and-product': '/work/billiard-factory-and-c-l-bailey',
  platforms: '/data-studio',
  websites: '/work/lalah-hathaway',
  campaigns: '/work/robert-glasper-blue-note',
};

/** editorial.json still carries an undocumented TV placement claim; this is the established version. */
const engagementDetail: Record<string, string> = {
  '/work/billiard-factory-and-c-l-bailey#holiday-gift-guides': 'Three shoppable gift guides, and the Holiday guide cut into a 30-second streaming TV spot made with AI.',
};

const projectValue: Record<string, string> = {
  '/work/succabone-supper-club': 'A private-chef website and eight hosting guides, with an inquiry path and measurement setup, plus a prepared 28-piece social launch kit.',
  '/work/noxguard': 'A rebrand for the warehouse, the road and the distributor’s sales pitch.',
  '/work/spring-stuebner-store': '27 shoppable room stories connect a 34-station floor plan to products and showroom visits.',
  '/work/c-l-bailey-portal-and-concierge': 'AI answers room-fit questions; a private portal equips dealers with product and brand materials.',
  '/work/engine-room': 'One campaign record makes briefs, files, owners, schedules and social status visible to the team.',
  '/work/content-factory': 'AI-assisted posts move through product checks and human approval before scheduled publishing.',
  '/work/savor': 'Familiar food and chef content help explain a new process for making fats.',
  '/work/lalah-hathaway': 'An immersive artist experience, newsletter migration and custom merchandise operations, with public checkout awaiting launch.',
  '/work/second-son-productions': 'A preview build: seven artist pages give each project its own story and live-event path.',
  '/work/robtober': 'Content for Robert Glasper’s October residency at Blue Note New York, with a changing cast of collaborators.',
  '/work/home-field': 'AI-made rooms and film carried into an offer page, scheduled social and sales capture.',
  '/work/black-radio-experience': 'Four years as Content Director for Blue Note’s Napa festival, now the Black Radio Experience.',
  '/work/savor-chef-series': 'Chef-led demonstrations show how an unfamiliar ingredient performs in working kitchens.',
};

/** What each featured image is, shown beside its tag. */
const imageCredit: Record<string, string> = {
  '/work/spring-stuebner-store': 'Site screenshot of an AI room visualization.',
  '/work/c-l-bailey-portal-and-concierge': 'Site screenshot.',
  '/work/engine-room': 'Home Field campaign image, made with AI.',
  '/work/content-factory': 'Made with AI.',
  '/work/succabone-supper-club': 'Site screenshot.',
  '/work/savor': 'Site screenshot. Hired through IDW Studio.',
  '/work/lalah-hathaway': 'Site screenshot. Photography supplied by the artist’s team.',
  '/work/second-son-productions': 'Screenshot of the preview build.',
  '/work/robtober': 'Supplied event artwork, upscaled with AI.',
  '/work/home-field': 'Campaign image, made with AI.',
  '/work/black-radio-experience': 'Supplied festival photograph, upscaled with AI.',
  '/work/savor-chef-series': 'Chef Series frames. Production by IDW Studio.',
};

const FeaturedGrid = ({ projects }: { projects: Project[] }) => (
  <div className={projects.length === 3 ? 'wk-cards wk-cards-3' : 'wk-cards'}>
    {projects.map((project, index) => (
      <Card
        key={project.projectPage}
        name={project.name}
        caption={projectValue[project.projectPage]}
        credit={imageCredit[project.projectPage]}
        visual={project.visual}
        facts={project.facts}
        nameTo={project.projectPage}
        eager={index < 2}
      />
    ))}
  </div>
);

const recordLine = (project: Project) => [recordRole(project), recordStatus(project)].filter(Boolean).join(' · ');

export const Category = ({ slug }: { slug: string }) => {
  const category = categoryBySlug(slug);
  const config = selection[category.slug];
  const all = [...category.music, ...category.projects];
  const featuredRoutes = new Set(config.featured);
  const featured = config.featured.flatMap((route) => all.filter((project) => project.projectPage === route));
  const supporting = all.filter((project) => !featuredRoutes.has(project.projectPage));
  const next = caseSequence.find((item) => item.to === nextCaseFor[slug]) ?? caseSequence[0];

  usePageMeta({ title: category.name + ', Untold.works', description: category.intro, path: '/' + category.slug });

  return (
    <Layout className="offer-site wk-cat">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: category.name }]} />
      <main id="main" className="flex flex-col">
        <CategoryHero category={category} />

        <section className="flex flex-col gap-8 pb-8 pt-6 md:pb-10 md:pt-10" aria-labelledby="category-evidence-title">
          <p className="wk-cat-label"><span id="category-evidence-title">Featured projects</span></p>
          <FeaturedGrid projects={featured} />
        </section>

        <section className="pb-14 md:pb-20" aria-labelledby="category-engagements-title">
          <p className="wk-cat-label"><span id="category-engagements-title">Related case studies</span></p>
          {config.engagements.filter((item) => !featuredRoutes.has(item.to)).map((item) => (
            <Link key={item.to} to={item.to} className="wk-cat-row grid items-baseline gap-2 border-b border-current py-5 no-underline md:grid-cols-2 md:gap-8">
              <strong className="wk-cat-name">{item.name}{'\u00a0'}<span aria-hidden="true">→</span></strong>
              <span className="max-w-prose text-[17px] leading-[1.45]">{engagementDetail[item.to] ?? item.detail}</span>
            </Link>
          ))}
        </section>

        <section className="pb-20 md:pb-28" aria-labelledby="category-more-title">
          <p className="wk-cat-label"><span id="category-more-title">More work in this area</span><span>{supporting.length + ' project records'}</span></p>
          <ul className="wk-cat-more">
            {supporting.map((project) => {
              const line = recordLine(project);
              return (
                <li key={project.projectPage}>
                  <Link to={project.projectPage} className="wk-cat-row">
                    <strong className="wk-cat-name">{project.name}</strong>
                    {line && <span className="wk-cat-line">{line}</span>}
                    <span className="wk-cat-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <nav className="wk-cat-nav" aria-labelledby="category-nav-title">
          <h2 id="category-nav-title">Disciplines</h2>
          <ul>
            {categories.map((item) => (
              <li key={item.slug}>
                <Link to={'/' + item.slug} aria-current={item.slug === category.slug ? 'page' : undefined}>
                  {item.name}<span>{projectCount(item)} records</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="pf-link" to="/work#archive">Every project in one archive <span aria-hidden="true">→</span></Link>
        </nav>

        <CaseNext next={next} />
      </main>
      <Footer />
    </Layout>
  );
};
