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
        line: 'ChatGPT compares briefs and interview notes. If two teams describe a service differently, we settle it before I map the site.',
      },
      {
        title: 'Design and UX.',
        line: 'AI flags possible accessibility issues. I test the layout on a phone, with a keyboard and at high zoom.',
      },
      {
        title: 'Code and testing.',
        line: 'Claude Code helps me draft components and tests. I review the code and trace a test inquiry all the way to sales.',
      },
      {
        title: 'Content migration.',
        line: 'AI flags duplicates and matches old pages to new fields. Your editors check each move before publishing.',
      },
    ],
  },
  {
    label: 'On the live site',
    items: [
      {
        title: 'Answers with limits.',
        line: 'I build the assistant around material you approve. When a customer needs a quote, it puts them in touch with your team.',
      },
      {
        id: 'search-and-ai',
        title: 'Search and AI discovery.',
        line: 'I build pages around questions your sales team hears, link the evidence and check that search engines can read it.',
      },
    ],
  },
] as const;

export const underTheHood = [
  { id: 'creative', title: 'Creative', line: 'I carry your brand from the way a headline breaks on a phone to the opening shot of a film.' },
  { id: 'code', title: 'Code and integrations', line: 'I build reusable components in React and TypeScript. APIs connect your catalog, CRM and other systems.' },
  { id: 'hosting', title: 'Hosting', line: 'I share Netlify previews, test page speed and keep the previous release ready to restore.' },
  { id: 'domains', title: 'Domains and email', line: 'I verify ownership and DNS, then test the new address, email and form alerts.' },
  { id: 'security', title: 'Security', line: 'I check HTTPS, form validation, spam protection and publishing permissions for each role.' },
  { id: 'payments', title: 'Commerce and payments', line: 'I connect local stock, Shopify checkout and fulfillment so each order reaches the right team.' },
  { id: 'merch', title: 'Sales and partner portals', line: 'Dealers sign in to find the files, accounts and offers available in their territory.' },
  { id: 'care', title: 'Maintenance', line: 'I handle updates and backups or train your team. You keep the code, account details and documentation.' },
] as const;
