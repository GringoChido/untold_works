/** Each starting point opens a service page. Keep the IDs for existing /websites# links. */
export const webDoors = [
  {
    id: 'years-old',
    to: '/websites/rebuild',
    n: '01 · Rebuild',
    plate: 'plate-burgundy',
    quote: '“Our site is years old.”',
    line: 'Find out what to keep, what needs a repair and how to move without losing the links customers use.',
    action: 'Plan your rebuild',
  },
  {
    id: 'starting',
    to: '/websites/launch',
    n: '02 · Launch',
    plate: 'plate-ochre',
    quote: '“We’re just getting started.”',
    line: 'See how your first offer shapes the design, the words and the way people book or buy.',
    action: 'Plan your launch',
  },
  {
    id: 'music',
    to: '/websites/musicians',
    n: '03 · Music',
    plate: 'plate-teal',
    quote: '“I make music.”',
    line: 'Give fans a way into the record, a reason to stay in touch and a place to find the next show.',
    action: 'Websites for musicians',
  },
  {
    id: 'your-team',
    to: '/websites/your-team',
    n: '04 · Your team',
    plate: 'plate-ink',
    quote: '“We want our team to run it.”',
    line: 'Try a publishing exercise. Catch a bad AI draft, approve the offer and take it down on time.',
    action: 'Run the site in-house',
  },
] as const;

export const aiSite = [
  {
    title: 'A working first draft.',
    line: 'I use ChatGPT to explore ways to explain the offer and Claude Code to build the preview. I choose the direction, edit the words and check the code. You try the page and flag anything your team couldn’t deliver.',
  },
  {
    title: 'Answers with limits.',
    line: 'If customers ask the same product question every day, I can build an assistant around your approved catalog. I test a known answer, a missing price and a discontinued item. When the source runs out, the customer gets a person to ask.',
  },
  {
    title: 'Search and AI discovery.',
    line: 'I turn your own expertise into useful pages. A room diagram and a worked measurement can answer “Will it fit?” I check that search engines can read the text, follow the links and see the same facts in the page data as visitors do.',
  },
] as const;

export const underTheHood = [
  { id: 'creative', title: 'Creative', line: 'I write the offer, direct the look and plan the photography, films or AI illustrations that explain what a buyer gets.' },
  { id: 'code', title: 'Code', line: 'For a custom build I use React and TypeScript. If your current editor fits the job, I can improve the templates you already use.' },
  { id: 'hosting', title: 'Hosting', line: 'On Netlify I can give you a preview link for review, publish the approved version and keep a previous release available.' },
  { id: 'domains', title: 'Domains and email', line: 'I check domain ownership and DNS records before a switch. Then we test the site address, business email and form alerts.' },
  { id: 'security', title: 'Security', line: 'I check HTTPS, form validation, spam controls and who can publish. Each person gets the access their role needs.' },
  { id: 'payments', title: 'Payments', line: 'With Shopify I follow a test order from shipping choices through checkout, the receipt and the staff order screen.' },
  { id: 'merch', title: 'Merch and store setup', line: 'I organize sizes, finishes and stock. We try the last available item, a sold-out option and an address outside your shipping area.' },
  { id: 'care', title: 'Maintenance', line: 'I can handle updates and backups or train your team. We agree who checks broken links, failed forms and changes in Google Search Console.' },
] as const;
