/** Hiring-portfolio selections. Every role line and status follows docs/portfolio-plan.md. */

export type Frame = { src: string; alt: string; caption?: string; position?: string; srcSet?: string; width?: number; height?: number };

export type FeaturedCase = {
  to: string;
  client: string;
  period?: string;
  title: string;
  idea: string;
  role: string;
  status?: string;
  frame: Frame;
};

export const leadCase = {
  to: '/work/billiard-factory-and-c-l-bailey',
  client: 'Billiard Factory & C.L. Bailey',
  period: '2025 – present',
  title: 'One direction. From product to customer.',
  idea: 'I direct the full program: the Tierra cue collection, room stories, Holiday campaigns, shopping experiences and the Data Studio that connects customer response to our next decision.',
  role: 'Head of Brand & Concept (contract). I direct brand, concept and AI-assisted creative, direct the Shopify rebuild and lead paid media and SEO/AEO with a contractor team.',
  with: 'Billiard Factory’s marketing, sales and logistics teams; the team implemented Shopify and Content Factory.',
  scope: ['Product design', 'Holiday campaign', 'Room stories', 'Film & TV', 'Commerce & UX', 'CRM', 'Data Studio'],
  frames: [
    { src: '/images/cl-bailey-film-street-800.webp', srcSet: '/images/cl-bailey-film-street-480.webp 480w, /images/cl-bailey-film-street-800.webp 800w, /images/cl-bailey-film-street-1280.webp 1280w', width: 1280, height: 720, alt: 'A terrier racing down a sidewalk past a C.L. Bailey Factory Event billboard', caption: 'The Factory Event film: the campaign out in the city. AI-created; the billboard is a visualization.' },
    { src: '/images/cl-bailey-film-game-room-800.webp', srcSet: '/images/cl-bailey-film-game-room-480.webp 480w, /images/cl-bailey-film-game-room-800.webp 800w, /images/cl-bailey-film-game-room-1280.webp 1280w', width: 1280, height: 720, alt: 'A low angle across red felt as the cue ball rolls toward the pack', caption: 'The payoff: the game room. AI-created film frame.' },
  ] satisfies Frame[],
};

export const featuredCases: FeaturedCase[] = [
  {
    to: '/work/lalah-hathaway',
    client: 'Lalah Hathaway',
    period: '2026',
    title: 'A photograph became a world to explore.',
    idea: 'The objects in the artist’s room became the navigation for her album, Made in Chicago.',
    role: 'Interaction idea, design and AI-assisted build. Photography, video, music and room concept supplied by the artist’s team.',
    status: 'Site live. Merchandise checkout awaits launch.',
    frame: { src: '/images/lalah-original-room.webp', width: 1500, height: 1000, alt: 'Lalah Hathaway standing in a room lined with records, beside a turntable table under a neon light', position: '44% 50%', caption: 'The photograph the site is built inside. Supplied by the artist’s team.' },
  },
  {
    to: '/work/robert-glasper-blue-note',
    client: 'Robert Glasper · Blue Note',
    title: 'Records, films and the rooms where the music lives.',
    idea: 'Release campaigns, films I directed, shot and edited, a residency and a festival, each told in its own voice.',
    role: 'Release team on four records. Content Director for four years of Blue Note’s Napa festival. Launch content for Blue Note Los Angeles.',
    status: 'With Second Son Productions.',
    frame: { src: 'glasper-selected-cover-art.png', alt: 'Selected Robert Glasper release artwork for Let Go and Code Derivation', caption: 'Let Go and Code Derivation. Selected artwork from the release campaigns.' },
  },
  {
    to: '/work/succabone-supper-club',
    client: 'Succabone Supper Club',
    period: '2026',
    title: 'A place to plan a night at home.',
    idea: 'A private-chef business introduced through an editorial site, a clear inquiry and a launch kit.',
    role: 'Creative direction, website, copy and image direction. Marrow mark and chef expertise supplied by Succabone.',
    status: 'Site live. Social kit prepared, not yet a result.',
    frame: { src: 'succabone-social-cocktails.jpg', alt: 'Succabone launch post: a negroni with an orange wheel on a marble table, headlined A cocktail worth talking about', caption: 'A launch post from the prepared social kit.' },
  },
];

