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

`src/data/projects.json` is the single source of truth: an array of six stops (`slug`, `index`, `name`, `line`, `aiLine`, `thread`, `projects`). `thread` is that stop's Holiday Gift Guide caption. Each of the 35 projects has:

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

## Where things live

- `scripts/routes.mjs` lists every public route (from `projects.json`) and the review route. Prerender, sitemap, llms.txt and both verify scripts read it.
- `scripts/verify-cards.mjs` enforces the chain: six stops in order, the rail on every page, each project filed once, card art unique across cards, no image twice in one page's `<main>`, no device mockups (except the Coca-Cola FEMSA and TekniPlex laptop photographs), plus the claim checks and the film whitelist.
- `scripts/verify-seo.mjs` runs at the end of every build and rejects missing metadata, invalid references, orphan pages, unsafe slash redirects and stray HTML copies.
- `src/data/seo.json` holds reviewed titles, descriptions and social images for every public route.
- `src/data/images.json` and `public/images/` are generated. `assets/` keeps source images; run `npm run images:projects` to rebuild their WebP sets. Card crops live in `assets/cards/`.
- `public/video/home-loop.mp4` (22.8 s, 14 cuts, silent) is cut with ffmpeg, frame-exact, from eight of Joshua's finished films: the Factory Event, We Were Here (YouTube `iQBpjgxBET4`), PaperBoy (the 1080 final edit only), R+R=NOW (`xxGPdk9Yj_U`; Robert Glasper at the Yamaha keys, frames 350 to 368, the shot Joshua picked; the light leak cut into the film just before it is left out), Succabone's "Didn't cook. We did.", Color of Noize (`ba3KhYBhMys`), Shoot Pool, Not People! (`PQPKLvWnTHc`) and Custom Built. No shot crosses an edit, none repeats a still on the site or a shot of the Studio loops, and none holds a frame. It is 1920×1080 (`home-loop-mobile.mp4`, 1280×720, plays under 768 px) and every shot is scanned for repeated and skipped frames in its source: shots whose source film has uneven cadence (the PaperBoy arcade controls, Shoot Pool's laughing women and cowboy, a Succabone party, the first frames of the Factory Event truck) are left out. December 9: a stricter scan, panel by panel, that also catches uneven motion took out the Succabone hat-scene panel (uneven at every start) and R+R=NOW's keys on stage. The Succabone triptych is now the film's three clean shots (the dance, the toast and the spread under "We did."), which leave the Studio reel so they appear once. The PaperBoy newspaper panel's two products bounce at 6 frames a second in the film itself; that is its design. The desktop file is capped at 2.5 Mbit/s (7.2 MB) so it plays through on slower connections. Its poster is the first frame.
- `scripts/write-static.mjs` generates the sitemap, video sitemap, `llms.txt`, social cards and `public/_redirects` (from `scripts/legacy-redirects.txt`). The domain redirect must stay ahead of path rules.
- `src/pageLoader.tsx` loads the initial route before hydration. Preserve that order when changing startup code.
- `src/site.ts` holds public contact details.
