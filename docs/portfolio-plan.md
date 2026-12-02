## December 1, 2026: superseded by the chain rebuild

This plan is superseded. The site is now organized as one six-stop chain (Concept, Story, Experience, Campaign, Systems, Data Studio) for one audience, hiring teams. The build spec is `CLAUDE-CODE-PROMPT-PORTFOLIO-2026.md` in the repo root (kept out of git by `.gitignore`), and the rebuild lives on branch `rebuild/chain-2026`. The claim ledger below still applies, with the Billiard Factory start date corrected to June 2026 (Joshua, November 30, 2026).

# Untold.works portfolio transformation plan

November 22, 2026. Branch `claude/portfolio-leadership`, cut from `claude/review-refinements` at `55d795d` (clean). Brief: `outputs/Claude-Code-Portfolio-Transformation-Prompt.txt`. Local review only; nothing is published or pushed.

The site changes audience: from prospective clients to hiring leaders (ECDs, CMOs, agency leaders, recruiters). Positioning: **Director of Integrated Marketing | Creative Direction & Applied AI**. Untold.works stays as the name of the practice and the frame of the portfolio.

## 1. Page and asset inventory (summary)

Full reports from the read-only inventory are kept outside the repo. Key points:

- **58 routes** (`scripts/routes.mjs`): home, 4 discipline collections, 42 project routes from `projects.json`, 11 fixed pages. Live sitemap has 55 URLs, all present locally. Local-only and never published: `/how-we-help`, `/website-design-rebuilds`, `/work/succabone-supper-club`.
- **Consulting-first content:** Home hero CTA, `#pitch`, `#website-rebuild` (2027 promotion), `#hire` (four stages), `#ways` (engagement packages), `/work-together`, `/how-we-help`, Data Studio `#start`, category "Where this work helps", `WhatsNext` closes and "Talk with us about your project" CTAs on case pages, nav "How we help / Work together", studio JSON-LD (`jobTitle: Founder, Creative & AI Studio`).
- **Approved elements kept:** orange masthead with SVG UNTOLD/.works wordmark; 26-logo scroller with pause, drag and reduced-motion behavior; risograph leadership block (Glasper phone, Knicks laptop, pasta tablet; Todd Cooper credit); subway poster (`PracticeNetwork`); C.L. Bailey film with the 30-second storefront poster; photographic close with full-width image; equal frames within card groups.
- **Media:** strongest real photography is music (Blue Note LA by Todd Cooper; London by Rob Jones; Chief Adjuah by Frédérique Ménard-Aubin). Billiard Factory room, lifestyle and campaign images are AI visualizations and are captioned that way. Lalah interface over supplied artist photography. Succabone and Savor are site screenshots or the client's own media. No Data Studio screenshot is public; private audit evidence stays private, so Data Studio is shown with coded, labeled synthetic examples.
- **Films:** 10 approved MP4s (whitelisted in `verify-cards.mjs`). Homepage uses only the C.L. Bailey Factory Event film.

## 2. Revised sitemap

Primary navigation: **Work · Data Studio · About · Résumé · Contact**. `untold.works` wordmark is the home link.

| Route | Role in the hiring journey |
|---|---|
| `/` | Identity, role, selected work, credibility, connected practice, Data Studio, film, leadership, invitation |
| `/work` | Selected cases first, then more range, the full archive, disciplines and creative process |
| `/work/*` (42 + 3 hubs) | Case studies: fast skim (challenge, role, collaborators, scope, status), deeper story, next case + résumé + contact |
| `/data-studio` | The distinctive chapter: areas, system map, evidence trace, five workflows, fourteen views |
| `/about` | Career evolution, leadership evidence, "Imagine it. Then make it." practice, education and recognition |
| `/resume` (new) | Readable résumé, PDF download |
| `/contact` (new) | "Let's talk about your team." Email, LinkedIn, résumé |
| `/art-of-prompting` | Creative process (linked from Work, film and About) |
| `/how-we-help`, `/website-design-rebuilds` | Secondary pages of the independent practice; kept with approved wording, out of the primary journey, reachable from the site map |
| `/site-map` | Everything |

