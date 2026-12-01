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
  '/work/coca-cola-femsa': {
    next: { label: 'TekniPlex digital business cards', to: '/work/tekniplex' },
    value: 'Journalists, shareholders and job seekers each have a clear starting point. The internal team can publish and update its own content.',
    headline: 'Who comes here, and what do they need?',
    lead: 'As project lead for the agency Ingenia, I led Coca-Cola FEMSA’s digital redesign from the first workshops through launch and training. The Ingenia team and I organized the experience around the people looking for information.',
    opener: {
      challenge: 'Journalists, shareholders and job seekers came to one corporate site looking for different things, and the internal teams needed to publish their own updates.',
      role: 'Project lead for the agency Ingenia, from discovery workshops through launch and team training.',
      collaborators: ['The Ingenia agency team', 'Coca-Cola FEMSA’s corporate communications, investor relations and sustainability teams'],
      scope: ['Audience research workshops', 'Navigation and page structure', 'Mobile-first redesign on MODX', 'Search-ready page structure and metadata', 'Documentation and training'],
      status: [
        { label: 'Redesign launched', kind: 'complete' },
        { label: 'Internal teams trained to publish in MODX', kind: 'complete' },
      ],
    } satisfies CaseOpenerProps,
    photoStory: {
      caption: 'Coca-Cola FEMSA / The product portfolio page, shown in a laptop mockup',
    },
    storyTitle: 'Three ways in.',
    story: 'In workshops with FEMSA’s corporate communications, investor relations and sustainability teams, the Ingenia team and I mapped what visitors came to find. Those tasks shaped the navigation. The teams then learned to publish their own updates in MODX.',
    focus: [
      { label: 'Role', text: 'Project lead for Ingenia, from discovery through launch.' },
      { label: 'Build', text: 'A mobile-first redesign on MODX, with page structure and metadata planned for search.' },
      { label: 'Handoff', text: 'Documentation and training gave the internal team control of publishing after launch.' },
    ],
  },
};
