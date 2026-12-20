// Writes public/sitemap.xml and public/llms.txt from the route list and projects.json. Nothing hand-typed, nothing invented.
import { mkdir, readFile, writeFile } from 'fs/promises';
import sharp from 'sharp';
import { join } from 'path';
import { films, routes, stops } from './routes.mjs';

const ROOT = join(import.meta.dirname, '..');
const SITE = 'https://untold.works';
const metadata = JSON.parse(await readFile(join(ROOT, 'src/data/seo.json'), 'utf-8'));
const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
if (routes.some((route) => !metadata[route]) || Object.keys(metadata).some((route) => !routes.includes(route))) {
  throw new Error('Every public route must have reviewed page metadata, and metadata must not contain retired routes.');
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .map(
    (route) => `  <url>
    <loc>${SITE}${route}</loc>${metadata[route].image.socialOnly ? '' : `
    <image:image><image:loc>${escapeXml(SITE + metadata[route].image.src)}</image:loc></image:image>`}
  </url>`,
  )
  .join('\n')}
</urlset>
`;
// Omit lastmod until actual per-page editorial dates are maintained. A build
// date does not mean that every page's content changed.

const faq = JSON.parse(await readFile(join(ROOT, 'src/data/faq.json'), 'utf-8'));
if (Object.keys(faq).some((route) => !routes.includes(route))) throw new Error('faq.json lists a page that is not a public route.');
if (new Set(films.map(f => f.watchPath)).size !== films.length) throw new Error('Each film needs its own watch page.');
if (films.some((film) => film.pages.some((page) => !routes.includes(page)))) throw new Error('A film lists a page that is not a public route.');
const videoSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${films.map((film) => {
  const meta = metadata[film.watchPath];
  const media = film.full ?? film;
  const duration = Number(media.duration.match(/(\d+)M/)?.[1] ?? 0) * 60 + Number(media.duration.match(/(\d+)S/)?.[1] ?? 0);
  return `  <url><loc>${SITE}${film.watchPath}</loc>
    <video:video>
      <video:thumbnail_loc>${SITE}${meta.image.src}</video:thumbnail_loc>
      <video:title>${escapeXml(film.title + ' · ' + film.client)}</video:title>
      <video:description>${escapeXml(meta.description)}</video:description>
      ${film.full ? `<video:player_loc>${escapeXml(media.embedUrl)}</video:player_loc>` : `<video:content_loc>${SITE}${media.contentUrl}</video:content_loc>`}
      <video:publication_date>${media.uploadDate}</video:publication_date>
      <video:duration>${duration}</video:duration>
    </video:video>
  </url>`;
}).join('\n')}
</urlset>
`;

const describe = (project) => {
  const facts = project.facts.map((f) => `${f.label}: ${f.value}${f.href && /^https?:/.test(f.href) ? ` (${f.href})` : ''}`).join('; ');
  const reached = stops.filter((stop) => project.stops.includes(stop.slug)).map((stop) => stop.name).join(', ');
  const sentence = (text) => /[.!?]$/.test(text) ? text : text + '.';
  return `- [${project.name}](${SITE}${project.projectPage}): ${project.line} ${project.client}${project.year ? `, ${project.year}` : ''}. ${sentence(facts)}${project.ai ? ' ' + sentence(project.ai) : ''} Reached: ${reached}.`;
};

const llms = `# Untold.works

> Untold.works is the studio of Joshua Semolik, Director of Integrated Marketing | Creative Direction & Applied AI, founded in 2017 and based in Austin, Texas. Joshua helps clients uncover why people choose their brand, tells that story through photography, film, websites and campaigns, and works with their teams to measure the response. His work includes brand strategy, creative direction, applied AI, marketing systems and team training in English and Spanish. Joshua is also Head of Brand & Concept (contract) at Billiard Factory and C.L. Bailey, since June 2026, and is open to full-time leadership roles.

The site is organized as one chain of six stops: ${stops.slice(0, -1).map((stop) => stop.name).join(', ')} and ${stops.at(-1).name}. Every project is filed once, under its home stop, and marks every stop it reached. AI is a major tool across the work; creative direction, judgment and accountability stay human. Project pages credit what Joshua led, personally made, built with AI or directed others to implement.

Email: joshua@untold.works. LinkedIn: https://www.linkedin.com/in/semolik/. Résumé: https://untold.works/resume.

This file is a supplementary content index. The linked pages are the primary source; their visible content, roles and project status take precedence. It is not required for search or AI inclusion.

## Pages

- [Home](${SITE}/): Joshua Semolik’s approach to brand storytelling from Concept to Results, decisions behind Savor, Coca-Cola FEMSA and OMI Growth, and how to start a conversation before a brief is written.
- [Work](${SITE}/work): All ${stops.reduce((total, stop) => total + stop.projects.length, 0)} projects on the chain, stop by stop.
- [Billiard Factory & C.L. Bailey](${SITE}/work/billiard-factory-and-c-l-bailey): An overview of Joshua's current role, since June 2026: the first six months, the projects at each stop, and the decisions, tradeoffs and open work. He directed the storefront rebuild and Shopify transition, which Brady Stick and the Billiard Factory web team built. Shopify checkout launched October 16, 2026; the XoroERP migration continues.
- [About](${SITE}/about): Joshua Semolik, founder of Untold.works, brings an editor’s eye to brand strategy, films, websites and campaigns. His work spans NBA Entertainment, the Sacramento Kings, global launches and creative leadership on both the agency and client side. Two regional Emmy nominations and MIT Sloan Executive Education.
- [Résumé](${SITE}/resume): Roles, dates and responsibilities.
- [Contact](${SITE}/contact): Email or call Joshua Semolik about your brand, a project or a creative or marketing leadership role. A few lines are enough to start. LinkedIn and résumé.
- [Privacy](${SITE}/privacy) ${metadata['/privacy'].description}

## The chain
${stops.map((stop) => `
### ${stop.index}. [${stop.name}](${SITE}/${stop.slug})