Redirects: `/work-together` → `/contact` (301), `/consulting` → `/contact`; the legacy `/contact` → `/work-together#contact` rule is removed so `/contact` is a real page. All 48 legacy rules otherwise unchanged.

## 3. Homepage sequence

| | Section | Content |
|---|---|---|
| A | Orange masthead | Wordmark; **Joshua Semolik** (h1) and title in the space beside `.works`; "I shape the story. Build the experience. Learn from the response."; foundation line; **View selected work** + **Résumé**; "Exploring full-time leadership roles" |
| B | Selected work | Billiard Factory + C.L. Bailey as the lead (room and campaign); equal-frame group: Lalah Hathaway, Robert Glasper / Blue Note, Succabone Supper Club; compact range index; link to all work |
| C | Credibility strip | Approved 26-logo scroller: all logos, no relationship labels (Joshua, November 26) |
| D | Connected practice | Overprinted sequence of six inked stages: Brand → Story → Experience → Campaign → Response → Learning, each tied to real work. No subway or transit graphics (Joshua, November 22) |
| E | Data Studio | "The story keeps moving after launch." Compact evidence trace (synthetic, labeled) and link to the chapter |
| F | Film | C.L. Bailey Factory Event, storefront poster, user-controlled playback, credits |
| G | Leadership | Risograph block: "I lead the strategy. I stay to build." with proof of briefs, alignment, standards, delivery; career line |
| H | Invitation and close | Photographic close: "What's next?" / "Let's talk about your team." Email, résumé, LinkedIn; compact footer |

## 4. Claim ledger (what the site may say)

| Claim | Status | Source |
|---|---|---|
| Head of Brand & Concept (contract), Billiard Factory, Jun 2026–present | Established | Joshua, November 30, 2026 |
| At Ingenia, ran creator and influencer programs and managed the agencies and content partners behind them (no AI claim: 2020–2023) | Established | Joshua, December 1, 2026 |
| Works with Billiard Factory showroom teams (12 showrooms) and C.L. Bailey dealer territories | Established | Joshua, December 1, 2026 |
| Directed the OMI brand video (2024; master in 16:9, square and vertical in the OMI Rebranding folder; youtube.com/watch?v=k7Mh38JEXDM). No AI claimed | Established | Joshua, December 1, 2026 |
| Shot and edited the Color of Noize film (Derrick Hodge, Angélique Kidjo, Carnegie Hall; youtube.com/watch?v=ba3KhYBhMys). No AI claimed | Established | Joshua, December 1, 2026 |
| Directed NorCal Cannabis Company's brand launch film, We Were Here (released August 12, 2019 on NorCal's Vimeo): led preproduction, edited with the agency, cut it for social, TV, out-of-home and presentations. Made with a camera, no AI | Established | Joshua, December 1, 2026; vimeo.com/353405354 |
| Tests hooks, cuts and offers as part of the process; described only at a high level, never with figures | Established | Joshua, December 1, 2026 |
| No TikTok work to show; the site does not name TikTok as a channel Joshua ran. Pets and nutrition are not claimed | Not claimed | Joshua, December 1, 2026 |
| Directed website rebuild and Shopify transition; team implemented; checkout launch documented Oct 16, 2026; ERP transition continues | Established | Résumé, `caseCopySystems.ts` |
| Leads paid media and SEO/AEO, manages contractor team; directs Vibe CTV campaign and builds its ads | Established | Résumé |
| Designed and built Engine Room with Claude Code; one plan held 131 deliverables (scale, not ROI) | Established | Résumé, Engine Room source notes |
| Designed and directed Content Factory; built by the team | Established | Résumé, handoff |
| 34-station showroom plan; 27 live room stories; physical redesign in progress | Established | Résumé |
| Data Studio: 14 views, working and private, built through Untold.works for Billiard Factory | Established at practice level | Existing approved site copy; audit |
| Data Studio: Joshua directed the system and its workflows as part of the whole BF program | Confirmed direction; individual implementation credit not expanded | Joshua’s November 22 correction: “I directed it ALL”; live application review |
| Tierra: Joshua designed all three cues with AI, through concepts, pitch and factory artwork; all approved, launching February | Confirmed | Joshua’s November 22 correction and supplied latest collection renders |
| Holiday Gift Guide: Joshua directed the family editorial, eight recipient stories, three seasonal editions, creative and channel adaptations | Confirmed direction; produced work shown without claimed sales lift | Joshua’s correction and supplied Holiday project |
| C.L. Bailey Factory Event film made entirely with AI; outdoor/transit scenes are visualizations | Established | Engine Room notes, handoff |
| Lalah Hathaway: designed and built the live Made in Chicago site with AI around artist-supplied photography, video and music; merchandise checkout awaiting launch | Established | Résumé, case copy |
| Robert Glasper: release team on four releases; directed, shot and edited Art Science and R+R=NOW films; five years of Robtober content; Blue Note LA launch and opening content; Content Director, four years of Blue Note's Napa festival / Black Radio Experience | Established | Résumé, `projects.json` |
| Blue Note London and Chief Adjuah | Context only, no production credit | Asset README |
| Succabone: creative direction, website, copy, image direction, launch content, measurement setup; social kit prepared, not evidence of results | Established | `caseCopySuccabone.ts` |
| Savor: website, content and storytelling through IDW Studio; IDW led production | Established | Case copy |
| Coca-Cola FEMSA, TekniPlex: project lead for Ingenia; no AI | Established | `projects.json` |
| Noxguard: rebrand, website, photo/video and process work through Untold.works; visuals are concepts | Established, earlier claims scrubbed | Résumé |
| Ingenia, NorCal, Lowepro/DayMen, Sacramento Kings, NBA Entertainment roles and dates | Established | Résumé |
| Two regional Emmy nominations (not wins), Sacramento Kings, 2006 and 2007 | Established | Résumé |
| MIT Sloan **Executive Education**, AI: Implications for Business Strategy, October 2025 to January 2026 | Established (not a degree) | Résumé; dates confirmed by Joshua November 26 |
| English / Spanish | Established | Résumé |
| Direct reports, budgets, revenue responsibility, ROI, growth results | **Never claimed** | Brief §9 |
| AI involvement in pre-2024 work | **Never claimed** | Handoff |
| Location: “Planning to be in Austin. Open to the next opportunity.” | Confirmed wording; nothing stronger (not “based in Austin”) | Joshua, November 26 |
| Team sizes, number of colleagues trained, Lowepro / DayMen job title, ASU degree type | **Not stated**: no source gives them | Résumé has none |

