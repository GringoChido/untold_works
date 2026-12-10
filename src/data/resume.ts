/** One source for the /resume page and the downloadable PDF (scripts/build-resume-pdf.mjs prints that page).
 *  Facts follow the claim ledger in docs/portfolio-plan.md. Location: Austin, Texas (Joshua, November 26). */
import { EMAIL, HEADLINE, LINKEDIN_URL, LOCATION, PHONE_DISPLAY, PHONE_HREF, ROLE_CONTACT_HREF, SITE_URL } from '../site';

export type CaseLink = { to: string; label: string };

export type Role = {
  company: string;
  title?: string;
  period: string;
  note?: string;
  bullets: readonly string[];
  work?: readonly CaseLink[];
};

export type ContactLine = { label: string; text: string; href: string; external?: boolean };

export type Credential = { school: string; program: string; detail?: string; year?: string };

export const resumeHeader = {
  name: 'Joshua Semolik',
  headline: HEADLINE,
  status: 'Exploring full-time leadership roles',
  location: LOCATION,
  contact: [
    { label: 'Email', text: EMAIL, href: ROLE_CONTACT_HREF },
    { label: 'Phone', text: PHONE_DISPLAY, href: PHONE_HREF },
    { label: 'Portfolio', text: 'untold.works', href: SITE_URL },
    { label: 'LinkedIn', text: 'linkedin.com/in/semolik', href: LINKEDIN_URL, external: true },
  ] satisfies ContactLine[],
};

export const profile =
  'Creative and integrated marketing leader with a foundation in photography, film, design and brand, now extending into interactive experiences, campaigns and AI-assisted business systems. Leads with clarity and curiosity, building marketing teams that experiment boldly, learn fast and keep their focus on pipeline that drives growth. Works shoulder to shoulder with Sales, from showroom teams to dealer territories, and moves easily between strategy and detail. Fluent in social, creator and content marketing and paid social; builds creator systems rather than one-off posts, and approves, challenges and improves agency and partner work. Experience spans brands, commerce, music and entertainment.';

export const experience: readonly Role[] = [
  {
    company: 'Billiard Factory',
    title: 'Head of Brand & Concept (Contract)',
    period: 'Jun 2026 to Present',
    bullets: [
      'Direct brand, concept and AI-enabled creative work across Billiard Factory and C.L. Bailey, connecting retail experiences, campaigns, commerce and team workflows.',
      'Directed the website rebuild and Shopify transition, connecting brand, customer experience and configurable products. Project records document the October 2026 checkout launch; the broader ERP transition continues.',
      'Lead paid media and SEO/AEO (search engine and answer engine optimization); manage the contractor team, create ad assets and direct their placement. Direct the Vibe connected TV (CTV) campaign, build its ads and manage the account.',
      'Work alongside Sales across 12 showrooms and C.L. Bailey dealer territories: campaign pages built on the sales CRM, every inquiry routed for follow-up, and creative tested and read against recorded sales.',
      'Direct Data Studio: fifteen working views connecting live activity, 99 KPIs, campaign and TV response, lead scoring, sales follow-up, website chat, customer journeys, forecasts and an executive decision ledger.',
      'Designed the Tierra cue collection with AI, from three distinct patterns and the pitch to factory artwork. All three designs approved; launching in February.',
      'Directed the Holiday Gift Guide program across eight recipient stories, three seasonal editions, shoppable editorial, organic and paid social, email and streaming TV.',
      'Designed and built Engine Room with Claude Code for campaign planning, asset organization and delivery. Designed and directed Content Factory, built by the team.',
      'Directed a 34-station showroom concept plan with 27 live digital room stories. The physical redesign remains in progress. Create AI-assisted images and films and teach colleagues how to use the tools in daily work.',
    ],
    work: [
      { to: '/work/billiard-factory-and-c-l-bailey', label: 'Billiard Factory & C.L. Bailey' },
      { to: '/work/tierra-cue-line', label: 'Tierra cue line' },
      { to: '/work/holiday-gift-guide', label: 'Holiday Gift Guide' },
      { to: '/work/off-storis', label: 'Shopify transition' },
      { to: '/data-studio', label: 'Data Studio' },
      { to: '/work/engine-room', label: 'Engine Room' },
      { to: '/work/content-factory', label: 'Content Factory' },
      { to: '/work/spring-stuebner-store', label: 'Spring Gallery' },
      { to: '/work/c-l-bailey-factory-event', label: 'C.L. Bailey Factory Event' },
    ],
  },
  {
    company: 'Untold.works',
    title: 'Founder & Principal',
    period: 'Jan 2017 to Present',
    note: 'Independent practice; concurrent with other roles',
    bullets: [
      'Founded a creative practice for brands and artists in the U.S. and Mexico; expanded into applied AI work in 2024.',
      'Worked with Second Son Productions and related teams across four Robert Glasper releases, release films and five years of Robtober content. Created Blue Note Los Angeles launch and opening content.',
      'Served as Content Director across four years of Blue Note’s Napa festival, including its evolution into the Black Radio Experience.',
      'Designed and built Lalah Hathaway’s live Made in Chicago interactive site with AI around artist-supplied photography, video and music. Built a Derrick Hodge artist-site preview and shot and edited the Color of Noize film.',
      'Delivered Noxguard’s rebrand, website, photo/video campaign and marketing-process work through Untold.works.',
      'Directed OMI’s brand video and connected OMI Growth’s inquiry form to the sales CRM.',
    ],
    work: [
      { to: '/work/robert-glasper-blue-note', label: 'Robert Glasper & Blue Note' },
      { to: '/work/robert-glasper-blue-note#blue-note-los-angeles', label: 'Blue Note Los Angeles' },
      { to: '/work/black-radio-experience', label: 'Black Radio Experience' },
      { to: '/work/lalah-hathaway', label: 'Lalah Hathaway' },
      { to: '/work/artist-sites#derrick-hodge', label: 'Derrick Hodge' },
      { to: '/work/robert-glasper-blue-note#color-of-noize', label: 'Color of Noize' },
      { to: '/work/noxguard', label: 'Noxguard' },
    ],
  },
];

