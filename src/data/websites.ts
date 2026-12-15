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
    title: 'Design and development.',
    line: 'I use ChatGPT to explore ways to organize complex material and Claude Code to prototype connected sections. I direct the design, edit the copy and review the code. Your teams work through the site with representative content.',
  },
  {
    title: 'Answers with limits.',
    line: 'I can build a search assistant around material you approve. We test it against questions your team knows well, questions with conflicting answers and questions only a person should handle. I build in a route to that person.',
  },
  {
    title: 'Search and AI discovery.',
    line: 'I work with your experts to answer the questions buyers ask before they contact you. I give those answers a permanent home, link them to related work and check that search engines can read the same facts a visitor sees.',
  },
] as const;

export const underTheHood = [
  { id: 'creative', title: 'Creative', line: 'I write the offer, direct the look and plan the photography, films or AI illustrations that explain what a buyer gets.' },
  { id: 'code', title: 'Code and integrations', line: 'I use React and TypeScript to build interfaces and connect the back end to your CRM, catalog, hiring system and other business software.' },
  { id: 'hosting', title: 'Hosting', line: 'On Netlify I can give you a preview link for review, publish the approved version and keep a previous release available.' },
  { id: 'domains', title: 'Domains and email', line: 'I check domain ownership and DNS records before a switch. Then we test the site address, business email and form alerts.' },
  { id: 'security', title: 'Security', line: 'I check HTTPS, form validation, spam controls and who can publish. Each person gets the access their role needs.' },
  { id: 'payments', title: 'Commerce and payments', line: 'I plan product catalogs, availability by location, Shopify checkout, fulfillment and the order information that operations needs.' },
  { id: 'merch', title: 'Sales and partner portals', line: 'I build private libraries, account views and publishing tools around your people, territories and rules for sharing material.' },
  { id: 'care', title: 'Maintenance', line: 'I can handle updates and backups or train your team. We agree who checks broken links, failed forms and changes in Google Search Console.' },
] as const;
