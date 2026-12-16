# Product

## Register

brand

## Users

Two readers, one site. First, the people who need the work: businesses, brands and artists who need a site built or rebuilt, a concept, films and photos, a campaign, a system their team can run, or results they can read. They should see what they need and click straight to the proof. Second, hiring teams (ECDs, CMOs, agency and brand leaders, recruiters) considering Joshua Semolik for a full-time leadership role; they read the same pages as proof of what he does, how far his work runs and what he personally made. Contact keeps one line that separates a project conversation from a leadership role; one inbox. "Austin, Texas" appears on Contact and the Résumé only, plus the existing structured data. The site is in English; Websites sells sites in English, Spanish or both.

## Product Purpose

The site sells Joshua's help and proves it (December 9, 2026: "WE ARE SELLING"). Every stop opens on the visitor's problem, then how he helps, then the proof. Who he is on the site: **Joshua Semolik, Director of Integrated Marketing | Creative Direction & Applied AI**. The claim it proves: he takes a project from the first concept to Data Studio and works in everything in between. AI runs through all of it.

The site is one chain of six stops, and the chain is the navigation:

| # | Stop | Route |
|---|---|---|
| 01 | Concept | `/concept` |
| 02 | Studio | `/studio` |
| 03 | Websites | `/websites` with Rebuild, Launch, Musicians and Your team (`/experience` redirects here) |
| 04 | Campaign | `/campaign` |
| 05 | Systems | `/systems` |
| 06 | Results | `/data-studio` (Data Studio is its case) |

One menu, the same on every page: the six stops in order with their numbers, then About and Contact (Contact boxed). The current page is a filled chip; a case marks its stop with an orange bar; below 1000px the same list opens from Menu. A case page shows its breadcrumb under the menu; menu pages show none. Work, Résumé and LinkedIn live in the footer. All six stop pages open the same way on paper: number and name on the left; the problem, How I help (How we help on Studio) and the AI line on the right; then the page. Every project has exactly one home stop and one page; `src/data/projects.json` is the single source of truth.

Home has four sections, in order: the masthead (orange field; `Joshua Semolik` as the h1 at wordmark scale; title line and lede in the left third, the silent film loop in a framed panel across the other two thirds, no caption; no buttons, the nav carries Work and Résumé), the chain (six stop cards, each with its number, name, the visitor's problem, the lead case's art linked to that case, and a five-item "How I help" list where every item links to its proof and names AI wherever that case used it; the lists live in `projects.json` as `help`; then the Holiday Gift Guide through-line and the logo scroller), how I lead ("Clear strategy. Built with AI."), and the close (Blue Note Los Angeles photograph, "What's next?", "Let's talk about your team."). The first six months at Billiard Factory & C.L. Bailey have their own page, `/first-six-months`. Target height 4,600px or less at 1440 × 900.

## The Studio

Stops 02 (Studio) and 03 (Websites) sell a service outright. Every other stop opens on the visitor's problem and sells through its proof.

- **Audience** includes brand, marketing and creative leaders commissioning a production or a season of campaigns. Speak as "we" on these pages. Use individual names and team credits for completed work.
- **Scope** starts with what clients can commission. The Studio links to commercials, product imagery and ongoing production. Each service page offers three production priorities and explains what the client gets.
- **Order** starts with the offer, then the production process and deliverables, then tools and skills. Follow with the reel or examples, individual credits, questions and a project invitation. Keep the campaign brief primary and the pilot optional.
- **Look** uses paper for the stop page and ink for its three services. Use the 14 supplied visual references across the cards, service headers and art direction examples. Each still belongs to exactly one placement, including across the card and its destination. Keep client imagery and film frames in the proof section. Keep Archivo, campaign plates, full-bleed film in the work section, billing blocks and orange close. Preserve the distinction between camera work, AI, production tests and released work.
- **Data** lives in `src/data/studioServices.ts`, `src/data/faq.json` and the production pages. Keep the existing film index, on-request sound, reduced-motion posters and counts tied to `docs/studio-numbers.md`.

## Websites

Stop 03 is where anyone who needs a site starts, and every visitor needs one.