export const earlierExperience: readonly Role[] = [
  {
    company: 'Ingenia Agency',
    title: 'Global Marketing & Growth Strategy Lead',
    period: 'Mar 2020 to Nov 2023',
    bullets: [
      'Led brand and go-to-market strategy for clients entering the U.S. market, aligning positioning, campaigns and teams across markets.',
      'Developed KPI frameworks and executive reporting to guide marketing decisions and improve visibility into campaign performance.',
      'Ran creator and influencer programs for clients, managing the agencies and content partners behind them.',
    ],
    work: [
      { to: '/work/coca-cola-femsa', label: 'Coca-Cola FEMSA' },
      { to: '/work/tekniplex', label: 'TekniPlex' },
    ],
  },
  {
    company: 'NorCal Cannabis Company',
    title: 'Senior Brand & Growth Manager',
    period: 'Jun 2016 to Dec 2019',
    bullets: [
      'Led brand and go-to-market work in a regulated category, coordinating product positioning, creative, channel plans and compliance review.',
      'Directed the company’s 2019 brand launch film, We Were Here: led preproduction, edited with the agency and cut it for social, TV, out-of-home and presentations.',
    ],
    work: [{ to: '/work/we-were-here', label: 'We Were Here' }],
  },
  {
    company: 'Lowepro / DayMen',
    period: 'Oct 2010 to May 2016',
    bullets: [
      'Led global product launch and go-to-market work across creative, product and regional teams.',
      'Supported the JOBY and Acme Made acquisitions on the creative and marketing side, then worked across both brands. Joined Lowepro before DayMen ownership.',
    ],
  },
  {
    company: 'Sacramento Kings / Maloof Sports & Entertainment',
    title: 'Broadcast Producer',
    period: '2004 to 2010',
    bullets: [
      'Produced broadcast campaigns and team storytelling. Received two regional Emmy nominations: Peja in Greece (2006, Production Supervisor) and The College Years: Kevin Martin (2007, Producer/Field Producer).',
    ],
  },
  {
    company: 'NBA Entertainment / National Basketball Association',
    title: 'Senior Producer & Editor',
    period: '1999 to 2004',
    bullets: ['Produced and edited sports media and campaign work for the NBA.'],
  },
];

export const practice = [
  'Creative direction', 'Integrated marketing', 'Brand voice', 'Brand storytelling', 'Social and creator marketing', 'Creator and influencer programs',
  'Agency and partner management', 'Sales partnership', 'Commerce', 'Music and entertainment', 'AI adoption', 'Creative operations',
  'Paid media and paid social', 'SEO/AEO', 'CTV', 'Content testing', 'Marketing analytics',
] as const;

export const tools = [
  { label: 'AI building', text: 'Claude Code, Codex, Claude Cowork and ChatGPT.' },
  { label: 'Creative production', text: 'Higgsfield and Adobe Premiere; Vibe ad production and account management.' },
  { label: 'Commerce', text: 'GoHighLevel for campaign-to-sales handoffs. Platforms supporting work I direct: Shopify Plus, the ongoing XoroERP transition, Google Merchant Center and Klaviyo.' },
  { label: 'Analytics', text: 'Google Analytics 4 (GA4) for performance analysis; Google Tag Manager and Search Console within the work I oversee.' },
] as const;

export const education: readonly Credential[] = [
  { school: 'MIT Sloan School of Management', program: 'Executive Education', detail: 'Artificial Intelligence: Implications for Business Strategy', year: 'Oct 2025 to Jan 2026' },
  { school: 'Arizona State University', program: 'Broadcasting and Music' },
];

export const languages = 'English and Spanish';
