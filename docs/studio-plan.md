# The Studio: analysis and plan

Phase 1 and Phase 2 of `CLAUDE-CODE-PROMPT-STUDIO-2026.md`. Written December 8, 2026 on branch `rebuild/chain-2026` (live commit 79dc712). Read-only: no site page, data file or script was changed, nothing was pushed or deployed, nothing was generated. The only new files are this plan and the contact sheets listed in section 4.

How to read it: part one is what the site and the archive say today. Part two is the plan. Section 9 has a recommendation on every open item. Section 10 is the build order, one short step at a time, each one viewable.

---

## The five things that matter most

1. **The photo and film stop is fronted by someone else's photograph of pre-AI work.** On the home page the Story card is a John Abbott photograph of Robert Glasper. On `/story` the first three cards are Glasper (2022 to 2024, camera era), PaperBoy and We Were Here (2019, camera). The AI story, which is supposed to lead, starts about 1,000 pixels down the page. Nobody learns in one screen that this is a studio making campaign photo and film with AI.
2. **The same films play on several pages.** The Factory Event film plays on three pages, the Holiday TV spot and Custom Built on two. `/story` shows Custom Built twice (as a card and as a player). The home reel's still frame repeats the Velocity film's poster. The duplicate check only compares file names and does not check films across pages, so none of this fails the build today.
3. **Much of the Billiard Factory imagery is Brady's, and the headline numbers probably count it.** The BF repo's own record says the studio packshot library was "Brady's idea" and its lifestyle rooms were "Brady's brief" (`data/studio/system.json`, lines 3 and 283). That library was made with Nano Banana Pro, a model that never appears in your Higgsfield account. Your own account made 1,159 stills and 276 film clips between June 25 and December 8. No file in any repo records 5,597, 23.8 or the $315,245 to $1,173,075 range; the brief is the only source. If 5,597 counts both live sites, it counts the team's output, so the page must credit the team, or the count must be redone for the work you directed.
4. **The best proof is in Higgsfield, not on the site.** 1,435 jobs, every prompt kept, and 1,295 of them record the photo that went in. That gives real before and afters: a white-background catalog shot of an air hockey table becomes a holiday living room; a product correction pass fixes the table's shape against the catalog photo. That one record answers "will it look fake" and "will my product be accurate" better than anything on the site. Only 15 of those stills are on the site today.
5. **Outside Billiard Factory and C.L. Bailey, there are only three AI pieces: PaperBoy and two Succabone reels you cut today.** The Succabone photographs on `/story` are supplied photos, not ours. The reels (the 1970s house party "Didn't cook. We did." and "Save Room for Sweetie Pies") were made in your own Higgsfield account, so they are yours, but they need the owner's OK and the house party reel uses a Peggy Lee recording pulled from YouTube. Keeping BF and CLB to about a quarter of the landing depends on PaperBoy, those two reels and your camera work. That is the decision that shapes the landing most.

---

## Decisions taken to build straight through (December 8, 2026)

You said "GO" and "Build straight through", so each open item below was decided on my own recommendation, using the safe choice wherever a fact or a permission was missing. Anything held is easy to switch on later. Built on branch `studio/2026`, in its own worktree, from `rebuild/chain-2026`.

