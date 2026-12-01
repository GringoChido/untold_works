import type { CaseCopy } from './caseCopy';

const liveSite = 'https://succabonesupperclub.com/';
const journal = 'https://succabonesupperclub.com/journal/';

/** Every Succabone image, with its visible provenance. The bespoke case and the archive gallery both read from here. */
export const succaboneMedia = {
  site: {
    src: 'succabone-homepage.jpg',
    alt: 'The live Succabone Supper Club homepage: a chef in a leather apron beside the headline Succabone Supper Club and a Check availability button',
    caption: 'The live website. Imagery illustrates the experience, not a client dinner.',
  },
  mark: {
    src: 'succabone-marrow-primary.svg',
    alt: 'The selected Succabone Supper Club Marrow primary logo in red and charcoal',
    step: 'The mark',
    note: 'supplied by the owner',
    caption: 'Used in the navigation, journal and footer.',
  },
  journal: {
    src: 'succabone-journal.jpg',
    alt: 'Two articles in Succabone’s At the Table journal, each with a distinct food photograph',
    step: 'The journal',
    note: 'At the Table',
    caption: 'Eight published articles. Site screenshot.',
  },
  cocktails: {
    src: 'succabone-social-cocktails.jpg',
    alt: 'Prepared cocktail-service social post with lifestyle imagery and an invitation to inquire',
    step: 'Prepared for launch',
    note: 'static post',
    caption: 'Add cocktails and bar service.',
  },
  carousel: {
    src: 'succabone-social-carousel.jpg',
    alt: 'Opening carousel slide introducing plated dinners, family-style feasts, cocktail parties and raw bar service',
    step: 'Prepared for launch',
    note: 'carousel',
    caption: 'Choose the rhythm of the evening.',
  },
  inquiry: {
    src: 'succabone-inquiry-current.jpg',
    alt: 'The current Succabone inquiry form asking for contact details, region, guest count, date and service style',
    caption: 'The inquiry form. Quotes come before booking. Site screenshot.',
  },
} as const;

const { mark, cocktails, carousel, inquiry } = succaboneMedia;

export const succaboneCase = {
  headline: 'A place to plan a night at home.',
  lead: 'Succabone brings private chefs into people’s homes. I led the creative direction, designed and built the website and wrote the copy.',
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
  value: 'A clear offer, four chefs and one way to start planning.',
  storyTitle: 'Make the invitation clear.',
  story: 'Visitors meet four chefs, see how a dinner takes shape and share their date, place and guest count.',
  visualCredit: succaboneMedia.site.caption,
  pitch: { label: 'Explore the live site', href: liveSite },
  galleryColumns: 2,
  galleryNote: 'Website, identity and prepared social work',
  gallery: [
    { src: mark.src, alt: mark.alt, caption: `The Marrow mark, supplied by the owner. ${mark.caption}`, layout: 'landscape', fit: 'contain' },
    { src: succaboneMedia.journal.src, alt: succaboneMedia.journal.alt, caption: `At the Table: ${succaboneMedia.journal.caption}`, layout: 'landscape', fit: 'contain' },
    { src: cocktails.src, alt: cocktails.alt, caption: `Prepared for launch, static post: ${cocktails.caption}`, layout: 'portrait', fit: 'contain' },
    { src: carousel.src, alt: carousel.alt, caption: `Prepared for launch, carousel: ${carousel.caption}`, layout: 'portrait', fit: 'contain' },
    { src: inquiry.src, alt: inquiry.alt, caption: inquiry.caption, layout: 'wide', fit: 'contain' },
  ],
  details: [
    { eyebrow: 'The invitation', title: 'Make the invitation clear.', body: 'A visitor needs to understand what the club does, who will cook and how to begin. I organized the experience around those questions, and one promise: the host should get to enjoy the evening, too. The 14-page website introduces four chefs and their regions, explains how a dinner takes shape and gives people a place to share their date, location and guest count. Menus, availability and quotes are discussed before booking. The inquiry form shown was captured November 20, 2026.' },
    { eyebrow: 'Creative direction', title: 'Give the brand a recognizable presence.', body: 'I explored identity directions and carried the owner’s selected Marrow mark, supplied in the owner’s Launch Kit, into the navigation, journal invitation and footer. Condensed headlines, warm serif type, a dark palette and carefully finished imagery give the experience its character. At the Table carries the same type, palette and finished imagery into useful hosting content, with distinct card and lead imagery for each article.' },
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
  identity: { title: 'A mark, a voice and a journal.', text: 'The owner’s Marrow mark anchors the site. The journal carries the same look into hosting advice.' },
  launch: { title: 'Two of 28 pieces, ready to publish.', text: 'Posts, carousels, Stories and motion pieces, with their copy. Prepared, not yet results.', note: 'Imagery combines supplied media, AI-assisted work and owner-finished edits.' },
  credits: { title: 'Credits and status' },
  opener: {
    challenge: 'Show what a new private-chef business offers and how to start.',
    role: 'Creative lead: direction, website, copy, imagery and launch content.',
    collaborators: ['Succabone: business and chef expertise', 'The owner: the Marrow mark'],
    scope: ['Website and journal', 'Launch social kit', 'Inquiry path'],
    status: [
      { label: 'Website and journal', kind: 'live' },
      { label: 'Social kit', kind: 'prepared' },
      { label: 'Inquiry delivery check', kind: 'in-progress' },
    ],
    period: '2026',
    ai: 'AI-assisted images and launch content, finished alongside supplied media.',
  },
} as const;

export const caseCopySuccabone: Record<string, CaseCopy> = {
  'websites/succabone-supper-club': succaboneCase,
};
