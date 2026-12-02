import { clBaileyFactoryFilm } from './campaignMedia';

/** Copy for compact project pages rendered by ProjectDetail. Keys are project routes. */
export const caseCopyCampaigns = {
  '/work/home-field': {
    value: "One campaign idea connects AI-created visuals, the live landing page, social work and the CRM form. Engine Room keeps the 131-item working plan, files, owners and dates visible; Content Factory handles social review and scheduling, and GoHighLevel carries captured inquiries to the sales team.",
    parent: { label: 'Billiard Factory', to: '/work/billiard-factory-and-c-l-bailey' },
    next: { label: 'C.L. Bailey Factory Event', to: '/work/c-l-bailey-factory-event' },
    headline: 'Make the room the destination.',
    lead: 'A fall campaign built on one line: “This year, everyone comes to you.”',
    storyTitle: 'One idea, across the whole page.',
    story: 'AI-made rooms, stills and film carry the line into the page and social. A lead form gives the sales team a path to follow up.',
    focus: [
      { label: 'Role', text: 'I directed the creative.' },
      { label: 'Campaign window', text: 'September 14–October 11, 2026.' },
      { label: 'Creative', text: 'Lived-in game rooms, stills and film made with AI in Higgsfield; page and social content.' },
      { label: 'Campaign system', text: 'One brief, supporting campaigns, linked assets and channel schedules in Engine Room.' },
    ],
    details: [
      { eyebrow: 'The idea', title: 'The house people return to.', body: 'The hero makes a claim rather than leading with a discount. A gallery of garage, studio, deck and loft rooms gives “Home Field” more than one kind of home. The /home-field address is undated so the page can be redressed for another fall.' },
      { eyebrow: 'The operating system', title: 'One campaign. Many connected stories.', body: 'I designed and built Engine Room, which carries the work. Home Field has a main brief and supporting stories for designers, custom builds, new arrivals and the Preferred Customer Invitation. Each connects to deliverables, asset links, copy, owners and dates. Its working plan held 131 deliverables in October 2026; scheduled and published social work appears alongside that plan through Content Factory.' },
      { eyebrow: 'The page', title: 'Story first, lead last.', body: 'The page moves from the campaign claim and film to the savings ladder, product and room imagery, practical buying reassurance, then a $150 ball-set lead offer. It is static HTML served on billiardfactory.com through a Cloudflare Worker, with store navigation and Google Tag Manager.' },
      { eyebrow: 'The handoff', title: 'A lead the team can use.', body: 'The GoHighLevel form asks for name, phone and email. The page reads campaign tags and includes a thank-you conversion hook. The sales team is connected to the CRM for follow-up.' },
    ],
    gallery: [
    ],
    links: [
      { label: 'Explore Engine Room', href: '/work/engine-room' },
      { label: 'See the Home Field page ↗', href: 'https://billiardfactory.com/home-field' },
    ],
  },
  '/work/c-l-bailey-factory-event': {
    value: "The AI-made film gives the offer a recognizable story across video, the page and campaign visualizations. The landing page then brings three product categories into one destination and routes shoppers toward live store categories.",
    parent: { label: 'Billiard Factory', to: '/work/billiard-factory-and-c-l-bailey' },
    next: { label: 'Engine Room', to: '/work/engine-room' },
    headline: 'The table keeps finding you.',
    lead: 'A campaign film, ad concepts and a landing page, prepared for the C.L. Bailey Factory Event.',
    storyTitle: 'From film to shopping.',
    story: 'You keep putting it off, so the table starts showing up everywhere. The idea carries into a landing page for 10% off.',
    films: [{ ...clBaileyFactoryFilm, title: 'C.L. Bailey Factory Event / Campaign film', caption: 'A 1:05 film I created with AI. Ad scenes are visualizations.' }],
    visualCredit: 'Film still. AI visualization, not a booked placement.',
    galleryNote: 'Campaign mockups / creative visualizations',
    gallery: [
      { src: 'clb-ooh-celebration-la.png', alt: 'C.L. Bailey lifestyle campaign visual presented on a Los Angeles billboard mockup', caption: 'Campaign mockup / lifestyle billboard', layout: 'landscape' as const },
      { src: 'clb-ooh-train-pair.png', alt: 'Paired C.L. Bailey Factory Event advertisements in a train interior mockup', caption: 'Campaign mockup / transit pair', layout: 'landscape' as const },
      { src: 'clb-ooh-newspaper.png', alt: 'A reader holding a newspaper with C.L. Bailey Factory Event advertising in a campaign mockup', caption: 'Campaign mockup / newspaper', layout: 'landscape' as const, fit: 'contain' as const },
    ],
    focus: [
      { label: 'Status', text: 'Film and page prepared for Oct 16–31, 2026.' },
      { label: 'Offer', text: '10% off C.L. Bailey and Velocity, in showrooms and online.' },
      { label: 'Creative', text: 'A 1:05 film I created with AI, a library of advertising concepts, campaign artwork and an interactive landing page.' },
    ],
    details: [
      { eyebrow: 'The film', title: 'It starts showing up everywhere.', body: 'I created the film with AI. It follows a man as the table finds him in a newspaper, on city billboards and through a train journey. The outdoor and transit scenes are creative visualizations, not booked placements.' },
      { eyebrow: 'AI production', title: 'A complete film from one creative premise.', body: 'With AI I developed a consistent campaign world across city streets, print, transit and the game room. The film turns repeated encounters with the table into the story. My photography and filmmaking experience guided the framing, atmosphere and pacing; the finished film includes its soundtrack.' },
      { eyebrow: 'The campaign system', title: 'Reuse the campaign structure for the next launch.', body: 'The Factory Event sits in the Engine Room calendar. The same structure holds its brief, production work and channel requirements, while ImageKit keeps the film and campaign artwork together.' },
      { eyebrow: 'One destination', title: 'A brand larger than one category.', body: 'The existing store split C.L. Bailey pool tables, shuffleboards and Velocity across separate destinations. This page brings those categories together with seating and accessories, then routes shoppers into the live store categories.' },
      { eyebrow: 'The interaction', title: 'Show what can change.', body: 'In The Long Game lane, a shopper sees cloth on the Orbis table and switches among Skylar, Tunbridge and Viking rooms. Each room moves between a game-night and dinner setting; the page also shows the materials and objects behind the image.' },
      { eyebrow: 'The guardrails', title: 'Keep the offer exact.', body: 'The page uses the confirmed 10% message without invented dollar prices or stacking it with sitewide savings. Product-level construction claims stay with eligible models rather than becoming a blanket promise across both brands.' },
    ],
    links: [
      { label: 'Explore Engine Room', href: '/work/engine-room' },
      { label: 'View the prepared Factory Event page', href: 'https://bf-landing-pages.netlify.app/cl-bailey-factory-event/' },
    ],
  },
  '/work/preferred-customer-event': {
    value: "The pitch put October 15 at the center of the artwork, countdown and route to the showroom.",
    visualCredit: 'Campaign artwork prepared for the Oct 15, 2026 event.',
    headline: 'Make a one-day offer unmistakable.',
    lead: 'A one-day showroom event, prepared for Oct 15, 2026. The date became the visual idea.',
    storyTitle: 'The date is the message.',
    story: 'A cue ball rolls toward the 15 and reveals “We pay your sales tax.” A planned countdown builds to the day.',
    focus: [
      { label: 'Status', text: 'Page and social countdown prepared.' },
      { label: 'Event date', text: 'Prepared for Oct 15, 2026 (a Thursday).' },
      { label: 'Where', text: 'Twelve showrooms · in store only.' },
      { label: 'Record', text: 'The brief proposes a one-day showroom offer. The prepared page directs shoppers to their nearest showroom, and the planned social countdown uses numbered billiard balls. Whether the event ran is not documented here.' },
    ],
    details: [
      { eyebrow: 'The motion', title: 'A shot that writes the date.', body: 'On a black canvas, a cue strikes a ball toward the 15. The movement reveals the event name and the sales-tax message, then the date holds the frame. The page carries that idea without turning the offer into a discount countdown.' },
      { eyebrow: 'The path', title: 'Browse, then visit.', body: 'The page uses product departments to help people explore, then directs them to the showroom locator. A simple three-step explanation moves from choosing a showroom to buying there on October 15.' },
      { eyebrow: 'The social system', title: 'Six days to today.', body: 'Planned social pieces use numbered billiard balls from six days out through “Tomorrow” and “Today.” The count is to the event date; the offer itself lasts one day in store.' },
    ],
  },
  '/work/messes-happen': {
    value: "A household accident gives shoppers a reason to consider protection when buying a pool table. The finished spot was prepared for Billiard Factory’s October 2026 TV plan; airing is not documented here.",
    headline: 'A TV spot made with AI.',
    lead: 'A Billiard Factory spot for Allstate Protection Plans. One household accident makes the case.',
    storyTitle: 'Protection at the moment of purchase.',
    story: 'The spot also anchors the warranty page, which I redesigned around it.',
    focus: [
      { label: 'Role', text: 'Produced, cut and added music.' },
      { label: 'Status', text: 'Prepared for the October 2026 TV plan.' },
      { label: 'Format', text: 'Finished TV spot with music.' },
      { label: 'Airing', text: 'Whether it aired is not documented.' },
      { label: 'Warranty page', text: 'Site capture, December 2026. I designed the page on the storefront built by the Billiard Factory web team.' },
    ],
    details: [
      { eyebrow: 'Credit', title: 'Two brands, one message.', body: 'Billiard Factory is the retailer and Allstate Protection Plans is the protection-plan brand in the spot. The case credits both rather than treating the service as a Billiard Factory invention.' },
    ],
    pageCapture: {
      title: 'The page it lives on.',
      caption: 'Page design: Joshua Semolik. Storefront: the Billiard Factory web team.',
      images: [
        { src: 'warranty-page-desktop.png', alt: 'The Billiard Factory warranty page at desktop width: a navy hero with the Allstate Protection Plans lockup and “Messes happen. You’re covered.” over a child’s hand tipping red juice onto a pool-table rail, three cards for stains, ink and juice, then the Messes Happen film beside “One plan, every piece in your game room.”' },
        { src: 'warranty-page-mobile.png', alt: 'The same warranty page at phone width: the hero and its two buttons, the stains, ink and juice cards stacked, and the Messes Happen film at full width at the end of the navy band.' },
      ],
    },
  },
  '/work/season-opener': {
    value: "The home-gathering premise ties the campaign to the weeks before football returns. A defined brief and calendar window give the team a common direction for production rather than a collection of unrelated seasonal posts.",
    links: [{ label: 'See the campaign in Engine Room', href: '/work/engine-room' }],
    headline: 'The season starts at home.',
    lead: 'Billiard Factory’s August campaign for the return of football.',
    storyTitle: 'A clear brief before kickoff.',
    story: 'I built the brief around the game room as the place people gather to watch. The Billiard Factory team delivered it through Engine Room.',
    focus: [
      { label: 'Campaign window', text: 'August 5–15, 2026.' },
      { label: 'Role', text: 'Brief and creative direction.' },
      { label: 'Delivery', text: 'Shipped through Engine Room.' },
    ],
    details: [
      { eyebrow: 'The brief', title: 'Start with the season.', body: 'The line “The season starts at home” locates the campaign in the weeks before football returns, using the game room as the place to gather. I set that creative premise in the brief and direction.' },
      { eyebrow: 'The delivery', title: 'From direction into the calendar.', body: 'Engine Room carried the campaign through its August 5–15 window. My contribution was the brief and creative direction; the team used the system to coordinate delivery.' },
    ],
  },
  '/work/labor-day-sale': {
    value: "Visible savings tiers and automatic checkout pricing make the offer easier to understand. The lead form creates a separate path for shoppers who want help, with inquiries available to the connected sales team in GoHighLevel.",
    headline: 'Show the savings. Send leads to sales.',
    lead: 'A sitewide Labor Day sale with a savings ladder shoppers can read at a glance.',
    storyTitle: 'Three ways to buy.',
    story: 'Up to $1,000 off, applied at checkout. Shoppers can buy online, visit a showroom or leave their details for sales.',
    focus: [
      { label: 'Credit', text: 'The Billiard Factory team built the page and wrote its search copy.' },
      { label: 'Live', text: 'August 17, 2026.' },
      { label: 'Offer', text: 'Up to $1,000 off sitewide.' },
      { label: 'Template', text: 'I supplied the page template.' },
    ],
    details: [
      { eyebrow: 'The offer', title: 'A ladder people can read.', body: 'Five visible savings tiers rise to $1,000, and the page says the discount applies automatically at checkout. The offer is framed alongside direct links to shop pool tables, avoiding a coupon-code step.' },
      { eyebrow: 'The lead', title: 'An additional reason to raise a hand.', body: 'A $150 ball-set offer leads to the same GoHighLevel capture used on the Sitewide Sale and Home Field pages. It sits high on the page after the savings ladder, with the rest of the page providing reassurance about showrooms, financing and room fit. The connected sales team can follow up in the CRM.' },
      { eyebrow: 'The team', title: 'Direction, build and search copy.', body: 'I supplied the campaign direction and page template. The Billiard Factory team built the landing page and wrote the search copy, including the sections that help shoppers choose how to buy.' },
    ],
    links: [{ label: 'See the Labor Day page ↗', href: 'https://billiardfactory.com/labor-day-sale' }],
  },
  '/work/we-were-here': {
    value: 'A launch film gives a new company one story to tell everywhere: the same film, cut for every channel.',
    headline: 'One launch film, cut for every channel.',
    lead: 'I directed the brand launch film for NorCal Cannabis Company, then cut it for social, TV, out-of-home and presentations.',
    storyTitle: 'We were here, growing.',
    story: 'The film moves from the first seedlings to the grow facility and the team behind it, then lands on the company’s line: strong roots, bright future.',
    youtube: { id: 'iQBpjgxBET4', title: 'We Were Here, NorCal Cannabis Company', poster: 'we-were-here-farm.jpg', posterAlt: 'A long-haired grower in a cap walking past a red barn, with a crew loading a van behind him' },
    focus: [
      { label: 'Role', text: 'Director. I led preproduction and edited the film with the agency.' },
      { label: 'Cuts', text: 'Social cuts, a TV cut, out-of-home marketing and presentation versions, all from the same film.' },
      { label: 'Client', text: 'NorCal Cannabis Company.' },
      { label: 'Released', text: 'August 2019, on NorCal Cannabis Company’s own channel. Made with a camera, before AI.' },
    ],
    links: [
      { label: 'Watch it on NorCal’s Vimeo ↗', href: 'https://vimeo.com/353405354' },
      { label: 'Visit NorCal Cannabis Company ↗', href: 'https://norcalcann.com/' },
    ],
  },
  '/work/product-films': {
    value: "The films sit inside the product journey where they can explain options and show use, then hand shoppers to a consultation or showroom visit. Their placement gives the motion a job beyond filling a video gallery.",
    headline: 'Product films, placed where people shop.',
    lead: 'Product films for Billiard Factory, each placed beside the choices it explains.',
    storyTitle: 'Each film has a job.',
    story: 'On Custom Built, watch the film, explore the table options, then ask about a custom build.',
    focus: [
      { label: 'Films', text: 'Custom Built, New Arrivals and Shuffleboard, each with its own film and shopping context.' },
      { label: 'Client', text: 'Billiard Factory.' },
      { label: 'Placement', text: 'Billiard Factory website and campaign pages.' },
    ],
    details: [
      { eyebrow: 'Custom Built', title: 'Put the film next to the configuration choices.', body: 'The Custom Built page places its film between “Spec it” and “Deliver it.” The motion supports a page about selecting the table’s size, timber, stain, cloth, leather and base, then moving toward a design consultation through its separate GoHighLevel Ask an Expert form.' },
      { eyebrow: 'New Arrivals', title: 'A film inside the product edit.', body: 'The New Arrivals page places a film after the table and game-accessory assortment, before the invitation to visit a showroom. The film is part of the page’s editorial rhythm rather than a separate video archive.' },
    ],
    links: [
      { label: 'See Custom Built ↗', href: 'https://billiardfactory.com/custom' },
      { label: 'See New Arrivals ↗', href: 'https://billiardfactory.com/new-arrivals' },
    ],
  },
};
