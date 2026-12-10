/** Hiring-portfolio facts shared across pages. Every role line and status follows docs/portfolio-plan.md. */

export const currentRole = {
  to: '/work/billiard-factory-and-c-l-bailey',
  client: 'Billiard Factory & C.L. Bailey',
  period: 'June 2026 to present',
  role: 'Head of Brand & Concept (contract). I direct brand, concept and AI-assisted creative across both brands, direct the Shopify rebuild and lead paid media and SEO/AEO with a contractor team.',
};

/** "The first six months." Dated lines only, in order; each record keeps its own status wording. */
export const firstSixMonths = [
  { when: 'June 2026', what: 'Engagement begins' },
  { when: 'August 2026', what: 'Storefront rebuild begins', to: '/work/off-storis' },
  { when: 'Aug 5 to 15', what: 'Season Opener ran', to: '/work/season-opener' },
  { when: 'Aug 17', what: 'Labor Day Sale live', to: '/work/labor-day-sale' },
  { when: 'Sep 14 to Oct 11', what: 'Home Field ran', to: '/work/home-field' },
  { when: 'Sep 24', what: 'First buying guide live (rugs)', to: '/work/buying-guides' },
  { when: 'Oct 5 and 6', what: 'Lighting, pool table and art guides', to: '/work/buying-guides' },
  { when: 'Oct 15', what: 'Preferred Customer Event, prepared for', to: '/work/preferred-customer-event' },
  { when: 'Oct 16', what: 'Shopify checkout launched', to: '/work/off-storis' },
  { when: 'Oct 16 to 31', what: 'C.L. Bailey Factory Event, prepared for', to: '/work/c-l-bailey-factory-event' },
  { when: 'Nov 9', what: 'Campaign source carried through checkout', to: '/data-studio' },
  { when: 'November', what: 'Holiday Gift Guide in three editions', to: '/work/holiday-gift-guide' },
  { when: 'February 2027', what: 'Tierra launches; all three designs approved', to: '/work/tierra-cue-line' },
] as const;

/** Career line, from the résumé. */
export const careerLine = [
  { year: '1999', org: 'NBA Entertainment', role: 'Senior producer & editor' },
  { year: '2004', org: 'Sacramento Kings', role: 'Broadcast producer. Two regional Emmy nominations' },
  { year: '2010', org: 'Lowepro / DayMen', role: 'Global product launches; JOBY and Acme Made' },
  { year: '2016', org: 'NorCal Cannabis Company', role: 'Senior brand & growth manager' },
  { year: '2017', org: 'Untold.works', role: 'Founder & principal, alongside other roles' },
  { year: '2020', org: 'Ingenia', role: 'Global marketing & growth strategy lead' },
  { year: '2026', org: 'Billiard Factory', role: 'Head of Brand & Concept (contract)' },
] as const;