export type WorkPreview = { to: string; name: string; line: string; role: string; image: string; alt: string; caption: string };

export const moreWork = [
  { to: '/work/engine-room', name: 'Engine Room', line: 'Campaign briefs, assets, owners and approvals in one place.', role: 'Designed and built with Claude Code',
    image: 'home-field-shot.jpg', alt: 'Friends lining up a shot in a wood-panelled pool hall', caption: 'Home Field, a campaign run through Engine Room. AI-created image.' },
  { to: '/work/noxguard', name: 'Noxguard', line: 'Rebrand, website and photo and video campaign.', role: 'Through Untold.works',
    image: 'noxguard-truck.jpg', alt: 'A Noxguard DEF truck and trailer in the new blue identity', caption: 'Fleet-livery concept.' },
  { to: '/work/coca-cola-femsa', name: 'Coca-Cola FEMSA', line: 'A digital redesign for three audiences.', role: 'Project lead at Ingenia',
    image: 'coca-cola-femsa-laptop.png', alt: 'The redesigned Coca-Cola FEMSA site on a laptop', caption: 'Shown in a laptop mockup.' },
  { to: '/work/tekniplex', name: 'TekniPlex', line: 'Request tools and digital cards for sales teams.', role: 'Project lead at Ingenia',
    image: 'tekniplex-request-form.png', alt: 'The TekniPlex digital business card request form on a laptop', caption: 'Shown in a laptop mockup.' },
  { to: '/work/savor', name: 'Savor', line: 'Food technology explained through familiar food.', role: 'Website and storytelling with IDW Studio',
    image: 'savor-butter.webp', alt: 'A knife cutting through a block of butter', caption: 'Imagery: Savor.' },
  { to: '/work/elena-pinderhughes', name: 'Elena Pinderhughes', line: 'An album website built around the artist’s story.', role: 'Built through Untold.works',
    image: 'elena-home.jpg', alt: 'Elena Pinderhughes portrait on the home page of her album website', caption: 'Site screenshot.' },
] as const;

/** Homepage: show three distinct disciplines before the deeper retail engagement. */
export const homeFeaturedCases: FeaturedCase[] = [
  {
    ...featuredCases[1],
    title: 'Behind the camera. Inside the music.',
    idea: 'Release films for Art Science and R+R=NOW, followed by years of content across records, residencies and festivals.',
    role: 'I directed, shot and edited the two release films. Content Director for four years of Blue Note’s Napa festival.',
    frame: { src: '/images/rrnow-bass-performance.jpg', width: 1280, height: 720, alt: 'A close-up of the bass performance in the R+R=NOW release film', caption: 'R+R=NOW. A frame from the film I directed, shot and edited.' },
  },
  {
    to: '/work/noxguard', client: 'Noxguard',
    title: 'A brand built for the real world.',
    idea: 'One identity across packaging, fleet vehicles and the website, supported by a photo and video campaign.',
    role: 'Rebrand, website, photo and video campaign and marketing-process work through Untold.works.',
    frame: { src: 'noxguard-truck.jpg', alt: 'Noxguard identity applied to a truck and trailer', caption: 'Fleet-livery concept for the rebrand.' },
  },
  featuredCases[0],
];

export const homeMoreWork: WorkPreview[] = [
  { to: featuredCases[2].to, name: 'Succabone Supper Club', line: 'An editorial website and social launch kit for a private-chef business.', role: 'Creative direction, website, copy and image direction', image: 'succabone-social-cocktails.jpg', alt: featuredCases[2].frame.alt, caption: 'A launch post from the prepared social kit.' },
  ...moreWork.filter(item => item.to !== '/work/noxguard'),
];

export const homeRetailFrames: Frame[] = [
  { src: 'bf-mercer-room.jpg', alt: 'A pool table presented as part of a light-filled living space', caption: 'Room storytelling for Billiard Factory. AI-created interior.' },
  { src: '/images/bf-shopify/catalog.webp', width: 2082, height: 1868, position: 'center top', alt: 'Billiard Factory storefront with pool tables organized by size and style', caption: 'Product discovery in the Shopify storefront. I directed the rebuild; the web team implemented it.' },
];