${stop.slug === 'concept' ? metadata['/concept'].description : `${stop.pageLine ?? stop.line} How I help: ${stop.lead}${stop.aiLine ? ' ' + stop.aiLine : ''}`}
${routes.filter((route) => route.startsWith(`/${stop.slug}/`)).map((route) => `\n- [${metadata[route].title.split(' | ')[0]}](${SITE}${route}): ${metadata[route].description}`).join('')}
${stop.projects.map(describe).join('\n')}`).join('\n')}

## Watch the films

${films.map(film => `- [${film.title} · ${film.client}](${SITE}${film.watchPath}) · ${film.format}. ${metadata[film.watchPath].description} [${film.story}](${SITE}${(film.storyPath ?? film.pages[0]).split("#")[0]})`).join('\n')}

## Questions people ask

Answer-first questions, as each page shows them.
${Object.entries(faq).map(([route, questions]) => `
### [${metadata[route].title.split(' | ')[0]}](${SITE}${route})

${questions.map(([question, answer]) => `- ${question} ${answer}`).join('\n')}`).join('\n')}

## Credits

Joshua directed the Spring showroom visuals and station plan; the Billiard Factory team built the digital Gallery. He designed and built Engine Room with Claude Code, and designed and directed Content Factory, which the team built. Brady Stick and the Billiard Factory web team built the Shopify storefront that Joshua directed. Untold.works supplied the Labor Day creative direction and page template; the team built the page, wrote the search copy and adapted the other landing pages. Joshua directs Data Studio; it is built through Untold.works for the Billiard Factory team. Savor work was through IDW Studio, which led the brief, production and post. This site was built with Claude.
`;

await writeFile(join(ROOT, 'public/sitemap.xml'), sitemap);
await writeFile(join(ROOT, 'public/video-sitemap.xml'), videoSitemap);

// One 1200 × 630 JPEG social card per route, cropped from the page's reviewed image. LinkedIn and other
// unfurlers handle JPEG reliably and expect this ratio; WebP and portrait images preview poorly.
await mkdir(join(ROOT, 'public/og'), { recursive: true });
let cards = 0;
for (const route of routes) {
  const source = join(ROOT, 'public', metadata[route].image.src);
  const target = join(ROOT, 'public/og', (route === '/' ? 'home' : route.slice(1).replace(/\//g, '--')) + '.jpg');
  // A different source or crop can be older than a previously generated card.
  // Some tall originals need an explicit vertical crop to keep faces and headlines in frame.
  const { width, height, cropY } = metadata[route].image;
  const photo = sharp(source);
  if (cropY !== undefined) {
    const cropHeight = Math.round(width * 630 / 1200);
    if (cropY < 0 || cropY > 1 || cropHeight > height) throw new Error('Invalid social crop for ' + route);
    photo.extract({ left: 0, top: Math.round((height - cropHeight) * cropY), width, height: cropHeight });
  }
  const card = await photo.resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention }).flatten({ background: '#f2ebdd' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  const current = await readFile(target).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (current?.equals(card)) continue;
  await writeFile(target, card);
  cards += 1;
}
await writeFile(join(ROOT, 'public/llms.txt'), llms);
// Generate exact URL aliases from the same route inventory used to build pages.
const legacyRedirects = await readFile(join(ROOT, 'scripts/legacy-redirects.txt'), 'utf-8');
const aliases = routes.flatMap((route) => route === '/' ? ['/index.html / 301!', '/index / 301!'] : [`${route}.html ${route} 301!`, `${route}/ ${route} 301`]);
const copies = ['index', 'concept', 'studio', 'websites', 'campaign', 'systems'].flatMap((name) => [
  `/${name}%202 ${name === 'index' ? '/' : '/' + name} 301!`,
  `/${name}%202.html ${name === 'index' ? '/' : '/' + name} 301!`,
]);
// Host consolidation must precede path rules: Netlify reads _redirects before
// netlify.toml, and an earlier matching path can shadow a later domain rule.
const hostRedirect = '# Keep every public page on the primary domain, including clean-URL HTML routes.\n' +
  ['https', 'http'].flatMap((protocol) => [
    ...routes.map((route) => `${protocol}://untoldworks1.netlify.app${route} ${SITE}${route} 301!`),
    `${protocol}://untoldworks1.netlify.app/* ${SITE}/:splat 301!`,
  ]).join('\n') + '\n\n';
await writeFile(join(ROOT, 'public/_redirects'), hostRedirect + legacyRedirects + '\n# Generated canonical aliases. Edit scripts/write-static.mjs.\n' + [...aliases, ...copies].join('\n') + '\n');
console.log(`Wrote sitemap (${routes.length} URLs), video sitemap, llms.txt, canonical redirects and ${cards} new social cards`);
