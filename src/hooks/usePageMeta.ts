import { useEffect } from 'react';
import { EMAIL, HEADLINE, LINKEDIN_URL, SITE_URL } from '../site';
import pageMetadata from '../data/seo.json';
import films from '../data/films.json';
import faq from '../data/faq.json';

type PageMeta = { title: string; description: string; type: string; image: { socialOnly?: boolean; src: string; alt: string; width: number; height: number; type: string } };
const metadata = pageMetadata as Record<string, PageMeta>;
type PortfolioEntry = { name: string; projectPage: string };
type ServiceEntity = { name: string; description: string; url: string };
const personId = `${SITE_URL}/#joshua-semolik`;
const studioId = `${SITE_URL}/#studio`;
const websiteId = `${SITE_URL}/#website`;

/** What each service page offers, in the pages' own words, so search and AI answer engines can name the service and its page. */
const pageServices: Record<string, { name: string; serviceType: string; description: string }> = {
  '/concept': { name: 'Brand strategy and concepts', serviceType: 'Brand strategy',
    description: 'Untold.works learns what a brand already has and where it wants to go, then sets the goal every piece of work answers to: discovery, analysis, brand, rebrand and team onboarding, explored with AI.' },
  '/studio': { name: 'Creative direction, photography and film', serviceType: 'Creative production',
    description: metadata['/studio'].description },
  '/studio/commercial': { name: 'Commercials and campaign films', serviceType: 'Commercial film production',
    description: metadata['/studio/commercial'].description },
  '/studio/catalog': { name: 'Product photography and image libraries', serviceType: 'Product photography and art direction',
    description: metadata['/studio/catalog'].description },
  '/studio/every-month': { name: 'Ongoing creative production', serviceType: 'Campaign content production',
    description: metadata['/studio/every-month'].description },
  '/websites': { name: 'Website design, development and training', serviceType: 'Web design and development',
    description: metadata['/websites'].description },
  '/websites/rebuild': { name: 'Website rebuilds', serviceType: 'Website redesign and migration',
    description: metadata['/websites/rebuild'].description },
  '/websites/launch': { name: 'Complete website builds', serviceType: 'Website strategy, creative direction, development and systems integration',
    description: metadata['/websites/launch'].description },
  '/websites/musicians': { name: 'Music websites and fan platforms', serviceType: 'Music website design and development',
    description: metadata['/websites/musicians'].description },
  '/websites/your-team': { name: 'Website operations and team portals', serviceType: 'Publishing systems, portal development and team training',
    description: metadata['/websites/your-team'].description },
  '/campaign': { name: 'Integrated campaigns', serviceType: 'Marketing campaigns',
    description: 'Social, creators, email, paid and streaming TV run as one plan, with images and films made with AI and finished by hand, and every inquiry reaching a person.' },
  '/systems': { name: 'Marketing systems built with AI', serviceType: 'Marketing operations',
    description: 'Systems that turn a campaign into something a team can run again: campaign planning and approvals, AI-drafted posts a person approves, an AI concierge for buyers and lead routing to the CRM.' },
  '/data-studio': { name: 'Marketing and sales results', serviceType: 'Marketing analytics',
    description: 'Ads, email, social, the site, the CRM and the store read side by side, with a target on every number and an owner on every decision, so every test shapes the next brief.' },
};
const serviceNode = (path: string) => ({ '@type': 'Service', '@id': `${SITE_URL}${path}#service`, ...pageServices[path],
  url: SITE_URL + path, provider: { '@id': studioId },
  availableChannel: { '@type': 'ServiceChannel', serviceUrl: SITE_URL + '/contact', availableLanguage: ['en', 'es'] } });
/** The 1200 × 630 JPEG social card that scripts/write-static.mjs renders for each route. */
export const ogCard = (path: string) => `/og/${path === '/' ? 'home' : path.slice(1).replace(/\//g, '--')}.jpg`;

const identity = [
  { '@type': 'Person', '@id': personId, name: 'Joshua Semolik', url: `${SITE_URL}/about`,
    image: `${SITE_URL}/images/about/joshua-thinking-1200.webp`,
    jobTitle: ['Head of Brand & Concept', 'Founder & Principal'], disambiguatingDescription: HEADLINE, email: EMAIL, telephone: '+1-917-665-1221',
    address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' }, knowsLanguage: ['en', 'es'],
    sameAs: [LINKEDIN_URL], worksFor: [{ '@id': studioId }, { '@type': 'Organization', name: 'Billiard Factory', url: 'https://www.billiardfactory.com/' }],
    knowsAbout: ['Integrated marketing', 'Creative direction', 'Brand strategy', 'Brand storytelling', 'Photography and film', 'AI image and video production', 'Website design and development', 'Bilingual marketing in English and Spanish', 'Search and answer engine optimization', 'Digital experiences', 'Campaign planning', 'Commerce', 'Sales enablement', 'Marketing analytics', 'Applied artificial intelligence', 'Creative operations'],
    alumniOf: { '@type': 'EducationalOrganization', name: 'MIT Sloan Executive Education' },
    description: 'Creative and integrated marketing leader whose practice runs from photography, film, design and brand into interactive experiences, campaigns and AI-assisted business systems.' },
  { '@type': 'Organization', '@id': studioId, name: 'Untold.works', alternateName: 'Untold works', url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/favicon-512.png`, width: 512, height: 512 },
    foundingDate: '2017-01', founder: { '@id': personId }, email: EMAIL, telephone: '+1-917-665-1221',
    address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' }, knowsLanguage: ['en', 'es'],
    description: 'Untold.works, founded by Joshua Semolik in 2017, makes sites, films and working tools with AI for brands, businesses and artists: brand strategy, photo and film, websites, campaigns, marketing systems and results, in English and Spanish.',
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Untold.works services',
      itemListElement: ['/concept', '/studio', '/websites', '/campaign', '/systems', '/data-studio'].map((path) => ({ '@type': 'Offer',
        itemOffered: { '@type': 'Service', '@id': `${SITE_URL}${path}#service`, name: pageServices[path].name, url: SITE_URL + path } })) } },
  { '@type': 'WebSite', '@id': websiteId, name: 'Untold.works', alternateName: 'Untold works', url: `${SITE_URL}/`,
    inLanguage: 'en', publisher: { '@id': studioId }, about: { '@id': studioId } },
];

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
};

