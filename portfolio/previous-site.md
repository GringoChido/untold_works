> Historical reference only. The previous publishing instructions no longer apply.

# Untold.works

The studio and leadership portfolio of Joshua Semolik, Director of Integrated Marketing | Creative Direction & Applied AI. Vite, React 19, TypeScript, Tailwind 3, react-router, prerendered with Puppeteer, deployed on Netlify.

## The chain

The site is one chain of six stops, and the chain is the navigation:

`01 Concept` (`/concept`) · `02 Studio` (`/studio`) · `03 Websites` (`/websites`) · `04 Campaign` (`/campaign`) · `05 Systems` (`/systems`) · `06 Results` (`/data-studio`)

- One primary menu contains the six stops, About and Contact. Do not restore the retired chain rail.
- Every project has exactly one home stop and one page. Its card appears on that stop page, on `/work`, and for lead projects on the home page and in "next case" links.
- Home has the masthead and film loop, six cards with three links each, the Holiday Gift Guide through-line, collaborators, how I lead, and the close. Client and leadership inquiries share one contact destination.
- `/work` runs the chain top to bottom: each stop, its lead cards, then its records as linked names with one line.
- `/studio` is stop 02 and the photography and film page; `/data-studio` is stop 06. Its real shipped change appears before illustrative screens.

## The data model

`src/data/projects.json` is the single source of truth: an array of six stops (`slug`, `index`, `name`, `line`, `aiLine`, `thread`, `projects`). `thread` is that stop's Holiday Gift Guide caption. Each of the 31 projects has:

- `name`, `projectPage` (its route), `line` (one line on what it is), `client`, `year` (null where no year is documented)
- `tier`: `lead` (large card) or `record` (compact card)
- `stops`: every stop the project reached; the six-dot chain marker fills these, with the home stop's dot larger
- `ai`: the card's AI line, or null. Never invented; work made before 2024 is never given AI involvement
- `card`: `kind` (`image`, a crop of the work, or `poster`, the name on a colour plate with at most one inset), `src`, `alt`, `plate`, optional `position`, `orientation` and `credit`
- `facts`, and for pages rendered by `ProjectDetail`, `visual` and `color`. Glasper also has `chapters` (its six sections)

`src/data/categories.ts` exposes the stops and helpers (`stopBySlug`, `projectEntries`, `entryFor`, `nextLead`). Case copy for `ProjectDetail` pages is keyed by route in `src/data/caseCopy*.ts`.

## Active source and publishing

Work in `/Users/joshuasemolik/Desktop/_PROJECTS/untold-works-live`. The latest Studio work was consolidated here on December 10, 2026. The nested `.claude/worktrees/studio-2026` remains a historical working copy; do not publish from it without first reconciling changes with this root. Both prior source versions were backed up under `/Users/joshuasemolik/Documents/Codex/untold-backups/20261210-001152`.

GitHub's production source is the `main` branch of `GringoChido/untold_works`. Keep this root checkout on `main`, pull before editing, and commit and push finished changes there. Netlify builds that branch and runs both the build/SEO checks and the acceptance checks before publishing. The public résumé and Tierra pitch PDFs are explicitly versioned so clean deployments include them.

For a manual preview or deployment, build outside the synced folder with `npm run build:publish`, which also runs acceptance checks. Deploy only that freshly checked output, and commit the corresponding source to `main` so the next Git deployment cannot restore an older version. After a successful production deployment, run `npm run verify:live` to check the public site. Once it passes, `npm run search:notify` sends canonical URLs through IndexNow; this command is intentionally not part of the build. See the [search readiness and release checks](docs/search-readiness-2026-12-16.md).

## Run

```
npm install
npm run dev          # vite on http://localhost:3000
npm run build        # type-check, write sitemap and llms.txt, build, prerender every route
npm run verify       # check the prerendered build against the chain and the card rules
npm run verify:live  # check live pages, redirects, discovery files and assets after deployment
npm run verify:seo   # validate metadata, schema, links, assets and crawl structure
npm run preview      # serve dist/ on http://localhost:4175
```

## Where things live

- `scripts/routes.mjs` lists every public route, including the projects in `projects.json` and the watch pages in `films.json`. Prerender, sitemap, llms.txt and both verify scripts read it.
- `scripts/verify-cards.mjs` enforces the chain: six stops in order, one primary menu on every page, each project filed once, card art unique across cards, no image twice in one page's `<main>`, no device mockups (except the Coca-Cola FEMSA and TekniPlex laptop photographs), plus the claim checks and the film whitelist.
- `scripts/verify-seo.mjs` runs at the end of every build and rejects missing metadata, invalid references, orphan pages, unsafe slash redirects and stray HTML copies.
- `src/data/films.json` pairs existing placements with one dedicated `/films/` URL per film. `FilmPage.tsx` renders the watch page. Keep the original player, the title link and the case study together. See the [film release checklist](docs/search-readiness-2026-12-16.md#film-publication-times).
- `src/data/seo.json` holds reviewed titles, descriptions and social images for every public route.
- `src/data/images.json` and `public/images/` are generated. `assets/` keeps source images; run `npm run images:projects` to rebuild their WebP sets. Card crops live in `assets/cards/`.
- `public/video/home-loop.mp4` (22.8 s, 14 cuts, silent) is cut with ffmpeg, frame-exact, from eight of Joshua's finished films: the Factory Event, We Were Here (YouTube `iQBpjgxBET4`), PaperBoy (the 1080 final edit only), R+R=NOW (`xxGPdk9Yj_U`; Robert Glasper at the Yamaha keys, frames 350 to 368, the shot Joshua picked; the light leak cut into the film just before it is left out), Succabone's "Didn't cook. We did.", Color of Noize (`ba3KhYBhMys`), Shoot Pool, Not People! (`PQPKLvWnTHc`) and Custom Built. No shot crosses an edit, none repeats a still on the site or a shot of the Studio loops, and none holds a frame. It is 1920×1080 (`home-loop-mobile.mp4`, 1280×720, plays under 768 px) and every shot is scanned for repeated and skipped frames in its source: shots whose source film has uneven cadence (the PaperBoy arcade controls, Shoot Pool's laughing women and cowboy, a Succabone party, the first frames of the Factory Event truck) are left out. December 9: a stricter scan, panel by panel, that also catches uneven motion took out the Succabone hat-scene panel (uneven at every start) and R+R=NOW's keys on stage. The Succabone triptych is now the film's three clean shots (the dance, the toast and the spread under "We did."), which leave the Studio reel so they appear once. The PaperBoy newspaper panel's two products bounce at 6 frames a second in the film itself; that is its design. The desktop file is capped at 2.5 Mbit/s (7.2 MB) so it plays through on slower connections. Its poster is the first frame.
- `scripts/write-static.mjs` generates the sitemap, video sitemap, `llms.txt`, social cards and `public/_redirects` (from `scripts/legacy-redirects.txt`). The domain redirect must stay ahead of path rules.
- `src/pageLoader.tsx` loads the initial route before hydration. Preserve that order when changing startup code.
- `src/site.ts` holds public contact details.