- **Audience:** organizations rebuilding an existing site, companies commissioning a new website, musicians and artists, and teams that want to run their own site. Across Websites, lead with the goals a buyer can achieve and the scope of a complete build. Organize early choices around capabilities and ambitions, from creative direction through private portals and business systems. Keep industry examples brief, clearly illustrative and later on the page. Hiring teams read it as proof.
- **Voice:** "I", like the rest of the site. "WordPress" appears only in the visitor's own words, never as a client claim.
- **Pages:** On `/websites`, each “Where are you starting from?” card is one link to its audience page. Rebuild opens `/websites/rebuild`, Launch opens `/websites/launch`, Music opens `/websites/musicians` and Your team opens `/websites/your-team`. Each page carries the relevant project links, a worked example, questions and an email invitation. The main stop continues through Under the hood, AI, bilingual work and the project cards.
- **Sells:** current sites built with AI, in English, Spanish or both. No start-small offer, no price on the page, no separate page for teaching AI. AI search is offered, never promised as rankings.
- **Close:** "Tell me what you're working on."
- **Order:** Each page opens with the full offer and three interactive choices. Follow with process and deliverables, tools and skills, a clearly marked illustration, then credited work. Save specific industries and individual scenarios for the illustration or later. On `/websites`, put the project photos on the four starting cards and in the three build choices. Each card links to its service page. Visitors can enlarge the screen in each build choice. Start the proof section with the credited storefront rebuild. Keep two real, expandable website captures linked to the work in the proof section of each page. These are in `src/components/WebsiteScreens.tsx`.
- **Data:** The starting cards, technical services and AI guidance live in `src/data/websites.ts`. The interactive choices live in `src/pages/WebsiteSamples.tsx` and `src/pages/WebsiteBuilds.tsx`. The later illustrations live in `src/pages/WebsiteExamples.tsx`, `src/pages/WebsiteBuilds.tsx` and the bilingual section of `src/pages/Websites.tsx`.

## Cards

Every project card is a small poster: artwork, stop number and name, title, one line, client and year, the AI line and a six-dot chain marker (filled for each stop reached, larger at the home stop). Lead projects get the large card; records get the compact card.

- Artwork is `image` (a full-bleed crop of the work itself) or `poster` (the name on a solid colour plate with at most one inset crop). No browser chrome and no device mockups, except Joshua's supplied laptop photographs for Coca-Cola FEMSA and TekniPlex.
- One image belongs to one project; no image appears twice on one page. `scripts/verify-cards.mjs` enforces this.
- A card looks the same wherever it appears, and appears only on its stop page, `/work`, `/websites/musicians` (the three lead music cases) and "next case" links. On Home a stop shows only its lead case's art, linked to that case.
- Plates: orange `#C96E48`, ember `#954126`, burgundy `#6B1E2F`, ochre `#D8B47F`, sage `#8B9E82`, teal `#2A5C5F`, ink `#1F1F1B`. Cream text on burgundy, teal, ink and ember; ink text on ochre, sage and orange. Never two cards with the same plate side by side.
- Billiards accuracy: any pool table shown has one cue ball, a correct ball count, a real cue and bridge, and real pockets. Same standard for every game.
- Never place a label, badge, plate or dot marker over a face. No image generation.

## Brand Personality

Authored, cinematic, exacting. Confident without inflation; warm and direct. The site speaks as "I". AI is prominent in the words and the receipts, not in the look: it carries established creative judgment further and never replaces colleagues. Precise credits and honest status labels are part of the voice. Say "almost three decades", never "30 years". Do not use "let"/"lets" as a verb, "small" or "dead". Keep em dashes rare.

## Anti-references

- Generic AI-made pages: gradient text, glass panels, decorative dashboard mockups, tool-logo walls, hero-metric blocks.
- Repetitive gray blocks, endless identical cards, long undifferentiated galleries, walls of process text.
- Invented metrics, ROI, revenue, budgets, headcount or direct-report counts. Retail franchises are a prospective audience for website services. Keep franchise claims out of project credits and employment history.
- Scroll hijacking, WebGL, chatbots, long loading sequences, pinned sections, custom cursors.
- Libre Caslon Text italic and IBM Plex Mono.

## Design Principles

1. Show the work before the biography. Real artifacts carry the argument; copy frames them.
2. Name the contribution. Every case says what Joshua led, personally made, built with AI or directed others to implement, with collaborators credited near the opening.
3. The chain is the signature. Every project shows where it sits and every stop it reached.
4. Honest status over polish. Live, prototype, prepared, illustrative and supplied media are labeled plainly; sample data never reads as a result.
5. Keep the brand. Archivo with the condensed display treatment, the orange / paper / ink palette and the offset print plates.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast ≥ 4.5:1, visible keyboard focus on every surface including orange and dark sections, 44px targets on the chain rail and touch controls, full keyboard access to the stop row, film pause control and every card. Every animation has a prefers-reduced-motion alternative that preserves all information; the home film loop shows its poster only. No sound autoplay. Real, selectable text.
