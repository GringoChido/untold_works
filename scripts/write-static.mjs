// Writes public/sitemap.xml and public/llms.txt from the route list and projects.json. Nothing hand-typed, nothing invented.
import { mkdir, readFile, stat, writeFile } from 'fs/promises';
import sharp from 'sharp';
import { join } from 'path';
import { routes } from './routes.mjs';

const ROOT = join(import.meta.dirname, '..');
const SITE = 'https://untold.works';
const categories = JSON.parse(await readFile(join(ROOT, 'src/data/projects.json'), 'utf-8'));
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
    <loc>${SITE}${route === '/' ? '/' : route}</loc>
    <image:image><image:loc>${escapeXml(SITE + metadata[route].image.src)}</image:loc></image:image>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
// Omit lastmod until actual per-page editorial dates are maintained. A build
// date does not mean that every page's content changed.

const films = JSON.parse(await readFile(join(ROOT, 'src/data/films.json'), 'utf-8'));
const filmPages = routes.filter((route) => films.some((film) => film.pages.includes(route)));
if (films.some((film) => film.pages.some((page) => !routes.includes(page)))) throw new Error('A film lists a page that is not a public route.');
const videoSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${filmPages.map((route) => `  <url><loc>${SITE}${route}</loc>
${films.filter((film) => film.pages.includes(route)).map((film) => `    <video:video>
      <video:thumbnail_loc>${SITE}${film.thumbnailUrl}</video:thumbnail_loc>
      <video:title>${escapeXml(film.name)}</video:title>
      <video:description>${escapeXml(film.description)}</video:description>
      <video:content_loc>${SITE}${film.contentUrl}</video:content_loc>
      <video:duration>${Number(film.duration.match(/(\d+)M/)?.[1] ?? 0) * 60 + Number(film.duration.match(/(\d+)S/)?.[1] ?? 0)}</video:duration>
    </video:video>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`;

const describe = (project) => {
  const facts = project.facts.map((f) => `${f.label}: ${f.value}${f.href && /^https?:/.test(f.href) ? ` (${f.href})` : ''}`).join('; ');
  const page = project.projectPage;
  return `- ${project.name}. ${facts}.${page ? ` Project page: ${SITE}${page}` : ''}`;
};

const llms = `# Untold.works

> Untold.works is the portfolio and creative practice of Joshua Semolik, Director of Integrated Marketing | Creative Direction & Applied AI. Joshua is based in Austin, Texas, remains Head of Brand & Concept (contract) at Billiard Factory, and is exploring full-time leadership roles with agencies and brands.

Joshua's foundation is photography, film, design and brand. His practice now runs into interactive experiences, integrated marketing and AI-assisted business systems: he shapes the story, builds the experience and learns from the response. AI is a major tool across the work; creative direction, judgment and accountability stay human. Case pages credit what Joshua led, personally made, built with AI or directed others to implement.

Email: joshua@untold.works. LinkedIn: https://www.linkedin.com/in/semolik/. Résumé: https://untold.works/resume.

This file is a supplementary content index. The linked pages are the primary source; their visible content, roles and project status take precedence. It is not required for search or AI inclusion.

## Pages

- [Photo / Video](${SITE}/photography-and-video): Creative direction and AI-assisted imagery and films for brands and agencies. Existing photography or simple product references can start the process. Includes C.L. Bailey Factory Event, Billiard Factory Holiday Gift Guide and the final PaperBoy film.

- [Home](${SITE}/): Joshua Semolik's portfolio: selected work, collaborators, the connected practice, Data Studio, film, leadership and contact.
- [Work](${SITE}/work): Selected case studies, more range and the full archive of project records.
- [Résumé](${SITE}/resume): Roles, dates and responsibilities.
- [Contact](${SITE}/contact): Talk with Joshua about a full-time leadership role. Email, LinkedIn and résumé.
${categories.map((c) => `- [${c.name}](${SITE}/${c.slug}): ${c.intro}`).join('\n')}
- [Landing pages](${SITE}/work/landing-pages): The sales team was connected to GoHighLevel first; Untold.works then developed ten campaign pages with the Billiard Factory team, which built and adapted several of them.
- [Billiard Factory + C.L. Bailey](${SITE}/work/billiard-factory-and-c-l-bailey): AI-assisted retail and commerce work across the new Billiard Factory front end, 27 live digital room stories, campaigns, CRM, creative systems and C.L. Bailey. Joshua directed the storefront rebuild and Shopify transition, which the team implemented, and directed the showroom plan behind the digital Gallery. He leads paid media and search with a contractor team, creates the ads and directs the Vibe streaming TV campaign. Shopify checkout launched October 16, 2026. The XoroERP migration continues.
- [Savor](${SITE}/work/savor): Website and content storytelling through IDW Studio; IDW led the wider Chef Series production and post work.
- [Noxguard](${SITE}/work/noxguard): Through Untold.works, Joshua delivered the rebrand, website, photo and video campaign and marketing-process work. Visuals shown are identity concepts.
- [Second Son Productions and related music work](${SITE}/work/robert-glasper-blue-note): Work with an artist management company and related teams across artist sites, Robert Glasper releases and films, Robtober content, separate Blue Note venue and festival roles, and independent Elena Pinderhughes and Qmillion collaborations.
- [Game Room Furniture Partners](${SITE}/work/game-room-furniture-partners): Billiard Factory’s trade-only showroom at Dallas Market Center, focused on interior designers. Part of the Billiard Factory engagement.
- [Other Projects](${SITE}/work/other-projects): Savor, Noxguard and further independent or agency collaborations, with live and demo status distinguished.
- [Elena Pinderhughes](${SITE}/work/elena-pinderhughes): The debut album site for I Hope You Feel It Too.
- [Lalah Hathaway](${SITE}/work/lalah-hathaway): Made in Chicago connects an immersive artist website with newsletter migration and custom merchandise operations, built with AI around supplied artist media. Joshua designed and built the site; the project moved the subscribed contacts to the new newsletter and set up the merchandise backend and staff tools. The artist site is live; public vinyl and T-shirt checkout awaits launch.
- [The art of prompting](${SITE}/art-of-prompting): An evolving practice of turning ideas and product references into precise prompts, still images, lifestyle scenes, motion, edits and campaign assets. The AI-created C.L. Bailey Factory Event film leads, with an interactive illustrative prompt and supporting work.
- [About](${SITE}/about): Joshua's path from NBA Entertainment and broadcast production (two regional Emmy nominations) through global product launches, brand and growth roles and agency strategy to integrated marketing and applied AI. MIT Sloan Executive Education. Leadership evidence and a working toolkit: Claude Code, Codex, Claude Cowork, ChatGPT, Higgsfield and Adobe Premiere.
- [Data Studio](${SITE}/data-studio): How campaign response, website behaviour, CRM follow-up and recorded sales inform the next decision. Fourteen views in the Billiard Factory implementation; five illustrative workflows and a synthetic evidence trace. Public examples use invented data; coverage depends on connected sources and maintained records.
- [Website design and rebuilds](${SITE}/website-design-rebuilds): From Joshua's independent practice: a focused website engagement connecting positioning, design, content, development and agreed CRM, commerce and tracking needs.
- [How we help](${SITE}/how-we-help): From Joshua's independent practice: four connected stages from foundation to review.

## Work
${categories
  .map(
    (c) => `
### ${c.index}. ${c.name} (${c.projects.length + c.music.length} projects)

${c.caption} ${c.intro}

${c.music.length ? `Music and live work:\n\n${c.music.map(describe).join('\n')}\n\nMore campaigns:\n\n` : ''}${c.projects.map(describe).join('\n')}`,
  )
  .join('\n')}

## Credits

Joshua directed the Spring showroom visuals and station plan; the Billiard Factory team built the digital Gallery. He designed and built Engine Room with Claude Code, and designed and directed Content Factory, which the team built. Untold.works supplied the Labor Day creative direction and page template; the team built the page, wrote the search copy and adapted the other landing pages. Data Studio was built through Untold.works for the Billiard Factory team. Savor work was through IDW Studio, which led the brief, production and post. This site was built with Claude.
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
  const fresh = await stat(target).then((t) => stat(source).then((s) => t.mtimeMs > s.mtimeMs)).catch(() => false);
  if (fresh) continue;
  await sharp(source).resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention }).flatten({ background: '#f2ebdd' }).jpeg({ quality: 82, mozjpeg: true }).toFile(target);
  cards += 1;
}
await writeFile(join(ROOT, 'public/llms.txt'), llms);
// Generate exact URL aliases from the same route inventory used to build pages.
const legacyRedirects = await readFile(join(ROOT, 'scripts/legacy-redirects.txt'), 'utf-8');
const aliases = routes.flatMap((route) => route === '/' ? ['/index.html / 301!', '/index / 301!'] : [`${route}.html ${route} 301!`, `${route}/ ${route} 301`]);
const copies = ['index', 'brand-and-product', 'platforms', 'websites', 'campaigns'].flatMap((name) => [
  `/${name}%202 ${name === 'index' ? '/' : '/' + name} 301!`,
  `/${name}%202.html ${name === 'index' ? '/' : '/' + name} 301!`,
]);
// Host consolidation must precede path rules: Netlify reads _redirects before
// netlify.toml, and an earlier matching path can shadow a later domain rule.
const hostRedirect = '# Keep the public Netlify alias on the primary domain.\nhttps://untoldworks1.netlify.app/* https://untold.works/:splat 301!\n\n';
await writeFile(join(ROOT, 'public/_redirects'), hostRedirect + legacyRedirects + '\n# Generated canonical aliases. Edit scripts/write-static.mjs.\n' + [...aliases, ...copies].join('\n') + '\n');
console.log(`Wrote sitemap (${routes.length} URLs), video sitemap, llms.txt, canonical redirects and ${cards} new social cards`);
