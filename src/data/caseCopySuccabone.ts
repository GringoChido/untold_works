import type { CaseCopy } from './caseCopy';

const liveSite = 'https://succabonesupperclub.com/';
const journal = 'https://succabonesupperclub.com/journal/';

/** Every Succabone image, with its visible provenance. The bespoke case and the archive gallery both read from here. */
export const succaboneMedia = {
  site: {
    src: 'succabone-homepage.jpg',
    alt: 'The live Succabone Supper Club homepage: a chef in a leather apron beside the headline Succabone Supper Club and a Check availability button',
    caption: 'Live website screenshot. Project imagery illustrates the experience; it is not documentation of a client dinner.',
  },
  mark: {
    src: 'succabone-marrow-primary.svg',
    alt: 'The selected Succabone Supper Club Marrow primary logo in red and charcoal',
    step: 'The mark',
    note: 'supplied by the owner',
    caption: 'The selected Marrow master, supplied in the owner’s Launch Kit and implemented across the website.',
  },
  journal: {
    src: 'succabone-journal.jpg',
    alt: 'Two articles in Succabone’s At the Table journal, each with a distinct food photograph',
    step: 'The journal',
    note: 'At the Table',
    caption: 'Eight published articles with distinct card and lead imagery. Site screenshot.',
  },
  cocktails: {
    src: 'succabone-social-cocktails.jpg',
    alt: 'Prepared cocktail-service social post with lifestyle imagery and an invitation to inquire',
    step: 'Prepared for launch',
    note: 'static post',
    caption: 'An invitation to add cocktails and bar service.',
  },
  carousel: {
    src: 'succabone-social-carousel.jpg',
    alt: 'Opening carousel slide introducing plated dinners, family-style feasts, cocktail parties and raw bar service',
    step: 'Prepared for launch',
    note: 'carousel',
    caption: 'Help a host choose the rhythm of the evening.',
  },
  inquiry: {
    src: 'succabone-inquiry-current.jpg',
    alt: 'The current Succabone inquiry form asking for contact details, region, guest count, date and service style',
    caption: 'The inquiry form, captured November 20, 2026. Availability and a quote are agreed before booking. Site screenshot.',
  },
} as const;

const { mark, cocktails, carousel, inquiry } = succaboneMedia;

