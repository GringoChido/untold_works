// Fail the release if crawlable HTML, identities, links or assets regress.
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { routes } from './routes.mjs';
import sharp from 'sharp';

const root = join(import.meta.dirname, '..');
const dist = process.env.UNTOLD_DIST ? resolve(process.env.UNTOLD_DIST) : join(root, 'dist');
const origin = 'https://untold.works';
const films = JSON.parse(await readFile(join(root, 'src/data/films.json'), 'utf8'));
const seo = JSON.parse(await readFile(join(root, 'src/data/seo.json'), 'utf8'));
const faq = JSON.parse(await readFile(join(root, 'src/data/faq.json'), 'utf8'));
// Pages that sell a service name it as their main entity, so search and AI answer engines can tie the service to its page.
const servicePages = ['/concept', '/studio', '/studio/catalog', '/studio/commercial', '/studio/every-month',
  '/websites', ...routes.filter((route) => route.startsWith('/websites/')), '/campaign', '/systems', '/data-studio'];
const visibleText = (html) => decode((html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const squash = (s) => s.replace(/\s+/g, ' ').trim();
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]));
const pages = new Map();
const assets = new Set();
const watchVideos = new Map();
const titles = new Set();
const descriptions = new Set();

for (const route of routes) {
  const html = await readFile(join(dist, route === '/' ? 'index.html' : route + '.html'), 'utf8');
  assert(!/fonts\.(googleapis|gstatic)\.com/.test(html), route + ': use the local typeface');
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const metas = [...html.matchAll(/<meta\s[^>]*>/g)].map((m) => attrs(m[0]));
  const meta = (key) => metas.filter((m) => m.name === key || m.property === key);
  assert.equal(title, seo[route].title, `${route}: reviewed title`);
  assert(!titles.has(title), `${route}: duplicate title`); titles.add(title);
  const description = meta('description');
  assert.equal(description.length, 1, `${route}: description count`);
  assert.equal(description[0].content, seo[route].description, `${route}: reviewed description`);
  assert(!descriptions.has(description[0].content), `${route}: duplicate description`); descriptions.add(description[0].content);
  assert(description[0].content.length >= 50 && description[0].content.length <= 180, `${route}: description needs review`);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${route}: one main heading`);
  assert(html.includes('<main'), `${route}: static main content`);
  assert(!html.includes('Loading page…'), `${route}: loading state was saved`);
  assert(!/noindex|nosnippet/.test(meta('robots')[0]?.content ?? ''), `${route}: indexable`);
  assert(meta('robots')[0]?.content.includes('max-image-preview:large'), `${route}: image preview permission`);
  const links = [...html.matchAll(/<link\s[^>]*>/g)].map((m) => attrs(m[0]));
  assert.deepEqual(links.filter((l) => l.rel === 'canonical').map((l) => l.href), [origin + route], `${route}: canonical`);
  assert.equal(meta('og:url')[0]?.content, origin + route, `${route}: OG URL`);
  for (const key of ['og:title', 'twitter:title']) assert.equal(meta(key)[0]?.content, title, `${route}: ${key}`);
  for (const key of ['og:description', 'twitter:description']) assert.equal(meta(key)[0]?.content, description[0].content, `${route}: ${key}`);
  const card = `/og/${route === '/' ? 'home' : route.slice(1).replace(/\//g, '--')}.jpg`;
  for (const key of ['og:image', 'twitter:image']) assert.equal(meta(key)[0]?.content, origin + card, `${route}: ${key}`);
  assert.deepEqual([meta('og:image:width')[0]?.content, meta('og:image:height')[0]?.content, meta('og:image:type')[0]?.content], ['1200', '630', 'image/jpeg'], `${route}: social card size`);
  const cardBytes = await readFile(join(dist, card));
  const cardMetadata = await sharp(cardBytes).metadata();
  assert(cardMetadata.format === 'jpeg' && cardMetadata.width === 1200 && cardMetadata.height === 630, `${route}: social card must be a 1200 × 630 JPEG`);
  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const nodes = scripts.flatMap((s) => s['@graph'] ?? [s]);
  assert(['WebPage', 'CollectionPage', 'ProfilePage', 'ContactPage', 'AboutPage'].includes(seo[route].type), `${route}: page type ${seo[route].type} is not a schema.org page type`);
  for (const type of ['Person', 'Organization', 'WebSite', seo[route].type]) assert(nodes.some((n) => n['@type'] === type), `${route}: missing ${type}`);
  const watch = films.find(f => f.watchPath === route);
  for (const film of films.filter(f => f.pages.includes(route))) {
    assert(html.includes('href="' + film.watchPath + '"'), route + ': missing watch link for ' + film.id);
  }
  for (const video of nodes.filter((n) => n['@type'] === 'VideoObject')) {
    for (const key of ['name', 'description', 'thumbnailUrl', 'uploadDate', 'duration']) assert(video[key], `${route}: VideoObject needs ${key}`);
    assert(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(video.uploadDate)
      && Number.isFinite(Date.parse(video.uploadDate)), `${route}: VideoObject uploadDate needs a time and timezone`);
    const source = watch ?? films.find(f => f.pages.includes(route) && origin + f.contentUrl === video.contentUrl);
    assert(source, route + ': video must have a source');
    const record = watch?.full ?? source;
    assert.equal(video.contentUrl, record.contentUrl && origin + record.contentUrl, route + ': film source');
    assert.equal(video.embedUrl, record.embedUrl, route + ': embed URL');
    assert.equal(video.duration, record.duration, route + ': film duration');
    assert.equal(video.uploadDate, record?.uploadDate, route + ': video publication time');
  }
  const studio = nodes.find((n) => n['@type'] === 'Organization');
  assert(studio.logo?.url && studio.alternateName && studio.description, `${route}: Untold.works needs its logo, alternate name and description`);
  const offers = studio.hasOfferCatalog?.itemListElement ?? [];
  assert(offers.length === 6 && offers.every((offer) => routes.includes(new URL(offer.itemOffered.url).pathname) && offer.itemOffered.name), `${route}: Untold.works must list its six services, each on a published page`);
  const webpage = nodes.find((n) => n['@type'] === seo[route].type);
  assert.equal(webpage['@id'], origin + route + '#webpage', route + ': page identifier');
  assert.deepEqual(webpage.video?.map((v) => v['@id']) ?? [],
    nodes.filter((n) => n['@type'] === 'VideoObject').map((v) => v['@id']), route + ': page video links');
  const image = seo[route].image;
  if (watch) {
    const [video, extra] = nodes.filter(n => n['@type'] === 'VideoObject');
    assert(video && !extra && webpage.mainEntity?.['@id'] === video['@id'], route + ': one primary film');
    assert.equal(video.mainEntityOfPage?.['@id'], webpage['@id'], route + ': film page');
    assert.equal(video.url, origin + route);
    assert.equal(video.thumbnailUrl, origin + image.src);
    assert.equal(meta('og:type')[0]?.content, 'video.other');
    const players = html.match(/<(?:video|iframe)\b[^>]*>/gi) ?? [];
    assert.equal(players.length, 1, route + ': single player in initial HTML');
    const player = attrs(players[0]);
    assert(!('autoplay' in player), route + ': play on request');
    if (watch.full) {
      assert(players[0].startsWith('<iframe') && player.src === video.embedUrl && player.src.startsWith('https://www.youtube-nocookie.com/embed/'));
    } else {
      assert(players[0].startsWith('<video') && 'controls' in player && player.poster === image.src && origin + player.src === video.contentUrl);
      const track = '/captions/' + watch.id + '.vtt';
      assert(html.includes('src="' + track + '"') && (await readFile(join(dist, track), 'utf8')).startsWith('WEBVTT'));
    }
    assert(visibleText(html).includes(watch.credit) && visibleText(html).includes(watch.scenes), route + ': visible credits and scene notes');
    watchVideos.set(video.url, video);
  }
  if (!image.socialOnly) {
    const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
    assert(main.includes(image.src), route + ': choose a sitemap image present on this page');
    assert.equal(webpage.primaryImageOfPage?.url, origin + image.src, route + ': primary image');
    const info = await sharp(join(dist, image.src)).metadata();
    assert.deepEqual([info.width, info.height], [image.width, image.height], route + ': image dimensions');
  }
  if (route === '/work') {
    const links = [...html.matchAll(/data-card="([^"]+)"/g)].map(m => origin + m[1]);
    const list = webpage.mainEntity;
    assert(links.length && list['@type'] === 'ItemList' && list.numberOfItems === links.length);
    assert.deepEqual(list.itemListElement.map(item => item.url), links, 'Work list must follow the displayed project order');
  }
  if (servicePages.includes(route)) {
    const service = webpage.mainEntity;
    assert.equal(service?.availableChannel?.serviceUrl, origin + '/contact', route + ': service enquiry URL');
    assert(service?.['@type'] === 'Service' && service.name && service.serviceType && service.description && service.url === origin + route, `${route}: service page must name its Service`);
  }
  const questions = faq[route] ?? [];
  const faqPages = nodes.filter((n) => n['@type'] === 'FAQPage');
  assert.equal(faqPages.length, questions.length ? 1 : 0, `${route}: FAQPage data must match the page's questions`);
  if (questions.length) {
    assert.equal(webpage.hasPart?.['@id'], faqPages[0]['@id'], route + ': question section link');
    assert.equal(faqPages[0].isPartOf?.['@id'], webpage['@id'], route + ': FAQ parent');
    const shown = visibleText(html);
    assert.deepEqual(faqPages[0].mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), questions, `${route}: FAQPage data must equal src/data/faq.json`);
    for (const [question, answer] of questions) assert(shown.includes(squash(question)) && shown.includes(squash(answer)), `${route}: question not shown on the page: ${question}`);
  }
  if (/<video\b/.test(html)) assert(nodes.some((n) => n['@type'] === 'VideoObject') || !html.includes('/video/cl-bailey-factory-event.mp4'), `${route}: film without VideoObject`);
  assert.equal(nodes.filter((n) => n['@type'] === 'Person').length, 1, `${route}: duplicate identity`);
  assert.equal(nodes.find((n) => n['@type'] === 'Person').name, 'Joshua Semolik');
  if (route !== '/') {
    const breadcrumb = nodes.find((n) => n['@type'] === 'BreadcrumbList');
    assert(breadcrumb?.itemListElement.length >= 2, `${route}: breadcrumbs`);
    assert.equal(webpage.breadcrumb?.['@id'], breadcrumb['@id'], route + ': breadcrumb link');
    breadcrumb.itemListElement.forEach((item, index) => {
      assert.equal(item.position, index + 1); assert(item.name); assert(item.item.startsWith(origin + '/'));
    });
  }
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${route}: duplicate HTML IDs`);
  const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => attrs(m[0])).filter((a) => a.href).map((a) => new URL(a.href, origin + route));
  pages.set(route, { html, ids: new Set(ids), anchors });
  for (const match of html.matchAll(/<(?:img|source|video|script|link)\b[^>]*>/g)) {
    const a = attrs(match[0]);
    if (match[0].startsWith('<img')) assert('alt' in a, `${route}: image missing alt`);
    for (const url of [a.src, a.poster, ...(a.srcset ? a.srcset.split(',').map((part) => part.trim().split(/\s+/)[0]) : []), ...(a.rel === 'stylesheet' || a.rel === 'modulepreload' ? [a.href] : [])]) {
      if (url?.startsWith('/')) assets.add(url.split('?')[0]);
    }
  }
  assets.add(seo[route].image.src);
}

const inbound = new Map(routes.map((r) => [r, new Set()]));
for (const [route, page] of pages) {
  for (const link of page.anchors) {
    if (link.origin !== origin) continue;
    const path = link.pathname;
    if (path.startsWith('/video/') && path.endsWith('.mp4')) {
      const media = await readFile(join(dist, path));
      assert(media.subarray(4, 8).toString() === 'ftyp', `${route}: ${path} must be an MP4`);
      assets.add(path);
      continue;
    }
    if (path.startsWith('/images/') && path.endsWith('.webp')) {
      assets.add(path);
      continue;
    }
    if (path.endsWith('.pdf')) {
      const pdf = await readFile(join(dist, path));
      assert(pdf.subarray(0, 5).toString() === '%PDF-', `${route}: ${path} must be a real PDF`);
      continue;
    }
    assert(pages.has(path), `${route}: link to noncanonical or missing page ${path}`);
    if (link.hash) assert(pages.get(path).ids.has(decodeURIComponent(link.hash.slice(1))), `${route}: missing fragment ${link.href}`);
    if (path !== route) inbound.get(path).add(route);
  }
}
for (const [route, parents] of inbound) assert(parents.size, `${route}: orphan page`);
for (const asset of assets) await access(join(dist, asset));
const allowed = new Set([...routes.map((r) => r === '/' ? 'index.html' : r.slice(1) + '.html'), '404.html']);
for (const file of await readdir(dist, { recursive: true })) {
  // iCloud Drive writes "name 2" copies when a synced folder is deleted and rebuilt. They must never be published.
  assert(!/ \d+(\.[^./]+)?$/.test(basename(file)), `Numbered duplicate in the build: ${file}. Build outside the synced folder with npm run build:publish.`);
  if (file.endsWith('.html')) assert(allowed.has(file), `Unexpected indexable HTML: ${file}`);
}
for (const subset of ['latin', 'latin-ext', 'vietnamese']) {
  const bytes = await readFile(join(dist, 'fonts/archivo/archivo-v25-' + subset + '.woff2'));
  assert.equal(bytes.subarray(0, 4).toString(), 'wOF2', subset + ' Archivo font file');
}
await access(join(dist, 'fonts/archivo/OFL.txt'));
const robots = await readFile(join(dist, 'robots.txt'), 'utf8');
assert.match(robots, /User-agent:\s*\*\s+Allow:\s*\/(?:\s|$)/i);
assert(!/^Disallow:\s*\//mi.test(robots), 'Check crawl restrictions before releasing');
assert.deepEqual([...robots.matchAll(/^Sitemap:\s*(\S+)/gmi)].map(m => m[1]).sort(),
  [origin + '/sitemap.xml', origin + '/video-sitemap.xml'], 'Advertise both sitemaps');
const directory = await readFile(join(dist, 'llms.txt'), 'utf8');
const listed = new Set([...directory.matchAll(/\]\((https:\/\/untold\.works\/[^)]*)\)/g)].map(m => m[1]));
assert.deepEqual(listed, new Set(routes.map(r => origin + r)), 'llms.txt must link to the canonical pages');
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(), routes.map((r) => origin + r).sort());
assert(!sitemap.includes('<lastmod>'), 'Do not invent page modification dates');
for (const [, url, body] of sitemap.matchAll(/<url>\s*<loc>(.*?)<\/loc>([\s\S]*?)<\/url>/g)) {
  const { image } = seo[new URL(url).pathname];
  assert.deepEqual([...body.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(m => decode(m[1])),
    image.socialOnly ? [] : [origin + image.src], url + ': image sitemap');
}
const videos = await readFile(join(dist, 'video-sitemap.xml'), 'utf8');
const videoPages = [...videos.matchAll(/<url>\s*<loc>(.*?)<\/loc>([\s\S]*?)<\/url>/g)];
assert.deepEqual(videoPages.map(([, url]) => url).sort(),
  films.map(f => origin + f.watchPath).sort(), 'Video sitemap covers only the dedicated pages');
for (const [, url, body] of videoPages) {
  const video = watchVideos.get(url);
  assert(video && directory.includes('](' + url + ')'), url + ': watch page and discovery link');
  assert.equal(body.match(/<video:video>/g)?.length, 1);
  const seconds = Number(video.duration.match(/(\d+)M/)?.[1] ?? 0) * 60 + Number(video.duration.match(/(\d+)S/)?.[1] ?? 0);
  for (const [tag, value] of Object.entries({
    title: video.name, description: video.description, publication_date: video.uploadDate, duration: String(seconds),
    thumbnail_loc: video.thumbnailUrl, content_loc: video.contentUrl, player_loc: video.embedUrl,
  })) {
    const matches = [...body.matchAll(new RegExp('<video:' + tag + '>(.*?)</video:' + tag + '>', 'g'))];
    assert.deepEqual(matches.map(m => decode(m[1].replaceAll('&apos;', "'"))), value ? [value] : [], url + ': video ' + tag);
  }
}
for (const match of videos.matchAll(/<video:(?:content|thumbnail)_loc>(.*?)<\/video:(?:content|thumbnail)_loc>/g)) await access(join(dist, new URL(match[1]).pathname));
const redirects = await readFile(join(dist, '_redirects'), 'utf8');
for (const line of redirects.split('\n').filter((line) => line.trim() && !line.startsWith('#'))) {
  const [from, to, status] = line.trim().split(/\s+/);
  if (status?.endsWith('!')) assert(from.replace(/\/$/, '') !== to.replace(/\/$/, ''), `Forced redirect loop after Netlify slash normalization: ${line}`);
  if (to.startsWith('/')) {
    const { pathname: destination, hash } = new URL(to, origin);
    if (hash) assert(pages.get(destination)?.ids.has(decodeURIComponent(hash.slice(1))), 'Missing redirect fragment: ' + line);
    assert(routes.includes(destination) || destination === '/llms.txt', `Redirect target is not a published page: ${line}`);
  }
}
const depth = new Map([['/', 0]]);
for (const [route, value] of depth) for (const a of pages.get(route).anchors) if (a.origin === origin && pages.has(a.pathname) && !depth.has(a.pathname)) depth.set(a.pathname, value + 1);
assert.equal(depth.size, routes.length, 'Every page must be reachable from home');
console.log(`✓ ${routes.length} static pages: unique metadata, canonical URLs, identity and breadcrumb data, valid internal links and fragments`);
console.log(`✓ ${servicePages.length} service pages name their Service; ${Object.keys(faq).length} pages show their questions and carry matching FAQPage data; every film has its upload date`);
console.log(`✓ ${assets.size} local asset references; exact sitemap coverage; video sitemap; no orphan pages or stray HTML`);
console.log(`✓ Every page is within ${Math.max(...depth.values())} links of the homepage`);