## 5. Open questions for Joshua

1. Resolved for public copy: Joshua directed Data Studio and the entire BF program. Individual coding credit is not inferred from direction.

Answered November 26:

2. Location: “Planning to be in Austin. Open to the next opportunity.” Shown on the contact page and résumé.
3. MIT Sloan: October 2025 to January 2026.
4. Lowepro / DayMen job title and ASU degree type: “do your best.” No source gives either, so the résumé wording stands until Joshua supplies them.
5. Logos: show all of them in the scroller, without relationship labels.
6. Team context: “do your best.” No source gives numbers, so the copy stays unquantified until Joshua supplies them.
7. Glasper: “all 5”, read as five years of Robtober. The Color of Noize and Code Derivation wording is unchanged (tour content; release content).
8. Knicks screen rights and the storefront film cover: both good; both stay.
9. Client staff may be named on public pages. Names are still needed before any are added.

Still open:

10. Leadership artwork: the committed, approved risograph (cobalt and orange; Glasper portrait, Knicks, pasta) was swapped in the working tree on November 24 for a warm-framed version (Glasper at the piano, Knicks, Coca-Cola bottle) that still has a blue Knicks screen. Choose the original, the current one, or either re-inked in oxblood and orange. Nothing is replaced until you choose.
11. About page: the approved subway poster (`PracticeNetwork`) is still in place. A print-look replacement is drawn as a proposal only.
12. Client work that is itself blue (Noxguard livery, the Black Friday and Cyber Week guide covers) is shown as made. Keep, or choose other frames?
13. Phone number on the contact page: keep it public (answered November 26).
