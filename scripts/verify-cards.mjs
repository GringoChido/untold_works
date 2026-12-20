// Acceptance check on the prerendered build: the six-stop chain, one home stop per project, card art rules,
// the hiring journey, and the claims that must stay out.
import { createHash } from 'crypto';
import { readdir, readFile, stat } from 'fs/promises';
import { basename, join, resolve } from 'path';
import sharp from 'sharp';
import { films as watchFilms, projects, routes, stopRoutes, stops } from './routes.mjs';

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
const STOP_ORDER = ['/concept', '/studio', '/websites', '/campaign', '/systems', '/data-studio'];
if (JSON.stringify(stopRoutes) !== JSON.stringify(STOP_ORDER)) fail('stops: expected ' + STOP_ORDER.join(' ') + ', got ' + stopRoutes.join(' '));
const html = new Map();
for (const route of routes) {
  try { html.set(route, await pageHtml(route)); } catch { fail(route + ': not prerendered'); }
}
// Every stop opens with its own header. Concept puts the stop number and name above the storytelling headline.
for (const route of STOP_ORDER) {
  const main = (html.get(route) ?? '').match(/<main\b[\s\S]*$/)?.[0] ?? '';
  const first = main.indexOf(route === '/concept' ? '<header class="cover"' : '<header class="stop-head"');
  const h1 = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
  const stop = stops.find((entry) => '/' + entry.slug === route || (entry.slug === 'data-studio' && route === '/data-studio'));
  if (first < 0) fail(route + ': the stop header is missing');
  else if (/<(section|figure|video|img)\b/.test(main.slice(0, first))) fail(route + ': something sits above the stop header');
  const expected = route === '/concept' ? 'We tell your brand’s story wherever people meet you.' : stop?.name;
  if (decode(h1).trim() !== expected) fail(route + ': unexpected headline ' + decode(h1));
  if (route === '/concept') expectIn(decode(main.slice(first, main.indexOf('<h1'))), '01 / 06 Concept', route);
  if ((main.match(/<h1\b/g) ?? []).length !== 1) fail(route + ': one h1 only');
}
// December 9, 2026 (Joshua: "We need ONE NAV!"): the header holds one menu, the six stops in order then About and Contact, and nothing in the header repeats it.
const NAV_ORDER = [...STOP_ORDER, '/about', '/contact'];
for (const [route, page] of html) {
  const header = page.match(/<header class="site-header[\s\S]*?<\/header>/)?.[0] ?? '';
  const nav = header.match(/<nav aria-label="Primary"[\s\S]*?<\/nav>/)?.[0];
  if (!nav) { fail(route + ': primary menu missing'); continue; }
  const hrefs = [...nav.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  if (JSON.stringify(hrefs) !== JSON.stringify(NAV_ORDER)) fail(route + ': menu must be the six stops then About and Contact, got ' + hrefs.join(' '));
  if (/chain-rail/.test(page)) fail(route + ': a second stop menu is back');
  const crumbs = header.match(/<nav aria-label="Breadcrumb"[\s\S]*?<\/nav>/)?.[0] ?? '';
  if (NAV_ORDER.includes(route) && crumbs) fail(route + ': breadcrumb repeats the menu on a menu page');
  if (header.match(/<nav aria-label="Primary"/g)?.length !== 1) fail(route + ': more than one primary menu');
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
  if (stop.slug === 'concept') {
    for (const phrase of ['People experience your brand in pieces.', 'What story have you given her to tell?', 'Where AI comes in.', 'Who’s on your list?']) expectIn(text, phrase, '/concept');
    continue;
  }
  const pageLine = (stop.pageLine ?? stop.line).replace(/\s+/g, ' ');
  expectIn(text, pageLine, '/' + stop.slug);
  if (stop.aiLine) expectIn(text, stop.aiLine, '/' + stop.slug);
  expectIn(text, stop.thread, '/' + stop.slug);
  if (stop.slug !== 'studio') {
    expectIn(text, 'How I help', '/' + stop.slug); expectIn(text, stop.lead, '/' + stop.slug);
    const [problem, help, ai] = [pageLine, 'How I help', stop.aiLine].map((needle) => text.indexOf(needle));
    if (!(problem < help && help < ai)) fail('/' + stop.slug + ': the stop must open on the problem, then how I help, then the AI line');
  }
}
// December 9, 2026 (Joshua: "remove PaperBoy, the Factory Event and the Holiday spot were made with AI."; the Websites card
// "needs to be ... the Home page of https://succabonesupperclub.com/").
for (const [route, page] of html) if (decode(page).includes('the Holiday spot were made with AI')) fail(route + ': the removed Studio AI line is back');
// December 9, 2026 (Joshua: "Yes, drop it"): the /studio line "PaperBoy and the product films were made with AI." stays gone.
for (const [route, page] of html) if (decode(page).includes('the product films were made with AI')) fail(route + ': the removed Selected work AI line is back');
if (projects.find((project) => project.projectPage === '/work/succabone-supper-club')?.card.src !== 'succabone-home-live.jpg') fail('Websites card: Succabone must show its live homepage');
// December 9, 2026 (Joshua: "I just want to shift messaging"): pages lead with the visitor's problem and how I help, not with what I did.
for (const [route, page] of html) for (const phrase of ['How I lead it', 'The story keeps moving after launch', 'What this shows about how I work']) if (decode(page).toLowerCase().includes(phrase.toLowerCase())) fail(route + ': old portfolio framing: ' + phrase);
// December 9, 2026 (Joshua: "Start case pages"): every case opens on the problem it solved, above its headline.
{
  const caseProblems = JSON.parse(await readFile(join(ROOT, 'src/data/caseProblems.json'), 'utf8'));
  const caseRoutes = [...projects.map((project) => project.projectPage).filter((route) => route.startsWith('/work/')), '/work/billiard-factory-and-c-l-bailey'];
  for (const route of caseRoutes) {
    const page = html.get(route) ?? '';
    const problem = caseProblems[route];
    if (!problem) { fail(route + ': no problem line in src/data/caseProblems.json'); continue; }
    if (/[–—]/.test(problem) || /\b(?:small|lets?|dead)\b/i.test(problem)) fail(route + ': the problem line breaks the copy rules');
    const at = page.indexOf('class="case-problem"');
    if (at < 0 || at > page.indexOf('<h1')) fail(route + ': the problem must sit above the headline');
    const text = decode(page);
    expectIn(text, 'The problem ' + problem, route);
    if (text.split(problem).length !== 2) fail(route + ': the problem line appears more than once');
  }
  for (const route of Object.keys(caseProblems)) if (!caseRoutes.includes(route)) fail('src/data/caseProblems.json: no case page at ' + route);
  for (const [route, page] of html) if ((page.match(/id="at-a-glance"[\s\S]*?<\/section>/)?.[0] ?? '').includes('The challenge')) fail(route + ': the opener repeats the problem as "The challenge"');
}
// Concept, December 19. Preserve the approved discovery story, decision points, work and invitation.
{
  const route = '/concept';
  const concept = mainOf(html.get(route) ?? '');
  const sections = ['start', 'collect', 'connect', 'choose', 'reach', 'carry', 'deliverables', 'results', 'work', 'questions', 'conversation'];
  let previous = -1;
  for (const id of sections) {
    const at = concept.indexOf('id="' + id + '"');
    if (at <= previous) fail('/concept: missing or misplaced ' + id);
    previous = at;
  }
  const between = (from, to) => concept.slice(concept.indexOf('id="' + from + '"'), concept.indexOf('id="' + to + '"'));
  const startingPoints = between('start', 'collect').match(/<details\b[\s\S]*?<\/details>/g) ?? [];
  const targets = ['collect', 'connect', 'choose', 'carry', 'ai', 'results'];
  if (startingPoints.length !== targets.length) fail('/concept: expected six starting points');
  targets.forEach((target, i) => {
    const item = startingPoints[i] ?? '';
    if (!item.includes('<summary>') || !/<span>“[^<]+”<\/span>/.test(item) || !item.includes('href="#' + target + '"'))
      fail('/concept: missing client question or link to ' + target);
  });
  const collect = between('collect', 'connect');
  if (/href="\/about"|NBA|Beta tapes/.test(collect)) fail('/concept: discovery starts with the client');
  for (const phrase of ['Take stock of what you already have.', 'The business', 'The brand', 'brand statement, guidelines and internal Brand Bible', 'Your customers', 'The work', 'Your people', 'The numbers'])
    expectIn(decode(collect), phrase, route);
  for (const phrase of ['A brand story', 'A creative direction', 'A working brief'])
    expectIn(decode(between('deliverables', 'results')), phrase, route);
  expectIn(between('results', 'work'), 'href="/data-studio"', route);
  const examples = between('work', 'questions');
  for (const link of ['https://clbailey.com/en/room-size', '/work/c-l-bailey-portal-and-concierge', '/work/c-l-bailey-brand-bible', '/work/lalah-hathaway', '/work/holiday-gift-guide'])
    expectIn(examples, 'href="' + link + '"', route);
  for (const project of stops[0].projects) expectIn(examples, 'href="' + project.projectPage + '"', route);
  if (decode(concept).split('Holiday Gift Guide').length !== 2) fail('/concept: the gift guide stays a single example');
  for (const link of ['#conversation', '#deliverables', '#collect', '/studio']) expectIn(concept, 'href="' + link + '"', route);
  expectIn(concept, 'mailto:joshua@untold.works?subject=', route);
  expectIn(decode(concept), 'We can write the brief together.', route);
  const photos = ['yellow-car.jpg', 'pink-street.webp', 'street-portrait.webp', 'aisle.webp', 'popcorn.webp', 'yellow-bouquet.webp', 'crew-on-break.webp', 'skater.webp'];
  const images = concept.match(/<img\b[^>]*>/g) ?? [];
  if (images.length !== photos.length || images.some((tag, i) => !tag.includes('src="/images/concept/' + photos[i] + '"') || !/alt="[^"]+"/.test(tag)))
    fail('/concept: keep the eight approved photographs in order with descriptions');
  if (/untold-idea-form|Private preview|Private design preview|data:image\//i.test(concept)) fail('/concept: draft or retired artwork');
}
// The homepage uses its own editorial photographs, including each of the six stop links.
const home = html.get('/') ?? '';
expectIn(home, '/images/blue-note-london-storefront-1600.webp', 'home close');
const homePhotos = [...mainOf(home).matchAll(/<img\b[^>]*src="\/images\/home-story\/([^"]+)"[^>]*>/g)];
const homeSeries = ['poolside', 'harvest', 'brass', 'discovery', 'transit', 'session', 'response', 'sizzle', 'bottler', 'airborne', 'joshua'];
if (homePhotos.map(m => m[1].replace(/-\d+\.webp$/, '')).join() !== homeSeries.join()) fail('home: editorial photographs missing or out of order');
for (const [image, name] of homePhotos) {
  if (!/alt="[^"]+"/.test(image) || !/srcset=/i.test(image) || !/sizes=/.test(image)) fail('home: missing alt text or responsive sources for ' + name);
}
for (const [route, page] of html) if (page.includes('data-card-art=')) fail(route + ': retired home artwork reference');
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
// Linked tiles may share art with their destinations, except for the Studio service concepts checked below.
const tileOwner = new Map();
for (const [, name] of homePhotos) if (owner.has(base(name))) fail('home: reused card art ' + name);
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
    .replace(/<a\b[^>]*data-card-art="[^"]+"[\s\S]*?<\/a>/g, '')
    .replace(/<a\b[^>]*data-tile="[^"]+"[\s\S]*?<\/a>/g, '')
    .replace(/<img\b[^>]*src="\/images\/collaborators\/[^>]*>/g, '');
  for (const names of imagesIn(body)) for (const name of names) bodyPages.set(name, (bodyPages.get(name) ?? new Set()).add(route));
}
// The selected Campaign still is the exact watch-page poster for PaperBoy.
const riderPoster = '/images/film-paperboy.webp';
const riderPages = ['/campaign', '/films/paperboy'];
for (const [name, pages] of bodyPages) {
  if (name === base(riderPoster) && pages.size === 2 && riderPages.every(path => pages.has(path))) continue;
  const own = owner.get(name) ?? tileOwner.get(name);
  const elsewhere = own ? [...pages].filter((route) => route !== own) : pages.size > 1 ? [...pages] : [];
  if (elsewhere.length) fail(own ? `repeat: ${own}'s card art ${name} also appears on ${elsewhere.join(', ')}` : `repeat: image ${name} appears on ${elsewhere.join(', ')}`);
}

// The Studio, December 2026: the same picture under any name. Every image, poster and film in <main> is compared by
// file content and, for images, by a 16 x 16 difference hash plus colour, so one frame saved under two names or sizes
// still counts as one. Card art may also appear on its own project page; a Studio tile's art may also appear on the
// page the tile opens (data-tile). Every other picture appears on one page, with one extra viewing page allowed for the exact films below.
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

// Studio references get exactly one placement, even across a tile and its destination.
// Include every card and poster. Group the responsive sizes within each element.
const artwork = [];
for (const [route, page] of html) {
  for (const element of elementsIn(page)) {
    const versions = new Map(urlsIn(element).filter(isPicture).map(url => [base(url), url]));
    for (const [name, url] of versions) artwork.push({ route, name, url, reference: element.includes('class="ps-photo"') });
  }
}
const references = artwork.filter(image => image.reference);
const studioPlacements = {
  '/studio': ['blue-portrait', 'skatepark', 'miniature-set'],
  '/studio/commercial': ['live-performance', 'camera-rig', 'yellow-beanie', 'sofa-portrait'],
  '/studio/catalog': ['rude-love-thing', 'striped-fish', 'chef-detail'],
  '/studio/every-month': ['ochre-backdrop', 'orange-set', 'brownstone-steps', 'red-staircase'],
};
if (references.length !== 14) fail('Studio needs fourteen individual references');
if (artwork.some(image => image.name.startsWith('studio-service-'))) fail('A retired Studio concept is still in use');
for (const reference of references) {
  const look = await pictureHash(reference.url);
  if (!look) { fail('Cannot read Studio image ' + reference.url); continue; }
  for (const other of artwork) {
    if (other === reference) continue;
    const match = await pictureHash(other.url);
    if (other.name === reference.name || (match && distance(look, match) <= 12 && colourGap(look, match) <= 16)) {
      fail(`Studio image ${reference.name} on ${reference.route} repeated as ${other.name} on ${other.route}`);
    }
  }
}

// Who may show a picture besides its one page: card art on its own project page, tile art on the page it opens.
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

// Limit the shared poster to the film and its Campaign placement.
for (const route of riderPages) await allow(riderPoster, route);
for (const film of watchFilms) {
  if (film.full) continue;
  for (const route of [...film.pages, film.watchPath]) await allow(film.contentUrl, route);
}
const placements = [];
for (const [route, page] of html) {
  const body = mainOf(page)
    .replace(/<li\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/li>/g, '')
    .replace(/<article class="pc"[\s\S]*?<\/article>/g, '')
    .replace(/<a\b[^>]*data-card-art="[^"]+"[\s\S]*?<\/a>/g, '')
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
for (const section of ['home-title', 'lead-title']) {
  const block = mainOf(home).split('aria-labelledby="' + section + '"')[1]?.split('</section>')[0] ?? '';
  if (!block.includes('<figure') || block.includes('<figcaption')) fail('home: expected an uncaptioned figure for ' + section);
}
if (homeText.includes('Austin')) fail('home: shows a location');
[
  'Creative direction & integrated marketing',
  'What do your best customers know about you that everyone else is missing?',
  'Employers, clients, artists & collaborators',
  'Why does it take a conversation to understand how good you are?',
  'One brand. Every place people meet it.', 'Different businesses. Different problems.',
  'I’ve been on both sides of the brief.', 'What are you still deciding', 'We can write the brief together.',
].forEach((phrase) => expectIn(homeText, phrase, 'home'));
const homeProof = home.match(/<section id="work"[\s\S]*?<\/section>/)?.[0] ?? '';
for (const project of ['savor','coca-cola-femsa','omi-lead-intake']) expectIn(homeProof, 'href="/work/' + project + '"', 'home examples');
expectIn(home, 'href="/#work"', 'home work shortcut');
if ((home.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)?.[0] ?? '').includes(encodeURIComponent('Senior leadership opportunity'))) fail('home close: the email must open a general subject, for brands and hiring teams alike');
{ let last = -1; for (const id of ['home-title', 'collaborator-title', 'story', 'chain', 'work', 'how-i-lead', 'contact']) { const at = home.indexOf('id="' + id + '"'); if (at <= last) fail('home: section missing or out of order: ' + id); last = at; } }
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
if (!home.includes('/video/home-loop-mobile.mp4')) fail('home: the hero loop needs its phone file');
// December 9, 2026 (Joshua: "REMOVE"): the reel caption, the Blue Note photo credit on Home and the Studio reel caption are gone.
for (const [route, gone] of [['/', 'Cuts from films I made with AI'], ['/', 'Photograph: Rob Jones'], ['/studio', 'Reel: shots from the finished films']]) if (decode(html.get(route) ?? '').includes(gone)) fail(route + ': removed caption is back: ' + gone);
if (/we-were-here-street/.test(html.get('/studio') ?? '') || /we-were-here-street/.test(html.get('/campaign') ?? '')) fail('We Were Here: the card must not use the street frame');
const loop = home.match(/<video\b[^>]*>[\s\S]*?<\/video>/)?.[0] ?? '';
if (!loop.includes('/video/home-loop.mp4') || !/\bmuted\b/.test(loop) || !/\bloop\b/.test(loop) || !/playsinline/i.test(loop)) fail('home: hero loop must be muted, looping and inline');
if (/\bcontrols\b/.test(loop.match(/<video\b[^>]*>/)?.[0] ?? '')) fail('home: hero loop shows native controls');
for (const route of ['/work', '/about', '/contact', '/resume', '/data-studio']) expectIn(home, 'href="' + route + '"', 'homepage journey');

// December 9, 2026 (Joshua: "Websites, build or rebuild is the most important... all of the visitors need a site"): stop 03 is the website door.
{
  const web = html.get('/websites') ?? '';
  const webText = decode(web);
  const doors = [
    ['years-old', '“We’ve outgrown our website.”', '/websites/rebuild', ['/work/coca-cola-femsa', '/work/off-storis']],
    ['starting', '“We’re ready for a new website.”', '/websites/launch', ['/work/coca-cola-femsa', '/work/c-l-bailey-portal-and-concierge', '/work/off-storis']],
    ['music', '“Our music lives in too many places.”', '/websites/musicians', ['/work/lalah-hathaway', '/work/artist-sites']],
    ['your-team', '“We want our team to run it.”', '/websites/your-team', ['/work/billiard-factory-and-c-l-bailey', '/work/engine-room']],
  ];
  const cardMedia = {
    'years-old': ['tablet', 'web-view-untold-studio', 'Untold.works · Studio'],
    starting: ['outdoors', 'web-view-succabone-chefs', 'Succabone Supper Club'],
    music: ['phone', 'lalah-mic-mobile-room', 'Lalah Hathaway'],
    'your-team': ['review', 'marketing-engine-home-field-assets', 'Engine Room'],
  };
  function checkDevice(markup, scene, screen) {
    const sources = [...markup.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map(match => base(match[1]));
    if (sources.length !== 2 || sources[0] !== 'web-scene-' + scene || sources[1] !== screen) fail('/websites: incorrect capture for ' + scene);
    for (const token of ['data-scene="' + scene + '"', 'matrix3d(', 'polygon(']) expectIn(markup, token, '/websites ' + scene);
  }
  const grid = web.match(/<ul class="web-door-grid">([\s\S]*?)<\/ul>/)?.[1] ?? '';
  if ((grid.match(/<a\b/g) ?? []).length !== doors.length) fail('/websites: one link per starting point');
  for (const [id, quote, to, cases] of doors) {
    const card = grid.split('<li id="' + id + '">')[1]?.split('</li>')[0]?.trim() ?? '';
    if (!/^<a\b[^>]*>[\s\S]*<\/a>$/.test(card) || !card.includes('href="' + to + '"')) fail('/websites: the whole ' + id + ' card must link to ' + to);
    expectIn(decode(card), quote, '/websites ' + id);
    expectIn(card, 'class="web-door-art"', '/websites ' + id);
    const [scene, screen, project] = cardMedia[id];
    checkDevice(card, scene, screen);
    expectIn(card, 'class="wd-credit" aria-hidden="true">' + project + '</span>', '/websites ' + id);
    if (/<button\b|<svg\b/.test(card)) fail('/websites: preserve a single link and photo on ' + id);
    const page = html.get(to) ?? '';
    for (const project of cases) expectIn(mainOf(page), 'href="' + project + '"', to);
    const nav = page.match(/<nav aria-label="Primary"[\s\S]*?<\/nav>/)?.[0] ?? '';
    if (!/<a[^>]*aria-current="(page|true)"[^>]*href="\/websites"|<a[^>]*href="\/websites"[^>]*aria-current="(page|true)"/.test(nav)) fail(to + ': the menu must mark Websites as current');
  }
  // Keep each introduction broad. The Websites overview brings one checkout result forward.
  for (const route of ['/websites', ...doors.map(([, , to]) => to)]) {
    const body = mainOf(html.get(route) ?? '');
    const exampleId = route === '/websites' ? 'bilingual' : route.split('/').pop() + '-example';
    const sequence = ['class="ws-sample ', 'id="process"', 'id="tools"', 'id="' + exampleId + '"', 'id="proof"', 'class="ws-questions"', 'id="case-next-title"'];
    const offsets = sequence.map((token) => body.indexOf(token));
    if (offsets.some((at, i) => at < 0 || (i > 0 && at <= offsets[i - 1]))) fail(route + ': expected scope, process, tools, illustration, proof, questions and contact in order');
    const beforeProof = body.slice(0, offsets[4]);
    const scope = body.slice(offsets[0], offsets[1]);
    const lists = [...scope.matchAll(/<ol class="ws-build-scope"([^>]*)>([\s\S]*?)<\/ol>/g)];
    if (lists.length !== 3 || lists.some(([, attrs, content], index) =>
      attrs.includes('hidden') !== (index !== 0) || (content.match(/<li>/g) ?? []).length !== 3 ||
      !scope.includes(`aria-controls="sample-sheet-${index} sample-scope-${index}"`))) {
      fail(route + ': prerender three build details per priority and show just the first priority initially');
    }
    const withoutCredits = body.slice(0, offsets[3]).replace(/<span class="wd-credit" aria-hidden="true">[^<]+<\/span>/g, '');
    const opening = decode(route === '/websites'
      ? withoutCredits.replace('<p class="ws-kicker">Billiard Factory · Checkout</p>', '')
      : withoutCredits);
    if (/construction|hospital|franchise|industrial manufacturer|choose an industry|retail platform|festival|after a merger|billiard factory|lalah hathaway|coca-cola femsa/i.test(opening)) fail(route + ': lead with what clients can build across industries');
    expectIn(decode(body.slice(offsets[3], offsets[4])), 'One example ·', route + ' illustrative scope');
    if (beforeProof.includes('href="/work/')) fail(route + ': project link before the service walkthrough');
    if ((beforeProof.match(/aria-pressed="(true|false)"/g) ?? []).length !== 3 || !beforeProof.includes('aria-pressed="true"')) fail(route + ': expected three choices and a selected priority');
    if ((beforeProof.match(/class="ws-output"/g) ?? []).length !== 4) fail(route + ': each step needs a deliverable');
    if (!/Netlify|MailerLite|Shopify/.test(beforeProof.slice(offsets[2]))) fail(route + ': missing tools');
    if (!beforeProof.includes('href="mailto:')) fail(route + ': missing project inquiry link');
    expectIn(beforeProof, 'class="ws-copy"', route + ' reusable resource');
    const captures = body.slice(offsets[4], offsets[5]).match(/<section class="ws-screens"[\s\S]*?<\/section>/)?.[0] ?? '';
    if ((captures.match(/data-tile="\/work\//g) ?? []).length !== 2 || (captures.match(/<img\b/g) ?? []).length !== 2 || (captures.match(/aria-haspopup="dialog"/g) ?? []).length !== 2) fail(route + ': two visible, expandable project captures belong in the proof section');
  }
  for (const title of ['Where are you starting from?', 'A design system', 'Where does AI help?']) expectIn(webText, title, '/websites');
  const ai = web.match(/<section[^>]*aria-labelledby="web-ai-title"[\s\S]*?<\/section>/)?.[0] ?? '';
  const groups = ai.match(/<div class="web-ai-group">[\s\S]*?<\/div>/g) ?? [];
  const buildTopics = ['During the build', 'Planning and scope.', 'Design and UX.', 'Code and testing.', 'Content migration.'];
  for (const topic of buildTopics) expectIn(decode(groups[0] ?? ''), topic, '/websites AI workflow');
  for (const topic of ['On the live site', 'Answers with limits.', 'Search and AI discovery.']) expectIn(decode(groups[1] ?? ''), topic, '/websites AI features');
  for (const [route, sections] of [
    ['/websites', ['Public website', 'Sales and partner portals', 'Back end and integrations']],
    ['/websites/rebuild', ['Reintroduce the brand', 'Unify the experience', 'Replace aging technology']],
    ['/websites/musicians', ['Create a visual identity', 'Connect the catalog', 'Grow a direct audience']],
    ['/websites/your-team', ['Publish independently', 'Protect the brand', 'Bring partners into the work']],
  ]) {
    const content = decode(mainOf(html.get(route) ?? ''));
    for (const section of sections) expectIn(content, section, route);
    if (/print shop|weekend classes|boiler service|shop oak dining tables|first website/i.test(content)) fail(route + ': missing the scope of the overall website');
  }
  const launchBody = mainOf(html.get('/websites/launch') ?? '');
  const launch = decode(launchBody);
  for (const fact of ['Reposition the brand', 'Expand into new markets', 'Connect sales and service', 'private portals', 'custom back end', 'Ingenia', 'order screens are prototypes']) expectIn(launch, fact, '/websites/launch');
  // Succabone belongs in the project caption. The offer still leads with corporate launches.
  const launchArt = launchBody.split('class="ws-sample ')[1]?.split('id="process"')[0] ?? '';
  const launchImages = [...launchArt.matchAll(/<img\b[^>]*src="([^"]+)"/g)];
  if (launchImages.length !== 1 || base(launchImages[0][1]) !== 'web-scene-succabone-phone') fail('/websites/launch: show the Succabone phone for brand positioning');
  expectIn(launchArt, 'aria-haspopup="dialog"', '/websites/launch screen viewer');
  expectIn(launchArt, 'Succabone Supper Club', '/websites/launch brand example');
  const launchCopy = decode(launchBody.replace(/<button\b[^>]*class="wd-example"[^>]*>[\s\S]*?<\/button>/g, ''));
  if (/print shop|weekend classes|first website|supper club/i.test(launchCopy)) fail('/websites/launch: keep the focus on full corporate builds');
  // December 9, 2026 (Joshua: "In English, Spanish or both. Needs to be Down the Page!"; "Needs to talk about more technical aspects... Creative is part of it!!!!";
  // the doors "need LIFE"): doors with a distinct project screen each, everything it takes to run, the AI site, English and Spanish, then the cases.
  const doorsAt = web.indexOf('id="web-doors-title"'), hoodAt = web.indexOf('id="web-hood-title"'), aiAt = web.indexOf('id="web-ai-title"'), langAt = web.indexOf('id="web-lang-title"'), casesAt = web.indexOf('Lead projects');
  if (doorsAt < 0 || hoodAt < doorsAt || aiAt < hoodAt || langAt < aiAt || casesAt < langAt) fail('/websites: the doors, under the hood, what makes it an AI site, English and Spanish, then the cases');
  const checkout = web.match(/<section id="checkout"[\s\S]*?<\/section>/)?.[0] ?? '';
  const checkoutAt = web.indexOf('id="checkout"');
  if (!grid || checkoutAt < web.indexOf(grid) + grid.length || checkoutAt >= web.indexOf('class="ws-sample ')) fail('/websites: checkout proof belongs between the four starting points and the platform example');
  expectIn(checkout, 'Billiard Factory · Checkout', '/websites checkout');
  expectIn(checkout, 'Which campaign brought in the order?', '/websites checkout');
  expectIn(checkout, 'href="/data-studio#change-shipped"', '/websites checkout');
  if ((web.match(/href="\/data-studio#change-shipped"/g) ?? []).length !== 1) fail('/websites: show the checkout example once');
  for (const [section, image] of [[checkout, 'addison-cart-story.webp'], [web, 'front-row.webp'], [ai, 'mobile-and-payphones.jpg']]) {
    expectIn(section, 'src="/images/websites/' + image + '"', '/websites photography');
  }
  const neighbours = web.match(/<nav class="stop-nav"[\s\S]*?<\/nav>/)?.[0] ?? '';
  for (const [rel, route] of [['prev', '/studio'], ['next', '/campaign']]) {
    const link = neighbours.match(/<a\b[^>]*>/g)?.find(tag => tag.includes('rel="' + rel + '"'));
    if (!link?.includes('href="' + route + '"')) fail('/websites: missing ' + rel + ' link to ' + route);
  }
  const build = mainOf(web).split('class="ws-sample ')[1]?.split('id="process"')[0] ?? '';
  checkDevice(build, 'desktop', 'web-view-color-of-noize');
  expectIn(build, 'Derrick Hodge · Artist site preview', '/websites public site');
  expectIn(build, 'aria-haspopup="dialog"', '/websites build example');
  const rebuild = mainOf(html.get('/websites/rebuild') ?? '').split('class="ws-sample ')[1]?.split('id="process"')[0] ?? '';
  const tablet = [...rebuild.matchAll(/<img\b[^>]*src="([^"]+)"/g)];
  if (tablet.length !== 1 || base(tablet[0][1]) !== 'web-scene-ssp-ipad') fail('/websites/rebuild: show the finished Second Son tablet as one image');
  expectIn(rebuild, 'Derrick Hodge', '/websites/rebuild artist profile');
  expectIn(rebuild, 'Second Son Productions · Preview', '/websites/rebuild brand preview');
  expectIn(rebuild, 'aria-haspopup="dialog"', '/websites/rebuild screen viewer');
  const hood = web.match(/<section[^>]*id="under-the-hood"[\s\S]*?<\/section>/)?.[0] ?? '';
  for (const title of ['Creative', 'Code and integrations', 'Hosting', 'Domains and email', 'Security', 'Commerce and payments', 'Sales and partner portals', 'Maintenance']) if (!hood.includes('<h3>' + title + '</h3>')) fail('/websites under the hood: missing ' + title);
  const evidence = mainOf(web).split('id="proof"')[1]?.split('class="ws-questions"')[0] ?? '';
  if (/wd-grid|wd-projects|devices-title|The work, on screen|Six projects · Device mockups/i.test(web)) fail('/websites: no separate device gallery');
  if (!evidence.includes('aria-labelledby="proof-title"') || !evidence.includes('Retail, from the storefront to sales.')) fail('/websites: lead proof with the storefront rebuild');
  for (const to of ['/work/off-storis', '/work/lalah-hathaway', '/work/succabone-supper-club']) if (!evidence.includes('href="' + to + '"')) fail('/websites: needs proof from ' + to);
  // December 9, 2026 (Joshua: sell bilingual EN/ES sites outright, "YES").
  for (const phrase of ['In English, Spanish or both.', 'Encuentra un equipo cerca de ti', 'hablar en español con el equipo local']) expectIn(webText, phrase, '/websites');
  const lang = web.match(/<section[^>]*id="bilingual"[\s\S]*?<\/section>/)?.[0] ?? '';
  expectIn(lang, 'lang="es"', '/websites Spanish example');
  for (const to of ['/work/c-l-bailey-portal-and-concierge', '/work/c-l-bailey-brand-bible']) if (!evidence.includes('href="' + to + '"')) fail('/websites English and Spanish: needs proof from ' + to);
  // December 9, 2026 (Joshua: "Musicians YES"): a page of its own, linked from the music door on /websites and Home.
  const mu = html.get('/websites/musicians') ?? '';
  const muText = decode(mu);
  const musicArt = mainOf(mu).split('class="ws-sample ')[1]?.split('id="process"')[0] ?? '';
  const musicImages = [...musicArt.matchAll(/<img\b[^>]*src="([^"]+)"/g)];
  if (musicImages.length !== 1 || base(musicImages[0][1]) !== 'web-scene-elena-phone') fail('/websites/musicians: show Elena’s artist site for visual identity');
  expectIn(musicArt, 'aria-haspopup="dialog"', '/websites/musicians screen viewer');
  expectIn(musicArt, 'Elena Pinderhughes · Artist site', '/websites/musicians visual identity');
  const festival = mu.match(/<aside[^>]*id="musicians-example"[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? '';
  expectIn(festival, 'bre-festival-lineup-', '/websites/musicians lineup');
  expectIn(festival, 'href="https://www.bluenotejazz.com/black-radio-experience/experiences/"', '/websites/musicians festival link');
  const teamArt = mainOf(html.get('/websites/your-team') ?? '').split('class="ws-sample ')[1]?.split('id="process"')[0] ?? '';
  const teamImages = [...teamArt.matchAll(/<img\b[^>]*src="([^"]+)"/g)];
  if (teamImages.length !== 1 || base(teamImages[0][1]) !== 'web-scene-engine-publishing') fail('/websites/your-team: show the publishing schedule on the monitor');
  expectIn(teamArt, 'aria-haspopup="dialog"', '/websites/your-team screen viewer');
  expectIn(teamArt, 'Engine Room · Publishing schedule', '/websites/your-team first example');
  if (!/<h1[^>]*>Musicians<\/h1>/.test(mu)) fail('/websites/musicians: the h1 must be "Musicians"');
  for (const phrase of ['manage the catalog, reach fans directly', 'How I help', 'What you get.', 'A site that feels like the record.', 'A list you own.', 'Films for the release.', 'Live shows and ticketing.', 'The festival between festivals.', 'Tell me what you’re working on.']) expectIn(muText, phrase, '/websites/musicians');
  for (const to of ['/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/black-radio-experience']) if (!mu.includes('data-card="' + to + '"')) fail('/websites/musicians: missing the card for ' + to);
  // December 9, 2026 (Joshua: "remove this Block from Home page"; "I dont sit with Sales in a Strategy!"): no websites band, no Sit with Sales, no handoff heading.
  if (/\bhome-web\b|Built your website years ago\?/.test(home)) fail('home: the websites band was removed');
  for (const gone of ['Sit with Sales', 'Plans get lost in the handoff', 'So I stay for the build']) if (homeText.includes(gone)) fail('home: retired line "' + gone + '"');
  // December 9, 2026 (Joshua: "Remove it"): the orange "Why landing pages matter" block with the Sales CRM hinge is off Home.
  if (/home-pages|is-hinge/.test(home) || ['Why landing pages matter', 'The ad gets the click', 'The hinge'].some((line) => homeText.includes(line))) fail('home: the landing pages block was removed');
  // December 9, 2026 (Joshua: "there is NO reference to stuff being built out in AI these offerings"): most How I help items name the AI, and only where the linked case shows it.
  const aiItems = stops.flatMap((stop) => stop.help ?? []).filter((item) => /\bAI\b/.test(item.label));
  if (aiItems.length < 12) fail('service links: only ' + aiItems.length + ' How I help items name AI');
  for (const item of aiItems) {
    const page = html.get(item.to.split('#')[0]) ?? '';
    if (!/\bAI\b|Claude Code|ChatGPT|Higgsfield/.test(decode(mainOf(page)))) fail('service links: "' + item.label + '" claims AI but ' + item.to + ' never mentions it');
  }
  // Each client question and its photograph form a single link to the appropriate service.
  const chainGrid = home.match(/<ol class="home-chain-row"[\s\S]*?<\/ol>/)?.[0] ?? '';
  const cards = chainGrid.match(/<li class="home-stop">[\s\S]*?<\/li>/g) ?? [];
  if (cards.length !== stops.length) fail('home chain: expected ' + stops.length + ' stop cards, found ' + cards.length);
  stops.forEach((stop, i) => {
    const card = cards[i] ?? '';
    if ((card.match(/<a\b/g) ?? []).length !== 1 || !card.includes('href="/' + stop.slug + '"')) fail('home chain: incorrect destination for ' + stop.name);
    expectIn(card, 'aria-labelledby="home-' + stop.slug + '"', 'home chain');
    expectIn(card, '<h3 id="home-' + stop.slug + '"', 'home chain');
    expectIn(card, '/images/home-story/' + homeSeries[i + 1] + '-', 'home chain');
    if (!decode(card).includes(stop.name) || !card.includes('?</h3>') || !/<p>[^<]+<\/p>/.test(card)) fail('home chain: missing question or explanation for ' + stop.name);
    for (const item of stop.help ?? []) {
      if (!/^\/(work\/|studio|websites|concept|data-studio)/.test(item.to)) fail('service links: ' + item.label + ' must lead to proof, not ' + item.to);
      if (/[–—]|\b(small|let|lets|dead)\b/i.test(item.label)) fail('service links: copy rules in "' + item.label + '"');
    }
  });
  expectIn(html.get('/websites') ?? '', 'href="/work/succabone-supper-club"', '/websites');
  for (const [route, page] of html) {
    if (!(page.match(/<nav aria-label="Primary"[\s\S]*?<\/nav>/)?.[0] ?? '').includes('href="/websites"')) fail(route + ': the menu must offer Websites');
    if (page.includes('href="/experience"')) fail(route + ': links to the retired /experience');
    if (decode(page).includes('People visit your site. Then nothing happens.')) fail(route + ': the old Experience problem line');
  }
  if (!(await readFile(join(DIST, 'llms.txt'), 'utf-8')).includes('six stops: Concept, Studio, Websites, Campaign, Systems and Results.')) fail('llms.txt: the six stops by their current names');
  if (!/^\/experience\s+\/websites\s+301$/m.test(await readFile(join(ROOT, 'scripts/legacy-redirects.txt'), 'utf-8'))) fail('/experience must 301 to /websites');
}
// 5. Pages that carry specific facts.
const studio = html.get('/data-studio') ?? '';
const studioText = decode(studio);
// December 9, 2026 (Joshua: "I dont want all the Project details & credits to collapse ... I want the information visible on the Page"):
// keep the full walkthrough and all project credits visible below the client story.
if (/<details|<summary|role="tab|role="tabpanel"|\shidden(=|>|\s)/.test(studio.slice(studio.indexOf('<main'), studio.indexOf('</main>')))) fail('/data-studio: everything stays on the page, nothing collapsed or tabbed');
{
  const at = (needle) => studio.indexOf(needle);
  const sections = ['work', 'conversation', 'how-title', 'dsc-title', 'screen', 'change-shipped', 'system', 'views', 'compare', 'trace', 'method', 'brief'];
  const order = [at('class="stop-head"'), ...sections.map(id => at('id="' + id + '"'))];
  if (order.some((n, i) => n < 0 || (i && n <= order[i - 1]))) fail('/data-studio: client story, handoff, dashboard, walkthrough and invitation order');
  const opening = studio.slice(order[0],order[2]);
  if (opening.includes('href="/work/') || /Succabone|Lalah Hathaway|Savor|OMI Growth/.test(decode(opening))) fail('/data-studio: reserve project details for the proof below the client goals');
  for (const goal of ['Recognition', 'Preference', 'Growth']) expectIn(decode(opening), goal, '/data-studio client goals');
  if ((opening.match(/<article>/g) ?? []).length !== 3 || (opening.match(/<img /g) ?? []).length !== 4) fail('/data-studio: keep the opening photo and three illustrated goals');
  const invitation = studio.slice(at('id="brief"'), at('</main>'));
  for (const link of ['href="mailto:', 'href="/concept"']) expectIn(invitation, link, '/data-studio close');
  const resultPhotos = artwork.filter(item => item.route === '/data-studio' && item.url.startsWith('/images/results-story/'));
  if (resultPhotos.length !== 6 || new Set(resultPhotos.map(image => image.name)).size !== 6) fail('/data-studio: six distinct project images expected');
  for (const image of resultPhotos) {
    const look = await pictureHash(image.url);
    if (!look) { fail('/data-studio: unreadable photo ' + image.url); continue; }
    for (const other of artwork) {
      if (other === image) continue;
      const match = await pictureHash(other.url);
      if (other.url === image.url || (match && distance(look,match) <= 12 && colourGap(look,match) <= 16)) fail('/data-studio: ' + image.name + ' repeats ' + other.url + ' on ' + other.route);
    }
  }
  // December 9, 2026 (Joshua: "Put all the cards smaller and together, like all the Marketing together, all the Sales together"):
  // one panel per area holding its own views, each view a name and its question. Replaces the fifteen separate cards.
  const tools = studio.slice(at('id="system"'), at('id="views"'));
  if (!tools.includes('id="system-title"') || !tools.includes('class="dsc-loop-art"')) fail('/data-studio: the team and tools diagram is missing');
  const panels = [...studio.matchAll(/<div class="dsc-area" data-area="([a-z]+)">([\s\S]*?)<\/ul><\/div>/g)].map(([, area, body]) => area + ':' + (body.match(/id="view-/g) ?? []).length);
  if (panels.join(' ') !== 'marketing:4 sales:4 experience:3 leadership:4') fail('/data-studio: four area panels with their own views, got ' + panels.join(' '));
  if ((studio.match(/<li id="view-[a-z-]+"><h4>[^<]+<\/h4><p>[^<]+\?<\/p><\/li>/g) ?? []).length !== 15) fail('/data-studio: all fifteen views on the page, each with its name and question');
  if (studio.includes('dsc-view-grid') || studio.includes('Open the team app')) fail('/data-studio: no separate view cards and no link to the team app');
  if ((studio.match(/class="pf-trace-step"/g) ?? []).length !== 7) fail('/data-studio: all seven trace steps on the page');
  if ((studio.match(/id="workflow-[a-z-]+"/g) ?? []).length !== 5) fail('/data-studio: all five workflows on the page');
  if ((studio.match(/class="dsc-tool-who"/g) ?? []).length !== 7) fail('/data-studio: every part of the system says who runs it');
  const screen = studio.match(/<section[^>]*id="screen"[\s\S]*?<\/section>/)?.[0] ?? '';
  if (!decode(screen).includes('Every number is invented')) fail('/data-studio: the illustrative screen says its numbers are invented');
}
expectIn(studioText, 'I direct Data Studio. It is built through Untold.works for the Billiard Factory team.', '/data-studio');
// December 9, 2026 (Joshua: "Data Studio headline next"): the headline names the visitor's problem, not the work.
if (!/<h2[^>]*>Clicks in one place\. Sales in another\.<\/h2>/.test(studio)) fail('/data-studio: the Data Studio headline must name the problem: Clicks in one place. Sales in another.');
{
  const handoff = studio.slice(studio.indexOf('id="after-launch"'), studio.indexOf('id="data-studio"'));
  for (const phrase of ['What your team gets after launch.', 'The goal', 'The evidence', 'The decision', 'The next brief']) expectIn(decode(handoff), phrase, '/data-studio team handoff');
  if ((handoff.match(/<li>/g) ?? []).length !== 4) fail('/data-studio: keep the four review questions together');
}
for (const phrase of ['source', 'incomplete records', 'illustrative scenarios', 'first human reply', 'CRM', 'recorded', 'Fifteen', 'Synthetic example']) expectIn(studioText, phrase, 'data studio evidence boundaries');
for (const phrase of ['Fifteen views. Four areas.', 'What are people asking, and did anyone answer?']) expectIn(studioText, phrase, '/data-studio: the Chat view');
expectIn(studio, 'class="dsc-loop', 'data studio system map');
for (const needle of ['dsc-route', 'Interchange', 'the whole line']) if (studio.includes(needle)) fail('data studio: transit-line graphic or wording: ' + needle);
for (const [route, page] of html) if (/I build (?:and direct )?Data Studio/.test(decode(page))) fail(route + ': old Data Studio credit');

// The Studio, December 2026: stop 02 sells photo and film to brands, in its own voice and with its own close.
const studioLanding = html.get('/studio') ?? '';
const studioStory = mainOf(studioLanding);
const beats = ['reel', 'problems', 'succabone', 'photography', 'process', 'camera', 'tools', 'proof', 'films'].map(id => studioStory.indexOf('id="' + id + '"'));
if (beats.some((at, i) => at < 0 || (i && at <= beats[i - 1]))) fail('/studio: expected opening reel, offers, spot, study, process, camera, skills and work');
expectIn(studioStory.slice(0, beats[1]), '/video/studio-story.mp4', '/studio');
for (const phrase of ['Let’s talk about your idea', 'Succabone Supper Club', 'Creative direction and AI production', 'An art direction study made with AI', 'You don’t need a finished brief.']) expectIn(decode(studioStory), phrase, '/studio');
if ((studioStory.match(/<video\b/g) ?? []).length !== 1) fail('/studio: one reel and on-demand films only');
if ((studioStory.match(/<button[^>]*class="ps-film-art"/g) ?? []).length !== 11) fail('/studio: keep all eleven films');
expectIn(studioStory.slice(beats[8]), 'Studio%20pilot', '/studio pilot inquiry');
const studioFrames = artwork.filter(image => image.route === '/studio' && image.url.startsWith('/images/studio-story/'));
if (studioFrames.length !== 6) fail('/studio: expected the reel, conga, three photographs and one set image');
for (const frame of studioFrames) {
  const look = await pictureHash(frame.url);
  if (!look) { fail('Missing Studio image ' + frame.url); continue; }
  for (const other of artwork) {
    if (other === frame) continue;
    const match = await pictureHash(other.url);
    if (match && distance(look, match) <= 12 && colourGap(look, match) <= 16) fail('/studio: repeated frame ' + frame.url + ' and ' + other.url);
  }
}
for (const id of ['problems', 'films', 'camera']) expectIn(studioLanding, 'id="' + id + '"', '/studio');
// The films list names every film Joshua made in films.json and links to the page where it plays.
const filmList = JSON.parse(await readFile(join(ROOT, 'src/data/films.json'), 'utf8'));
const filmsIndex = studioLanding.match(/<section id="films"[\s\S]*?<\/section>/)?.[0] ?? '';
for (const film of filmList.filter((entry) => entry.creator)) for (const page of film.pages) {
  if (!filmsIndex.includes('href="' + page + '"') && !filmsIndex.includes('href="' + page + '#')) fail('/studio films list: no link to ' + page + ' for ' + film.id);
}
const studioServices = {
  '/studio/commercial': ['Commercials', 'What should the film do?', 'Adobe Premiere', 'Succabone Supper Club', 'C.L. Bailey'],
  '/studio/catalog': ['Product imagery', 'What do buyers need to see?', 'ImageKit', 'The correction pass.', 'The finished frame'],
  '/studio/every-month': ['Ongoing production', 'What sets the pace?', 'Adobe Premiere', 'drafts included', 'Billiard Factory'],
};
for (const [route, [label, question, tool, ...proof]] of Object.entries(studioServices)) {
  expectIn(studioLanding, 'data-tile="' + route + '"', '/studio tiles');
  const body = mainOf(html.get(route) ?? '');
  const opening = decode(body.split('id="process"')[0]);
  const evidence = decode(body.split('id="proof"')[1] ?? '');
  for (const phrase of [label, question, 'What you get']) expectIn(opening, phrase, route);
  expectIn(decode(body.split('id="tools"')[1]?.split('id="proof"')[0] ?? ''), tool, route);
  for (const phrase of proof) expectIn(evidence, phrase, route);
  if ((body.match(/aria-pressed="(?:true|false)"/g) ?? []).length < 3) fail(route + ': missing production choices');
  if ((body.match(/class="ps-offer-n"/g) ?? []).length !== 3) fail(route + ': prerender all three production briefs');
}
for (const route of ['/studio', ...Object.keys(studioServices)]) {
  const body = mainOf(html.get(route) ?? '');
  const order = [route === '/studio' ? 'id="problems"' : 'class="ps-scope"', 'id="process"', 'id="tools"', 'id="proof"', 'class="ps-questions"', 'class="ps-close"'];
  const offsets = order.map(token => body.indexOf(token));
  if (offsets.some((at, i) => at < 0 || (i && at <= offsets[i - 1]))) fail(route + ': expected offer, process, tools, work, questions and brief in order');
  const beforeProof = body.slice(0, offsets[3]);
  const opening = body.slice(0, offsets[1]);
  const expected = studioPlacements[route];
  const openingCount = route === '/studio' ? expected.length : expected.length - 2;
  const photos = beforeProof.match(/<img\b[^>]*class="ps-photo"[^>]*>/g) ?? [];
  if (photos.length !== expected.length || photos.some((photo, i) =>
    !photo.includes('src="/images/studio-' + expected[i] + '-') || !/srcset="[^"]+\.webp /.test(photo) || !/alt="[^"]+"/.test(photo))) {
    fail(route + ': check the Studio reference photos, their order, responsive sizes and descriptions');
  }
  if ((opening.match(/class="ps-photo"/g) ?? []).length !== openingCount) fail(route + ': incorrect opening photos');
  if (route !== '/studio') expectIn(body.slice(offsets[2], offsets[3]), 'Visual references', route);
  if (route !== '/studio' && /href="\/work\/|<video\b|C\.L\. Bailey|Succabone|Billiard Factory|Hathaway/i.test(beforeProof)) fail(route + ': examples and client work belong after skills');
  if ((beforeProof.match(/class="ps-output"/g) ?? []).length !== 4) fail(route + ': each production stage needs an output');
  for (const phrase of ['Tools and skills', 'Higgsfield', route === '/studio' ? 'Let’s talk about your idea' : 'Start a brief']) expectIn(decode(beforeProof), phrase, route);
  const close = body.slice(offsets[5]);
  const contactOrder = route === '/studio' ? ['Studio%20idea', 'Studio%20brief'] : ['Studio%20brief', 'Studio%20pilot'];
  for (const phrase of contactOrder) expectIn(close, phrase, route);
  if (close.indexOf(contactOrder[1]) < close.indexOf(contactOrder[0])) fail(route + ': check the order of contact links');
  if (/can’t afford a shoot|What it replaces|Start with one product photo/i.test(decode(body))) fail(route + ': old limited offer');
}
expectIn(html.get('/studio/catalog') ?? '', 'id="correction"', '/studio/catalog');
expectIn(html.get('/studio/catalog') ?? '', 'id="anatomy"', '/studio/catalog');
for (const route of ['/studio', ...Object.keys(studioServices)]) {
  const text = decode(html.get(route) ?? '');
  for (const phrase of ['Let’s talk about your team.', 'How I lead it', 'Tell me what you’re working on.', 'How I help', 'You don’t need it all figured out.', 'Here’s how we get there.', 'For agencies', 'What are you imagining?']) if (text.includes(phrase)) fail(route + ': hiring or old sales copy on a Studio page: ' + phrase);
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
// December 9, 2026 (Joshua: "these BLOCKS ARE FLAT ... NO SHOT OF THE CLUB ... Use this Grab for the Music Cards"): each chapter prints
// on its own colour, Blue Note Los Angeles shows the room, the festival chapter shows its case card and Releases shows all four records.
{
  const section = (id) => glasper.match(new RegExp('<section id="' + id + '"[\\s\\S]*?</section>'))?.[0] ?? '';
  // December 9, 2026 (Joshua: "Blue Note London, opening night. Needs some Context! ... I managed the team that launched the content capture
  // and execution and delivery of content ... REMOVE Context, not a production credit"): London is the seventh chapter, on its own band, with his credit.
  const bands = ['releases', 'release-films', 'robtober', 'blue-note-los-angeles', 'blue-note-london', 'black-radio-experience', 'color-of-noize'].map((id) => section(id).match(/^<section[^>]*rb-band--([a-z]+)/)?.[1]);
  if (bands.some((band) => !band) || new Set(bands).size !== 7) fail('Glasper: each of the seven chapters needs its own colour band: ' + bands.join(', '));
  const london = decode(section('blue-note-london'));
  ['September 23, 2026', 'Coltrane', 'I managed the team behind the launch content', 'Rob Jones'].forEach((phrase) => expectIn(london, phrase, 'Glasper: Blue Note London chapter'));
  if (/not a production credit|don’t claim a production role/.test(decode(glasper))) fail('Glasper: Blue Note London is his credited work now, not context');
  // Later on December 9 (Joshua shared the NEW LONDON clips: "add some video Clips to this block"): the launch team's footage runs as a
  // silent, looping, inline film above the photographs, credited to the team he managed.
  // It is a StudioLoop, which mutes the video in script (React does not print the muted attribute), so it has no controls and no sound.
  const londonLoop = section('blue-note-london').match(/<div class="ps-loop[^"]*"><video\b[^>]*>[\s\S]*?<\/video>/)?.[0] ?? '';
  if (!londonLoop.includes('/video/blue-note-london-opening-night.mp4') || !/\bloop\b/.test(londonLoop) || !/playsinline/i.test(londonLoop) || /\b(controls|autoplay)\b/.test(londonLoop)) fail('Glasper: the London chapter needs its silent, looping opening-night film');
  expectIn(london, 'Footage from the launch team I managed', 'Glasper: Blue Note London film credit');
  if (!section('blue-note-los-angeles').includes('blue-note-la-band')) fail('Glasper: Blue Note Los Angeles must show the room');
  if (!section('black-radio-experience').includes('data-card="/work/black-radio-experience"')) fail('Glasper: the festival chapter must show its case card');
  if ((section('releases').match(/class="gl-vinyl--/g) ?? []).length !== 4) fail('Glasper: Releases must show the four records');
}
if (projects.find((project) => project.projectPage === '/work/robert-glasper-blue-note')?.card.src !== 'glasper-r-r-now-selfie.jpg') fail('music card: Glasper must show the R+R=NOW frame Joshua picked');
// Keep five client questions tied to five distinct projects and preserve the links between stops.
{
  const sectionIn = (page, id) => page.match(new RegExp('<section id="' + id + '"[\\s\\S]*?</section>'))?.[0] ?? '';
  const boardRows = (page, list) => (page.match(new RegExp('class="' + list + '"[\\s\\S]*?</ol>'))?.[0].match(/<li/g) ?? []).length;
  const systemsPage = await pageHtml('/systems');
  const chapters = { 'engine-room': '/work/engine-room', 'content-factory': '/work/content-factory', 'c-l-bailey-portal': '/work/c-l-bailey-portal-and-concierge', omi: '/work/omi-lead-intake', tekniplex: '/work/tekniplex' };
  const syMain = mainOf(systemsPage);
  const syIds = ['work','brand','decisions','process','results','questions','brief'];
  const positions = syIds.map(id => syMain.indexOf('<section id="' + id + '"'));
  if (positions.some((pos, i) => pos < 0 || (i && pos <= positions[i - 1]))) fail('/systems: missing or reordered story sections');
  const syWork = syMain.slice(positions[0], positions[1]);
  if (cardsOn(syWork).length !== 5 || new Set(cardsOn(syMain)).size !== 5) fail('/systems: expected exactly five case links');
  for (const [id, route] of Object.entries(chapters)) {
    const chapter = sectionIn(syWork, id);
    if (cardsOn(chapter).join() !== route || !chapter.includes('href="' + route + '"') || !chapter.includes('?</h3>')) fail('/systems: missing question or project for ' + id);
  }
  const brand = sectionIn(syMain,'brand');
  if ((brand.match(/<button/g) ?? []).length !== 3 || !brand.includes('href="/work/noxguard"')) fail('/systems: expected three Noxguard applications');
  if ((sectionIn(syMain, 'process').match(/<details/g) ?? []).length !== 6 || !sectionIn(syMain,'brief').includes('href="mailto:')) fail('/systems: check process and contact');
  if (boardRows(syMain,'sy-loop-line') !== 5 || !sectionIn(syMain,'results').includes('href="/data-studio"')) fail('/systems: missing handoff or results link');
  const syArt = artwork.filter(item => item.route === '/systems' && item.url.startsWith('/images/systems-story/'));
  if (syArt.length !== 9 || new Set(syArt.map(item => item.name)).size !== 9) fail('/systems: expected nine distinct archive visuals');
  for (const photo of syArt) {
    const look = await pictureHash(photo.url);
    if (!look) { fail('/systems: unreadable image ' + photo.url); continue; }
    for (const other of artwork) {
      if (photo === other) continue;
      const match = await pictureHash(other.url);
      if (other.url === photo.url || (match && distance(look,match) <= 12 && colourGap(look,match) <= 16)) fail('/systems: ' + photo.name + ' repeats ' + other.url + ' on ' + other.route);
    }
  }
  const campaignPage = await pageHtml('/campaign');
  // The first four examples cover different businesses. Only projects filed
  // under Campaign carry data-card here, including five in the full index.
  const campaignMain = mainOf(campaignPage);
  const order = ['decisions', 'process', 'results', 'questions', 'brief'];
  const sections = order.map(id => sectionIn(campaignPage, id));
  if (sections.some((section, i) => !section || (i && campaignMain.indexOf(section) <= campaignMain.indexOf(sections[i - 1])))) fail('/campaign: missing or reordered story sections');
  const [choices, index] = sections[0].split('<details class="cp-index">');
  if ((choices.match(/<article class="cp-choice"/g) ?? []).length !== 4) fail('/campaign: expected four different business needs');
  for (const name of ['savor', 'home-field', 'artist-sites#elena-pinderhughes', 'omi-lead-intake']) expectIn(choices, 'href="/work/' + name + '"', '/campaign example');
  if (cardsOn(choices).join() !== '/work/home-field' || cardsOn(index ?? '').length !== 5 || cardsOn(campaignMain).length !== 8 || new Set(cardsOn(campaignMain)).size !== 8) fail('/campaign: check the eight project placements');
  if (!index?.includes('/work/black-radio-experience') || /Black Radio|festival|Blue Note/i.test(campaignMain.replace(index ?? '', ''))) fail('/campaign: keep the festival within the project index');
  if ((sections[1].match(/<details\b/g) ?? []).length !== 6 || !sections[2].includes('href="/data-studio"') || !sections[4].includes('href="mailto:')) fail('/campaign: missing process, results or campaign invitation');
  const hero = campaignMain.split('<section id="decisions"')[0];
  for (const slug of ['succabone-supper-club','c-l-bailey-factory-event','noxguard']) expectIn(hero, 'href="/work/' + slug + '"', '/campaign opening');
  if ((choices.match(/<img\b/g) ?? []).length !== 4 || !sections[1].includes('/work/paperboy') || (sections[2].match(/<img\b/g) ?? []).length !== 2 || !sections[2].includes('/work/holiday-gift-guide') || !sections[4].includes('/work/succabone-supper-club')) fail('/campaign: check the campaign art and its project links');
  expectIn(sections[1], 'src="' + riderPoster + '"', '/campaign: selected PaperBoy rider');
  expectIn(await pageHtml('/films/paperboy'), 'poster="' + riderPoster + '"', '/films/paperboy: rider poster');
  const campaignPhotos = artwork.filter(item => item.route === '/campaign' && (item.url.startsWith('/images/campaign-story/') || item.url === riderPoster));
  if (campaignPhotos.length !== 11 || new Set(campaignPhotos.map(item => item.name)).size !== 11) fail('/campaign: expected eleven different visuals from project archives');
  for (const photo of campaignPhotos) {
    const look = await pictureHash(photo.url);
    if (!look) { fail('/campaign: unreadable photo ' + photo.url); continue; }
    for (const other of artwork) {
      if (photo === other) continue;
      if (photo.url === riderPoster && other.url === riderPoster && other.route === '/films/paperboy') continue;
      const match = await pictureHash(other.url);
      if (other.url === photo.url || (match && distance(look, match) <= 12 && colourGap(look, match) <= 16)) fail('/campaign: ' + photo.name + ' repeats ' + other.url + ' on ' + other.route);
    }
  }
  const engineRoom = await pageHtml('/work/engine-room');
  const engineBands = (engineRoom.match(/<section[^>]*rb-band--[a-z]+/g) ?? []).map((tag) => tag.match(/rb-band--([a-z]+)/)[1]);
  if (new Set(engineBands).size < 4) fail('/work/engine-room: its four chapters need their own colour bands: ' + engineBands.join(', '));
  // Later on December 9 (Joshua: "this page needs some Lifestyle Images to make these blocks Look Alive"): the Home Field film frame and
  // room carry the steps and the worked example, and each handoff shows the work it hands to as a picture that opens that case.
  ['/images/hf-filmstill-', '/images/home-field-shot-'].forEach((image) => expectIn(engineRoom, image, '/work/engine-room lifestyle images'));
  ['/work/content-factory', '/work/landing-pages'].forEach((route) => { if (!new RegExp('<a\\b[^>]*data-tile="' + route + '"[\\s\\S]*?<img').test(engineRoom)) fail('/work/engine-room: the handoff to ' + route + ' needs its picture tile'); });
}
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
// About leads directly into the client relationship and keeps credits available.
const aboutMain = mainOf(await pageHtml('/about'));
for (const phrase of ['I still think like an editor.', 'What you can expect from me.', 'How I got here.', 'The best stories are usually already there.', 'What’s been on your mind?']) expectIn(about, phrase, '/about');
for (const target of ['/concept', '/campaign', '/websites#checkout', '/systems', '/data-studio', '/resume', '#path', 'mailto:joshua@untold.works']) expectIn(aboutMain, 'href="' + target, '/about');
const archiveShots = [...aboutMain.matchAll(/<img\b[^>]*\ssrc="\/images\/about-story\/([a-z]+)-\d+\.webp"/g)].map(match => match[1]);
if (archiveShots.length !== 7 || new Set(archiveShots).size !== 7) fail('/about: expected 7 unique archive photographs and stills');
for (const retired of ['Where would you open?', 'How I use AI', 'We can see the idea sooner.', 'id="opening-shot"', 'id="practice"']) if (aboutMain.includes(retired)) fail('/about: removed section ' + retired);
for (const needle of ['id="toolkit"', 'Photo by Todd Cooper', 'AI film still']) expectIn(aboutMain, needle, '/about');
for (const gone of ['Shoulder to shoulder with Sales', 'Sit with Sales', 'sales team was in the CRM', 'the sales team’s CRM']) if (about.includes(gone)) fail('/about: retired line "' + gone + '"');
if (about.includes('stay to build the work')) fail('/about: old wording: stay to build the work');
if (about.includes('Austin')) fail('/about: shows a location');
for (const phrase of ['Education & recognition', 'Two regional Emmy nominations', 'Project details & credits', 'MIT Sloan School of Management']) expectIn(about, phrase, '/about');
if (/When this site says “we,”/.test(about)) fail('/about: the "we" sentence remains');

// 6. Contact and résumé.
const contact = await pageHtml('/contact');
for (const needle of ['href="mailto:joshua@untold.works', 'href="/resume"', 'linkedin.com/in/semolik']) expectIn(contact, needle, 'contact page');
const contactMain = mainOf(contact);
for (const phrase of ['What’s the conversation your team keeps having?', 'Copy email', 'Sometimes it starts with a single sentence.', 'You don’t need a finished brief.', 'I’ll tell you where I’d start.', 'Looking for someone to lead?']) expectIn(decode(contactMain), phrase, '/contact');
for (const gone of ['I work with brands and teams on creative direction', 'Based in Austin.', 'The conversation starts here.', 'build it with AI and teach your team', 'What are you working on?']) if (decode(contact).includes(gone)) fail('/contact: retired line "' + gone + '"');
for (const needle of ['href="mailto:joshua@untold.works', 'href="tel:+19176651221"', 'href="/resume"', 'linkedin.com/in/semolik']) expectIn(contactMain, needle, 'contact content');
if (contactMain.indexOf('tel:+19176651221') > contactMain.indexOf('id="start-title"')) fail('/contact: direct contact options should precede the examples');
const contactDrafts = Array.from(contactMain.matchAll(/href="mailto:joshua@untold[.]works[^"]*?&(?:amp;)?body=([^"]+)"[^>]*>(.*?)<\/a>/gs), m => {
  const line = decodeURIComponent(m[1]).trim();
  expectIn(decode(m[2].replaceAll('<!-- -->', '')), '“' + line + '”', '/contact: draft must match its visible opening line');
  return line;
});
if (contactDrafts.length !== 4 || new Set(contactDrafts).size !== 4) fail('/contact: expected four distinct draft links');
if (/<(?:img|figure|picture|video)\b/.test(contactMain.split('class="ct-start"')[0])) fail('/contact: keep the opening text-only');
for (const route of ['/about']) if (/full-time leadership role|Exploring full-time|open to the right full-time/.test(decode(html.get(route) ?? ''))) fail(route + ': job-hunting line');
for (const route of ['/', '/work', '/about', '/data-studio', '/contact', '/resume', '/work/billiard-factory-and-c-l-bailey', '/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/succabone-supper-club']) expectIn(html.get(route) ?? '', 'href="/resume"', 'résumé reachable from ' + route);
const resume = await pageText('/resume');
for (const phrase of ['Executive Education', 'Oct 2025 to Jan 2026', 'Jun 2026 to Present', 'Direct Data Studio', 'regional Emmy nominations', 'Head of Brand & Concept', 'Tierra cue collection', 'Holiday Gift Guide', 'five years of Robtober content', 'Austin, Texas']) expectIn(resume, phrase, 'résumé facts');
expectIn(decode(contact), 'Austin, Texas', 'location on /contact');
for (const [route, page] of html) {
  if (['/contact', '/resume'].includes(route)) continue;
  if (decode(page).includes('Austin')) fail(route + ': location outside Contact and the Résumé');
}
expectIn(home, '"addressLocality":"Austin"', 'structured data location');

// 7. The sitemap and published media.
const sitemap = await readFile(join(DIST, 'sitemap.xml'), 'utf-8');
if (/\/(blog|portfolio|solutions|network-systems|brand-and-product|platforms|experience|campaigns|photography-and-video|art-of-prompting|story)\b/.test(sitemap)) fail('retired routes in sitemap');
for (const route of routes) if (!sitemap.includes('https://untold.works' + (route === '/' ? '/' : route) + '<')) fail(route + ': missing from sitemap');

// 8. Claims that stay out, approved media only, no WebGL.
const banned = [
  /98%/, /4\.2[x×]/, /6 production AI/i, /15 hrs/i, /15 hours/i, /20% sales/i, /4,000 SKU/i, /\+35%/, /35% efficiency/i,
  /8 direct reports/i, /30%/, /tripled/i, /31%/, /\$40K/i, /40K\/month/i, /ROAS/, /300% /, /royalt/i, /\bFDD\b/, /Golden West/i,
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
const approvedVideos = new Set(['bre-reel-friday-hip-hop.mp4', 'bre-reel-glasper-set.mp4', 'bre-reel-saturday-recap.mp4', 'home-loop.mp4', 'home-loop-mobile.mp4', 'gift-guide-social.mp4', 'bf-holiday-tv.mp4', 'bf-gift-list.mp4', 'cl-bailey-factory-event.mp4', 'cl-bailey-factory-event-mobile.mp4', 'bf-storefront.mp4', 'bf-storefront-mobile.mp4', 'glasper-r-r-now.mp4', 'glasper-r-r-now-mobile.mp4', 'robert-glasper-birthday.mp4', 'robert-glasper-birthday-mobile.mp4', 'black-radio-experience-recap.mp4', 'black-radio-experience-recap-mobile.mp4', 'savor-food.mp4', 'savor-food-mobile.mp4', 'photo-video/paperboy-final.mp4', 'custom-built.mp4', 'custom-built-mobile.mp4', 'content-factory-reel.mp4', 'studio-reel.mp4', 'studio-story.mp4', 'studio-paperboy-tile.mp4', 'studio-times-square.mp4', 'studio-corner.mp4', 'studio-camera-reel.mp4', 'studio-succabone.mp4', 'bf-black-friday-tv.mp4', 'blue-note-london-opening-night.mp4'].map((name) => join(DIST, 'video', name)));
const approvedMedia = new Set(['home-loop-poster.webp'].map((name) => join(DIST, 'video', name)));
const approvedHtml = new Set([...routes.map((route) => pageFile(route)), join(DIST, '404.html')]);
// Prospective retail franchise work belongs in the website offer, never in client credits.
const offerRoutes = ['/websites', '/websites/launch', '/websites/your-team'];
const franchiseOffers = new Set(offerRoutes.map(pageFile));
const faq = JSON.parse(await readFile(join(ROOT, 'src/data/faq.json'), 'utf8'));
const offerQuestions = new Set(offerRoutes.flatMap((path) => faq[path].map(([q, a]) => `- ${q} ${a}`)));
for (const file of await walk(DIST)) {
  if (file.endsWith('.html') && !approvedHtml.has(file)) fail('unexpected HTML page in dist: ' + file.replace(DIST, 'dist'));
  if (/\.(mp4|webm|mov)$/i.test(file) && !approvedVideos.has(file)) fail('unapproved video file in dist: ' + file);
  if (file.startsWith(join(DIST, 'video') + '/') && !/\.(mp4|webm|mov)$/i.test(file) && !approvedMedia.has(file)) fail('unapproved file in dist/video: ' + file);
  // December 9, 2026 (Joshua: "Yes, all of them"): no en or em dash anywhere a visitor or crawler reads, ranges included ("Oct 16 to 31").
  if (/\.(html|txt|xml|js|css|json|webmanifest)$/.test(file)) {
    const dash = (await readFile(file, 'utf-8')).match(/.{0,30}(?:[–—]|&[nm]dash;|&#821[12];).{0,30}/);
    if (dash) fail('en or em dash in ' + file.replace(DIST, 'dist') + ': ' + dash[0]);
  }
  if (!/\.(html|txt|xml|js)$/.test(file)) continue;
  const raw = await readFile(file, 'utf-8');
  // December 9, 2026: the live Data Studio menu has fifteen views (Chat included); Joshua: "Yes, add Chat".
  if (/fourteen (live |working )?views|Fourteen, in four areas/i.test(raw)) fail('old Data Studio view count (fourteen) in ' + file.replace(DIST, 'dist'));

  if (file.endsWith('.html') && raw.includes('bf-tunbridge-field-house')) fail('retired Tunbridge room image in ' + file.replace(DIST, 'dist'));
  if (/\.js$/.test(file)) {
    if (/WebGLRenderer|THREE\.|three\.module/.test(raw)) fail('three.js or WebGL in bundle: ' + file);
    continue;
  }
  const text = file.endsWith('.html') ? decode(raw) : raw;
  const claims = franchiseOffers.has(file)
    ? decode(mainOf(raw).split('id="proof"')[1]?.split('class="ws-questions"')[0] ?? '')
    : file === join(DIST, 'llms.txt')
      ? text.split('\n').filter((line) => !offerQuestions.has(line) && !line.includes('](https://untold.works/websites/launch)')).join('\n')
      : text;
  if (/franchis/i.test(claims)) fail('franchise claim outside the website offer in ' + file.replace(DIST, 'dist'));
  banned.forEach((pattern) => {
    const match = text.match(pattern);
    if (match) fail('banned phrase "' + match[0] + '" in ' + file.replace(DIST, 'dist'));
  });
}

// December 10: approved dual client/hiring paths and a downloadable résumé.
expectIn(html.get('/') ?? '', 'Leadership roles / Résumé', 'home hiring path');
expectIn(html.get('/resume') ?? '', 'href="/Joshua-Semolik-Resume.pdf"', 'résumé PDF');
expectIn(contactMain, encodeURIComponent('Senior leadership opportunity'), 'contact hiring path');

if (failures.length) {
  console.error('\n' + failures.length + ' problem(s):\n' + failures.map((failure) => '  ✗ ' + failure).join('\n'));
  process.exit(1);
}
console.log(`✓ Six stops in order with one menu on ${html.size} pages; ${projects.length} projects each filed once and listed on /work; card art unique and mockup-free; unique artwork with verified tile, film and PaperBoy poster placements; home, Data Studio, Studio and case facts verified; no banned claims, no unapproved media, no WebGL`);
