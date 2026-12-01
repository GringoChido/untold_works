import { useEffect } from 'react';
import { EMAIL, HEADLINE, LINKEDIN_URL, SITE_URL } from '../site';
import pageMetadata from '../data/seo.json';
import films from '../data/films.json';

type PageMeta = { title: string; description: string; type: string; image: { src: string; alt: string; width: number; height: number; type: string } };
const metadata = pageMetadata as Record<string, PageMeta>;
type ServiceEntity = { name: string; description: string; url: string };
const personId = `${SITE_URL}/#joshua-semolik`;
const studioId = `${SITE_URL}/#studio`;
const websiteId = `${SITE_URL}/#website`;
/** The 1200 × 630 JPEG social card that scripts/write-static.mjs renders for each route. */
export const ogCard = (path: string) => `/og/${path === '/' ? 'home' : path.slice(1).replace(/\//g, '--')}.jpg`;

const identity = [
  { '@type': 'Person', '@id': personId, name: 'Joshua Semolik', url: `${SITE_URL}/about`,
    image: `${SITE_URL}/images/about/joshua-thinking-1200.webp`,
    jobTitle: ['Head of Brand & Concept', 'Founder & Principal'], disambiguatingDescription: HEADLINE, email: EMAIL, telephone: '+1-917-665-1221',
    address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' }, knowsLanguage: ['en', 'es'],
    sameAs: [LINKEDIN_URL], worksFor: [{ '@id': studioId }, { '@type': 'Organization', name: 'Billiard Factory', url: 'https://www.billiardfactory.com/' }],
    knowsAbout: ['Integrated marketing', 'Creative direction', 'Brand strategy', 'Brand storytelling', 'Photography and film', 'Digital experiences', 'Campaign planning', 'Commerce', 'Sales enablement', 'Marketing analytics', 'Applied artificial intelligence', 'Creative operations'],
    description: 'Creative and integrated marketing leader whose practice runs from photography, film, design and brand into interactive experiences, campaigns and AI-assisted business systems.' },
  { '@type': 'Organization', '@id': studioId, name: 'Untold.works', url: `${SITE_URL}/`,
    foundingDate: '2017-01', founder: { '@id': personId }, email: EMAIL, telephone: '+1-917-665-1221',
    description: 'The creative practice of Joshua Semolik: brand, photography and film, interactive experiences, integrated marketing and AI-assisted systems.' },
  { '@type': 'WebSite', '@id': websiteId, name: 'Untold.works', url: `${SITE_URL}/`,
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

export const usePageMeta = ({ title, description, path, noindex = false, services }: { title: string; description: string; path: string; noindex?: boolean; services?: readonly ServiceEntity[] }) => {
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
    setMeta('property', 'og:type', 'website');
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
    const isCase = path.startsWith('/work/') && !['/work/other-projects', '/work/robert-glasper-blue-note', '/work/billiard-factory-and-c-l-bailey'].includes(path);
    const page = { '@type': meta?.type ?? 'WebPage', '@id': `${url}#webpage`, url,
      name: pageTitle, description: pageDescription, inLanguage: 'en',
      isPartOf: { '@id': websiteId }, author: { '@id': personId }, publisher: { '@id': studioId },
      primaryImageOfPage: { '@type': 'ImageObject', url: SITE_URL + image.src, width: image.width, height: image.height, caption: image.alt },
      ...(services ? { mainEntity: services.map((service) => ({
        '@type': 'Service', name: service.name, description: service.description,
        url: SITE_URL + service.url, provider: { '@id': studioId },
      })) } : {}),
      ...(path === '/' ? { mainEntity: { '@id': personId } } : {}),
      ...(path === '/about' || path === '/resume' ? { mainEntity: { '@id': personId } } : {}),
      ...(isCase ? { mainEntity: { '@type': 'CreativeWork', '@id': `${url}#case-study`, name: pageTitle.split(' | ')[0],
        genre: 'Portfolio case study', description: pageDescription, url, author: { '@id': personId } } } : {}),
    };
    const videos = films.filter((film) => film.pages.includes(path)).map((film) => ({
      '@type': 'VideoObject', '@id': `${SITE_URL}${film.contentUrl}#video`, name: film.name, description: film.description,
      contentUrl: SITE_URL + film.contentUrl, thumbnailUrl: SITE_URL + film.thumbnailUrl, duration: film.duration, encodingFormat: 'video/mp4',
      ...(film.creator ? { creator: { '@id': personId } } : {}),
    }));
    schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [...identity, page, ...videos] }).replace(/</g, '\\u003c');
  }, [title, description, path, noindex, services]);
};
