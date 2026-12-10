/** Where a website visitor starts, in their words, with the cases that prove it. Shown on /websites and on Home. */
export const webDoors = [
  {
    id: 'years-old',
    to: '/websites#years-old',
    n: '01 · Rebuild',
    plate: 'plate-burgundy',
    quote: '“Our site is years old.”',
    line: 'An old WordPress build, or a template nobody touches. Rebuilt on today’s tools, keeping what still works.',
    proof: [['Coca-Cola FEMSA', '/work/coca-cola-femsa'], ['Billiard Factory storefront', '/work/off-storis']],
  },
  {
    id: 'starting',
    to: '/websites#starting',
    n: '02 · Launch',
    plate: 'plate-ochre',
    quote: '“We’re just getting started.”',
    line: 'A look, a site and launch content, made together. Succabone Supper Club got 14 pages, four chef profiles, a journal and a 28-piece launch kit.',
    proof: [['Succabone Supper Club', '/work/succabone-supper-club'], ['Noxguard', '/work/noxguard']],
  },
  {
    id: 'music',
    to: '/websites/musicians',
    n: '03 · Music',
    plate: 'plate-teal',
    quote: '“I make music.”',
    line: 'A site that feels like the record, with the films and the launch around it. Made for the fan who just heard you and wants more.',
    proof: [['Websites for musicians', '/websites/musicians'], ['Lalah Hathaway', '/work/lalah-hathaway'], ['Artist sites', '/work/artist-sites']],
  },
  {
    id: 'your-team',
    to: '/websites#your-team',
    n: '04 · Your team',
    plate: 'plate-ink',
    quote: '“We want our team to run it.”',
    line: 'I teach your team the same AI tools, so the site stays current after launch. New pages and offers, without waiting on a developer.',
    proof: [['Billiard Factory & C.L.\u00a0Bailey', '/work/billiard-factory-and-c-l-bailey'], ['Engine Room', '/work/engine-room']],
  },
] as const;

/** Sites in English, Spanish or both, with the cases that already run that way. */
export const bilingual = [
  {
    title: 'Product pages in both.',
    line: 'C.L. Bailey’s public site runs in English and Spanish: product, collection, care and room-size pages.',
    proof: ['C.L. Bailey portal and concierge', '/work/c-l-bailey-portal-and-concierge'],
  },
  {
    title: 'Brand rules in both.',
    line: 'C.L. Bailey’s Brand Bible gives every dealer eleven modules, with copy rules in English and Spanish.',
    proof: ['C.L. Bailey Brand Bible', '/work/c-l-bailey-brand-bible'],
  },
] as const;

/** What makes a site current today, each with the case that shows it. */
export const aiSite = [
  {
    title: 'Built with AI.',
    line: 'Quick to make and quick to change. The first working version of Lalah Hathaway’s site took about five days.',
    proof: ['Lalah Hathaway', '/work/lalah-hathaway'],
  },
  {
    title: 'Answers with AI.',
    line: 'On C.L. Bailey’s bilingual site, an AI concierge answers product questions without inventing prices or lead times, then points buyers to a dealer.',
    proof: ['C.L. Bailey portal and concierge', '/work/c-l-bailey-portal-and-concierge'],
  },
  {
    title: 'Built for search and AI discovery.',
    line: 'Written and structured so search engines and AI answer engines can read it and cite it. I manage Billiard Factory’s paid media and SEO/AEO contractor team.',
    proof: ['Billiard Factory & C.L.\u00a0Bailey', '/work/billiard-factory-and-c-l-bailey'],
  },
] as const;

/** Everything a site needs to run, creative included, with the case that shows it where there is one. */
export const underTheHood = [
  { id: 'creative', title: 'Creative', line: 'Design, words, photos and films. The part people remember.', proof: ['Succabone Supper Club', '/work/succabone-supper-club'] },
  { id: 'code', title: 'Code', line: 'Built with AI on today’s tools. Fast pages, clean code, quick to change.', proof: ['Lalah Hathaway', '/work/lalah-hathaway'] },
  { id: 'hosting', title: 'Hosting', line: 'Fast, secure hosting, set up, watched and in your name.' },
  { id: 'domains', title: 'Domains and email', line: 'Your domain, DNS and inboxes connected. Succabone got its own domain, HTTPS and form alerts.', proof: ['Succabone Supper Club', '/work/succabone-supper-club'] },
  { id: 'security', title: 'Security', line: 'HTTPS, protected forms, spam filters and updates, handled before anyone asks.' },
  { id: 'payments', title: 'Payments', line: 'A checkout that takes the money and pays you. I directed Billiard Factory’s move to headless Shopify Plus.', proof: ['Billiard Factory storefront', '/work/off-storis'] },
  { id: 'merch', title: 'Merch and store setup', line: 'Products, sizes, stock and shipping. Lalah Hathaway’s vinyl and T-shirt checkout was built with staff order tools behind it.', proof: ['Lalah Hathaway', '/work/lalah-hathaway'] },
  { id: 'care', title: 'Maintenance', line: 'Updates, backups and fixes every month. Or I train your team to do it.' },
] as const;