export const succaboneCase = {
  headline: 'A place to plan a night at home.',
  lead: 'Succabone brings private chefs into people’s homes. I led the creative direction, designed and built the website, wrote the copy and directed the imagery, around one promise: the host should get to enjoy the evening, too.',
  opener: {
    challenge: 'A new private-chef business needed people to understand what it offers, who will cook and how to start planning a dinner at home.',
    role: 'Creative lead through Untold.works. I directed the creative, designed and built the website, wrote the copy and editorial, directed the imagery, and prepared the launch content and measurement setup.',
    collaborators: ['Succabone supplied the business and chef expertise', 'Marrow logo master supplied in the owner’s Launch Kit', 'Imagery combines supplied media, AI-assisted work and owner-finished edits'],
    scope: ['Creative direction', '14-page website with four chef profiles', 'At the Table journal, eight articles', '28-piece launch social kit', 'Inquiry path and measurement setup'],
    status: [
      { label: 'Website and journal at succabonesupperclub.com', kind: 'live' },
      { label: 'Social kit ready to publish; not yet a result', kind: 'prepared' },
      { label: 'Inquiry notifications set up; real inbox delivery to be confirmed', kind: 'in-progress' },
      { label: 'Business Profile awaits video verification', kind: 'in-progress' },
    ],
    period: '2026',
    ai: 'AI-assisted image work and launch content, directed and finished alongside supplied media. Original photography and the Marrow master are not my authorship.',
  },
  value: 'A clear offer, chef profiles, useful hosting content and an inquiry path give a new hospitality business a place to begin the customer conversation.',
  storyTitle: 'Make the invitation clear.',
  story: 'A visitor needs to understand what the club does, who will cook and how to begin. I organized the experience around those questions. The 14-page website introduces four chefs and their regions, explains how a dinner takes shape and gives people a place to share their date, location and guest count. Menus, availability and quotes are discussed before booking.',
  visualCredit: succaboneMedia.site.caption,
  pitch: { label: 'Explore the live site', href: liveSite },
  galleryColumns: 2,
  galleryNote: 'Website, identity and prepared social work',
  gallery: [
    { src: mark.src, alt: mark.alt, caption: mark.caption, layout: 'landscape', fit: 'contain' },
    { src: succaboneMedia.journal.src, alt: succaboneMedia.journal.alt, caption: `At the Table: ${succaboneMedia.journal.caption}`, layout: 'landscape', fit: 'contain' },
    { src: cocktails.src, alt: cocktails.alt, caption: `Prepared for launch, static post: ${cocktails.caption}`, layout: 'portrait', fit: 'contain' },
    { src: carousel.src, alt: carousel.alt, caption: `Prepared for launch, carousel: ${carousel.caption}`, layout: 'portrait', fit: 'contain' },
    { src: inquiry.src, alt: inquiry.alt, caption: inquiry.caption, layout: 'wide', fit: 'contain' },
  ],
  details: [
    { eyebrow: 'Creative direction', title: 'Give the brand a recognizable presence.', body: 'I explored identity directions and carried the owner’s selected Marrow mark into the navigation, journal invitation and footer. Condensed headlines, warm serif type, a dark palette and carefully finished imagery give the experience its character.' },
    { eyebrow: 'AI in the work', title: 'Direct the tools. Finish the experience.', body: 'AI-assisted production supported image work and launch content alongside supplied media and owner-finished edits. My creative direction connected the visual choices, copy and website experience. The work includes curation and finishing; original photography and the supplied Marrow master are not my authorship.' },
    { eyebrow: 'Editorial and social', title: 'Make room for useful content.', body: 'At the Table answers hosting questions through eight published articles. A 28-piece social kit extends the launch into 10 static posts, eight carousels, six Story sequences and four motion pieces, with Instagram and Facebook copy, editable sources, exports and a planning calendar. The kit is prepared; social publishing and campaign results are not yet established.' },
    { eyebrow: 'Website and inquiries', title: 'Connect the details behind the experience.', body: 'I connected the custom domain and HTTPS, configured form notifications and clarified the information needed to start planning. Search metadata, structured data, a sitemap and responsive image delivery support the site. Consent-based GA4, contact-click events and an inquiry key event establish the measurement setup; analytics received a test visit.' },
    { eyebrow: 'Next phase', title: 'Leave a project that can keep moving.', body: 'The website and journal are live. The next phase is to publish the social campaign, confirm a real inquiry reaches the inbox and use actual search and inquiry data to guide improvements. Search Console is verified; indexing of every page is not established. Business Profile content is prepared and awaits video verification. Growth results are not yet available.' },
  ],
  focus: [
    { label: 'Project', text: 'Hospitality launch · 2026 · New York City, Westchester and regional chef markets.' },
    { label: 'Role', text: 'Creative lead through Untold.works: creative direction, website design and build, copy and editorial, image direction, launch content and measurement setup.' },
    { label: 'Delivered', text: '14 public pages, including four chef profiles and eight journal articles. 28 social pieces prepared for launch.' },
    { label: 'Credits', text: 'Business and chef expertise supplied by Succabone. Selected Marrow logo master supplied in the owner’s Launch Kit. Imagery includes supplied media, AI-assisted work and owner-finished edits.' },
    { label: 'Status', text: 'Website live. Social kit prepared. Inquiry notifications configured; real inbox delivery and live inquiry conversion remain to be confirmed. Status reviewed November 20, 2026.' },
  ],
  links: [
    { label: 'Explore the live site', href: liveSite },
    { label: 'Read At the Table', href: journal },
  ],
} satisfies CaseCopy;

/** Section copy for the bespoke case page, src/pages/work/Succabone.tsx. */
export const succaboneSections = {
  meta: 'Private-chef launch',
  invitation: { title: 'Four chefs, one clear first step.' },
  identity: { title: 'A mark, a voice and a journal.', text: 'The owner’s Marrow mark anchors the navigation, journal invitation and footer. At the Table carries the same type, palette and finished imagery into useful hosting content.' },
  launch: { title: 'Two of 28 pieces, ready to publish.', text: 'The launch kit pairs static posts, carousels, Story sequences and motion pieces with Instagram and Facebook copy. It is prepared, not yet evidence of results.', note: 'Imagery combines supplied media, AI-assisted work and owner-finished edits.' },
  closer: { title: 'A closer look.', text: 'How the identity, the AI-assisted imagery, the editorial, the website and the next phase fit together.' },
  credits: { title: 'Credits and status' },
} as const;

export const caseCopySuccabone: Record<string, CaseCopy> = {
  'websites/succabone-supper-club': succaboneCase,
};
