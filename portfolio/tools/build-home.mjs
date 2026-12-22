import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
const output = 'dist';
const prettyLinks = {
  name: 'directory-links',
  enforce: 'pre',
  transform(code, id) {
    if (id.endsWith('.tsx') && id.includes('/src/')) return code.replaceAll('index.html', '');
  },
};
const base = {
  configFile: false,
  plugins: [react(), prettyLinks],
  css: { postcss: { plugins: [] } },
  root,
  base: './',
  envFile: false,
  logLevel: 'warn',
};
await build({
  ...base,
  publicDir: false,
  build: {
    ssr: 'src/renderHome.tsx',
    outDir: 'review/server',
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'home.mjs' } },
  },
});
const {
  renderHome,
  renderPrivacy,
  renderHiring,
  renderCase,
  renderShopify,
  renderEngine,
  renderSpring,
  renderLalah,
  renderGlasper,
  renderFestival,
  renderPaperBoy,
  renderFemsa,
  renderCut,
  renderMethod,
  renderAssignment,
  renderDirectory,
  renderSecondSon,
  renderWatch,
  films,
} = await import('../review/server/home.mjs');
const title = 'Joshua Semolik — AI Transformation Lead | Untold Works';
const description =
  'Joshua Semolik is an AI Transformation Lead who builds digital products for marketing, sales and commerce. See how teams use them at Billiard Factory.';
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: title,
  description,
  mainEntity: {
    '@type': 'Person',
    name: 'Joshua Semolik',
    jobTitle: 'AI Transformation Lead',
    description: 'AI Transformation Lead focused on marketing operations, sales and digital product development.',
    sameAs: ['https://www.linkedin.com/in/semolik/'],
  },
};
const caseTitle = 'Billiard Factory Data Studio | Joshua Semolik, AI Transformation Lead';
const caseDescription =
  'Joshua Semolik built Data Studio to connect campaigns to sales. See how Billiard Factory managers run sales reviews and can log decisions with Claude.';
const commerceTitle = 'Why Billiard Factory chose headless Shopify Plus | Untold Works';
const commerceSummary =
  'Joshua Semolik directed the buying experience for Billiard Factory’s headless Shopify Plus store. The web team used Claude Code to build and test the integration.';
const engineTitle = 'Everything marketing touches. Billiard Factory | Joshua Semolik';
const engineSummary =
  'Joshua Semolik led brand strategy and paid media at Billiard Factory, connecting AI production, TV, social, seasonal ecommerce, email, CRM and showroom sales.';
const springDescription =
  'Joshua Semolik led Billiard Factory’s Spring showroom redesign, added five product lines and built a dashboard for AI room studies and future franchise planning.';
const lalahDescription =
  'Explore Lalah Hathaway’s interactive listening room. Joshua Semolik used AI to turn one photograph into the Made in Chicago website, migrate her mailing list and build her merchandise store.';
const glasperDescription =
  'Joshua Semolik directed release films for ArtScience and R+R=NOW, planned Robtober coverage and led the production team for Blue Note London’s opening night with Robert Glasper.';
const paperboyDescription =
  'Inside Big Al’s PaperBoy launch film. Joshua Semolik developed the concept, directed AI performances in Higgsfield Cinema Studio and edited the 56-second film in Adobe Premiere Pro.';
const festivalDescription =
  'How Joshua Semolik led content production for Blue Note’s Black Radio Experience in Napa Valley, from festival announcements to same-night reels and the 2025 recap film.';
const femsaDescription =
  'Joshua Semolik led Ingenia’s redesign of Coca-Cola FEMSA’s corporate website, from audience workshops and navigation to launch and training internal publishers on MODX.';
