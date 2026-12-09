// Acceptance check on the prerendered build: the six-stop chain, one home stop per project, card art rules,
// the hiring journey, and the claims that must stay out.
import { createHash } from 'crypto';
import { readdir, readFile, stat } from 'fs/promises';
import { basename, join, resolve } from 'path';
import sharp from 'sharp';
import { projects, routes, stopRoutes, stops } from './routes.mjs';

const ROOT = join(import.meta.dirname, '..');
const DIST = process.env.UNTOLD_DIST ? resolve(process.env.UNTOLD_DIST) : join(ROOT, 'dist');
const failures = [];
const fail = (msg) => failures.push(msg);

const decode = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');

const pageFile = (route) => (route === '/' ? join(DIST, 'index.html') : join(DIST, route + '.html'));
const pageHtml = async (route) => readFile(pageFile(route), 'utf-8');
const pageText = async (route) => decode(await pageHtml(route));
const mainOf = (html) => html.slice(html.indexOf('<main'), html.lastIndexOf('</main>'));
const expectIn = (text, needle, where) => {
  if (!text.includes(needle)) fail(where + ': missing "' + needle + '"');
};

// 1. The six stops, in order, with the rail on every page.
const STOP_ORDER = ['/concept', '/studio', '/experience', '/campaign', '/systems', '/data-studio'];
if (JSON.stringify(stopRoutes) !== JSON.stringify(STOP_ORDER)) fail('stops: expected ' + STOP_ORDER.join(' ') + ', got ' + stopRoutes.join(' '));
const html = new Map();
for (const route of routes) {
  try { html.set(route, await pageHtml(route)); } catch { fail(route + ': not prerendered'); }
}
for (const [route, page] of html) {
  const rail = page.match(/<nav class="chain-rail"[\s\S]*?<\/nav>/)?.[0];
  if (!rail) { fail(route + ': chain rail missing'); continue; }
  const hrefs = [...rail.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  if (JSON.stringify(hrefs) !== JSON.stringify(STOP_ORDER)) fail(route + ': chain rail out of order');
  if (/January 2025|Jan 2025/.test(decode(page))) fail(route + ': Billiard Factory dated to January 2025');
  if (/Film unavailable|Film could not load|The player could not load/.test(decode(page))) fail(route + ': transient media error saved into the page');
}

// 2. Every project is filed once: a card on its home stop page only, and listed on /work.
const cardsOn = (page) => [...page.matchAll(/data-card="([^"]+)"/g)].map((m) => m[1]);
const work = html.get('/work') ?? '';
// December 9, 2026: /work is a compact index (Joshua: "Compact index"). Picture cards live only on the stop pages.
if (/<article class="pc"/.test(work) || /<img /.test(mainOf(work))) fail('/work: picture cards or images on the index');
if (projects.length !== 31) fail('projects: expected 31, found ' + projects.length);
for (const project of projects) {
  const page = html.get(project.projectPage);
  if (!page) continue;
  expectIn(decode(page), project.name.replace(/&/g, '&'), project.projectPage);
  if (!work.includes('href="' + project.projectPage + '"')) fail('/work: no link to ' + project.projectPage);
  if (!cardsOn(work).includes(project.projectPage)) fail('/work: no card or record for ' + project.projectPage);
  if (project.projectPage === '/data-studio') continue;
  const filedOn = stopRoutes.filter((route) => cardsOn(html.get(route) ?? '').includes(project.projectPage));
  if (filedOn.length !== 1 || filedOn[0] !== '/' + project.home) fail(project.projectPage + ': filed on ' + (filedOn.join(', ') || 'no stop page') + ', expected /' + project.home);
}
for (const route of stopRoutes) {
  const counts = cardsOn(html.get(route) ?? '').reduce((all, card) => ({ ...all, [card]: (all[card] ?? 0) + 1 }), {});
  for (const [card, count] of Object.entries(counts)) if (count > 1) fail(route + ': card shown twice: ' + card);
}
for (const stop of stops) {
  const page = html.get('/' + stop.slug);
  if (!page) continue;
  const text = decode(page);
  expectIn(text, stop.line, '/' + stop.slug);
  expectIn(text, stop.aiLine, '/' + stop.slug);
  expectIn(text, stop.thread, '/' + stop.slug);
}
// December 2026: Concept tells the first stop as four moves, each with real work beside it, before its cards.
// Collect opens on the NBA Entertainment logo Joshua supplied (December 9), cleaned up, in place of a tape timecode.
{
  const concept = html.get('/concept') ?? '';
  let last = -1;
  for (const id of ['collect', 'connect', 'choose', 'carry']) { const at = concept.indexOf('id="' + id + '"'); if (at <= last) fail('/concept: move missing or out of order: ' + id); last = at; }
  if (concept.indexOf('id="carry"') > concept.indexOf('data-card')) fail('/concept: the four moves must come before the cards');
  for (const src of ['/images/untold-idea-form-', '/images/nba-entertainment-logo-', '/images/spring-gallery-collections-live-', '/images/tierra-pitch-in-the-room-']) expectIn(concept, src, '/concept');
  for (const phrase of ['Loose threads in.', 'One idea out.', 'logging game footage off Beta tapes', 'The tools changed twice. The habit never did.']) expectIn(decode(concept), phrase, '/concept');
}
// Lead cards appear on home (each stop's first lead) and only there besides stop pages, /work and next-case links.
const home = html.get('/') ?? '';
// December 2026: What's next? closes on the London grand opening marquee, credited to its photographer.
expectIn(home, '/images/blue-note-london-storefront-1600.webp', 'home close');
expectIn(decode(home), 'Photograph: Rob Jones', 'home close');
for (const stop of stops) {
  const first = stop.projects.find((project) => project.tier === 'lead');
  if (first && !cardsOn(home).includes(first.projectPage)) fail('home: first lead card missing for ' + stop.name);
}
for (const [route, page] of html) {
  if (route === '/work' || stopRoutes.includes(route)) continue;
  const records = cardsOn(page).filter((card) => projects.find((project) => project.projectPage === card)?.tier === 'record');
  if (records.length) fail(route + ': record card outside its stop page and /work: ' + records.join(', '));
}

// 3. Card art: one image per project, none twice on a page, no device mockups.
const base = (src) => basename(src.split('?')[0]).replace(/\.[a-z0-9]+$/i, '').replace(/-\d+(?:w)?$/, '');
const owner = new Map();
for (const project of projects) {
  const { card } = project;
  if (card.src) {
    const name = base(card.src);
    if (owner.has(name)) fail(`card art: ${name} is the artwork of both ${owner.get(name)} and ${project.projectPage}`);
    owner.set(name, project.projectPage);
  }
  const exception = ['/work/coca-cola-femsa', '/work/tekniplex'].includes(project.projectPage);
  if (card.kind === 'image' && !exception && /laptop|mockup|screenshot/i.test(card.src ?? '')) fail(`card art: ${project.projectPage} uses ${card.src}`);
  if (!['poster', 'graphic'].includes(card.kind) && !card.src) fail(`card art: ${project.projectPage} is an ${card.kind} card without an image`);
  if (card.kind === 'graphic' && !card.graphic) fail(`card art: ${project.projectPage} is a graphic card without a graphic`);
}
const imagesIn = (fragment) => {
  const elements = [];
  const pictures = [...fragment.matchAll(/<picture\b[\s\S]*?<\/picture>/g)].map((m) => m[0]);
  let rest = fragment;
  for (const picture of pictures) { elements.push(picture); rest = rest.replace(picture, ''); }
  elements.push(...[...rest.matchAll(/<(?:img|video)\b[^>]*>/g)].map((m) => m[0]));
  return elements.map((element) => new Set([...element.matchAll(/(?:src|srcset|poster)="([^"]+)"/g)]
    .flatMap((m) => m[1].split(',').map((part) => part.trim().split(/\s+/)[0]))
    .filter((url) => /\.(?:webp|jpe?g|png|svg|avif)$/i.test(url))
    .map(base)));
};
for (const [route, page] of html) {
  const seen = new Map();
  // The logo scroller repeats its list, hidden from assistive tech, so the loop is seamless.
  const visible = mainOf(page).replace(/<li\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/li>/g, '');
  for (const names of imagesIn(visible)) for (const name of names) seen.set(name, (seen.get(name) ?? 0) + 1);
  for (const [name, count] of seen) if (count > 1) fail(`${route}: image ${name} appears ${count} times in <main>`);
}
// December 2026: no repeats across the site. Outside project cards, a card's art appears only on its own project
// page, and every other image appears on one page. Collaborator logos are the one shared set.
// A Studio tile's art follows the same rule: besides the tile, it may appear only on the one page the tile opens.
const tileOwner = new Map();
for (const [route, page] of html) {
  for (const tile of mainOf(page).match(/<a\b[^>]*data-tile="[^"]+"[\s\S]*?<\/a>/g) ?? []) {
    const target = tile.match(/data-tile="([^"]+)"/)[1];
    for (const names of imagesIn(tile)) for (const name of names) {
      if (owner.has(name) || (tileOwner.has(name) && tileOwner.get(name) !== target)) fail(`tile art: ${name} on ${route} belongs to ${owner.get(name) ?? tileOwner.get(name)}`);
      tileOwner.set(name, target);
    }
  }
}
const bodyPages = new Map();
for (const [route, page] of html) {
  const body = mainOf(page)
    .replace(/<li\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/li>/g, '')
    .replace(/<article class="pc"[\s\S]*?<\/article>/g, '')
    .replace(/<a\b[^>]*data-tile="[^"]+"[\s\S]*?<\/a>/g, '')
    .replace(/<img\b[^>]*src="\/images\/collaborators\/[^>]*>/g, '');
  for (const names of imagesIn(body)) for (const name of names) bodyPages.set(name, (bodyPages.get(name) ?? new Set()).add(route));
}
for (const [name, pages] of bodyPages) {
  const own = owner.get(name) ?? tileOwner.get(name);
  const elsewhere = own ? [...pages].filter((route) => route !== own) : pages.size > 1 ? [...pages] : [];
  if (elsewhere.length) fail(own ? `repeat: ${own}'s card art ${name} also appears on ${elsewhere.join(', ')}` : `repeat: image ${name} appears on ${elsewhere.join(', ')}`);
}

// The Studio, December 2026: the same picture under any name. Every image, poster and film in <main> is compared by
// file content and, for images, by a 16 x 16 difference hash plus colour, so one frame saved under two names or sizes
// still counts as one. Card art may also appear on its own project page; a Studio tile's art may also appear on the
// page the tile opens (data-tile). Every other picture appears on one page, and every film plays on one page.
const elementsIn = (fragment) => {
  const found = [];
  let rest = fragment;
  for (const pattern of [/<video\b[\s\S]*?<\/video>/g, /<picture\b[\s\S]*?<\/picture>/g]) {
    for (const match of rest.match(pattern) ?? []) { found.push(match); rest = rest.replace(match, ''); }
  }
  return [...found, ...(rest.match(/<img\b[^>]*>/g) ?? [])];
};
const urlsIn = (element) => [...element.matchAll(/(?:src|srcset|poster)="([^"]+)"/g)]
  .flatMap((m) => m[1].split(',').map((part) => part.trim().split(/\s+/)[0]))
  .filter((url) => url.startsWith('/'));
const isFilm = (url) => /\.(?:mp4|webm|mov)$/i.test(url.split(/[?#]/)[0]);
const isPicture = (url) => /\.(?:webp|jpe?g|png|avif)$/i.test(url.split(/[?#]/)[0]);
const distPath = (url) => join(DIST, decodeURIComponent(url.split(/[?#]/)[0]));
const contentHashes = new Map();
const contentHash = (url) => {
  if (!contentHashes.has(url)) contentHashes.set(url, readFile(distPath(url)).then((bytes) => createHash('sha256').update(bytes).digest('hex')).catch(() => null));
  return contentHashes.get(url);
};
const pictureHashes = new Map();
const pictureHash = (url) => {
  if (!pictureHashes.has(url)) pictureHashes.set(url, (async () => {
    const grey = await sharp(distPath(url)).greyscale().resize(17, 16, { fit: 'fill' }).raw().toBuffer();
    const bits = [];
    for (let y = 0; y < 16; y += 1) for (let x = 0; x < 16; x += 1) bits.push(grey[y * 17 + x + 1] > grey[y * 17 + x] ? 1 : 0);
    const { channels } = await sharp(distPath(url)).removeAlpha().stats();
    return { bits, colour: channels.map((channel) => channel.mean) };
  })().catch(() => null));
  return pictureHashes.get(url);
};
const distance = (a, b) => a.bits.reduce((sum, bit, i) => sum + (bit === b.bits[i] ? 0 : 1), 0);
const colourGap = (a, b) => Math.max(...a.colour.map((value, i) => Math.abs(value - b.colour[i])));

// Who may show a picture besides its one page: card art on its own project page, tile art on the page its tile opens.
const allowedFor = new Map();
const allow = async (url, route) => {
  const hash = await contentHash(url);
  if (hash) allowedFor.set(hash, (allowedFor.get(hash) ?? new Set()).add(route));
};
for (const [, page] of html) {
  for (const card of page.match(/<article class="pc" data-card="[^"]+"[\s\S]*?<\/article>/g) ?? []) {
    const route = card.match(/data-card="([^"]+)"/)[1];
    for (const element of elementsIn(card)) for (const url of urlsIn(element)) await allow(url, route);
  }
  for (const tile of page.match(/<a\b[^>]*data-tile="[^"]+"[\s\S]*?<\/a>/g) ?? []) {
    const route = tile.match(/data-tile="([^"]+)"/)[1];
    for (const element of elementsIn(tile)) for (const url of urlsIn(element)) await allow(url, route);
  }
}

const placements = [];
for (const [route, page] of html) {
  const body = mainOf(page)
    .replace(/<li\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/li>/g, '')
    .replace(/<article class="pc"[\s\S]*?<\/article>/g, '')
    .replace(/<a\b[^>]*data-tile="[^"]+"[\s\S]*?<\/a>/g, '')
    .replace(/<img\b[^>]*src="\/images\/collaborators\/[^>]*>/g, '');
  for (const element of elementsIn(body)) {
    const urls = [...new Set(urlsIn(element))];
    const hashes = new Set((await Promise.all(urls.map(contentHash))).filter(Boolean));
    const films = urls.filter(isFilm);
    const pictures = urls.filter(isPicture);
    const look = pictures.length ? await pictureHash(pictures[pictures.length - 1]) : null;
    placements.push({ route, label: (films[0] ?? pictures[pictures.length - 1] ?? urls[0] ?? '').split('/').pop(), hashes, films, look });
  }
}
const allowedRoutes = (placement) => new Set([...placement.hashes].flatMap((hash) => [...(allowedFor.get(hash) ?? [])]));
const byContent = new Map();
for (const placement of placements) for (const hash of placement.hashes) byContent.set(hash, [...(byContent.get(hash) ?? []), placement]);
const reported = new Set();
for (const [hash, group] of byContent) {
  const allowed = allowedFor.get(hash) ?? new Set();
  const routes = [...new Set(group.map((placement) => placement.route))];
  const outside = routes.filter((route) => !allowed.has(route));
  const film = group.some((placement) => placement.films.length);
  if (outside.length > (allowed.size ? 0 : 1)) {
    if (group.every((placement) => reported.has(placement))) continue;
    group.forEach((placement) => reported.add(placement));
    fail(`${film ? 'film plays on more than one page' : 'same picture on more than one page'}: ${group[0].label} on ${routes.join(', ')}`);
  }
}
const looks = placements.filter((placement) => placement.look);
for (let i = 0; i < looks.length; i += 1) {
  for (let j = i + 1; j < looks.length; j += 1) {
    const [a, b] = [looks[i], looks[j]];
    if (a.route === b.route || [...a.hashes].some((hash) => b.hashes.has(hash))) continue;
    if (distance(a.look, b.look) > 6 || colourGap(a.look, b.look) > 12) continue;
    if (allowedRoutes(a).has(b.route) || allowedRoutes(b).has(a.route)) continue;
    fail(`near-identical pictures on two pages: ${a.label} on ${a.route} and ${b.label} on ${b.route}`);
  }
}

// 4. Home: identity, sections in order, no location, the hero loop.
if (!/<h1[^>]*>\s*Joshua Semolik\s*<\/h1>/.test(home)) fail('home: the h1 must be "Joshua Semolik"');
const homeText = decode(home);
if (homeText.includes('Austin')) fail('home: shows a location');
['Director of Integrated Marketing | Creative Direction & Applied AI', 'Concept to Results.', 'One campaign, start to finish: Holiday Gift Guide 2026', 'Employers, clients, artists & collaborators', 'I lead the strategy.', 'What’s', 'Let’s talk about your team.'].forEach((phrase) => expectIn(homeText, phrase, 'home'));
{ let last = -1; for (const id of ['chain', 'collaborator-title', 'how-i-lead', 'contact']) { const at = home.indexOf('id="' + id + '"'); if (at <= last) fail('home: section missing or out of order: ' + id); last = at; } }
// December 2026 review: no availability banner on Home or the case closes.
if (homeText.includes('Open to full-time') || home.includes('id="first-six-months"')) fail('home: shows the availability line or the six-months strip');
for (const [route, page] of html) if (decode(page).includes('exploring full-time leadership roles')) fail(route + ': repeats the availability line');
// December 9, 2026: the six-months calendar lives on the Billiard Factory page (Joshua: "Fold it in"); its old address redirects there and nothing links to it.
const bfCase = html.get('/work/billiard-factory-and-c-l-bailey') ?? '';
expectIn(bfCase, 'id="first-six-months"', 'Billiard Factory six months');
expectIn(bfCase, 'class="six-cal"', 'Billiard Factory six months calendar');
if ((bfCase.match(/class="six-cell /g) ?? []).length !== 20) fail('Billiard Factory six months: the calendar must keep 20 cells so every row fills');
for (const [route, page] of html) if (page.includes('href="/first-six-months"')) fail(route + ': links to the retired /first-six-months');
// December 9, 2026: the four artist sites are one record (Joshua: "One record"); each old address redirects to its section.
const artistSites = html.get('/work/artist-sites') ?? '';
const legacy = await readFile(join(ROOT, 'scripts/legacy-redirects.txt'), 'utf-8');
for (const id of ['elena-pinderhughes', 'derrick-hodge', 'qmillion', 'second-son-productions']) {
  expectIn(artistSites, 'id="' + id + '"', '/work/artist-sites');
  if (!new RegExp('^/work/' + id + '\\s+/work/artist-sites#' + id + '\\s+301$', 'm').test(legacy)) fail('/work/' + id + ' must 301 to its section on /work/artist-sites');
  for (const [route, page] of html) if (page.includes('href="/work/' + id + '"')) fail(route + ': links to the retired /work/' + id);
}
expectIn(artistSites, 'ba3KhYBhMys', '/work/artist-sites Color of Noize film');
if (!/^\/first-six-months\s+\/work\/billiard-factory-and-c-l-bailey#first-six-months\s+301$/m.test(await readFile(join(ROOT, 'scripts/legacy-redirects.txt'), 'utf-8'))) fail('/first-six-months must 301 to the Billiard Factory six months');
if (!/<video\b[^>]*width="1920"[^>]*height="1080"/.test(home)) fail('home: the hero loop must be 16:9 (1920 by 1080)');
if (!home.includes('/video/home-loop-mobile.mp4') || !/id="hero-loop-note"/.test(home) || !/aria-describedby="hero-loop-note"/.test(home)) fail('home: the hero loop needs its phone file and its caption beside it');
const loop = home.match(/<video\b[^>]*>[\s\S]*?<\/video>/)?.[0] ?? '';
if (!loop.includes('/video/home-loop.mp4') || !/\bmuted\b/.test(loop) || !/\bloop\b/.test(loop) || !/playsinline/i.test(loop)) fail('home: hero loop must be muted, looping and inline');
if (/\bcontrols\b/.test(loop.match(/<video\b[^>]*>/)?.[0] ?? '')) fail('home: hero loop shows native controls');
for (const route of ['/work', '/about', '/contact', '/resume', '/data-studio', '/work/billiard-factory-and-c-l-bailey']) expectIn(home, 'href="' + route + '"', 'homepage journey');

// 5. Pages that carry specific facts.
const studio = html.get('/data-studio') ?? '';
const studioText = decode(studio);
const shipped = studioText.indexOf('A change shipped'), deeper = studioText.indexOf('Go deeper');
if (shipped < 0 || deeper < 0 || shipped > deeper) fail('/data-studio: "A change shipped" must come before "Go deeper"');
expectIn(studioText, 'I direct Data Studio. It is built through Untold.works for the Billiard Factory team.', '/data-studio');
// December 2026: the four how-I-work points appear once (Joshua kept the short version).
if (studioText.split('Start from a decision someone has to make.').length !== 2 || studioText.includes('How I work, in full')) fail('/data-studio: how-I-work points must appear once');
for (const phrase of ['source', 'incomplete records', 'illustrative scenarios', 'first human reply', 'CRM', 'recorded', 'Fourteen', 'Synthetic example']) expectIn(studioText, phrase, 'data studio evidence boundaries');
expectIn(studio, 'class="dsc-loop', 'data studio system map');
for (const needle of ['dsc-route', 'Interchange', 'the whole line']) if (studio.includes(needle)) fail('data studio: transit-line graphic or wording: ' + needle);
for (const [route, page] of html) if (/I build (?:and direct )?Data Studio/.test(decode(page))) fail(route + ': old Data Studio credit');

// The Studio, December 2026: stop 02 sells photo and film to brands, in its own voice and with its own close.
const studioLanding = html.get('/studio') ?? '';
expectIn(decode(studioLanding), 'Six months of campaign photo and film, made with AI.', '/studio');
for (const id of ['problems', 'films', 'camera']) expectIn(studioLanding, 'id="' + id + '"', '/studio');
// The films list names every film Joshua made in films.json and links to the page where it plays.
const filmList = JSON.parse(await readFile(join(ROOT, 'src/data/films.json'), 'utf8'));
const filmsIndex = studioLanding.match(/<section id="films"[\s\S]*?<\/section>/)?.[0] ?? '';
for (const film of filmList.filter((entry) => entry.creator)) for (const page of film.pages) {
  if (!filmsIndex.includes('href="' + page + '"') && !filmsIndex.includes('href="' + page + '#')) fail('/studio films list: no link to ' + page + ' for ' + film.id);
}
const studioProblems = { '/studio/commercial': 'We need a commercial and can’t afford a shoot.', '/studio/catalog': 'Our photos look like a catalog.', '/studio/every-month': 'We launch something every month.' };
for (const [route, problem] of Object.entries(studioProblems)) {
  expectIn(studioLanding, 'data-tile="' + route + '"', '/studio tiles');
  const page = html.get(route) ?? '';
  const h1 = decode(page.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').trim();
  if (h1 !== problem) fail(route + ': the h1 must be "' + problem + '"');
  for (const beat of ['What we make for it.', 'The work.', 'What it replaces.', 'Send us one product photo']) expectIn(decode(page), beat, route);
}
expectIn(html.get('/studio/catalog') ?? '', 'id="correction"', '/studio/catalog');
expectIn(html.get('/studio/catalog') ?? '', 'id="anatomy"', '/studio/catalog');
for (const route of ['/studio', ...Object.keys(studioProblems)]) {
  const text = decode(html.get(route) ?? '');
  for (const phrase of ['Let’s talk about your team.', 'How I lead it', 'You don’t need it all figured out.', 'Here’s how we get there.', 'For agencies', 'What are you imagining?']) if (text.includes(phrase)) fail(route + ': hiring or old sales copy on a Studio page: ' + phrase);
}
for (const [route, film] of [['/work/black-radio-experience', 'bre-reel-friday-hip-hop'], ['/work/black-radio-experience', 'bre-reel-glasper-set'], ['/work/black-radio-experience', 'bre-reel-saturday-recap'], ['/work/c-l-bailey-factory-event', 'cl-bailey-factory-event'], ['/studio/every-month', 'bf-holiday-tv'], ['/studio/every-month', 'bf-black-friday-tv']]) {
  const player = [...(html.get(route) ?? '').matchAll(/<video\b([^>]*)>([\s\S]*?)<\/video>/g)].find((match) => match[0].includes(`/video/${film}.mp4`));
  if (!player) { fail(route + ': missing film ' + film); continue; }
  if (/(?:^|\s)(?:autoplay|muted|loop)(?:\s|=|$)/.test(player[1])) fail(route + ': ' + film + ' must play on request with sound');
}
const paperboy = await pageText('/work/paperboy');
expectIn(paperboy, 'Concept, creative direction & AI-assisted film: Joshua Semolik.', '/work/paperboy');
expectIn(paperboy, 'Game references and packaging artwork supplied.', '/work/paperboy');
const guides = await pageText('/work/buying-guides');
['Answer the question before the sale.', 'I designed the series and built three of the four', 'Measure Twice', 'September 24, 2026'].forEach((phrase) => expectIn(guides, phrase, '/work/buying-guides'));
const glasper = await pageHtml('/work/robert-glasper-blue-note');
for (const id of ['releases', 'release-films', 'robtober', 'blue-note-los-angeles', 'black-radio-experience', 'color-of-noize']) expectIn(glasper, 'id="' + id + '"', 'Glasper chapters');
['Second Son Productions', 'Blue Note London', 'Rob Jones', 'Todd Cooper', 'Code Derivation', 'Black Radio Experience'].forEach((phrase) => expectIn(decode(glasper), phrase, 'music engagement'));
// December 2026: the Black Radio Experience has its own case; the Glasper chapter points to it and claims no filming credit.
expectIn(glasper, 'href="/work/black-radio-experience"', 'Glasper chapter pointer');
const bre = await pageHtml('/work/black-radio-experience');
['I built and managed the festival’s digital', 'Content Director', 'no filming or editing credit', 'Robert Glasper'].forEach((phrase) => expectIn(decode(bre), phrase, '/work/black-radio-experience'));
expectIn(bre, '/video/black-radio-experience-recap.mp4', '/work/black-radio-experience');
const savor = await pageHtml('/work/savor');
expectIn(savor, 'id="chef-series"', 'Savor');
['IDW Studio', 'Chef Series'].forEach((phrase) => expectIn(decode(savor), phrase, 'Savor case'));
const bf = await pageText('/work/billiard-factory-and-c-l-bailey');
['The first six months.', 'Decisions, tradeoffs and open work.', 'What I learned', 'June 2026', 'Brady Stick'].forEach((phrase) => expectIn(bf, phrase, 'Billiard Factory engagement'));
expectIn(await pageHtml('/work/billiard-factory-and-c-l-bailey'), 'href="/work/game-room-furniture-partners"', 'trade showroom detail link');
const shopify = await pageText('/work/off-storis');
['headless Shopify Plus', 'Xorosoft', 'Brady Stick', 'Make the choice feel possible.'].forEach((phrase) => expectIn(shopify, phrase, 'Shopify transition'));
expectIn(await pageText('/work/landing-pages'), 'GoHighLevel', 'sales handoff');
const grfp = await pageHtml('/work/game-room-furniture-partners');
['Billiard Factory', 'trade-only showroom', 'interior designers'].forEach((phrase) => expectIn(decode(grfp), phrase, 'trade showroom case'));
const succabone = await pageHtml('/work/succabone-supper-club');
for (const needle of ['cs-page', 'Two of 28 pieces, ready to publish.', 'Credits and status']) expectIn(succabone, needle, 'Succabone case');
const lalah = await pageText('/work/lalah-hathaway');
['original media, room concept and creative feedback', 'moved the subscribed contacts', 'public vinyl and T-shirt checkout remains closed'].forEach((phrase) => expectIn(lalah, phrase, 'Lalah case'));
const about = await pageText('/about');
if (about.includes('Austin')) fail('/about: shows a location');
for (const phrase of ['The path.', 'Imagine it.', 'Education']) expectIn(about, phrase, '/about');
if (/When this site says “we,”/.test(about)) fail('/about: the "we" sentence remains');

// 6. Contact and résumé.
const contact = await pageHtml('/contact');
for (const needle of ['href="mailto:joshua@untold.works', 'href="/resume"', 'linkedin.com/in/semolik']) expectIn(contact, needle, 'contact page');
expectIn(decode(contact), 'A project', 'contact audiences');
for (const route of ['/about', '/contact']) if (/full-time leadership role|Exploring full-time|open to the right full-time/.test(decode(html.get(route) ?? ''))) fail(route + ': job-hunting line');
for (const route of ['/', '/work', '/about', '/data-studio', '/contact', '/resume', '/work/billiard-factory-and-c-l-bailey', '/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/succabone-supper-club']) expectIn(html.get(route) ?? '', 'href="/resume"', 'résumé reachable from ' + route);
const resume = await pageText('/resume');
for (const phrase of ['Executive Education', 'Oct 2025 – Jan 2026', 'Jun 2026 – Present', 'Direct Data Studio', 'regional Emmy nominations', 'Head of Brand & Concept', 'Tierra cue collection', 'Holiday Gift Guide', 'five years of Robtober content', 'Austin, Texas']) expectIn(resume, phrase, 'résumé facts');
expectIn(decode(contact), 'Austin, Texas', 'location on /contact');
for (const [route, page] of html) {
  if (['/contact', '/resume'].includes(route)) continue;
  if (decode(page).includes('Austin')) fail(route + ': location outside Contact and the Résumé');
}
expectIn(home, '"addressLocality":"Austin"', 'structured data location');

// 7. The sitemap and published media.
const sitemap = await readFile(join(DIST, 'sitemap.xml'), 'utf-8');
if (/\/(blog|portfolio|solutions|network-systems|brand-and-product|platforms|websites|campaigns|photography-and-video|art-of-prompting|story)\b/.test(sitemap)) fail('retired routes in sitemap');
for (const route of routes) if (!sitemap.includes('https://untold.works' + (route === '/' ? '/' : route) + '<')) fail(route + ': missing from sitemap');

// 8. Claims that stay out, approved media only, no WebGL.
const banned = [
  /98%/, /4\.2[x×]/, /6 production AI/i, /15 hrs/i, /15 hours/i, /20% sales/i, /4,000 SKU/i, /\+35%/, /35% efficiency/i,
  /8 direct reports/i, /30%/, /tripled/i, /31%/, /\$40K/i, /40K\/month/i, /ROAS/, /300% /, /royalt/i, /\bFDD\b/, /franchis/i, /Golden West/i,
  /Counter Cultures/i, /Spotify/i, /Emerald Cup/i, /Superfly/i, /30 years/i, /\bdead\b/i, /\bsmall\b/i, /about 70 dealers/i,
  /Sante Peptides/i, /Rivero Studio/i,
  // Hiring guardrails: nominations are not wins, executive education is not a degree, no job schema.
  /Emmy[- ](?:award|winner|winning|wins?)\b/i, /won (?:an?|two) (?:regional )?Emmy/i, /MIT Sloan[^.<]{0,60}\bdegree\b/i, /"JobPosting"/,
];
const walk = async (dir) => (await Promise.all((await readdir(dir)).map(async (entry) => {
  const path = join(dir, entry);
  return (await stat(path)).isDirectory() ? walk(path) : [path];
}))).flat();
// Films selected from Joshua's supplied and verified sources, plus the 16:9 home loop cut from them and from his NorCal, OMI and Color of Noize films,
// and the Studio's loops: the reels, the PaperBoy tile and the Succabone spot cut from finished films only (PaperBoy from its
// final edit), and two Factory Event takes from his Higgsfield account that are in no finished film (checked frame by frame).
const approvedVideos = new Set(['bre-reel-friday-hip-hop.mp4', 'bre-reel-glasper-set.mp4', 'bre-reel-saturday-recap.mp4', 'home-loop.mp4', 'home-loop-mobile.mp4', 'gift-guide-social.mp4', 'bf-holiday-tv.mp4', 'bf-gift-list.mp4', 'cl-bailey-factory-event.mp4', 'cl-bailey-factory-event-mobile.mp4', 'bf-storefront.mp4', 'bf-storefront-mobile.mp4', 'glasper-r-r-now.mp4', 'glasper-r-r-now-mobile.mp4', 'robert-glasper-birthday.mp4', 'robert-glasper-birthday-mobile.mp4', 'black-radio-experience-recap.mp4', 'black-radio-experience-recap-mobile.mp4', 'savor-food.mp4', 'savor-food-mobile.mp4', 'photo-video/paperboy-final.mp4', 'custom-built.mp4', 'custom-built-mobile.mp4', 'content-factory-reel.mp4', 'studio-reel.mp4', 'studio-paperboy-tile.mp4', 'studio-times-square.mp4', 'studio-corner.mp4', 'studio-camera-reel.mp4', 'studio-succabone.mp4', 'bf-black-friday-tv.mp4'].map((name) => join(DIST, 'video', name)));
const approvedMedia = new Set(['home-loop-poster.webp'].map((name) => join(DIST, 'video', name)));
const approvedHtml = new Set([...routes.map((route) => pageFile(route)), join(DIST, '404.html')]);
for (const file of await walk(DIST)) {
  if (file.endsWith('.html') && !approvedHtml.has(file)) fail('unexpected HTML page in dist: ' + file.replace(DIST, 'dist'));
  if (/\.(mp4|webm|mov)$/i.test(file) && !approvedVideos.has(file)) fail('unapproved video file in dist: ' + file);
  if (file.startsWith(join(DIST, 'video') + '/') && !/\.(mp4|webm|mov)$/i.test(file) && !approvedMedia.has(file)) fail('unapproved file in dist/video: ' + file);
  if (!/\.(html|txt|xml|js)$/.test(file)) continue;
  const raw = await readFile(file, 'utf-8');
  if (file.endsWith('.html') && raw.includes('href="/Joshua-Semolik-Resume.pdf"')) fail('résumé download link in ' + file.replace(DIST, 'dist'));
  if (file.endsWith('.html') && raw.includes('bf-tunbridge-field-house')) fail('retired Tunbridge room image in ' + file.replace(DIST, 'dist'));
  if (/\.js$/.test(file)) {
    if (/WebGLRenderer|THREE\.|three\.module/.test(raw)) fail('three.js or WebGL in bundle: ' + file);
    continue;
  }
  const text = file.endsWith('.html') ? decode(raw) : raw;
  banned.forEach((pattern) => {
    const match = text.match(pattern);
    if (match) fail('banned phrase "' + match[0] + '" in ' + file.replace(DIST, 'dist'));
  });
}

if (failures.length) {
  console.error('\n' + failures.length + ' problem(s):\n' + failures.map((failure) => '  ✗ ' + failure).join('\n'));
  process.exit(1);
}
console.log(`✓ Six stops in order with the chain rail on ${html.size} pages; ${projects.length} projects each filed once and listed on /work; card art unique and mockup-free; no image twice on a page or on two pages; home, Data Studio, Studio and case facts verified; no banned claims, no unapproved media, no WebGL`);
