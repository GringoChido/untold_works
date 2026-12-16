# Search readiness and release checks

Review dated December 16, 2026. Use the route inventory for current counts. Keep private Search Console and Bing reports outside this public repository.

## What a crawler can read

- The [main sitemap](https://untold.works/sitemap.xml) covers all 50 canonical pages. Its 44 image entries point to images in the page content. The other six pages retain a share card without listing it as an on-page image. Every page can be reached in at most two links from Home.
- The [video sitemap](https://untold.works/video-sitemap.xml) lists seven films on six pages. The film records, thumbnails, content locations, dates and page relationships come from `src/data/films.json`. A successful fetch does not establish whether a film qualifies as the main content of a watch page. See [Google’s video guidelines](https://developers.google.com/search/docs/appearance/video).
- [robots.txt](https://untold.works/robots.txt) allows public crawling and advertises both maps. There are no crawler-specific content variations. Check that hosting controls also allow public search crawlers, including [OAI-SearchBot](https://developers.openai.com/api/docs/bots/).
- The [text index](https://untold.works/llms.txt) links to every canonical route. It includes the six services, project credits and questions. Page content is authoritative. Follow [Google’s guidance on generative search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and keep answers grounded in visible text and actual work.
- The initial HTML contains all three choices on each of five Websites pages and three Studio detail pages. Visitors select the same answers with buttons. Only the selected website artwork is loaded. The 66 question and answer pairs on 13 pages come from the same source as their structured data.
- WebPage nodes reference their breadcrumb, FAQ and video nodes where applicable. The service channel points to Contact and describes support in English and Spanish. The published pages are in English. The Work collection identifies its 31 projects in their displayed order.
- Archivo v25 is served locally with the [original license](../public/fonts/archivo/OFL.txt). The Latin subset is preloaded, and extended characters load as needed. Keep the versioned filenames and preload in sync.

## Film publication times

Use the timestamp of the earliest retained production release that serves the actual MP4 on this site. The December audit checked each file against Netlify’s published deployment history and verified the MP4 byte signature. Publication times in this revision use UTC, to the second. The video sitemap and VideoObject data share one source. This replaces the repository dates used in the December 9 audit. Keep these times stable on subsequent releases.

A project or service page can be indexed in ordinary search even when Google classifies its video as supporting content. The [video structured data documentation](https://developers.google.com/search/docs/appearance/structured-data/video) explains timestamp formatting. Dedicated viewing pages are a separate editorial decision.

## Publish and check

1. Start from a clean checkout on the production branch. Follow the build and deployment instructions in the [README](../README.md). Run `npm run build:publish` for the local publish folder, or `npm run build && npm run verify` for an ordinary clean build. This regenerates the two XML files, text index, redirects and share cards. Commit generated tracked files with the source.
2. Resolve any failures in the source. The build verifies unique titles and descriptions, canonical links, indexability, social metadata, structured data, images, internal destinations and fragments, sitemap membership and crawl depth. Check Home, Work and interactive choices in a desktop and a mobile viewport.
3. After the production release is available, run `npm run verify:live` from the deployed revision. It makes read-only requests to untold.works and compares the public discovery files with that revision. It checks the HTTP status, canonical URL, crawler directives and page graph on every page, legacy and URL-format redirects, share cards, local fonts, partial video responses and a missing URL. An unexpected redirect or HTML fallback should fail this check.
4. Once the live checks pass, use `npm run search:notify` for this release. The command verifies the public ownership file and submits canonical URLs to [IndexNow](https://www.indexnow.org/documentation). Record the HTTP response. Avoid repeated notifications of unchanged URLs.
5. Check both maps under [Google Search Console](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Funtold.works%2F) and [Bing Webmaster Tools](https://www.bing.com/webmasters/sitemaps?siteUrl=https://untold.works/). Refresh a stale map after a significant release. Keep the read date, discovered count and indexed count separate. A sitemap submission is a discovery signal. [Google’s sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) explains the distinction.

## Changes to pages and assets

- Maintain `scripts/routes.mjs`, project data and `src/data/seo.json` together. Set a route-specific title and description, real image dimensions and accurate alternative text. Use `image.socialOnly` for a share graphic that is absent from the page. For tall sources, `image.cropY` runs from 0 at the top to 1 at the bottom of the available vertical crop range. Inspect the 1200 × 630 result in the build’s og folder.
- Use `src/data/faq.json` for visible questions and answers. Keep project, client and contributor roles distinct. Include supporting project links. Avoid unsupported metrics and hidden material written only for bots.
- Add relevant permanent replacements in `scripts/legacy-redirects.txt`. Use the closest page or a stable section ID. Retain a real 404 for a removed page with no useful equivalent. Inspect historical links in both consoles. Check slash variants, renamed projects and deep links after each route change.
- Keep dates out of the page sitemap until accurate editorial dates are available. Builds must never reset every page’s modification date.
- Review the submitted page set again after the next crawl. Inspect the three new Studio detail URLs individually for the chosen canonical and last crawl. Compare page impressions, clicks, queries, AI citations where reported, and qualified enquiries over equivalent 28-day windows. Investigate indexing exclusions separately from demand or ranking changes.