const pages = [
  { script: 'home', folder: 'preview', prefix: './', render: renderHome, title, description, schema },
  {
    script: 'studio',
    folder: 'preview/data-studio',
    prefix: '../',
    render: renderCase,
    title: caseTitle,
    description: caseDescription,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: caseTitle,
      description: caseDescription,
      author: { '@type': 'Person', name: schema.mainEntity.name, jobTitle: schema.mainEntity.jobTitle, sameAs: schema.mainEntity.sameAs },
      about: {
        '@type': 'SoftwareApplication',
        name: 'Billiard Factory Data Studio',
        applicationCategory: 'BusinessApplication',
      },
    },
  },
  {
    script: 'shopify',
    folder: 'preview/work/off-storis',
    prefix: '../../',
    render: renderShopify,
    title: commerceTitle,
    description: commerceSummary,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: commerceTitle,
      description: commerceSummary,
      author: { '@type': 'Person', name: schema.mainEntity.name, sameAs: schema.mainEntity.sameAs },
      about: { '@type': 'Organization', name: 'Billiard Factory' },
    },
  },
  {
    script: 'engine',
    folder: 'preview/work/engine-room',
    prefix: '../../',
    render: renderEngine,
    title: engineTitle,
    description: engineSummary,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Everything marketing touches.',
      articleSection: 'Marketing Engine',
      description: engineSummary,
      author: { '@type': 'Person', name: schema.mainEntity.name, jobTitle: schema.mainEntity.jobTitle, sameAs: schema.mainEntity.sameAs },
      about: { '@type': 'Organization', name: 'Billiard Factory' },
      mentions: [
        ...['Engine Room', 'Content Factory', 'Data Studio'].map((name) => ({
          '@type': 'SoftwareApplication',
          name,
        })),
        ...['Home Field', 'Holiday Gift Guide'].map((name) => ({ '@type': 'CreativeWork', name })),
      ],
    },
  },
  {
    script: 'spring',
    folder: 'preview/work/spring-stuebner-store',
    prefix: '../../',
    render: renderSpring,
    title: 'Spring Showroom — Billiard Factory | Untold Works',
    description: springDescription,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'A showroom worth repeating.',
      articleSection: 'Spring Showroom',
      mentions: ['SketchUp', 'Blender', 'Claude', 'Higgsfield'].map((name) => ({
        '@type': 'SoftwareApplication',
        name,
      })),
      description: springDescription,
      author: { '@type': 'Person', name: schema.mainEntity.name, jobTitle: schema.mainEntity.jobTitle, sameAs: schema.mainEntity.sameAs },
      about: {
        '@type': 'Store',
        name: 'Billiard Factory',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Spring',
          addressRegion: 'TX',
          addressCountry: 'US',
        },
      },
    },
  },
  {
    script: 'lalah',
    folder: 'preview/work/lalah-hathaway',
    prefix: '../../',
    render: renderLalah,
    title: 'Lalah Hathaway — Made in Chicago | Untold Works',
    description: lalahDescription,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'The room is the website.',
      articleSection: 'Second Son Productions',
      description: lalahDescription,
      author: { '@type': 'Person', name: schema.mainEntity.name, sameAs: schema.mainEntity.sameAs },
      about: {
        '@type': 'MusicAlbum',
        name: 'Made in Chicago',
        byArtist: { '@type': 'Person', name: 'Lalah Hathaway' },
      },
      mentions: ['ChatGPT', 'MailerLite', 'Stripe'].map((name) => ({
        '@type': 'SoftwareApplication',
        name,
      })),
    },
  },
  {
    script: 'glasper',
    folder: 'preview/work/robert-glasper-blue-note',
    prefix: '../../',
    render: renderGlasper,
    title: 'Robert Glasper & Blue Note | Untold Works',
    description: glasperDescription,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Turn the camera around.',
      articleSection: 'Second Son Productions',
      description: glasperDescription,
      author: { '@type': 'Person', name: schema.mainEntity.name, sameAs: schema.mainEntity.sameAs },
      about: { '@type': 'Person', name: 'Robert Glasper' },
      mentions: ['Blue Note New York', 'Blue Note Los Angeles', 'Blue Note London'].map((name) => ({
        '@type': 'MusicVenue',
        name,
      })),
    },
  },
  {
    script: 'festival',
    folder: 'preview/work/black-radio-experience',
    prefix: '../../',
    render: renderFestival,
    title: 'Black Radio Experience — Festival Content Direction | Untold Works',
    description: festivalDescription,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Friday’s show. Friday’s deadline.',
      articleSection: 'Second Son Productions',
      description: festivalDescription,
      author: { '@type': 'Person', name: schema.mainEntity.name, sameAs: schema.mainEntity.sameAs },
      about: {
        '@type': 'Festival',
        name: 'Black Radio Experience',
        location: { '@type': 'Place', name: 'The Meritage Resort and Spa, Napa Valley' },
      },
      mentions: [
        { '@type': 'Person', name: 'Robert Glasper' },
        { '@type': 'Organization', name: 'Blue Note Jazz Festival' },
      ],
    },
  },
  {
    script: 'paperboy',
    folder: 'preview/work/paperboy',
    prefix: '../../',
    render: renderPaperBoy,
    title: 'PaperBoy for Big Al’s — AI Film Direction | Untold Works',
    description: paperboyDescription,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Got a quarter?',
      articleSection: 'Creative direction and AI filmmaking',
      description: paperboyDescription,
      author: { '@type': 'Person', name: schema.mainEntity.name, sameAs: schema.mainEntity.sameAs },
      about: {
        '@type': 'Movie',
        name: 'PaperBoy',
        duration: 'PT56S',
        director: { '@type': 'Person', name: schema.mainEntity.name },
      },
      mentions: { '@type': 'Organization', name: 'Big Al’s' },
    },
  },
  {
    script: 'femsa',
    folder: 'preview/work/coca-cola-femsa',
    prefix: '../../',
    render: renderFemsa,
    title: 'Coca-Cola FEMSA — The day after launch. | Untold Works',
    description: femsaDescription,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'The day after launch.',
      articleSection: 'Corporate website redesign',
      description: femsaDescription,
      author: { '@type': 'Person', name: schema.mainEntity.name, sameAs: schema.mainEntity.sameAs },
      about: { '@type': 'Organization', name: 'Coca-Cola FEMSA' },
      mentions: { '@type': 'Organization', name: 'Ingenia' },
    },
  },
];
const cutSummary =
  'Joshua Semolik directs AI films and teaches teams to verify product images. See the production tools he designed and led a team to build.';