| Open item | What I did | What turns it on or changes it |
|---|---|---|
| Route and name (9.2, 9.9) | `/studio`, stop 02 renamed Studio; `/story`, `/photography-and-video`, `/art-of-prompting` and `/work/messes-happen` point straight at it. "Data Studio" unchanged; new code is named `PhotoStudio…`. | Nothing. |
| Voice (9.4) | "We" inside the Studio, "I" everywhere else. The only "I" in the Studio is the credit line. | Nothing. |
| Audience (9.3) | `PRODUCT.md` gets a "The Studio" section; the rest of the site stays a hiring site. | Nothing. |
| Headline (7.1) | "Six months of campaign photo and film, made with AI." "No shoot days" is held: nothing on file says it is true for the whole program. | Your yes that no product was photographed for the program. |
| The numbers (9.1) | 5,597, 23.8 minutes and the dollar estimate are not shown: no file backs them. The volume page uses only counts read from your Higgsfield record, written with their method into `docs/studio-numbers.md`. | A dated recount from the two live sites, plus both brands' OK. |
| Credit for BF and CLB work | "Made by the Billiard Factory and C.L. Bailey creative team. Creative direction: Joshua Semolik." ("creative director" is the wording in the BF repo, `firstLayer.js`.) | Your and Brady's preferred wording. |
| Pilot (9.5) | "Send us one product photo. Three finished frames back in a week." No price on the page. The site has no contact form, so the button opens an email with the subject "Studio pilot". | A price, or a form. |
| Client (9.6) | Copy speaks to marketing leads at product brands. | Nothing. |
| Camera (9.7) | One section, one line, no shoots page. Only frames already in the repo or cut from your own camera films are used, because the Drive Selects folder could not be reached. | Six exported selects from Drive. |
| Succabone reels | December 8, at your request: "Didn't cook. We did." plays on `/studio/commercial`, its only page, as a silent loop. The Peggy Lee recording is stripped from the file, and the billing says it is shown without sound. Sweetie Pies stays out. The owner's written OK is still not on file. | The owner's OK on file, and a licensed track if it should play with sound. |
| `/studio/no-photos` | Folded into `/studio/catalog`: Amber has not been asked. The landing launches three problem tiles, not four. | Amber's written OK. |
| "Who owns it?" (9.8) | The question is left off until rights are checked. | Higgsfield's terms for your plan and each client contract. |
| Factory Event film | December 8, at your request ("needs to have presence"): it is the hero film of its own case page, `/work/c-l-bailey-factory-event`, its only page. `/studio/commercial` and Engine Room link to it with frames used nowhere else. The "Dilarafactory.com" frame at 0:33 is still in it. | A fixed shot or a cut around it. |
| Messes Happen, CLB brand films | Not shown: how they were made, and by whom, is not recorded. | Your word on each. |
| Velocity film | Off the site's players (accuracy faults after 0:09). | Nothing. |
| Succabone photos on `/story` | Retired: they are supplied photographs, not Studio work. | Nothing. |
| Balance | Without the Succabone reels, the only AI work outside BF and CLB is PaperBoy. The reel and the landing alternate PaperBoy with BF/CLB and never put two BF/CLB pieces side by side, but BF/CLB is more than the quarter planned in 7.7. | The Succabone OK, or new work. |
| Selected work (7.6) | The landing's row is the stop's own four cards: PaperBoy, Glasper (shot), We Were Here (shot), Product films. Factory Event and Holiday are filed on Campaign, so their cards sit on `/studio/every-month` instead, next to the films. | Nothing. |
| Glasper card art | Now `glasper-r-r-now-still`, a frame of the release film you shot. It shows a band member in a hood, not Glasper, so the alt text does not name him. John Abbott's photograph stays on the Glasper page with its credit. | A frame of Glasper himself from your film, if you prefer. |
| The camera section | December 8: a 17.8-second silent reel replaces the five frames, alternating We Were Here and R+R=NOW, with billing for both. Every shot is checked against the stills already on the site (the crosswalk, street, farm, planting and card frames of We Were Here and the hooded and trumpet frames of R+R=NOW are not in it) and against the home loop (its R+R=NOW drummer is not in it). It closes on a walk through the plants, not the four-person sunset walk: that looks like the golden-hour walk you turned down for the home loop on December 1. OMI is left out: its footage looks like library footage and how it was shot is not recorded. | The Drive selects. |
| Month strip and counts | One frame a month, June to November, each labelled with the Higgsfield folder it was filed under. Counts are everything your account made that month, "drafts and other projects included" (method in `docs/studio-numbers.md`). | A team-wide recount, if you want the team's numbers. |
| Problem tiles | Five boxes: three problems, the orange pilot box and the ink camera box. Each tile's words sit on their own colour band, never over a picture, so no face is ever under text. | Nothing. |
| Films moved | Factory Event plays only on its case page; Holiday TV and the Black Friday spot (new, 0:30, from your YouTube) play together only on `/studio/every-month` as one gift list cut twice. Engine Room links to the Factory Event page and the Holiday page to the pair, each with a frame used nowhere else. Velocity's files are removed from the repo. | Nothing. |
| Old links | `/story`, `/photography-and-video` and `/work/messes-happen` go to `/studio`; `/art-of-prompting` and the old blog post go to `/studio/catalog#anatomy`. | Nothing. |
| Correction pass | The corrected air hockey frame is the Holiday Gift Guide card (it went live as the gift guide's air hockey hero on billiardfactory.com), so `/studio/catalog` shows the catalog photo and the first pass, and the third panel links to the campaign instead of repeating the picture. The automatic check missed this one because the card is a different crop; it was caught by eye. | Nothing. |
| Duplicate check | The older name-based repeat check now applies the tile rule the content check already had: tile art may also appear on the one page its tile opens, nowhere else. | Nothing. |
| Studio reel (December 8) | Redone from finished films only, at your request: PaperBoy (from the 1080 final edit only), the Factory Event, Custom Built, Shoot Pool, Not People! and Succabone, 13.8 s, silent, frame-exact cuts with no shot crossing an edit. December 9: re-cut without the shots whose source frames repeat or skip (a PaperBoy arcade panel, the second PaperBoy triptych and a Succabone party panel; the remaining Succabone panels are shorter to fit the one clean stretch) and without the Factory Event waterfront skater, which is the Landing Pages card. Its slot is gone rather than refilled: the Factory Event shots left are text billboards, which sit behind the headline, and a pool table whose balls cannot be checked. Shots that already appear on the site as stills are left out (the Factory Event truck, newspaper, bodega, trestle billboard and dog; the PaperBoy side-on rider, throw, pack and controls; every Holiday and Black Friday gift frame), and so are shots that fail the billiards check (the Black Friday close-up has two black balls, the Factory Event game room two yellow balls). Holiday and Black Friday are not in the reel for that reason; they play in full on `/studio/every-month`. Second December 9 pass, 10.8 s: a stricter check that also catches uneven motion found the third PaperBoy panel and the Factory Event push stuttering at every start, and no other PaperBoy shot plays clean, so the reel opens on a PaperBoy pair (walking into the arcade, then the PaperBoy marquee). Succabone has only three clean shots, and they went to the home loop, where you asked for Succabone; the Studio still lists the film, and it plays in full on `/studio/commercial`. | Nothing. |
| PaperBoy tile | Two shots from the final edit, 3.75 s: since December 9, PaperBoy riding with a basket of packs, then a woman on her porch holding one up (the ride past the yellow house and Big Al's crew had repeated and skipped frames in the final edit). The old tile was a take that is not in the final film. | Nothing. |
| Films list | `/studio#films` lists every film you directed with the client, role as the case pages state it, length and original story link. Where a watch page exists, the title opens it and the poster still plays the film in place. Made with AI: Factory Event, PaperBoy, Shoot Pool, Not People!, Custom Built, Didn't Cook, Black Friday, Holiday. Shot with a camera: We Were Here, R+R=NOW. More films: OMI (director) and New Arrivals (no role or method on file, so none is shown). The check requires story links for the credited films. The Content Factory reel links from its own case study. | Your role and method for New Arrivals. |
| Home loop (December 8) | Redone the same way, at your request: 14 cuts, 24.2 s, from finished films only, alternating made with AI and shot with a camera. Kept your December 1 We Were Here picks that pass (the street walk, test tube and production line) and two shots from the old loop (Hodge greeting Kidjo, the R+R=NOW drummer). Out: Velocity (off the site), the PaperBoy split (not the final edit), the Black Radio crowd (no filming credit), the gift guide cards, and every shot the site already shows as a still (the We Were Here planting, the Carnegie stage, the OMI chassis and motor). OMI is out because its brand video reads as library footage. New: the Factory Event subway car and truck, a PaperBoy triptych (the cabinet, the controls, two kids riding), three Succabone parties, the Color of Noize violin section, Shoot Pool, Custom Built's X leg and R+R=NOW keys on stage. The caption now reads "films I made with AI, a launch film I directed and music films I shot." December 9: 14 cuts, 22.8 s. Robert Glasper at the keys (your pick from R+R=NOW) comes in just before the drummer, as in the film. The R+R=NOW keys shot and the Succabone hat panel are out because their frames move unevenly; the Succabone triptych is now the film's three clean shots, moved over from the Studio reel. The file is lighter so it stops stalling on slower connections. | Nothing. |
| Left off the list | Code Derivation behind the scenes (release team), the Black Radio and 2024 Robtober recaps (content director, no filming credit) and the Robtober tribute on YouTube (no role on file). | Your role on the Robtober tribute. |

---

# Part one: the analysis

## 1. The story, page by page

### The home page, in order

| # | Section | What a first-time visitor learns | Verdict |
|---|---|---|---|
| 1 | Masthead: "Joshua Semolik", title, the lede ("I lead creative and marketing teams from the first idea to the results. I use AI to make and build faster, and I teach my teams to do the same."), the 16:9 film reel (muted loop, 23 s, 14 cuts, 1080p; two thirds wide since December 9, when the "See the work" and "Résumé" buttons left the masthead) with one caption covering AI films, directed films and music films | Who you are, that you lead teams and use AI, that you are a film person | Clear and strong. The reel is the only thing on the front that moves. Its single caption mixes shot and AI work, so a visitor cannot tell which cut is which. |
| 2 | Chain: "Concept to Results. And everything in between." Six stops, one lead card each, "N projects →" | The shape of your work, in six steps | Clear map. Stop 02's face is the Glasper photograph by John Abbott: the first photo-and-film impression is a picture you did not take, of work from before AI. |
| 3 | Holiday Gift Guide through-line link | One campaign runs through all six stops | Good idea. It repeats as the same orange bar on every stop (7 times in all), so by the third stop it reads as furniture. |
| 4 | Collaborator logos | Who you have worked with | Fine. |
| 5 | "I lead the strategy. I stay to build." Six how-I-lead points | How you work as a leader | Fine for hiring. Says nothing about photo and film. |
| 6 | Hiring close: Blue Note LA photograph (Todd Cooper), "What's next?", "Let's talk about your team." | The ask: hire me | Clear. This is the hiring site's close and it is the right one here. |

The home page tells the hiring story well. It does not have a door for a brand that needs photo and film, and the door it has for photo and film (the Story card) points at camera-era music work.

### The six stops

Every stop uses the same frame: stop header with index, name and line, "How I lead it", the orange through-line, a three-up card grid, stop navigation, the dark "Let's talk about your team." band, the giant orange footer.

- **01 Concept** (`/concept`): brands, products and places. Clear. Holds Tierra (designed with AI) and the AI room concepts, which is why "It doesn't exist yet" belongs here and not in the Studio (section 5).
- **02 Story** (`/story`, `PhotoVideo.tsx`): the photo and film page. Desktop 7,124 px, phone 10,191 px. Order: stop header, through-line, four cards (Glasper, PaperBoy, We Were Here, Product films), "Make them feel something." (Factory Event film, then Holiday TV and Custom Built side by side), "A mood, an appetite, an invitation." (six photographs: two BF rooms, one CLB room, three Succabone), "How the images and films are made." (Velocity vertical film, the bar cart reference to written direction to lifestyle frame), a details panel with the six process steps and the prompt anatomy, stop nav, close.
  - Where it stalls: the strongest content (films) starts about 1,000 px down; the first screen is the same template as every other stop.
  - Where it mixes: camera-era work (Glasper, We Were Here) and AI work sit in one grid with no shot or AI label on the cards' faces.
  - Where it splits: the making-of lives in two places. `/story` has Velocity and the bar cart; PaperBoy's better "decisions behind the film" lives on `/work/paperboy`; the Factory Event case repeats the AI production text.
  - Balance: Factory Event, Holiday TV, Custom Built, Velocity, the bar cart and three rooms are BF or CLB; PaperBoy and three Succabone frames are not. Roughly three quarters BF/CLB.
- **03 Experience** (`/experience`): websites and stores. Succabone sits here, so its photographs on `/story` belong to an Experience project.
- **04 Campaign** (`/campaign`): Factory Event, Holiday Gift Guide, Home Field and four record projects. The two biggest films of the Story stop are Campaign projects.
- **05 Systems** (`/systems`): Engine Room, Content Factory. Engine Room's case page plays the Factory Event film a third time.
- **06 Results** (`/data-studio`): Data Studio. Note the name: the site already has a "Studio" (Data Studio, and components named `StudioTour`, `StudioRoute`, `StudioExplorer`). Section 9 deals with that.

### The case pages

Most of the 31 projects use the shared `ProjectDetail` template: label, title, lead, credits, hero or film, a two-column story block, "Watch the work", "The visual record", the "Project details & credits" accordion, links, the next-case card, the dark band. It reads cleanly but every case feels the same. The template is not the Studio's problem to fix; the Studio should simply not reuse it for problem pages.

### Where a visitor gets lost

- "Story" does not say photo and film. Nothing in the chain says studio.
- The same film shows up on the stop, the campaign case and the systems case, so a visitor who clicks around sees it three times and wonders what is new.
- Two "Studio" things will exist side by side if nothing is renamed.

## 2. Flow: patterns that repeat until they feel flat

1. The stop header block (six times, identical shape).
2. The orange Holiday through-line bar (home plus every stop).
3. The three-up offset-plate card grid (home, every stop, `/work` repeats the same cards, and a next-case card on every case).
4. The "Project details & credits" accordion on every case.
5. The dark "Let's talk about your team." band plus the giant orange footer on every page.
6. The h2-left, paragraph-right story block.
7. `LabelRow` section labels.

Every one of the 47 built routes was looked at full length at 1440 and 375 wide: nothing scrolls sideways, and the phone layouts hold. Pages run long on a phone (home 6,644 px, `/story` 10,191 px, `/work` 10,831 px), mostly because the card grids stack one card per screen.

None of these is wrong. Together they make every page feel like the same page. The Studio is the place to break the pattern on purpose (section 8), without touching the hiring pages.

## 3. Duplicates

Method: every image and film placement was pulled from the built `<main>` of all 47 routes, hashed (SHA-256 of the largest variant), then compared by a 16 x 16 perceptual hash with a colour prefilter and a crop search, so the same frame saved under two names or at two crops is caught. Scripts and results are in the scratchpad (`an/dupes.py`, `an/placements.json`, `an/nearpairs.json`); no repo file was touched.

### Same file, more than one page

| Asset | Pages | Fix in the plan |
|---|---|---|
| `/video/cl-bailey-factory-event.mp4` | `/story`, `/work/c-l-bailey-factory-event`, `/work/engine-room` | Plays once, on `/studio/commercial` (section 7) |
| `/video/bf-holiday-tv.mp4` | `/story`, `/work/holiday-gift-guide` | Plays once, on `/studio/every-month` |
| `/video/custom-built.mp4` | `/story`, `/work/product-films` | Plays once, on `/work/product-films` |

No image file appears under two different names. Card art appears only as its card and on its own project page, which the rules allow.

### Near-duplicates (same frame or same shot, different file)

| Pair | Verdict |
|---|---|
| Home reel poster, right half (giant yellow ball leaving the Velocity container) and the Velocity film poster on `/story` | Same shot. Fix: Velocity film leaves the site's players (section 7); the home reel keeps the shot. |
| `/story` Product films card (craftsman frame from Custom Built) and the Custom Built player on the same page | Same film twice on one page. Goes away when `/story` becomes the Studio. |
| Home reel poster, left half (PaperBoy marquee close-up) and `paperboy-created-arcade` on `/work/paperboy` | Same cabinet, different frame. Allowed. |
| Factory Event billboard artwork inside the Engine Room card art (terrier passing the billboard) and in the Factory Event poster and mockups | Same campaign artwork in different frames. Allowed, it is the point of the campaign. |
| Tierra Brasa cue on `/first-six-months` (`tierra-brasa-1122`) and the Tierra renders on `/work/tierra-cue-line` | Same object, different framing. Watch item, not a duplicate. |

### What the duplicate check misses today

`scripts/verify-cards.mjs` compares base file names only, checks films only on `/story` (and only that three named films play on request with sound), and has no idea that two different files can hold the same picture. Section 10 step 1 extends it: content hash plus perceptual hash across the whole site, films and posters included, tiles treated like cards, and a "each film plays on one page" check. Extended, never weakened.

## 4. The photo and film inventory

Contact sheets for marking favourites are in `/Users/joshuasemolik/Pictures/Yes Its AI contact sheets/studio-inventory/`. Cinematic and unusual work comes first on every sheet; product renders last. Each tile is labelled with an ID used in this plan, film or still, date, thread, and "ON SITE" if the site already uses it.

| Sheets | What is on them |
|---|---|
| `hf-films-01.jpg` to `hf-films-05.jpg` | 225 distinct Higgsfield film clips (276 jobs with repeats collapsed). Story films first: PaperBoy, Factory Event, the 1970s home-movie party, Christmas Morning First Rack, Sweetie Pies, Velocity, Custom Built, Home Field. |
| `hf-stills-01.jpg` to `hf-stills-14.jpg` | 670 distinct Higgsfield stills (1,159 jobs with repeats collapsed). |
| `hf-before-after-01.jpg` to `hf-before-after-05.jpg` | 46 before and after pairs: the photo that went in, the frame that came out, and the first line of the prompt. |
| `hf-00-index.txt` | One line per tile: ID, film or still, date, model, length, thread, whether the site uses it, URL, prompt. |
| `bf-01` to `bf-22`, `bf-00-index.txt` | Billiard Factory site media, 1,006 distinct pieces, most cinematic first (section 4.2). |
| `clb-01` to `clb-06`, `succ-01` to `succ-04`, and their indexes | C.L. Bailey (277 pieces) and Succabone (177 pieces), most cinematic first (sections 4.3 and 4.4). |

### 4.1 Higgsfield (shared workspace "Billiard Factory x CL Bailey")

- 1,435 jobs, all under your user ID, June 25 to December 8, 2026: 276 film clips (30.8 minutes of raw clips, takes included) and 1,159 stills, plus 2 Marketing Studio stills.
- Film models: Cinematic Studio Video 151, Kling 39, Wan 32, Seedance 22, Topaz upscales 10. Stills: GPT Image and Nano Banana.
- 1,295 jobs record their input images and every job keeps its full prompt. This is the "anatomy of a frame" material and the before and after proof, ready-made.
- Threads worth seeing first: PaperBoy (1985 and 1988 arcade, November 28), the Factory Event city sequence (subway, Times Square billboard, bodega, waterfront), "Christmas Morning, First Rack" for C.L. Bailey (a Harlow table in Sunlit Brown, November 1 and 2, every shot specified by lens and light), the 1970s amateur home-movie house party (December 8), Sweetie Pies pastry and dinner clips (December 8), Velocity, Custom Built.
- 15 Higgsfield stills are already on the site.
- What the before and afters show: catalog packshots on white (air hockey table, card set, lamp, frame, rugs, cue cases, accessory kits) turned into lifestyle rooms; a "surgical product correction" pass that fixes a table's geometry against the catalog photo while keeping the people and light; the same family kept recognisable across several frames; rug swatches placed into one consistent studio room.

### 4.2 Billiard Factory site (`bf-web-ux`, read-only)

25,750 image and film files under `src/assets/img` and `src/assets/video` (size variants included). Every file was matched to a provenance rule (152 rules, scratchpad `bf/provenance.json`), each backed by a quote from a file or a commit message. Committer was never taken as maker.

Who made what, from the repo's own words:

- **Directed by Brady Stick:** the studio packshot library and its lifestyle rooms (`data/studio/system.json`: "Brady's idea", "Brady's brief", plate approved August 25, 2026, Nano Banana Pro through Higgsfield, 627 images). The generated family in the home films (`home.js`). Most other BF media was committed by Brady with no maker recorded.
- **Named as yours:** the Preferred Customer Event room renders (`_data/pce.js`: "Joshua's five-rooms-five-days renders"); the in-stock racking aisle rebuilt from your five phone photos; the 28-second Messes Happen film; the new-arrivals reel (September 14); the C.L. Bailey Factory Event OOH reel (`cl-bailey-factory-event.njk`: "Joshua 2026-09-28"); the CLB rooms you directed; the First Layer, light, art and table guides; the three gift guide pages ported from yours (`tools/port/gift-guides.mjs`); the Labor Day hero artwork.
- **Camera, photographer rarely recorded:** company and store photos (sent by Brady, some AI-restored), customer phone photos, product detail shots.
- **Unclear:** 65 of 152 rules, including Brady-supplied film clips with no recorded method, the Gallery rooms (one commit calls them renders, another calls them real room photos), and Remotion, Blender and code-rendered pieces.
- `campaigns27/` holds a wide and a narrow film for each 2027 campaign (American Made, BFCM, CLB, First Look, Game Night, Handed Down, Holidays, Home Field). That is real "every size" material, but it was committed by Brady with no maker recorded, so it cannot be shown as yours without Brady's word and yours.

Collapsed to distinct pieces (size variants folded together): 1,006, of which 897 images and 109 films. 620 AI, 325 unclear, 61 camera. 788 of them say "committed by Brady Stick; maker not recorded". Full records: `bf-inventory.jsonl` in the notes folder.

- **Strongest pieces named as yours:** Messes Happen (28 s, juice, wine and pasta spilling in slow motion onto the cloth, ending on the warranty page; your master, method not recorded). It was on this site once: `/work/messes-happen` now redirects to `/story`. Also the New Arrivals montage (40 s), the Preferred Customer Event rooms, the in-stock aisle rebuilt from your phone photos.
- **Strongest pieces that are Brady's:** the pool family reel (11 shots, "A generated family (Higgsfield, Seedance 2.5)", including a girl's close-up over the cue and a father coaching his daughter), the fall rooms seen through balusters and barn doors, the Adrian and Mercer "Lovely Day" spots, the custom tables workshop film.
- **The Factory Event film has a visible text error.** The BF repo records that at 0:33 the film renders the URL as "Dilarafactory.com"; the poster frame was cleaned in Higgsfield, the film itself was not. This is the 64-second film the Studio would lead with.

### 4.3 C.L. Bailey site (`clbailey-site`, read-only)

Read from the cached `origin/main` (commit 2300780, September 25, 2026; the fetch failed, so anything newer is missing). 277 pieces: 262 images, 15 films. Sheets `clb-01` to `clb-06`, index `clb-00-index.txt`, full records `clb-inventory.jsonl` in the notes folder.

- **Made:** 144 AI, 117 unclear, 16 camera (rail, pocket and frame details, studio cutouts). **Maker: not recorded on a single piece.** The BF repo names you for the CLB rooms and the Factory Event OOH reel (section 4.2); the rest needs your word or a match to your Higgsfield history.
- **Most cinematic:** three brand films with sound: Velocity Tournament (33.8 s, night city), Three Styles (63 s, narrated, Orbis, Mercer, Harlow) and the Velocity Pro cocktail party (22 s); a golden-hour carousel film that is not live (22.8 s); party and dinner scenes around dining tops.
- **Most of the rest is rooms with a table**, which the brief says not to lead with.
- **Labels on the CLB site itself:** a commit calls the home page images "new detail and lifestyle photography", but 6 of those 10 are near-copies of files named after Nano Banana; another commit names "the AI-generated storefront". The Studio must not repeat the site's labels without checking.
- **Problems:** a mural in a Keith Haring-like style in one frame; four accuracy faults on the Velocity Pro page (two plain white cue balls in two frames, about 22 balls in another, plain cream balls in the hero); a rooftop fireworks frame with a legible Wells Fargo sign.
- Not on the CLB site at all: "Christmas Morning, First Rack" (Harlow in Sunlit Brown), which exists only in your Higgsfield history.

### 4.4 Succabone Supper Club

177 pieces: 171 images, 6 films, from the site project, the social launch kit and two reels on your Desktop. Sheets `succ-01` to `succ-04`, index `succ-00-index.txt`, records `succabone-inventory.jsonl`.

- **Most of it is not Studio work.** 120 pieces are supplied photography (owner-edited, photographer not recorded; 17 from Merrill's portfolio), 16 are AI-assisted retouches of supplied photos, and 76 social pieces were laid out by Claude (Cowork) on November 18 from existing site photos, as a draft for owner review, never posted.
- **The three Succabone photographs on `/story` are supplied photographs.** The tomahawk frame is an AI-assisted retouch of a supplied photo ("AI-assisted retouches, not pixel-identical reconstructions"), the shared table is a supplied, owner-edited photo, and the chef's hands are also an AI-assisted retouch of a supplied photo. The "Image direction" credit on `/story` overstates them.
- **Two reels are real Studio work.** "Didn't cook. We did." (21.5 s, 9:16), a 1970s home-movie house party, and "Save Room for Sweetie Pies" (17.7 s), built for Succabone's dessert partner. Both were cut December 8, from clips made the same day in your own Higgsfield account (the house party and Sweetie Pies threads on `hf-films-01.jpg`). Sweetie Pies starts from the bakery's own pastry photos.
- **Music rights:** the house party reel's Premiere project uses a Peggy Lee recording pulled from YouTube. It cannot play with that track on our site.

### 4.5 Your camera work

- `yia_selects.jpg` shows the strongest camera material: the bullring and charro series (November 27, 2022), the parade mojiganga dancers (February 27, 2022), San Miguel agave and landscape, a party series.
- The full-size frames are only on Google Drive ("Selects", folder `1DsKWadm12YiXNAqUdQ7MHqjP2NRN3tC4`). The Drive connector refused to connect in this session, so nothing was pulled. You will need to export about six frames (section 7.6).
- The selects also hold many portraits of children. I am assuming they are family and recommend keeping them off the site.
- Camera-era films already on the site: We Were Here (2019, NorCal, made with a camera), the Glasper release films, the Color of Noize film, the OMI brand film. The home reel's caption calls them "launch and brand films I directed, and music films I shot or worked on". "Worked on" is not enough for a Studio credit: for each one, say shot, directed or produced.

## 5. Gaps

### Proof per problem tile

| Problem (client's words) | Proof today | Launch? |
|---|---|---|
| "We need a commercial and can't afford a shoot." | Strong. Factory Event (1:05, CLB), Holiday TV (0:30, BF), PaperBoy (0:56, Big Al's), Custom Built (0:53, BF). Factory Event and PaperBoy have their full Higgsfield shot history. | Yes |
| "Our photos look like a catalog." | Strong. Catalog packshot to lifestyle room pairs in Higgsfield (`hf-before-after-01.jpg`), the bar cart pair, the product correction pass. | Yes |
| "We have products and no photos." | Good, with permissions. Rug swatches into rooms, box shots of an accessory kit into a lifestyle frame. The strongest pair (phone selfies of a real person turned into brand portraits, the Amber Risucci project) needs her written OK. | Yes, after the permission check |
| "We launch something every month." | Strong but BF/CLB-only, and the authorship is mixed (section 4.2: some pieces are named as yours, much of the rest is Brady's). June to December campaign calendar (Father's Day, Labor Day, Season Opener, Preferred Customer Event, Factory Event, Black Friday and Cyber Week, Holiday), Content Factory. | Yes, as the volume page |
| "We need it in every size." | Weak on the site. Every film on the site is one shape (16:9, or 9:16 for Velocity and PaperBoy); the "mobile" files are smaller 16:9 copies. Three cuts sit in `public/video` on no page (`gift-guide-social.mp4` 9:16, `bf-gift-list.mp4` 16:9, `bf-storefront.mp4` banner), but they are Black Friday motion graphics and a storefront clip, not other sizes of one spot. Higgsfield has 9:16 and 16:9 versions of some shots. | Not as its own tile: a section on the volume page once one spot can be shown in three or more sizes |
| "It doesn't exist yet." | Thin, and the real proof (Tierra, room concepts) belongs to Concept. | No. Leave it to Concept. |

### Authorship that is unclear

- The Billiard Factory studio packshot library and its lifestyle rooms are Brady's (section 4.2). The Studio shows only BF and CLB pieces the record names as yours, or pieces in your own Higgsfield account; anything else needs Brady's credit and Brady's OK.
- The three numbers (section 9.1).
- Succabone: supplied photography, AI-assisted work and owner-finished edits are mixed. Each image needs its own label before it can carry one.
- Glasper, Color of Noize and OMI films: say shot, directed or produced.
- The Succabone reels (December 8) are client work made in your account; they need the owner's OK (and the bakery's, for Sweetie Pies), and the house party reel needs a licensed track or plays muted.
- The three Succabone photographs on `/story` are supplied photography; they leave the Studio (section 7.5).
- C.L. Bailey: no maker is recorded on any of its 277 pieces. The brand films (Velocity Tournament, Three Styles, Velocity Pro) need your word, or a match to your Higgsfield history, before the Studio shows them.
- Projects tagged as Story stop that are not your photo or film work: Savor (the film is not yours) and Noxguard (brand book photography by an unnamed photographer). Remove the `story` tag from both.

### Rules the current site breaks

- **Dashes.** 55 en dashes in visible copy across 15 pages (date ranges on `/about`, `/resume`, `/first-six-months`, the BF engagement, Glasper, Factory Event, Home Field, Season Opener, Landing pages, Engine Room, OMI, Derrick Hodge, Second Son, `/systems`, `/data-studio`) and 2 em dashes in the `/story` film titles. Fix: "2010 to 2019".
- **Text in the film.** The Factory Event film shows "Dilarafactory.com" at 0:33 (section 4.2). Fix the shot or cut around it before it leads the Studio.
- **Billiards accuracy.** Already logged: the Home Field film poster, the Factory Event film's game-room and break shots, the Velocity film after about 0:09, the Holiday TV grandparents' table. None of these should lead the Studio; the Studio's accuracy promise depends on it.
- **Somebody else's brand in the work.** The PaperBoy film recreates the 1985 Atari arcade cabinet, Atari logo and game title included. It is already live. On a page that promises "full commercial rights", a buyer who notices will ask. Keep frames with the Atari mark out of the Studio's lead spots.
- **Somebody else's photograph.** One Higgsfield job cleans up a magazine cover photograph of a Succabone chef by removing the cover text. That is not ours to show, and it is excluded from every pick. The cleaned photo appears to be live on the Succabone site (`herb-wilson`), so the photographer's OK is worth checking there too.
- **PRODUCT.md is out of date.** It still describes the home page as five sections including "the first six months" (that moved to `/first-six-months`).

---

# Part two: the plan

## 6. How the Studio fits the whole site

**Stop 02 becomes the Studio.** The chain keeps six stops: Concept, Studio, Experience, Campaign, Systems, Results. The Studio is where every photo and film the site shows is made or played; the other stops point into it, and it points back out to them.

Into the Studio:

- **Home chain card for stop 02**: the name changes from Story to Studio, the line to "Photo and film, made with AI.", and the card art moves from the Glasper photograph (stays on the Glasper case) to an AI piece that is not BF/CLB: a PaperBoy frame not already used on `/work/paperboy`.
- **Home reel caption**: unchanged until each music film's credit is settled (section 4.5). Then one line that says which cuts were made with AI and which were shot, with a link to the Studio. No new reel.
- **Every stop's through-line** keeps its bar. On the Campaign stop, the Holiday line points to the TV spot in the Studio.
- **Case pages that lose a film** (Factory Event, Holiday Gift Guide, Engine Room): the film slot becomes a film card ("The film, 1:05. Watch it in the Studio →") using a frame that appears nowhere else.
- **Nav**: add "Studio" between Work and About. It is the only page a brand would look for by name.

Out of the Studio:

- Each problem page ends with its own close (section 7.7) and a quiet stop nav to 01 Concept and 03 Experience, so the hiring path still runs through.
- The hiring close ("Let's talk about your team.") is replaced on Studio pages only.

What the home page does not get: a second Studio band. The chain card and the nav are enough doors; the home stays a hiring page.

## 7. The Studio itself

Route: `/studio`, with `/story` redirecting to it (section 9.2). Pages:

- `/studio`: the landing.
- `/studio/commercial`, `/studio/catalog`, `/studio/no-photos`, `/studio/every-month`: the four problem pages.
- Existing Story-stop case pages stay where they are and become Studio cases: `/work/paperboy`, `/work/product-films`, `/work/we-were-here`, `/work/robert-glasper-blue-note`.

### 7.1 The first screen

A full-bleed 16:9 film that moves on its own, muted, with the poster held for reduced motion. Over it, bottom left, in Archivo condensed at poster scale:

> **Six months of campaign photo and film. No shoot days.**
> Made with AI, directed by people who spent years behind a camera.

Two actions: **Find your problem ↓** and **Send us one product photo**. A quiet label above the headline: "The Studio of Untold.works".

Why "six months" and not "a year": the numbers cover June to December 2026. "A year of campaign photo and film" overstates it. "No shoot days" also needs your yes: if any BF or CLB product was photographed for this program, it is not true as written.

The film is a new edit, cut with ffmpeg from existing Higgsfield clips that are not in any finished film (nothing generated). Working cut, about 20 seconds, eight shots, at most two of them BF/CLB. Candidates from `hf-films-01.jpg`: house party and Sweetie Pies takes that did not make the Succabone reels, PaperBoy takes (bike, coin, cabinet), the Factory Event subway platform and Times Square billboard, a Christmas Morning First Rack wide. Every clip is checked frame by frame against the finished films before it goes in. If Succabone says no, the cut leans on PaperBoy takes and your camera footage instead.

### 7.2 The problem tiles

Straight after the first screen, the Spotify-style tile block: six boxes, edge to edge, no gutters, photo boxes and flat colour boxes alternating.

| Tile | Box | Opens |
|---|---|---|
| "We need a commercial and can't afford a shoot." | Motion tile: a 4-second muted PaperBoy outtake (Big Al's) | `/studio/commercial` |
| "Our photos look like a catalog." | Photo tile: split frame, catalog packshot left, lifestyle frame right | `/studio/catalog` |
| "We have products and no photos." | Photo tile: the "before" alone, a phone snapshot, with the after revealed on hover or tap | `/studio/no-photos` |
| "We launch something every month." | Motion tile: a fast 4-second strip of seven campaign frames, one per month (BF/CLB) | `/studio/every-month` |
| "Not sure? Send us one product photo." | Flat orange plate | the close |
| "When it has to be real, we bring a camera." | Flat ink plate with one black and white camera frame | camera section (7.6) |

Tile art follows the card rule: it may appear once more, as the hero of the page it opens, and nowhere else.

### 7.3 Each problem page: the four beats

Every problem page has the same four beats, in this order, and nothing else.

1. **The problem in one line.** The tile's words, as the page title, over the page's moving hero.
2. **What we make for it.** Two sentences and a plain deliverables line (for example: "A 30 to 60 second spot with cast, locations, music and titles, cut for TV, YouTube and every social size").
3. **Proof.** The work, playing, with one before and after. Each piece carries its credit block (client, made with AI or shot, directed by, length, sizes), set like a film poster's billing block, never over a face.
4. **What it replaces, and a way to start.** "Replaces a location shoot with crew, cast and permits." No per-piece dollar figures: only the overall estimate is sourced. Then the close.

### 7.4 The four pages and their assets

**`/studio/commercial`: "We need a commercial and can't afford a shoot."**
- Hero: a Factory Event subway or Times Square clip (CLB) that did not make the final cut, checked frame by frame against the film.
- Plays: the Factory Event film (1:05, with sound on request), once the garbled URL at 0:33 is fixed. This is its only home on the site.
- Candidate: Messes Happen (28 s, slow-motion spills, the warranty spot), if you confirm how it was made. It is the most purely cinematic product film in the BF archive and was once on this site.
- Before and after: the approved still frame next to the moving shot it became. Five Factory Event clips in the Higgsfield record start from an approved still, so the pair is real.
- Also plays: "Didn't cook. We did." (Succabone, 21.5 s, 9:16), a social spot with a cast and a 1970s party and no shoot. Its only home. Muted or re-scored until the music is licensed.
- Cards (allowed): PaperBoy (opens `/work/paperboy`, where its film plays), Product films (opens `/work/product-films`, where Custom Built plays).
- Every-size line, only once it can be shown: "Delivered in 16:9 for TV and YouTube, 9:16 and 4:5 for social."

**`/studio/catalog`: "Our photos look like a catalog."**
- Hero: slow push-in on one lifestyle frame from the holiday family series.
- Proof: three pairs from `hf-before-after-01.jpg`: the air hockey table on white to the holiday living room; the card set on white to the three friends at a card table; the bar cart reference to the bar cart lifestyle frame (moves here from `/story`).
- "Save Room for Sweetie Pies" (17.7 s): the bakery's own pastry photos, made to move. Its only home.
- The product correction pass, shown as a third frame on the air hockey pair: "First pass. Product corrected against the catalog photo. Final." This is the answer to "will my product be accurate?"
- **Anatomy of a frame** lives here, once on the site: one frame broken into its directing decisions (lens, light, wardrobe, location, the line of the prompt that set each one). Uses the existing `PromptAnatomy` component, moved from the `/story` details panel.

**`/studio/no-photos`: "We have products and no photos."**
- Hero: a rug swatch dissolving into the finished studio room.
- Proof: rug swatches to room; accessory kit box shots to lifestyle; and, only with her written OK, the Amber Risucci selfies to brand portraits.
- Without the Amber pair this page is thinner; if you do not want to ask, fold it into `/studio/catalog` and launch three tiles.

**`/studio/every-month`: "We launch something every month."** The volume page. It is allowed to run heavy on BF and CLB.
- Hero: the seven-month strip, one frame per campaign.
- The three numbers, worded per section 9.1.
- Plays: the Holiday TV spot (0:30). This is its only home on the site.
- Every size: one spot shown in each delivered shape, side by side at true proportion. Only if the BF archive (section 4.2) holds the same spot in three or more sizes; otherwise this block waits.
- Cards (allowed): Factory Event, Holiday Gift Guide, Home Field, Season Opener, Preferred Customer Event, Labor Day, Content Factory.
- Credit line: "Made by the Billiard Factory and C.L. Bailey creative team, directed by Joshua Semolik." Or whatever wording you and Brady agree.

### 7.5 What happens to today's `/story` assets

| Asset on `/story` today | Goes to |
|---|---|
| Glasper, PaperBoy, We Were Here, Product films cards | Studio landing "Selected work" row (cards are allowed); Glasper and We Were Here labelled "Shot"; Glasper's card art changes (7.6) |
| Factory Event film | `/studio/commercial` only |
| Holiday TV film | `/studio/every-month` only |
| Custom Built film | `/work/product-films` only |
| Velocity film and its poster | Off the site's players (accuracy fails after 0:09; its best shot stays in the home reel) |
| `finish-room`, `fall-wall` (BF rooms) | `/studio/every-month` campaign strip, or retired |
| CLB terracotta room | `/studio/every-month` or retired |
| Succabone chef hands, tomahawk, shared table | Out of the Studio (supplied photographs). Retire, or show on `/work/succabone-supper-club` labelled "Supplied photograph" or "Supplied photograph, retouched with AI" |
| Bar cart reference and lifestyle | `/studio/catalog` |
| Process steps and `PromptAnatomy` | Process steps to the landing (7.6); anatomy to `/studio/catalog` |

### 7.6 The rest of the landing, in order

1. **First screen** (7.1).
2. **Problem tiles** (7.2).
3. **Selected work**: one row of case cards, never two BF/CLB side by side: PaperBoy, Factory Event, We Were Here (shot), Holiday, Glasper (shot). Succabone is in the Studio through its two reels, not its card (the card art is a retouched supplied photo). The Glasper card's art is John Abbott's photograph, which is not Studio work: its card art changes to a still from the release film you made (`glasper-r-r-now-still`), and John Abbott's photograph stays on the Glasper case page with its credit.
4. **How it works**: five stages in one line, Brief, Treatment, Shoot, Edit, Deliver, with the three approvals marked on it (the idea, the look, the cut). Under each stage, one line on what people do and what AI does. It sits over a slow strip of one production's frames, so it is not type on a flat box.
5. **The camera** ("When it has to be real, we bring a camera."): five or six of your own frames, black and white, each with "Shot" in its credit block: the bullring series, a parade dancer, a We Were Here frame and a Glasper film frame (neither the one used as its card art). One line: "Years behind the camera taught us lenses, light, locations, wardrobe, the edit and the music. Now it is all in the direction." This is the credential, and it sits under the AI story.
6. **Three questions**: "Will it look fake?" (link to the anatomy), "Will my product be accurate?" (the correction pass), "Who owns it?" ("You do. Full commercial rights, files for every channel.", see 9.7).
7. **The close**: the closing shape, one big orange circle with two actions, "Send us one product photo" and "Start a brief". It replaces the dark hiring band on Studio pages.

### 7.7 Balance check for the landing

Counting each piece of work once: reel (2 of 8 shots BF/CLB), tiles (2 of 4 problem tiles: "catalog" and "every month" are BF/CLB frames), selected work (2 of 5), camera (0 of 6). That puts BF/CLB at 6 of 23 pieces, about a quarter, with none side by side. If the "no photos" tile has to use the rug pair (a BF product) instead of the Amber portraits, it goes over; then the reel drops to one BF/CLB shot. It only works if the Succabone reels (or the Amber portraits) are cleared to show.

## 8. The look

The Studio uses the site's own system (the seven plates and Archivo condensed from `PRODUCT.md`) and changes three things: the ground, the scale and the motion.

- **Ground: ink, not paper.** Studio pages sit on ink (#1F1F1B) with full-bleed film, like a cinema. The plates become flat colour boxes and poster bands, not page floods. Entering the Studio from a light stop page is the visible "slightly different" moment.
- **Scale: poster titles.** Problem titles in Archivo condensed at poster scale, the way the film posters set their titles. Credits in narrow columns, set like a poster's billing block. That billing block is where "Made with AI" or "Shot" lives, so the honest label is part of the design and never a badge over a face.
- **Motion: things play.** A hero that moves on its own. Motion tiles that play a few seconds when in view or hovered. Films that play with sound on request. Each problem page's hero moves. No scroll hijacking, no pinned sections, no custom cursor (all on `PRODUCT.md`'s anti-list); reduced motion gets posters.

What we take from the Spotify flow: the hero that moves on its own; photo boxes and flat colour boxes set edge to edge; the tile block as the way into other pages; the closing shape with one big circle and two big actions.

What we leave: its pastel lavender and blue, the rounded pills everywhere, the search bar, the stock-photo feeling.

What we take from the print and poster references: the duotone colour bands (the Western poster) as section transitions; one flat circle behind a black and white cut-out (the Peter Weir poster) for the camera section; halftone, but only as the texture on your black and white camera frames, so shot and AI look different at a glance; the condensed title and credit columns.

What we leave: distressed type, starbursts, stamps, colour floods across whole sections (the first rejected preview); cream paper, black type and thin rules with one accent (the second); any block turned into a poster. The posters give colour, type and tone to a real website.

## 9. Recommendations on the open items

### 9.1 The three numbers (a decided item that needs one fix)

Keep them, but only once each one has a file behind it. Recount 5,597 and 23.8 from the two live sites into a dated file in this repo (`docs/studio-numbers.md`) with the method, and keep the $315,245 to $1,173,075 estimate's sheet next to it. Then word them for who made them:

> For one retailer's two brands, June to December 2026: 5,597 images and 23.8 minutes of film. About half a million dollars to shoot with cameras.

with the credit line "Made by the Billiard Factory and C.L. Bailey creative team, directed by Joshua Semolik." If you would rather the numbers be yours alone, they need recounting to the work you directed (your Higgsfield account alone is 1,159 stills and 276 clips). Also: get both brands' OK in writing before their names and the estimate go on a selling page.

### 9.2 The route: `/studio`, with `/story` redirecting

Rebuild the Story stop as the Studio and move it to `/studio`. "Story" never said photo and film, "Studio" is the decided name, and one page means there is no second photo and film page beside it. Point `/story`, `/photography-and-video` and `/art-of-prompting` straight at `/studio` (no redirect chains), and update `routes.mjs`, `write-static.mjs`'s sitemap and `projects.json`'s stop slug together.

### 9.3 The audience conflict

They do pull against each other in three places: a hiring manager reading "we sell photo and film to brands" may wonder whether you want a job or a client; a brand reading "Let's talk about your team" sees a job-seeker; and "we" next to "I" can read as inflation.

How one site serves both: the hiring site stays exactly what it is, and the Studio is one room inside it with its own voice and its own close. For a hiring manager, the Studio is the strongest proof on the site (a working AI production studio with output and results). For a brand, the Studio is the whole site; they never need the résumé.

Change to `PRODUCT.md`: keep "one audience, hiring teams" for the site as a whole, and add a short "The Studio" section: its audience (marketing leads at product brands), its voice ("we"), its close (the pilot offer and a brief), its look (section 8), and that the Studio is the only part of the site that sells a service. Also update the home description, which is out of date.

### 9.4 "I" or "we"

One rule: **the Studio speaks as "we"; everywhere else speaks as "I".** "We" is Untold.works, which is an agency, and it is also more honest about the BF and CLB work, which a team made. The rest of the site does not change. The only "I" inside the Studio is the credit line on each piece ("Directed by Joshua Semolik"), which is a credit, not a voice. `/data-studio` already says "we" in its example questions; leave it.

### 9.5 The pilot offer

Use it. It is the right size, and it maps straight onto the strongest proof (catalog photo in, three frames out). Two changes: say what they get and when ("Send us one product photo. Three finished frames back in a week."), and do not make it free for everyone. Every run costs real credits and hours. Either set a price, or keep it free but behind a short form (brand, product, where it will run) and a 15-minute call. Until you decide, the button opens the contact form with "Studio pilot" preselected and no price on the page.

### 9.6 The client

Agree with the working assumption, and make it narrower: a marketing lead at a product brand in home goods, food and drink, or consumer products, with more products and channels than shoot budget. Those are the categories the proof covers. Music artists are not the Studio's buyer; that work is the camera credential.

### 9.7 Camera shoots as paid work

Agree: the camera is proof, and a real shoot is the exception for things that must be real (a founder, a chef, a live show). One line on the landing says so; no separate shoots page.

### 9.8 The objections

- **"Will it look fake?"**: answered by the anatomy of a frame and by playing the films with sound, full width. Keep any frame with a known accuracy fault off the Studio.
- **"Will my product be accurate?"**: answered by the correction pass on the catalog page and by the look approval (the second of the three approvals). This promise only holds if the billiards accuracy faults on the case pages get fixed or kept out of the Studio.
- **"Who owns it?"**: "Full commercial rights" needs checking before it goes on the page: Higgsfield's terms for the plan you are on, and each client's contract. Until then, say "Files for every channel, cleared for your campaigns" only if that is true. And keep the Atari-marked PaperBoy frames out of the lead spots.

### 9.9 The name clash

"The Studio" and "Data Studio" on one site will confuse. Keep "Data Studio" (stop 06 is already called Results in the chain), and in code name the new pieces `PhotoStudio…` so they do not collide with `StudioTour`, `StudioRoute` and `StudioExplorer`.

## 10. Build order

Each step is short, can be looked at on its own, and ends with `npm run build`, `npm run verify`, a look at 1440, 900 and 375 wide, and a console check. Branch `studio/2026` from `rebuild/chain-2026` at step 1. Nothing is pushed until you say so; then one push for a preview URL.

1. **The check first.** Extend `verify-cards.mjs`: content hash and perceptual hash across every built page, films and posters included; tiles treated as cards; "each film plays on one page". It will fail on today's three duplicated films, which is the point.
2. **The first screen only.** `/studio` with the reel, the headline and the two actions, on ink. `/story` still exists. You react to this before anything else is built.
3. **The tile block.** Six tiles, the four problem tiles linking to empty pages.
4. **`/studio/commercial`.** Moves the Factory Event film; Factory Event and Engine Room cases get their film cards.
5. **`/studio/catalog`.** Before and afters, the correction pass, the anatomy of a frame.
6. **`/studio/every-month`.** The numbers (once 9.1 is done), the Holiday spot (and every size, if the archive allows), the campaign cards; the Holiday case gets its film card.
7. **`/studio/no-photos`**, or fold it into catalog (section 7.4).
8. **The rest of the landing.** Selected work, how it works, the camera, the three questions, the close.
9. **Into and out of the Studio.** Stop 02 renamed, home chain card, nav item, reel caption, `/story` redirects, `/story` retired, `projects.json` (stop slug, Savor and Noxguard tags), `routes.mjs` (still 34 projects), `PRODUCT.md`.
10. **Site-wide fixes, one commit each, only if you want them:** en dashes to "to"; the accuracy faults; the out-of-date home description.

## What I need from you before step 2

- The Succabone owner's OK for the two reels (and Sweetie Pies' for theirs), a licensed track or a muted cut for the house party reel, and whether Amber gets asked about her portraits.
- Which C.L. Bailey brand films you made (Velocity Tournament, Three Styles, Velocity Pro), and how Messes Happen was made.
- A fix for the "Dilarafactory.com" shot in the Factory Event film, or a cut around it.
- About six camera frames exported from the Drive Selects folder.
- Whether "No shoot days" is true for the whole program.
- How you want the numbers credited (team or yours), and both brands' OK.
- Price or no price on the pilot.

## December 9: the landing, redesigned (Joshua: "Find your problem needs a redesign", "Visual Cards, NOT A LIST")

- **What we do.** A short statement and two paragraphs under the reel, for video and photo: what we make, how it starts (a camera or AI, directed shot by shot), and that a person checks every frame.
- **What we make.** The five mixed tiles became three offer cards of one size: Commercials, Product photos and Every launch, each with its problem quote, one line from its page and a link. They keep `data-tile`, so their art follows the tile rule. The pilot box and the camera box left the block: the pilot stays in the hero and the close, and the intro links to the camera section.
- **Every film.** The three grouped lists ("Made with AI", "Shot with a camera, before AI", "More films") became one wall of eleven film cards, one frame each, plus a "Your film next" card that starts a brief, so every row is full at four, three and two columns. Frames and sources are listed in `assets/README.md`.
