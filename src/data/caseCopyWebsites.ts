import type { CaseOpenerProps } from '../components/CaseOpener';

/** Project copy grounded in the shipped sites, local source and portfolio handoff. */
export const caseCopyWebsites = {
  '/work/savor': {
    value: "The site connects a novel production process to familiar food and culinary use. That sequence gives visitors a way to understand what Savor makes before deciding whether to explore the science or contact the company.",
    headline: 'Explain fats made from carbon through familiar food.',
    lead: 'Website and content storytelling for Savor, a food technology company that makes fats from carbon. IDW Studio led the brief, production and post; I worked on the website, content and storytelling.',
    storyTitle: 'The product needed a story people could follow.',
    story: 'Savor makes an unfamiliar process relevant through familiar food. The website moves from the promise of its fats to how they are made, what they can become and why the company exists.',
    focus: [
      { label: 'Scope', text: 'Website · content · storytelling.' },
      { label: 'Client', text: 'Savor, food technology.' },
      { label: 'Credit', text: 'IDW Studio led the brief, production and post; I worked on the website, content and storytelling.' },
    ],
    details: [
      { eyebrow: 'Message', title: 'Start with food people recognize.', body: 'The live site introduces the product as versatile fats, then connects the process to familiar foods and culinary applications. That sequence gives the science a human entry point.' },
      { eyebrow: 'Information design', title: 'Move from curiosity to evidence.', body: 'Process, foods, mission and journal each have their own place in the site. With that structure, visitors explore the technology at their own pace and find a clear next step.' },
    ],
  },
  '/work/game-room-furniture-partners': {
    value: "With a year-round catalog, interior designers shortlist products and specifications before a Dallas Market Center visit. The website turns a physical trade showroom into a planning tool for complete room projects.",
    parent: { label: 'Billiard Factory', to: '/work/billiard-factory-and-c-l-bailey' },
    headline: 'A showroom the trade can browse before market.',
    lead: 'Game Room Furniture Partners is Billiard Factory’s trade-only showroom for interior designers. Its site brings the collections, custom tables and showroom visits together.',
    storyTitle: 'Plan the room before the visit.',
    story: 'Designers shortlist pieces online, then bring them to the showroom for pricing.',
    focus: [
      { label: 'Purpose', text: 'Within the Billiard Factory ecosystem, the showroom serves interior designers planning complete game rooms. The website extends it into a year-round resource: explore collections, identify pieces, work through a custom pool table, then connect with the showroom for pricing and a visit.' },
      { label: 'Part of', text: 'Billiard Factory’s trade showroom.' },
      { label: 'Audience', text: 'Trade only, with a focus on interior designers.' },
      { label: 'Showroom', text: 'Dallas Market Center · Suite 1D102.' },
      { label: 'Catalog', text: '421 items across 19 collections and 16 categories, as listed in October 2026.' },
    ],
    details: [
      { eyebrow: 'Collections', title: 'Help designers specify a complete room.', body: 'Pool tables, shuffleboards, furniture and games are organized by category and coordinated collection, including C.L. Bailey. Designers can browse between Markets, select pieces and take the product SKUs to the showroom for trade pricing.' },
      { eyebrow: 'Custom tables', title: 'Connect the room plan to the finished table.', body: 'The custom pool table process moves from room measurements and drawings to timber, finish, cloth and leather selections, then delivery and installation. Each step gives the designer something concrete to discuss with the showroom.' },
      { eyebrow: 'Showroom', title: 'Give the project a clear next step.', body: 'The site connects browsing to a conversation with the showroom team. Suite 1D102 at Dallas Market Center, a named contact and visit links give designers a direct route to pricing, specifications and an appointment.' },
    ],
    links: [
      { label: 'Visit the trade showroom website', href: 'https://gameroomfurniturepartners.com/' },
      { label: 'Browse the collections and catalog', href: 'https://gameroomfurniturepartners.com/products/' },
    ],
  },
  '/work/coca-cola-femsa': {
    next: { label: 'TekniPlex digital business cards', to: '/work/tekniplex' },
    value: 'Journalists, shareholders and job seekers each have a clear starting point. The internal team can publish and update its own content.',
    headline: 'Who comes here, and what do they need?',
    lead: 'As project lead for the agency Ingenia, I led Coca-Cola FEMSA’s corporate site redesign.',
    opener: {
      challenge: 'Journalists, shareholders and job seekers each needed their own way in.',
      role: 'Project lead for the agency Ingenia, from workshops through launch and training.',
      collaborators: ['The Ingenia agency team', 'Coca-Cola FEMSA’s communications, investor relations and sustainability teams'],
      scope: ['Audience workshops', 'Navigation and page structure', 'Mobile-first redesign', 'Team training'],
      status: [
        { label: 'Redesign launched', kind: 'complete' },
        { label: 'Internal teams trained to publish', kind: 'complete' },
      ],
    } satisfies CaseOpenerProps,
    photoStory: {
      caption: 'The product portfolio page, in a laptop mockup.',
    },
    storyTitle: 'Three ways in.',
    story: 'Workshops showed what each visitor came to find. Those tasks became the navigation.',
    focus: [
      { label: 'Role', text: 'Project lead for Ingenia, from discovery through launch.' },
      { label: 'Workshops', text: 'With FEMSA’s corporate communications, investor relations and sustainability teams, the Ingenia team and I mapped what visitors came to find. Those tasks shaped the navigation.' },
      { label: 'Build', text: 'A mobile-first redesign on MODX, with page structure and metadata planned for search.' },
      { label: 'Handoff', text: 'Documentation and training gave the internal team control of publishing after launch.' },
    ],
  },
};