const author = { '@type': 'Person', name: 'Joshua Semolik' };
pages.push({
  script: 'cut',
  folder: 'preview/studio',
  prefix: '../',
  render: renderCut,
  title: 'Storytelling with AI — Images and video | Joshua Semolik',
  description: cutSummary,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Studio — Storytelling with AI.',
    description: cutSummary,
    author,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: films.map((f, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: f.title,
        url: '../' + f.path,
      })),
    },
  },
});
for (const film of films) {
  const description = film.line + ' ' + film.role + '.';
  pages.push({
    script: 'cut',
    folder: 'preview/films/' + film.id,
    prefix: '../../',
    render: () => renderWatch(film.id),
    title: film.title + ' | ' + film.client + ' | Untold Works',
    description,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: film.title,
      description,
      duration: film.duration,
      uploadDate: film.published,
      thumbnailUrl: '../../' + film.cover,
      contentUrl: '../../' + film.file,
      ...(film.credited ? { creator: author } : {}),
    },
  });
}
const methodSummary =
  'How Joshua Semolik works with business leaders and teams to choose where to invest in AI, assign responsibility and measure results before expanding.';
pages.push({
  script: 'method',
  folder: 'preview/how-i-work',
  prefix: '../',
  render: renderMethod,
  title: 'How I Work in AI Transformation | Joshua Semolik — Untold Works',
  description: methodSummary,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'How I lead AI adoption.',
    description: methodSummary,
    author: { ...author, jobTitle: 'AI Transformation Lead' },
    hasPart: [
      'Where is AI worth the investment?',
      'Who owns the change?',
      'When is it ready to scale?',
      'Tools and platforms',
    ].map((name) => ({ '@type': 'WebPageElement', name })),
  },
});
const assignmentSummary =
  'Joshua Semolik led AI adoption at Billiard Factory and C.L. Bailey, from human approval of AI drafts to a team review of 28 showroom design conflicts.';
