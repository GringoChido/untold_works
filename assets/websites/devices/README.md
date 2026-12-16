# Website starting cards and build examples

Joshua supplied six device photos on December 15, 2026. They illustrate how the sites look on different screens. The people and locations are part of the mockups. Keep the original project credits on the linked pages.

`src/components/WebsiteDevices.tsx` fits the separate interface captures to the original display corners and masks the hands, notches and rounded edges. The coordinates are in the original JPEG dimensions. The image builder prepares responsive WebP copies without changing the composition.

| Scene | Supplied JPEG | Screen source |
| --- | --- | --- |
| Tablet · Rebuild | 8315e171e085220f625ebc2f917b2106 | Untold.works Studio. Browser capture of [the live Studio page](https://untold.works/studio) at 1400 × 1050, December 15, 2026. The card still opens the Rebuild service. |
| Dealer guide · Sales and partner portals | Direct capture | C.L. Bailey dealer guide, visual identity. Local `clbailey-brand-bible/portal`, module 02, 1080 × 810. |
| Phone · Music | a8a0c54461bc62be51b23b214048a315 | Lalah Hathaway, Made in Chicago. Existing `lalah-mic-mobile-room-800.webp` from the phone capture documented in `assets/lalah/README.md`. Original media from the artist’s team. |
| Flight · Back end and integrations | ea22daa55a94a20362b3ef043c13e502 | Billiard Factory, 2026 Holiday Gift Guide. Local `bf-holiday-gift-guide-2026/holiday-gift-guide` campaign build, 1300 × 816. Product links in the guide carry campaign tags into the store. AI campaign imagery. |
| Desktop · Public website | 840ae9df2a763692c8b6f4f9d5e4b7d0 | Derrick Hodge website preview. Local `Derrick Hodge_Rebuild/color-of-noize.html`, 1440 × 810 at scroll position 210. |
| Review · Your team | 2f77b78c769c48947ecb00530d1fc062 | Engine Room, Home Field campaign library. Existing capture `assets/platforms/marketing-engine-home-field-assets.png`. |
| Outdoors · Launch | bf0112b2dc2261dbe6851dfe40679cf2 | Succabone Supper Club, chef directory. Local `colonial-supper-club`, chef section, 1320 × 825. |

The five PNGs are browser captures of project pages. The other two screens use the existing website assets. The device photos are separate from the interface evidence. No generated UI or new project attribution is involved.

## Rebuild · What needs to change?

Each choice opens a separate project capture with a link to the work and credits. The iPad uses Joshua’s supplied photo. The phone and laptop settings were generated using [these prompts](rebuild-prompts.md). All three screens come from the actual projects.

| Priority | Setting | Screen source |
| --- | --- | --- |
| Reintroduce the brand | `web-scene-reading.jpg` · Joshua’s original `38cdbc6b0f022a0450b12600e5698ec5.jpg` | Second Son Productions site preview, Derrick Hodge’s profile. The expanded view opens `web-view-ssp-hodge.png`, captured from `secondson-site/artists/derrick-hodge.html` at `029ef5e`, 780 × 1040 at 2×. The card uses a single browser render, `web-scene-ssp-ipad.png`, with the display fitted to the original iPad and the photo framed from y=210 to y=1290. |
| Unify the experience | `web-scene-street.png` · phone | [C.L. Bailey collections](https://clbailey.com/en/collections), 390 × 844 at 2×. |
| Replace aging technology | `web-scene-oak.png` · laptop | Billiard Factory, Skylar product page. `bf-web/docs/readme/pdp.jpg` at `dabfcea91`, 1440 × 900. Joshua directed the rebuild. Brady Stick and the Billiard Factory web team built it. |

## Launch · What’s driving the launch?

Joshua supplied the three device settings as screenshots on December 16, 2026. Each card uses one browser render so its screens and hardware stay aligned during loading. The viewer opens the original browser captures and links to the project credits.

| Priority | Setting | Project capture |
| --- | --- | --- |
| Reposition the brand | Phone · 9.44.33 a.m. | `web-view-succabone-invitation.png` · Succabone Supper Club, the invitation at `#menus` on the homepage. Local `colonial-supper-club` at `2482afd`, 390 × 757 at 2×. Project imagery includes supplied and AI-assisted work. See the case for direction and attribution. |
| Expand into new markets | Tablet and phone · 9.43.59 a.m. | `web-view-clb-home-en.png` · C.L. Bailey [English homepage](https://clbailey.com/en), 834 × 1210. `web-view-clb-new-es.png` · [Spanish homepage](https://clbailey.com/es), Novedades selected, 390 × 784 at 2×. |
| Connect sales and service | Laptop · 9.45.32 a.m. | `web-view-bf-trade.png` · Billiard Factory Designer Registration, 1366 × 900, from the local storefront build at `bf-web/_site/designer-registration.html`. Joshua directed the storefront rebuild. Brady Stick and the Billiard Factory web team built it. |

## Musicians · Where should the music take people?

Joshua supplied three phone settings on December 16, 2026. Each square image is a browser render of the phone with the corresponding project on screen. The expanded view uses the underlying mobile capture at 2×. The project links retain the original credits and status.

| Priority | Supplied setting | Mobile capture |
| --- | --- | --- |
| Create a visual identity | Iridescent case · 10.03.37 a.m. | [Elena Pinderhughes](https://elenapinderhughes.com/) · 390 × 844. Homepage with the portrait, wordmark and listening links visible. |
| Connect the catalog | Street · 10.02.36 a.m. | [Qmillion discography](https://qmillion.netlify.app/discography) · 390 × 789. Black Radio, the mixing credit and the embedded player. |
| Grow a direct audience | Mural · 10.02.18 a.m. | [Lalah Hathaway](https://lalahhathaway.com/socials/) · 390 × 800. Social links and the Stay in touch form. Optional cookies declined. No form was submitted. |

## Your Team · What should your team be able to do?

Joshua supplied the three device settings on December 16, 2026. Each card uses a single browser render. Opening it displays the project capture at its own aspect ratio.

| Priority | Supplied setting | Project capture |
| --- | --- | --- |
| Publish independently | Monitor · 10.08.35 a.m. | Engine Room, Home Field organic schedule. The previously unused view in `assets/platforms/marketing-engine-home-field-social.png` shows story and post scheduling. See the source notes in that directory. |
| Protect the brand | Yellow iMac · 10.12.52 a.m. | C.L. Bailey’s color standards, the palette section of `clbailey-brand-bible/portal` at `df2182b`, 1470 × 984. |
| Bring partners into the work | Tablet and phone · 10.08.50 a.m. | C.L. Bailey’s DownloadsPanel from `clbailey-site` at `cf1fcaa`. Tablet product gallery at 1024 × 759 and mobile logo downloads at 390 × 786, both at 2×. Rendered locally using the project component, catalog and styles. No dealer account, prices or order data appear. |
