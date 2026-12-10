# untold.works SEO and AEO audit, December 9, 2026

Scope: all 46 public pages of the Studio 2026 build (live as deploy `6b1a384e`), checked from the built HTML, the live headers and a web index search. No paid tools.

## Readiness, before and after this pass

| Area (25 each) | Before | After | What decides it |
|---|---|---|---|
| Content and citability | 13 | 19 | Answer-first questions on 7 service pages; problem-first descriptions |
| Trust signals (E-E-A-T) | 18 | 19 | Real author, credits on every case, About history; no outside reviews yet |
| Technical | 19 | 24 | Prerendered HTML, canonicals, sitemaps, open robots.txt, llms.txt, full schema |
| Off-site authority | 5 | 5 | Not in the index checked; "Untold Studios" owns the name; one profile link |
| **Total** | **55** | **67** | The ceiling now is off-site work, which only Joshua can do |

The scores are a judgment against the AEO checklist, not a measured ranking.

## What was already sound

- Every page ships as static HTML with one H1, a reviewed title and description, a canonical URL, Open Graph and X cards, and breadcrumbs.
- `robots.txt` allows every crawler, AI bots included, and lists both sitemaps. Unknown URLs return a real 404. All 8 retired URLs return 301.
- Person, Organization and WebSite data appear on every page. Case pages carry CreativeWork data, and films carry VideoObject data.
- All images have alt text. Every page is within 2 clicks of home, and none is orphaned.

## What this pass changed

1. **Questions people ask, on 7 pages.** Websites (6), Campaign, Systems, Results and Musicians (4 each) gained an answer-first questions band on its own chapter color. Concept (6) and Studio (2) already had questions on the page. Every answer reuses a fact the site already states. One file, `src/data/faq.json`, feeds three things, so they cannot drift:
   - the questions shown on the page
   - the FAQPage data
   - the questions section of `llms.txt`
2. **Service data.** The six stop pages and four sub-pages (three Studio, one Musicians) each name their service: name, type, description, provider and English and Spanish. The Organization lists the six services, each linked to its page.
3. **Clearer identity.** Untold.works gains a logo, an alternate name ("Untold works"), Austin, English and Spanish, and a description taken from the About page. Joshua gains MIT Sloan Executive Education and the areas of work the site proves (AI image and video, websites, bilingual marketing, SEO and AEO).
4. **Video upload dates.** All 7 films now carry `uploadDate`, which Google needs before a video can show in video results. They also carry a publication date in the video sitemap. Each date is the day the film file first entered the repository.
5. **Titles and descriptions.** 15 fields on 12 pages, all problem-first:
   - The /work description still said "Thirty-four projects" and named the old stops "story" and "experience". It now names the six current stops.
   - Titles strengthened: Concept, Studio, Campaign, Results, the Billiard Factory overview, Robert Glasper & Blue Note, Succabone.
6. **llms.txt.** It now describes Untold.works as a studio that helps brands get from the idea to the sale, rather than as a portfolio. It also:
   - lists the three Studio pages and the Musicians page
   - adds every question and answer
   - updates the Home and Contact lines to match the current site
7. **Checks.** `npm run verify:seo` now fails the build if:
   - a service page loses its Service data
   - FAQPage data differs from the shown questions
   - a film lacks its upload date
   - the Organization drops its logo or services

## Still open on the technical side

- On `untoldworks1.netlify.app`, the 8 pages added in December (/studio and its three sub-pages, /websites, /websites/musicians, /work/artist-sites, /work/black-radio-experience) serve 200 instead of redirecting to untold.works. Every older page redirects. Netlify's own server answers 200 for these paths even though the host redirect is the first rule, and the generated `.html` alias wins over it for `/studio.html`. Their canonical tags point to untold.works, so Google should file them under the right address. A Netlify support ticket is the clean fix.
- The sitemap has no `lastmod` by design, until real per-page edit dates exist. Committed history would supply them.

## Off-site actions only Joshua can take, in order of impact

1. **Google Search Console.** Verify untold.works, submit `sitemap.xml` and `video-sitemap.xml`, and request indexing for the six stop pages. The index searched on December 9 returned no untold.works pages.
2. **Bing Webmaster Tools.** Import the site from Search Console. Bing's index feeds ChatGPT search and Copilot. After that, IndexNow can tell Bing about each change the day it ships.
3. **Own the name.** "Untold" searches return Untold Studios (London and LA, BAFTA and Emmy nominated). Always write "Untold.works" with the dot, next to "Joshua Semolik", in every bio and profile.
4. **Profiles that link home.** Point the LinkedIn profile's website field at https://untold.works. A LinkedIn Company Page for Untold.works would become a second `sameAs` link in the schema.
5. **Client credit links.** A "Site by Untold.works" link from the sites he built is the strongest signal available. Candidates include lalahhathaway.com, succabonesupperclub.com and elenapinderhughes.com, each only with the client's OK.
6. **Agency directories AI engines read.** For example Clutch, DesignRush and Sortlist, with the same name, description and link everywhere.