export const usePageMeta = ({ title, description, path, noindex = false, services, portfolio }: { title: string; description: string; path: string; noindex?: boolean; services?: readonly ServiceEntity[]; portfolio?: readonly PortfolioEntry[] }) => {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const meta = metadata[path];
    const pageTitle = meta?.title ?? title;
    const pageDescription = meta?.description ?? description;
    const image = meta?.image ?? { src: '/images/joshua-semolik-portfolio-og.png', alt: 'Untold.works portfolio of Joshua Semolik, Director of Integrated Marketing, Creative Direction and Applied AI', width: 1200, height: 630, type: 'image/png' };
    document.title = pageTitle;
    setMeta('name', 'description', pageDescription);
    setMeta('name', 'author', 'Joshua Semolik');
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDescription);
    setMeta('property', 'og:url', url);
    const watch = films.find((film) => film.watchPath === path);
    setMeta('property', 'og:type', watch ? 'video.other' : 'website');
    setMeta('property', 'og:locale', 'en_US');
    const card = SITE_URL + ogCard(path);
    setMeta('property', 'og:image', card);
    setMeta('property', 'og:image:alt', image.alt);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:type', 'image/jpeg');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', pageTitle);
    setMeta('name', 'twitter:description', pageDescription);
    setMeta('name', 'twitter:image', card);
    setMeta('name', 'twitter:image:alt', image.alt);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    let schema = document.head.querySelector<HTMLScriptElement>('#page-schema');
    if (!schema) {
      schema = document.createElement('script');
      schema.id = 'page-schema';
      schema.type = 'application/ld+json';
      document.head.appendChild(schema);
    }
    const isCase = path.startsWith('/work/') && !['/work/robert-glasper-blue-note', '/work/billiard-factory-and-c-l-bailey'].includes(path);
    const pageFilms = watch ? [watch] : films.filter((film) => film.pages.includes(path));
    // The local Glasper preview and the public full film are separate edits.
    const videoId = (film: (typeof films)[number]) =>
      SITE_URL + (film.full && !watch ? film.contentUrl : film.watchPath) + '#video';
    const page = { '@type': meta?.type ?? 'WebPage', '@id': `${url}#webpage`, url,
      name: pageTitle, description: pageDescription, inLanguage: 'en',
      isPartOf: { '@id': websiteId }, author: { '@id': personId }, publisher: { '@id': studioId },
      ...(path !== '/' && meta ? { breadcrumb: { '@id': `${url}#breadcrumbs` } } : {}),
      ...(Object.hasOwn(faq, path) ? { hasPart: { '@id': `${url}#faq` } } : {}),
      ...(pageFilms.length ? { video: pageFilms.map((film) => ({ '@id': videoId(film) })) } : {}),
      ...(watch ? { mainEntity: { '@id': videoId(watch) } } : {}),
      ...(!meta?.image.socialOnly ? { primaryImageOfPage: { '@type': 'ImageObject', url: SITE_URL + image.src, width: image.width, height: image.height, caption: image.alt } } : {}),
      ...(portfolio ? { mainEntity: {
        '@type': 'ItemList', numberOfItems: portfolio.length,
        itemListElement: portfolio.map(({ name, projectPage }, index) => ({
          '@type': 'ListItem', position: index + 1, name, url: SITE_URL + projectPage,
        })),
      } } : {}),
      ...(services ? { mainEntity: services.map((service) => ({
        '@type': 'Service', name: service.name, description: service.description,
        url: SITE_URL + service.url, provider: { '@id': studioId },
      })) } : {}),
      ...(!services && pageServices[path] ? { mainEntity: serviceNode(path) } : {}),
      ...(path === '/' ? { mainEntity: { '@id': personId } } : {}),
      ...(path === '/about' || path === '/resume' ? { mainEntity: { '@id': personId } } : {}),
      ...(isCase ? { mainEntity: { '@type': 'CreativeWork', '@id': `${url}#case-study`, name: pageTitle.split(' | ')[0],
        genre: 'Portfolio case study', description: pageDescription, url, author: { '@id': personId } } } : {}),
    };
    const videos = pageFilms.map((film) => {
      const full = watch && film.full;
      const preview = !watch && film.full;
      const filmMeta = metadata[film.watchPath];
      return {
        '@type': 'VideoObject', '@id': videoId(film),
        name: preview ? film.name : film.title + ' · ' + film.client,
        description: preview ? film.description : filmMeta.description,
        thumbnailUrl: SITE_URL + (preview ? film.thumbnailUrl : filmMeta.image.src),
        uploadDate: (full ?? film).uploadDate, duration: (full ?? film).duration,
        ...(full ? { embedUrl: full.embedUrl } : { contentUrl: SITE_URL + film.contentUrl, encodingFormat: 'video/mp4' }),
        ...(!preview ? { url: SITE_URL + film.watchPath, mainEntityOfPage: { '@id': SITE_URL + film.watchPath + '#webpage' } } : {}),
        ...(film.creator ? { creator: { '@id': personId } } : {}),
      };
    });
    schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [...identity, page, ...videos] }).replace(/</g, '\\u003c');
  }, [title, description, path, noindex, services, portfolio]);
};