pages.push({
  script: 'assignment',
  folder: 'preview/work/billiard-factory-and-c-l-bailey',
  prefix: '../../',
  render: renderAssignment,
  title: 'Billiard Factory &amp; C.L. Bailey | AI Transformation by Joshua Semolik',
  description: assignmentSummary,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'AI adoption across two brands.',
    description: assignmentSummary,
    author: { ...author, jobTitle: schema.mainEntity.jobTitle, sameAs: schema.mainEntity.sameAs },
    temporalCoverage: '2026-06/2026-12',
    mentions: {
      '@type': 'Organization',
      name: 'Gameroom Furniture Partners',
      parentOrganization: { '@type': 'Organization', name: 'Billiard Factory' },
      location: { '@type': 'Place', name: 'Dallas Market Center, Suite 1D102' },
      url: 'https://gameroomfurniturepartners.com/',
    },
    about: ['Billiard Factory', 'C.L. Bailey'].map((name) => ({ '@type': 'Organization', name })),
    hasPart: ['Protect the dealer relationship', 'Give each decision an owner', 'Test the design before ordering', 'Beyond the screen', 'What changed'].map((name) => ({
      '@type': 'WebPageElement',
      name,
    })),
  },
});
const secondSonSummary =
  'Joshua Semolik’s work with Second Son Productions spans artist websites, release films and live coverage. Explore the seven-artist site preview and three related stories.';
pages.push({
  script: 'secondSon',
  folder: 'preview/work/second-son-productions',
  prefix: '../../',
  render: renderSecondSon,
  title: 'Second Son Productions | Creative Direction &amp; Digital Products — Joshua Semolik',
  description: secondSonSummary,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Second Son Productions',
    headline: 'Follow the credits.',
    description: secondSonSummary,
    author,
    about: { '@type': 'Organization', name: 'Second Son Productions' },
    hasPart: [
      ['Lalah Hathaway', 'lalah-hathaway'],
      ['Robert Glasper & Blue Note', 'robert-glasper-blue-note'],
      ['Black Radio Experience', 'black-radio-experience'],
    ].map(([name, slug]) => ({ '@type': 'WebPage', name, url: 'https://untold.works/work/' + slug + '/' })),
  },
});
const workDescription =
  'Selected work by Joshua Semolik across AI transformation, product development and creative direction, from Billiard Factory to Second Son Productions.';
