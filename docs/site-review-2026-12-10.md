# Site review and publishing handoff — December 10, 2026

## Published result and source

Live site: https://untold.works/

Active source: `/Users/joshuasemolik/Desktop/_PROJECTS/untold-works-live`.

Final Netlify deploy: `6b1a4568bc818c9b18668cf3`.
Deploy permalink: https://6b1a4568bc818c9b18668cf3--untoldworks1.netlify.app

The latest Studio source had been in `.claude/worktrees/studio-2026`, while the main folder contained an older version. The latest source and this review's fixes are now consolidated into the main folder. Its `dist/` also contains the published build. Both previous source versions were backed up in `/Users/joshuasemolik/Documents/Codex/untold-backups/20261210-001152`. Retired source files and unapproved leftover media were archived there rather than incorporated into the current build.

At the end of the initial review, no Git commit or push had been made. The subsequent GitHub synchronization reconciles the reviewed root snapshot with the existing `main` and Studio branch histories, preserving the current files as the production source. Netlify remains connected to `GringoChido/untold_works` on `main` and now runs the acceptance checks as well as build/SEO checks before publishing. Public résumé and pitch PDFs are explicitly versioned. Treat the nested Studio worktree as historical, not a second publishing source.

## Changes made

- Preserved the current masthead, typography, palette, six visual cards and project artwork. Reduced the cards from five links each to three: 30 choices became 18.
- Added compact hero routes to Contact and Leadership roles / Résumé. Both client and hiring inquiries still converge on one contact destination.
- Clarified the hero film caption so AI-made films and camera work are not conflated.
- Added a current two-page downloadable résumé, reviewed its printed layout, removed print text shadows and changed the résumé close to a relevant contact invitation.
- Added a short hiring invitation on Contact without creating a separate inquiry system.
- Moved Data Studio's real shipped-change example immediately after its introduction, ahead of illustrative dashboards. Kept labels distinguishing actual work from illustrative data.
- Replaced the promise “Found by AI search” with “Built for search and AI discovery”; clarified the associated answer without guaranteeing indexing or recommendations.
- Clarified that a Studio pilot's brief, scope and fee are agreed before work starts.
- Restored `/privacy`, with a footer link, metadata, social image and sitemap entry. Its statements reflect the site's email contact, event logging, hosting and external media/font use.
- Added an explicit post-deployment IndexNow notification command and public ownership-key file. It does not run during builds or preview deployments.
- Fixed local prerendering to use installed Chrome when available, while retaining the hosted build's managed-browser path.
- Fixed secondary Netlify-host redirects for clean page URLs. Explicit forced host redirects now precede the fallback and path rules.
- Updated acceptance checks to enforce the approved three-link cards, hiring route, PDF download and Data Studio sequence.

## Technical and layout checks

The fresh production build passed TypeScript, Vite, prerendering and the repository's SEO and acceptance checks.

- 47 public routes built and returned HTTP 200 on the live domain.
- Unknown routes returned 404.
- Metadata, canonical URLs, structured data, sitemap coverage, internal links and fragments passed validation.
- 685 local asset references resolved; no orphan public pages; every page was within two links of the homepage.
- Service markup was checked on 10 pages, visible FAQ alignment on seven pages, and seven video records in the video sitemap.
- All 46 pre-existing routes were checked at a 390-pixel mobile width; Privacy was checked separately after being added. No horizontal overflow, missing main headings or broken loaded images were found. This is not a claim that every lazy-loaded image or interaction was exhaustively exercised.
- All 47 published routes were checked at desktop width; 10 core routes also received tablet-width checks.
- Key desktop/mobile layouts were visually reviewed, including the homepage cards, Data Studio and Privacy. Mobile menu opening, closing and Contact navigation worked.
- The downloadable résumé's two pages were rendered and visually inspected.
- robots.txt, both XML sitemaps, the résumé PDF and IndexNow key file returned successfully.
- Secondary-host redirects were verified on Studio, Websites, Privacy, About and PaperBoy after the final deploy.

No blocking issue was found in these checks. This does not establish that the site has no possible bugs or a perfect performance score.

## Google Search Console

The existing `https://untold.works/` property already showed verified ownership. A duplicate property or new verification was unnecessary.

- Main sitemap: submitted/refreshed; **Success, 47 discovered pages**.
- Video sitemap: submitted/refreshed; **Success, six pages and seven videos**.
- Homepage URL Inspection: **URL is on Google; page is indexed**.
- An additional homepage “Request indexing” action was started after publishing. Its live eligibility test was still pending at the last readable state; browser access then became unavailable. Do not report this extra request as completed.

The historical coverage report includes older URLs and is not a score for the current 47-page site. Its 404 examples included retired blog URLs and the missing Privacy route. Privacy is restored. Retired posts should only be restored or redirected where there is original useful content or a genuinely equivalent destination; do not redirect all missing URLs to the homepage.

Core Web Vitals did not have sufficient field data. No measured field-performance improvement is claimed.

## Bing and IndexNow

The site was already registered in the existing Bing Webmaster Tools account, so a duplicate Google import was unnecessary.

- The main sitemap refresh reached **Success with 46 pages** before Privacy was added. A subsequent refresh for the final 47-page version was accepted and was still processing at the last readable state.
- The video sitemap was added and reached **Success with six pages**.
- IndexNow accepted the notification containing all 47 canonical URLs with HTTP 202, pending key validation. Acceptance is not confirmation that all URLs are indexed.

Bing flagged insufficient high-quality inbound links. That is a concrete visibility opportunity beyond the site's technical setup.

## Story assessment and remaining priorities

The story is clearer: identify the problem, choose a capability, see relevant work, then contact Joshua. The six stops communicate breadth without adding another homepage layer. The hiring route is now discoverable without competing with the client journey. The real Data Studio example explains how evidence changes the work before visitors encounter a dashboard.

Next priorities:

1. Earn relevant links and mentions from collaborator sites, professional profiles and editorial coverage. No outreach was sent as part of this task.
2. Publish a small amount of useful original insight about creative decisions, AI production and connected marketing systems. Build on existing capability pages rather than adding more homepage choices or repetitive SEO pages.
3. Evaluate actual search queries, impressions and inquiries as the new pages are recrawled. Sitemap submission alone cannot establish performance.
4. Confirm the official Lowepro/DayMen title before filling the remaining résumé title gap. It was not invented during this pass.
5. Keep production work committed on `main`; reconcile any historical branch with the current source before merging it.

The technical foundations support discovery, but neither rankings nor AI citations can be guaranteed. Google documents that AI search eligibility uses established search fundamentals; there is no special schema that guarantees inclusion. Existing `llms.txt` is supplemental, not proof of indexing.

References: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide and https://www.indexnow.org/documentation

## Future publishing

Work from the active root folder. `npm run build:publish` builds outside the synced source folder and runs acceptance checks. Deploy that fresh, verified output to the existing Netlify project. After a successful production deployment, run `npm run search:notify` to notify IndexNow. Never deploy an old `dist/` or the unreconciled historical worktree.
