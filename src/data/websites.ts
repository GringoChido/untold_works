/** Each starting point opens a service page. Keep the IDs for existing /websites# links. */
export const webDoors = [
  {
    id: 'years-old',
    to: '/websites/rebuild',
    n: '01 · Rebuild',
    plate: 'plate-burgundy',
    quote: '“We’ve outgrown our website.”',
    line: 'Bring brands together, modernize the corporate site or replace the commerce platform across locations.',
    action: 'Plan your rebuild',
  },
  {
    id: 'starting',
    to: '/websites/launch',
    n: '02 · Launch',
    plate: 'plate-ochre',
    quote: '“We need one site for all our divisions.”',
    line: 'A corporate website, sales portals and custom back end for a national builder, retail franchise or manufacturer.',
    action: 'Explore a full build',
  },
  {
    id: 'music',
    to: '/websites/musicians',
    n: '03 · Music',
    plate: 'plate-teal',
    quote: '“Our music lives in too many places.”',
    line: 'A home for an artist, label or festival, with the catalog, films, tour dates, tickets, store and fan list together.',
    action: 'Explore music sites',
  },
  {
    id: 'your-team',
    to: '/websites/your-team',
    n: '04 · Your team',
    plate: 'plate-ink',
    quote: '“We want our team to run it.”',
    line: 'Give departments, regional offices and partners the tools, access and training to manage the site together.',
    action: 'Run the site in-house',
  },
] as const;

export const aiSite = [
  {
    title: 'Design and development.',
    line: 'I use ChatGPT to explore ways to organize complex material and Claude Code to prototype connected sections. I direct the design, edit the copy and review the code. Your teams work through the site with representative content.',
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
  { id: 'code', title: 'Code and integrations', line: 'I use React and TypeScript to build interfaces and connect the back end to your CRM, catalog, hiring system and other business software.' },
  { id: 'hosting', title: 'Hosting', line: 'On Netlify I can give you a preview link for review, publish the approved version and keep a previous release available.' },
  { id: 'domains', title: 'Domains and email', line: 'I check domain ownership and DNS records before a switch. Then we test the site address, business email and form alerts.' },
  { id: 'security', title: 'Security', line: 'I check HTTPS, form validation, spam controls and who can publish. Each person gets the access their role needs.' },
  { id: 'payments', title: 'Commerce and payments', line: 'I plan product catalogs, availability by location, Shopify checkout, fulfillment and the order information that operations needs.' },
  { id: 'merch', title: 'Sales and dealer portals', line: 'I build private libraries, account views and publishing tools around your people, territories and rules for sharing material.' },
  { id: 'care', title: 'Maintenance', line: 'I can handle updates and backups or train your team. We agree who checks broken links, failed forms and changes in Google Search Console.' },
] as const;