/** Brand → Story → Experience → Campaign → Customer response → Learning. */
export const practiceStops = [
  { id: 'brand', name: 'Brand', plate: 'orange',
    line: 'Decide what the company stands for and how it looks, sounds and behaves.',
    seen: [{ label: 'C.L. Bailey brand standards', to: '/work/billiard-factory-and-c-l-bailey' }, { label: 'Noxguard rebrand', to: '/work/noxguard' }] },
  { id: 'story', name: 'Story', plate: 'oxblood',
    line: 'Find the idea people will remember, then give it an image.',
    seen: [{ label: 'Made in Chicago', to: '/work/lalah-hathaway' }] },
  { id: 'experience', name: 'Experience', plate: 'orange',
    line: 'Give people somewhere to act: a site, a room, a store.',
    seen: [{ label: '27 live room stories', to: '/work/billiard-factory-and-c-l-bailey#retail-experience' }] },
  { id: 'campaign', name: 'Campaign', plate: 'oxblood',
    line: 'Bring it to an audience through film, streaming TV, social, email and search.',
    seen: [{ label: 'The Factory Event film', to: '/art-of-prompting#films' }] },
  { id: 'response', name: 'Response', plate: 'orange',
    line: 'Read what people actually did: visits, inquiries, follow-up and recorded sales.',
    seen: [{ label: 'Data Studio', to: '/data-studio' }] },
  { id: 'learning', name: 'Learning', plate: 'oxblood',
    line: 'Turn the evidence into the next brief, with a named owner.',
    seen: [{ label: 'Engine Room', to: '/work/engine-room' }] },
] as const;

/** Career line, from the résumé. */
export const careerLine = [
  { year: '1999', org: 'NBA Entertainment', role: 'Senior producer & editor' },
  { year: '2004', org: 'Sacramento Kings', role: 'Broadcast producer. Two regional Emmy nominations' },
  { year: '2010', org: 'Lowepro / DayMen', role: 'Global product launches; JOBY and Acme Made' },
  { year: '2016', org: 'NorCal Cannabis Company', role: 'Senior brand & growth manager' },
  { year: '2017', org: 'Untold.works', role: 'Founder & principal, alongside other roles' },
  { year: '2020', org: 'Ingenia', role: 'Global marketing & growth strategy lead' },
  { year: '2025', org: 'Billiard Factory', role: 'Head of Brand & Concept (contract)' },
] as const;

/** Order of the major cases, used for "next case" links. */
export const caseSequence = [
  { to: '/work/billiard-factory-and-c-l-bailey', label: 'Billiard Factory & C.L. Bailey', line: 'One direction. From product to customer.', image: '/images/cl-bailey-film-street-800.webp', credit: 'Factory Event film frame. AI-created.' },
  { to: '/work/lalah-hathaway', label: 'Lalah Hathaway', line: 'A photograph became a world to explore.', image: '/images/lalah-made-in-chicago-live-800.webp', credit: 'Site screenshot. Photography supplied by the artist’s team.' },
  { to: '/work/robert-glasper-blue-note', label: 'Robert Glasper & Blue Note', line: 'Records, films and the rooms where the music lives.', image: '/images/blue-note-la-band-800.webp', credit: 'Photograph: Todd Cooper.' },
  { to: '/work/succabone-supper-club', label: 'Succabone Supper Club', line: 'A place to plan a night at home.', image: '/images/succabone-homepage-800.webp', credit: 'Site screenshot.' },
  { to: '/data-studio', label: 'Data Studio', line: 'The story keeps moving after launch.', image: '/images/home-field-shot-800.webp', credit: 'Home Field campaign image, made with AI.' },
  { to: '/work/engine-room', label: 'Engine Room', line: 'From a campaign brief to the next conversation.', image: '/images/cl-bailey-factory-event-still-800.webp', credit: 'Factory Event campaign. AI visualization.' },
  { to: '/work/noxguard', label: 'Noxguard', line: 'One technical product, recognizable at every touchpoint.', image: '/images/noxguard-truck-800.webp', credit: 'Fleet-livery concept.' },
] as const;

export const nextCase = (path: string) => {
  const index = caseSequence.findIndex((item) => item.to === path);
  return caseSequence[(index + 1) % caseSequence.length];
};
