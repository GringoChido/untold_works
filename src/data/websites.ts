/** Each starting point opens a service page. Keep the IDs for existing /websites# links. */
export const webDoors = [
  {
    id: 'years-old',
    to: '/websites/rebuild',
    n: '01 · Rebuild',
    plate: 'plate-burgundy',
    quote: '“We’ve outgrown our website.”',
    line: 'Rethink how people see your brand, find what they need and do business with you. Keep the parts they count on.',
    action: 'Plan your rebuild',
  },
  {
    id: 'starting',
    to: '/websites/launch',
    n: '02 · Launch',
    plate: 'plate-ochre',
    quote: '“We’re ready for a new website.”',
    line: 'Bring your brand, content, sales tools and business systems together in one complete build.',
    action: 'Explore a full build',
  },
  {
    id: 'music',
    to: '/websites/musicians',
    n: '03 · Music',
    plate: 'plate-teal',
    quote: '“Our music lives in too many places.”',
    line: 'Give the music a visual identity, open up the catalog and bring fans closer through film, live shows and a store.',
    action: 'Explore music sites',
  },
  {
    id: 'your-team',
    to: '/websites/your-team',
    n: '04 · Your team',
    plate: 'plate-ink',
    quote: '“We want our team to run it.”',
    line: 'Give your people the freedom to publish, run campaigns and share work with partners while keeping the brand consistent.',
    action: 'Run the site in-house',
  },
] as const;

export const aiSite = [
  {
    label: 'During the build',
    items: [
      {
        title: 'Planning and scope.',
        line: 'I use ChatGPT to compare briefs, page lists and interview notes. If two teams describe the same service differently, we settle that question before I draw the site map.',
      },
      {
        title: 'Design and UX.',
        line: 'AI helps me try different layouts and flag accessibility issues. I choose the design and check that people can use it on a phone, with a keyboard and at high zoom.',
      },
      {
        title: 'Code and testing.',
        line: 'I use Claude Code to draft components, simplify code and write tests. I review the changes and follow a test inquiry from the form to the right person in sales.',
      },
      {
        title: 'Content migration.',
        line: 'I use AI to find duplicate pages and match old content to new fields. I build a review queue so your editors can check the move, fix errors and approve what goes live.',
      },
    ],
  },
  {
    label: 'On the live site',
    items: [
      {
        title: 'Answers with limits.',
        line: 'I can build an assistant around material you approve. We test it with real customer questions and conflicting information. When a question needs a person, the customer gets a way to reach one.',
      },
      {
        id: 'search-and-ai',
        title: 'Search and AI discovery.',
        line: 'I turn the questions your sales team hears every week into useful pages. I link each answer to the work that backs it up and check that search engines can read what visitors see.',
      },
    ],
  },
] as const;

export const underTheHood = [
  { id: 'creative', title: 'Creative', line: 'I bring your brand into the details, from the way a headline breaks on a phone to how a film, photograph or illustration explains the offer.' },
  { id: 'code', title: 'Code and integrations', line: 'I build reusable components in React and TypeScript. I connect your site to the catalog, CRM and other business systems through APIs.' },
  { id: 'hosting', title: 'Hosting', line: 'I use Netlify to share previews before launch. I check loading speed on key pages and keep a previous release available in case we need to roll back.' },
  { id: 'domains', title: 'Domains and email', line: 'I check domain ownership and DNS records before a switch. Then we test the site address, business email and form alerts.' },
  { id: 'security', title: 'Security', line: 'I check HTTPS, form validation, spam controls and who can publish. Each person gets the access their role needs.' },
  { id: 'payments', title: 'Commerce and payments', line: 'I plan product catalogs, availability by location, Shopify checkout, fulfillment and the order information that operations needs.' },
  { id: 'merch', title: 'Sales and partner portals', line: 'I build private libraries, account views and publishing tools around your people, territories and rules for sharing material.' },
  { id: 'care', title: 'Maintenance', line: 'I can run updates and backups or train your team. You get a guide to the code, accounts and connections the next developer will need.' },
] as const;