pages.push({
  script: 'directory',
  folder: 'preview/work',
  prefix: '../',
  render: renderDirectory,
  title: 'Work | Joshua Semolik — AI Transformation Lead',
  description: workDescription,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Work',
    author,
    description: workDescription,
  },
});
const privacy = 'How Untold Works handles visits, email inquiries, local demos and links to other websites.';
pages.push({
  script: 'privacy', folder: 'preview/privacy', prefix: '../',
  render: renderPrivacy, title: 'Privacy | Untold Works', description: privacy,
  schema: { '@context':'https://schema.org', '@type':'WebPage', name:'Privacy', description:privacy },
});
const bio = JSON.parse(await readFile('src/pages/hiring/profile.json','utf8'));
const hiringPages = [
  ['about', 'About Joshua Semolik | AI Transformation Lead', 'Joshua Semolik is an AI Transformation Lead with a background in storytelling, global product launches and business growth. He leads AI strategy across marketing, sales and operations.', 'AboutPage'],
  ['resume', 'Joshua Semolik résumé | AI Transformation Lead', 'Joshua Semolik’s résumé and PDF cover AI adoption, digital product development, marketing operations and creative leadership.', 'ProfilePage'],
  ['contact', 'Contact Joshua Semolik | Untold Works', 'Contact Joshua Semolik about full-time AI transformation, marketing operations and digital product leadership roles. Email, phone, LinkedIn and résumé.', 'ContactPage'],
];
for (const [route,heading,summary,kind] of hiringPages) {
  const entity = {...schema.mainEntity, description: bio.summary};
  if(route==='contact') Object.assign(entity,{ email:bio.email, telephone:bio.phone });
  pages.push({
    script:'hiring', folder:'preview/'+route, prefix:'../', render:()=>renderHiring(route),
    title:heading, description:summary,
    schema:{'@context':'https://schema.org','@type':kind,name:heading,description:summary,mainEntity:entity,
      ...(route==='resume' ? {hasPart:{'@type':'DigitalDocument',name:'Joshua Semolik résumé',encodingFormat:'application/pdf',url:bio.url+'/Joshua-Semolik-Resume.pdf'}} : {})},
  });
}
const bundled = new Set();
for (const { script, folder, prefix, title, description, render, schema } of pages) {
  const body = render();
  const head = body.match(/^(?:<link [^>]*>)+/)?.[0] || '';
  if (!bundled.has(script))
    await build({
      ...base,
      publicDir: false,
      build: {
        outDir: output,
        emptyOutDir: script === 'home',
        lib: {
          entry: 'src/' + script + 'Preview.tsx',
          name: {
            home: 'UntoldHome',
            privacy: 'UntoldPrivacy',
            hiring: 'UntoldHiring',
            studio: 'UntoldStudio',
            shopify: 'UntoldShopify',
            engine: 'UntoldEngine',
            spring: 'UntoldSpring',
            lalah: 'UntoldLalah',
            glasper: 'UntoldGlasper',
            festival: 'UntoldFestival',
            paperboy: 'UntoldPaperBoy',
            femsa: 'UntoldFemsa',
            cut: 'UntoldCut',
            method: 'UntoldMethod',
            assignment: 'UntoldAssignment',
            directory: 'UntoldDirectory',
            secondSon: 'UntoldSecondSon',
          }[script],
          formats: ['iife'],
          fileName: () => script + '.js',
          cssFileName: script,
        },
        rollupOptions: { output: { inlineDynamicImports: true } },
        cssCodeSplit: false,
      },
      define: { 'process.env.NODE_ENV': '"production"' },
    });
  bundled.add(script);
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#f8f8f5">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="author" content="Joshua Semolik">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23ff4a20'/%3E%3Cpath d='M7 7v10a9 9 0 0 0 18 0V7' fill='none' stroke='%23101010' stroke-width='5'/%3E%3C/svg%3E">
${head}
<link rel="stylesheet" href="${prefix}${script}.css">
<style>html,body{margin:0;background:#f8f8f5}.skip{position:fixed;left:8px;top:-120px;z-index:100;background:#101010;padding:14px 20px;color:#fff;font:16px Helvetica,sans-serif}.skip:focus{top:8px}</style>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script defer src="${prefix}${script}.js"></script>
</head>
<body><a class="skip" href="#main">Skip to content</a><div id="root">${body.slice(head.length)}</div></body>
</html>`;
  if (/\bAustin\b|widgetState|setWidgetState|data:video|openai\.com/i.test(html))
    throw Error('Unexpected content in preview');
  const target = output + folder.slice('preview'.length);
  await mkdir(target, { recursive: true });
  await writeFile(target + '/index.html', html);
  console.log('Prerendered ' + target + '/index.html');
}

const { prepareRelease } = await import('./prepare-release.mjs');
await prepareRelease(pages, films);
