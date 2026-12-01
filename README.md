# Untold.works

The hiring portfolio of Joshua Semolik, Director of Integrated Marketing | Creative Direction & Applied AI. Vite, React 19, TypeScript, Tailwind 3, react-router, prerendered with Puppeteer, deployed on Netlify.

## The chain

The site is one chain of six stops, and the chain is the navigation:

`01 Concept` (`/concept`) · `02 Story` (`/story`) · `03 Experience` (`/experience`) · `04 Campaign` (`/campaign`) · `05 Systems` (`/systems`) · `06 Data Studio` (`/data-studio`)

- A slim chain rail sits under the header on every page (`src/components/ChainRail.tsx`). It marks the current stop, or a project's home stop.
- Every project has exactly one home stop and one page. Its card appears on that stop page, on `/work`, and for lead projects on the home page and in "next case" links.
- Home has five sections: masthead with the film loop, the chain with the Holiday Gift Guide through-line, the first six months, how I lead, and the close.
- `/work` runs the chain top to bottom: each stop, its lead cards, then its records as linked names with one line.
- `/story` is stop 02 and the photography and film page; `/data-studio` is stop 06.

## The data model

`src/data/projects.json` is the single source of truth: an array of six stops (`slug`, `index`, `name`, `line`, `aiLine`, `thread`, `projects`). `thread` is that stop's Holiday Gift Guide caption. Each of the 40 projects has:

- `name`, `projectPage` (its route), `line` (one line on what it is), `client`, `year` (null where no year is documented)
- `tier`: `lead` (large card) or `record` (compact card)
- `stops`: every stop the project reached; the six-dot chain marker fills these, with the home stop's dot larger
- `ai`: the card's AI line, or null. Never invented; work made before 2024 is never given AI involvement
- `card`: `kind` (`image`, a crop of the work, or `poster`, the name on a colour plate with at most one inset), `src`, `alt`, `plate`, optional `position`, `orientation` and `credit`
- `facts`, and for pages rendered by `ProjectDetail`, `visual` and `color`. Glasper also has `chapters` (its six sections)

`src/data/categories.ts` exposes the stops and helpers (`stopBySlug`, `projectEntries`, `entryFor`, `nextLead`). Case copy for `ProjectDetail` pages is keyed by route in `src/data/caseCopy*.ts`.

## Run

```
npm install
npm run dev          # vite on http://localhost:3000
npm run build        # type-check, write sitemap and llms.txt, build, prerender every route
npm run verify       # check the prerendered build against the chain and the card rules
npm run verify:seo   # validate metadata, schema, links, assets and crawl structure
npm run preview      # serve dist/ on http://localhost:4175
```

## Card review

`/cards-review` shows all 40 cards and the six stop headers on one page, grouped by stop, with each card's art kind, source file, plate and orientation. It is `noindex`, outside the sitemap, `llms.txt` and every navigation, and exempt from the orphan check. Remove it (route, page, `reviewRoutes` in `scripts/routes.mjs`) before production.

## Where things live

- `scripts/routes.mjs` lists every public route (from `projects.json`) and the review route. Prerender, sitemap, llms.txt and both verify scripts read it.
- `scripts/verify-cards.mjs` enforces the chain: six stops in order, the rail on every page, each project filed once, card art unique across cards, no image twice in one page's `<main>`, no device mockups (except the Coca-Cola FEMSA and TekniPlex laptop photographs), plus the claim checks and the film whitelist.
- `scripts/verify-seo.mjs` runs at the end of every build and rejects missing metadata, invalid references, orphan pages, unsafe slash redirects and stray HTML copies.
- `src/data/seo.json` holds reviewed titles, descriptions and social images for every public route.
- `src/data/images.json` and `public/images/` are generated. `assets/` keeps source images; run `npm run images:projects` to rebuild their WebP sets. Card crops live in `assets/cards/`.
- `public/video/home-loop.mp4` and its poster are cut with ffmpeg from five of Joshua's films; the commands are in the commit that added them.
- `scripts/write-static.mjs` generates the sitemap, video sitemap, `llms.txt`, social cards and `public/_redirects` (from `scripts/legacy-redirects.txt`). The domain redirect must stay ahead of path rules.
- `src/pageLoader.tsx` loads the initial route before hydration. Preserve that order when changing startup code.
- `src/site.ts` holds public contact details.
