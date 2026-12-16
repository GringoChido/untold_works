// Read-only production smoke test. Run from the release checkout after deploying.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { routes } from './routes.mjs';

const origin = 'https://untold.works';
const read = (file) => readFile(new URL('../' + file, import.meta.url), 'utf8');
const films = JSON.parse(await read('src/data/films.json'));
const seo = JSON.parse(await read('src/data/seo.json'));
const tasks = [];
const check = (path, status, inspect, init = {}) => tasks.push(async () => {
  const response = await fetch(origin + path, { ...init, redirect: 'manual', signal: AbortSignal.timeout(20000) });
  try {
    assert.equal(response.status, status, path + ' returned ' + response.status);
    if (inspect) await inspect(response);
  } finally {
    if (!response.bodyUsed) await response.body?.cancel();
  }
});
const redirect = (from, to) => check(from, 301, (res) => {
  const location = res.headers.get('location');
  assert(location && new URL(location, origin).href === origin + to, from + ' redirects to ' + location);
});

for (const file of ['robots.txt', 'sitemap.xml', 'video-sitemap.xml', 'llms.txt', 'indexnow-key.txt']) {
  check('/' + file, 200, async (res) => {
    assert.match(res.headers.get('content-type') ?? '', file.endsWith('.xml') ? /xml/i : /text\/plain/i, file);
    assert((await res.text()).trim() === (await read('public/' + file)).trim(), file + ' differs from this release');
  });
}
for (const path of routes) {
  check(path, 200, async (res) => {
    const html = await res.text();
    assert.match(res.headers.get('content-type') ?? '', /text\/html/i, path);
    const tags = html.match(/<meta\b[^>]*name="(?:robots|googlebot|bingbot)"[^>]*>/gi) ?? [];
    assert(tags.length && !/noindex|nosnippet|nofollow|\bnone\b/i.test(tags.join(' ') + (res.headers.get('x-robots-tag') ?? '')), path + ' is restricted');
    const [canonical, extra] = html.match(/<link\b[^>]*rel="canonical"[^>]*>/gi) ?? [];
    assert(!extra && canonical?.includes(`href="${origin}${path}"`), path + ' canonical');
    assert.equal(html.match(/<h1\b/gi)?.length, 1, path + ' H1');
    const nodes = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap(([, raw]) => JSON.parse(raw)['@graph'] ?? []);
    const page = nodes.find(n => n['@id'] === origin + path + '#webpage');
    assert(page?.name === seo[path].title && page.description === seo[path].description, path + ' page metadata');
    const film = films.find(f => f.watchPath === path);
    if (film) {
      const video = nodes.find(n => n['@id'] === page.mainEntity?.['@id']);
      assert(video?.['@type'] === 'VideoObject' && video.duration === (film.full ?? film).duration, path + ' main film');
      assert.equal(video.thumbnailUrl, origin + seo[path].image.src);
      assert(html.includes('src="' + (film.full?.embedUrl ?? film.contentUrl) + '"'), path + ' initial player');
    }
    if (path !== '/') assert.equal(page.breadcrumb?.['@id'], origin + path + '#breadcrumbs', path);
  });
  if (path !== '/') {
    redirect(path + '/', path);
    redirect(path + '.html', path);
  }
  const card = path === '/' ? 'home' : path.slice(1).replaceAll('/', '--');
  check('/og/' + card + '.jpg', 200, res => assert.match(res.headers.get('content-type') ?? '', /image\/jpeg/, path), { method: 'HEAD' });
}
for (const line of (await read('scripts/legacy-redirects.txt')).split('\n')) {
  if (!line.startsWith('/')) continue;
  const [from, to] = line.split(/\s+/);
  redirect(from.replace('*', 'check'), to);
}
for (const subset of ['latin', 'latin-ext', 'vietnamese']) {
  check('/fonts/archivo/archivo-v25-' + subset + '.woff2', 200, res =>
    assert.match(res.headers.get('content-type') ?? '', /woff2/i, subset), { method: 'HEAD' });
}
for (const film of films) {
  check(seo[film.watchPath].image.src, 200, res => assert.match(res.headers.get('content-type') ?? '', /image\/webp/));
  if (!film.full) check('/captions/' + film.id + '.vtt', 200, res => assert.match(res.headers.get('content-type') ?? '', /text\/vtt/));
  check(film.contentUrl, 206, res => assert.match(res.headers.get('content-type') ?? '', /video\/mp4/, film.contentUrl),
    { headers: { Range: 'bytes=0-63' } });
}
check('/missing-page-search-smoke-test', 404);
const total = tasks.length;
const errors = [];
await Promise.all(Array.from({ length: 5 }, async () => {
  while (tasks.length) {
    try { await tasks.shift()(); } catch (error) { errors.push(error.message); }
  }
}));
if (errors.length) {
  console.error(errors.join('\n'));
  throw new Error(`${errors.length} of ${total} production checks failed`);
}
console.log(`✓ ${total} live checks including ${routes.length} pages, social cards, crawl files, URL redirects, video delivery and 404 status`);
