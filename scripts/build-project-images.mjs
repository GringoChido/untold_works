// Build responsive images from project source files kept in this repository.
import sharp from 'sharp';
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const destination = join(root, 'public/images');
const manifestPath = join(root, 'src/data/images.json');
// Reference photos are separate from the credited projects. Only the two
// social captures need framing to exclude the player controls and border.
const studioReferences = [
  'studio-ochre-backdrop.jpg',
  'studio-orange-set.jpg',
  'studio-blue-portrait.jpg',
  'studio-camera-rig.jpg',
  'studio-live-performance.jpg',
  'studio-yellow-beanie.jpg',
  'studio-skatepark.jpg',
  'studio-brownstone-steps.jpg',
  'studio-red-staircase.jpg',
  'studio-striped-fish.png',
  'studio-chef-detail.png',
  'studio-miniature-set.png',
  'studio-sofa-portrait.png',
  'studio-rude-love-thing.png',
];
const framing = {
  'studio-yellow-beanie.jpg': { left: 31, top: 27, width: 684, height: 798 },
  'studio-brownstone-steps.jpg': { left: 84, top: 180, width: 568, height: 740 },
};
// Pre-rendered scenes keep hands and hardware aligned while the viewer
// loads the original interface capture separately.
const deviceImages = [
  'web-scene-tablet.jpg',
  'web-scene-desktop.jpg',
  'web-scene-flight.jpg',
  'web-scene-review.jpg',
  'web-scene-phone.jpg',
  'web-scene-outdoors.jpg',
  'web-view-clb-identity.png',
  'web-view-color-of-noize.png',
  'web-view-holiday-guide.png',
  'web-view-succabone-chefs.png',
  'web-view-untold-studio.png',
  'web-scene-ssp-ipad.png',
  'web-scene-street.png',
  'web-scene-oak.png',
  'web-view-ssp-hodge.png',
  'web-view-clb-collections.png',
  'web-view-bf-skylar.jpg',
  'web-scene-succabone-phone.png',
  'web-scene-clb-bilingual.png',
  'web-scene-bf-trade.png',
  'web-view-succabone-invitation.png',
  'web-view-clb-home-en.png',
  'web-view-clb-new-es.png',
  'web-view-bf-trade.png',
  'web-scene-elena-phone.png',
  'web-scene-qmillion-phone.png',
  'web-scene-lalah-phone.png',
  'web-view-elena-artist.png',
  'web-view-qmillion-discography.png',
  'web-view-lalah-signup.png',
  'web-scene-engine-publishing.png',
  'web-scene-clb-standards.png',
  'web-scene-clb-partners.png',
  'web-view-clb-palette.png',
  'web-view-clb-dealer-photos.png',
  'web-view-clb-dealer-logos.png',
];
const images = [
  ...deviceImages.map(name => ['assets/websites/devices/' + name, name.slice(0, -4), name]),
  ...studioReferences.map(name => ['assets/studio/references/' + name, name.slice(0, -4), name]),
  ['assets/succabone/homepage.jpg', 'succabone-homepage', 'succabone-homepage.jpg'],
  ['assets/succabone/journal.jpg', 'succabone-journal', 'succabone-journal.jpg'],
  ['assets/succabone/inquiry-current.jpg', 'succabone-inquiry-current', 'succabone-inquiry-current.jpg'],
  ['assets/succabone/social-cocktails.jpg', 'succabone-social-cocktails', 'succabone-social-cocktails.jpg'],
  ['assets/succabone/social-carousel.jpg', 'succabone-social-carousel', 'succabone-social-carousel.jpg'],

  ['assets/platforms/marketing-engine-calendar.png', 'marketing-engine-calendar', 'marketing-engine-calendar.png'],
  ['assets/platforms/marketing-engine-overview.png', 'marketing-engine-overview', 'marketing-engine-overview.png'],
  ['assets/platforms/marketing-engine-home-field-assets.png', 'marketing-engine-home-field-assets', 'marketing-engine-home-field-assets.png'],
  ['assets/platforms/marketing-engine-home-field-briefs.png', 'marketing-engine-home-field-briefs', 'marketing-engine-home-field-briefs.png'],
  ['assets/platforms/marketing-engine-home-field-social.png', 'marketing-engine-home-field-social', 'marketing-engine-home-field-social.png'],
  ['assets/campaigns/cl-bailey-factory-event-still.jpg', 'cl-bailey-factory-event-still', 'cl-bailey-factory-event-still.jpg'],
  ['assets/campaigns/clb-ooh-celebration-la.png', 'clb-ooh-celebration-la', 'clb-ooh-celebration-la.png'],
  ['assets/campaigns/clb-ooh-train-pair.png', 'clb-ooh-train-pair', 'clb-ooh-train-pair.png'],
  ['assets/campaigns/clb-ooh-newspaper.png', 'clb-ooh-newspaper', 'clb-ooh-newspaper.png'],
  ['assets/music/black-radio-experience-stage-clean.png', 'black-radio-experience-stage-clean', 'black-radio-experience-stage-clean.png'],
  ['assets/music/bre-site-desktop.jpg', 'bre-site-desktop', 'bre-site-desktop.jpg'],
  ['assets/music/bre-site-phone.jpg', 'bre-site-phone', 'bre-site-phone.jpg'],
  ['assets/music/bre-festival-lineup.png', 'bre-festival-lineup'],
  ['assets/music/robtober-2026-poster-clean.png', 'robtober-2026-poster-clean', 'robtober-2026-poster-clean.png'],
  ['assets/music/chief-adjuah-live.jpg', 'chief-adjuah-live', 'chief-adjuah-live.jpg'],
  ['assets/music/glasper-london-portrait.jpg', 'glasper-london-portrait', 'glasper-london-portrait.jpg'],
  ['assets/music/blue-note-london-arrivals.jpg', 'blue-note-london-arrivals', 'blue-note-london-arrivals.jpg'],
  ['assets/music/blue-note-london-marquee.jpg', 'blue-note-london-marquee', 'blue-note-london-marquee.jpg'],
  ['assets/music/blue-note-london-opening.jpg', 'blue-note-london-opening', 'blue-note-london-opening.jpg'],
  ['assets/music/blue-note-london-storefront.jpg', 'blue-note-london-storefront', 'blue-note-london-storefront.jpg'],
  ['assets/music/blue-note-la-band.jpg', 'blue-note-la-band', 'blue-note-la-band.jpg'],
  ['assets/music/blue-note-la-keys.jpg', 'blue-note-la-keys', 'blue-note-la-keys.jpg'],
  ['assets/music/blue-note-la-lounge.jpg', 'blue-note-la-lounge', 'blue-note-la-lounge.jpg'],
  ['assets/music/blue-note-la-glasper.jpg', 'blue-note-la-glasper', 'blue-note-la-glasper.jpg'],
  ['assets/music/glasper-r-r-now-still.jpg', 'glasper-r-r-now-still', 'glasper-r-r-now-still.jpg'],
  ['assets/grfp/grfp-home-live.png', 'grfp-home-live', 'grfp-home-live.png'],
  ['assets/home/untold-human-direction-tablet.png', 'untold-human-direction-tablet', 'untold-human-direction-tablet.png'],
  ['assets/home/untold-city-crossing.png', 'untold-city-crossing', 'untold-city-crossing.png'],
  ['assets/home/untold-downtown-hero-clear-street.png', 'untold-downtown-hero-clear-street', 'untold-downtown-hero-clear-street.png'],
  ['assets/websites/blue-note/blue-note-build-plan.png', 'blue-note-build-plan', 'blue-note-build-plan.png'],
  ['assets/websites/blue-note/blue-note-build-stage.png', 'blue-note-build-stage', 'blue-note-build-stage.png'],
  ['assets/websites/blue-note/blue-note-build-opening.jpg', 'blue-note-build-opening', 'blue-note-build-opening.jpg'],
  ['assets/websites/femsa/femsa-history-1991.jpg', 'femsa-history-1991', 'femsa-history-1991.jpg'],
  ['assets/websites/femsa/femsa-history-2012.jpg', 'femsa-history-2012', 'femsa-history-2012.jpg'],
  ['assets/websites/femsa/femsa-history-2013.jpg', 'femsa-history-2013', 'femsa-history-2013.jpg'],
  ['assets/bf-web/bf-showroom-san-antonio.jpg', 'bf-showroom-san-antonio', 'bf-showroom-san-antonio.jpg'],
  ['assets/bf-web/bf-showroom-scottsdale-az.jpg', 'bf-showroom-scottsdale-az', 'bf-showroom-scottsdale-az.jpg'],
  ['assets/bf-web/bf-showroom-las-vegas-nv.jpg', 'bf-showroom-las-vegas-nv', 'bf-showroom-las-vegas-nv.jpg'],
  ['assets/bf-web/bf-fall-opener.webp', 'bf-fall-opener', 'bf-fall-opener.webp'],
  ['assets/bf-web/bf-fall-tunbridge.webp', 'bf-fall-tunbridge', 'bf-fall-tunbridge.webp'],
  ['assets/bf-web/bf-fall-light.webp', 'bf-fall-light', 'bf-fall-light.webp'],
  ['assets/bf-web/bf-fall-rug.webp', 'bf-fall-rug', 'bf-fall-rug.webp'],
  ['assets/bf-web/bf-fall-wall.webp', 'bf-fall-wall', 'bf-fall-wall.webp'],
  ['assets/home/untold-idea-form.png', 'untold-idea-form', 'untold-idea-form.png'],
  ['assets/home/savor-butter.webp', 'savor-butter', 'savor-butter.webp'],
  ['assets/home/bf-mercer-room.jpg', 'bf-mercer-room', 'bf-mercer-room.jpg'],
  ['assets/home/bf-viking-room.jpg', 'bf-viking-room', 'bf-viking-room.jpg'],
  ['assets/home/glasper-blue-note-london.jpg', 'glasper-blue-note-london', 'glasper-blue-note-london.jpg'],
  ['assets/home/savor-plated-dish.webp', 'savor-plated-dish', 'savor-plated-dish.webp'],
  ['assets/tierra/00-cover.png', 'tierra-cover'],
  ['assets/tierra/01-one-build-three-cues.png', 'tierra-line'],
  ['assets/tierra/cascabel-hero.png', 'tierra-cascabel'],
  ['assets/tierra/brasa-hero.png', 'tierra-brasa'],
  ['assets/tierra/cauce-hero.png', 'tierra-cauce'],
  ['assets/tierra/pitch-in-the-room.png', 'tierra-pitch-in-the-room', 'tierra-pitch-in-the-room.png'],
  ['assets/career/nba-entertainment-logo.png', 'nba-entertainment-logo', 'nba-entertainment-logo.png'],
  ['assets/campaigns/preferred-customer-event.png', 'preferred-customer-event'],
  ['assets/platforms/engine-room-studio.png', 'engine-room-studio'],
  ['assets/platforms/engine-room-studio-artwork.png', 'engine-room-studio-artwork'],
  ['assets/campaigns/season-opener-artwork.png', 'season-opener-artwork'],
  ['assets/campaigns/custom-built-phone.png', 'custom-built-phone'],
  ['assets/campaigns/glasper-selected-cover-art.png', 'glasper-selected-cover-art'],
  ['assets/campaigns/glasper-let-go-cover.jpg', 'glasper-let-go-cover'],
  ['assets/campaigns/glasper-code-derivation-cover.jpg', 'glasper-code-derivation-cover'],
  ['assets/concepts/content-factory-concept.png', 'content-factory-concept'],
  ['assets/concepts/off-storis-concept.png', 'off-storis-concept'],
  ['assets/concepts/voztre-concept.png', 'voztre-concept'],
  ['assets/concepts/village-tenders-concept.png', 'village-tenders-concept'],
  ['assets/concepts/release-films-concept.png', 'release-films-concept'],
  ['assets/concepts/blue-note-la-concept.png', 'blue-note-la-concept'],
  ['assets/spring-gallery/collections-live.jpg', 'spring-gallery-collections-live', 'spring-gallery-collections-live.jpg'],
  ['assets/spring-gallery/skylar-pit-lane-live.jpg', 'spring-gallery-skylar-live', 'spring-gallery-skylar-live.jpg'],
  // Card art: crops and film frames chosen for the chain cards.
  ['assets/cards/brand-hub-card.jpg', 'brand-hub-card', 'brand-hub-card.jpg'],
  ['assets/cards/buying-guides-card.jpg', 'buying-guides-card', 'buying-guides-card.jpg'],
  ['assets/cards/c-l-bailey-portal-and-concierge-card.jpg', 'c-l-bailey-portal-and-concierge-card', 'c-l-bailey-portal-and-concierge-card.jpg'],
  ['assets/cards/derrick-hodge-card.jpg', 'derrick-hodge-card', 'derrick-hodge-card.jpg'],
  ['assets/cards/elena-pinderhughes-card.jpg', 'elena-pinderhughes-card', 'elena-pinderhughes-card.jpg'],
  ['assets/cards/engine-room-card.png', 'engine-room-card', 'engine-room-card.png'],
  ['assets/cards/holiday-gift-guide-card.jpg', 'holiday-gift-guide-card', 'holiday-gift-guide-card.jpg'],
  ['assets/cards/kibok-coffee-card.jpg', 'kibok-coffee-card', 'kibok-coffee-card.jpg'],
  ['assets/cards/lalah-hathaway-card.jpg', 'lalah-hathaway-card', 'lalah-hathaway-card.jpg'],
  ['assets/cards/landing-pages-card.jpg', 'landing-pages-card', 'landing-pages-card.jpg'],
  ['assets/cards/lexington-billiards-and-spas-card.jpg', 'lexington-billiards-and-spas-card', 'lexington-billiards-and-spas-card.jpg'],
  ['assets/cards/noxguard-card.jpg', 'noxguard-card', 'noxguard-card.jpg'],
  ['assets/cards/paperboy-card.jpg', 'paperboy-card', 'paperboy-card.jpg'],
  ['assets/cards/preferred-customer-event-card.png', 'preferred-customer-event-card', 'preferred-customer-event-card.png'],
  ['assets/cards/product-films-card.jpg', 'product-films-card', 'product-films-card.jpg'],
  ['assets/cards/regal-billiards-card.jpg', 'regal-billiards-card', 'regal-billiards-card.jpg'],
  ['assets/cards/robert-glasper-blue-note-card.jpg', 'robert-glasper-blue-note-card', 'robert-glasper-blue-note-card.jpg'],
  ['assets/cards/succabone-supper-club-card.jpg', 'succabone-supper-club-card', 'succabone-supper-club-card.jpg'],
  ['assets/cards/we-were-here-card.jpg', 'we-were-here-card', 'we-were-here-card.jpg'],
  // Colour-corrected crops of the campaigns' own artwork (the banners carry a dark overlay).
  ['assets/cards/season-opener-kickoff.jpg', 'season-opener-kickoff', 'season-opener-kickoff.jpg'],
  ['assets/cards/grfp-showroom.jpg', 'grfp-showroom', 'grfp-showroom.jpg'],
  ['assets/cards/pce-october-ball.jpg', 'pce-october-ball', 'pce-october-ball.jpg'],
  // NorCal Cannabis Company launch film, We Were Here (2019): a frame from YouTube's preview images of Joshua's upload.
  ['assets/films/we-were-here-farm.jpg', 'we-were-here-farm', 'we-were-here-farm.jpg'],
  ['assets/films/new-arrivals-film.png', 'new-arrivals-film'],
  ['assets/content-factory/content-factory-orbis-post.png', 'content-factory-orbis-post'],
  ['assets/content-factory/content-factory-brass-or-silver-story.png', 'content-factory-brass-or-silver-story'],
  ['assets/content-factory/content-factory-table-is-set.png', 'content-factory-table-is-set'],
  ['assets/content-factory/content-factory-pull-up-a-chair.png', 'content-factory-pull-up-a-chair'],
  ['assets/content-factory/content-factory-let-the-room-breathe.png', 'content-factory-let-the-room-breathe'],
  ['assets/content-factory/content-factory-library.png', 'content-factory-library'],
  ['assets/content-factory/content-factory-open-sky.png', 'content-factory-open-sky'],
  ['assets/content-factory/content-factory-after-dinner.png', 'content-factory-after-dinner'],
  ['assets/content-factory/content-factory-will-it-fit-story.png', 'content-factory-will-it-fit-story'],
  ['assets/content-factory/content-factory-bench-or-chair-story.png', 'content-factory-bench-or-chair-story'],
  ['assets/content-factory/content-factory-nine-or-twelve-story.png', 'content-factory-nine-or-twelve-story'],
  ['assets/content-factory/content-factory-reel-poster.png', 'content-factory-reel-poster'],
  // OMI brand video (Joshua directed, 2024), frame from the 1920x1080 master in his OMI Rebranding folder.
  ['assets/films/omi-brand-film.jpg', 'omi-brand-film', 'omi-brand-film.jpg'],
  // Color of Noize film (Joshua shot and edited), frame from his YouTube upload.
  ['assets/films/color-of-noize-carnegie.jpg', 'color-of-noize-carnegie', 'color-of-noize-carnegie.jpg'],
  // C.L. Bailey Factory Event film (AI), the man walking past the corner market: the case page's lead image.
  ['assets/films/factory-event-bodega.jpg', 'factory-event-bodega', 'factory-event-bodega.jpg'],
  // OMI brand video, the starter motor close-up at 29 s, cropped to 16:10 for the case page's opening image.
  ['assets/films/omi-starter-motor.jpg', 'omi-starter-motor', 'omi-starter-motor.jpg'],
  // December 2026 card re-art-direction: crops of each project's own film frames, photography and campaign art.
  ['assets/cards/spring-gallery-fall-rug.jpg', 'spring-gallery-fall-rug', 'spring-gallery-fall-rug.jpg'],
  ['assets/cards/noxguard-crane-crew.jpg', 'noxguard-crane-crew', 'noxguard-crane-crew.jpg'],
  ['assets/cards/c-l-bailey-portal-shuffleboard.jpg', 'c-l-bailey-portal-shuffleboard', 'c-l-bailey-portal-shuffleboard.jpg'],
  ['assets/cards/brand-hub-showroom.jpg', 'brand-hub-showroom', 'brand-hub-showroom.jpg'],
  ['assets/cards/glasper-r-r-now-trumpet.jpg', 'glasper-r-r-now-trumpet', 'glasper-r-r-now-trumpet.jpg'],
  // December 9, 2026: Joshua's pick for the music card, the R+R=NOW release film at 0:19 of the 27-second preview.
  ['assets/cards/glasper-r-r-now-selfie.jpg', 'glasper-r-r-now-selfie', 'glasper-r-r-now-selfie.jpg'],
  ['assets/cards/we-were-here-planting.jpg', 'we-were-here-planting', 'we-were-here-planting.jpg'],
  ['assets/cards/product-films-craftsman.jpg', 'product-films-craftsman', 'product-films-craftsman.jpg'],
  ['assets/cards/lalah-hathaway-neon.jpg', 'lalah-hathaway-neon', 'lalah-hathaway-neon.jpg'],
  ['assets/cards/buying-guides-pit-lane.jpg', 'buying-guides-pit-lane', 'buying-guides-pit-lane.jpg'],
  ['assets/cards/succabone-shared-table.jpg', 'succabone-shared-table', 'succabone-shared-table.jpg'],
  // Succabone's live homepage, December 2026, from Joshua's screenshot: the Websites card shows the site itself.
  ['assets/cards/succabone-home-live.jpg', 'succabone-home-live', 'succabone-home-live.jpg'],
  ['assets/cards/savor-glaze.jpg', 'savor-glaze', 'savor-glaze.jpg'],
  ['assets/cards/labor-day-ball-set.jpg', 'labor-day-ball-set', 'labor-day-ball-set.jpg'],
  ['assets/cards/landing-pages-waterfront-skater.jpg', 'landing-pages-waterfront-skater', 'landing-pages-waterfront-skater.jpg'],
  ['assets/cards/engine-room-factory-cafe.jpg', 'engine-room-factory-cafe', 'engine-room-factory-cafe.jpg'],
  ['assets/cards/omi-brand-film-chassis.jpg', 'omi-brand-film-chassis', 'omi-brand-film-chassis.jpg'],
  ['assets/cards/data-studio-holiday-cue.jpg', 'data-studio-holiday-cue', 'data-studio-holiday-cue.jpg'],
  // December 2026 no-repeat pass: every card photo appears only on its own project page.
  ['assets/cards/glasper-at-sea-neon.jpg', 'glasper-at-sea-neon', 'glasper-at-sea-neon.jpg'],
  ['assets/cards/data-studio-city-crossing.jpg', 'data-studio-city-crossing', 'data-studio-city-crossing.jpg'],
  ['assets/cards/clb-brand-bible-skylar.jpg', 'clb-brand-bible-skylar', 'clb-brand-bible-skylar.jpg'],
  ['assets/cards/engine-room-street-dog.jpg', 'engine-room-street-dog', 'engine-room-street-dog.jpg'],
  ['assets/cards/buying-guides-eye-level.jpg', 'buying-guides-eye-level', 'buying-guides-eye-level.jpg'],
  ['assets/cards/we-were-here-crosswalk.jpg', 'we-were-here-crosswalk', 'we-were-here-crosswalk.jpg'],
  ['assets/cards/succabone-cocktails.jpg', 'succabone-cocktails', 'succabone-cocktails.jpg'],
  ['assets/cards/labor-day-sale-couple.jpg', 'labor-day-sale-couple', 'labor-day-sale-couple.jpg'],
  ['assets/cards/paperboy-throw.jpg', 'paperboy-throw', 'paperboy-throw.jpg'],
  ['assets/cards/we-were-here-street.jpg', 'we-were-here-street', 'we-were-here-street.jpg'],
  // Film posters that are not also a cut in the home loop.
  ['assets/films/color-of-noize-violin.jpg', 'color-of-noize-violin', 'color-of-noize-violin.jpg'],
  ['assets/films/omi-brand-film-ride.jpg', 'omi-brand-film-ride', 'omi-brand-film-ride.jpg'],
  // The first frame of the Blue Note London opening-night loop, cut from the launch team's footage (Drive folder NEW LONDON, December 9, 2026).
  ['assets/films/blue-note-london-opening-night-poster.jpg', 'blue-note-london-opening-night-poster', 'blue-note-london-opening-night-poster.jpg'],
  ['assets/campaigns/clb-ooh-trestle-street.png', 'clb-ooh-trestle-street', 'clb-ooh-trestle-street.png'],  // The Studio, December 2026: frames and stills from Joshua's own Higgsfield account (see assets/README.md), and
  // a black-and-white frame from the R+R=NOW release film he directed, shot and edited, and first frames of the Studio loops.
  ['assets/studio/studio-reel-poster.jpg', 'studio-reel-poster', 'studio-reel-poster.jpg'],
  ['assets/studio/studio-paperboy-tile-poster.jpg', 'studio-paperboy-tile-poster', 'studio-paperboy-tile-poster.jpg'],
  ['assets/studio/studio-times-square-poster.jpg', 'studio-times-square-poster', 'studio-times-square-poster.jpg'],
  ['assets/studio/studio-fe-corner-still.jpg', 'studio-fe-corner-still', 'studio-fe-corner-still.jpg'],
  ['assets/studio/studio-fe-corner-poster.jpg', 'studio-fe-corner-poster', 'studio-fe-corner-poster.jpg'],
  ['assets/studio/studio-cards-catalog.jpg', 'studio-cards-catalog', 'studio-cards-catalog.jpg'],
  ['assets/studio/studio-cards-table.jpg', 'studio-cards-table', 'studio-cards-table.jpg'],
  ['assets/studio/studio-airhockey-catalog.jpg', 'studio-airhockey-catalog', 'studio-airhockey-catalog.jpg'],
  ['assets/studio/studio-airhockey-first.jpg', 'studio-airhockey-first', 'studio-airhockey-first.jpg'],
  ['assets/studio/studio-month-06.jpg', 'studio-month-06', 'studio-month-06.jpg'],
  ['assets/studio/studio-month-07.jpg', 'studio-month-07', 'studio-month-07.jpg'],
  ['assets/studio/studio-month-08.jpg', 'studio-month-08', 'studio-month-08.jpg'],
  ['assets/studio/studio-month-09.jpg', 'studio-month-09', 'studio-month-09.jpg'],
  ['assets/studio/studio-month-10.jpg', 'studio-month-10', 'studio-month-10.jpg'],
  ['assets/studio/studio-month-11.jpg', 'studio-month-11', 'studio-month-11.jpg'],
  ['assets/studio/studio-camera-reach.jpg', 'studio-camera-reach', 'studio-camera-reach.jpg'],
  ['assets/studio/studio-camera-reel-poster.jpg', 'studio-camera-reel-poster', 'studio-camera-reel-poster.jpg'],
  ['assets/studio/studio-succabone-poster.jpg', 'studio-succabone-poster', 'studio-succabone-poster.jpg'],
  // Film cards on the case pages whose films now play in the Studio: frames that appear nowhere else.
  ['assets/studio/studio-fe-truck.jpg', 'studio-fe-truck', 'studio-fe-truck.jpg'],
  ['assets/studio/studio-holiday-rug.jpg', 'studio-holiday-rug', 'studio-holiday-rug.jpg'],
  // The Studio's film cards: one frame from each film, cropped 4:5, shown nowhere else.
  ['assets/studio/films/studio-film-factory-event.jpg', 'studio-film-factory-event', 'studio-film-factory-event.jpg'],
  ['assets/studio/films/studio-film-paperboy.jpg', 'studio-film-paperboy', 'studio-film-paperboy.jpg'],
  ['assets/studio/films/studio-film-shoot-pool.jpg', 'studio-film-shoot-pool', 'studio-film-shoot-pool.jpg'],
  ['assets/studio/films/studio-film-custom-built.jpg', 'studio-film-custom-built', 'studio-film-custom-built.jpg'],
  ['assets/studio/films/studio-film-succabone.jpg', 'studio-film-succabone', 'studio-film-succabone.jpg'],
  ['assets/studio/films/studio-film-black-friday.jpg', 'studio-film-black-friday', 'studio-film-black-friday.jpg'],
  ['assets/studio/films/studio-film-holiday.jpg', 'studio-film-holiday', 'studio-film-holiday.jpg'],
  ['assets/studio/films/studio-film-we-were-here.jpg', 'studio-film-we-were-here', 'studio-film-we-were-here.jpg'],
  ['assets/studio/films/studio-film-r-r-now.jpg', 'studio-film-r-r-now', 'studio-film-r-r-now.jpg'],
  ['assets/studio/films/studio-film-omi.jpg', 'studio-film-omi', 'studio-film-omi.jpg'],
  ['assets/studio/films/studio-film-new-arrivals.jpg', 'studio-film-new-arrivals', 'studio-film-new-arrivals.jpg'],
];

await mkdir(destination, { recursive: true });

// Crop the existing Studio screenshot to its actual top work surface for the
// 16:10 portfolio frame. The full original remains available above.
await sharp(join(root, 'assets/platforms/engine-room-studio.png'))
  .extract({ left: 0, top: 0, width: 1440, height: 900 })
  .png()
  .toFile(join(root, 'assets/platforms/engine-room-studio-artwork.png'));

// Keep source artwork intact inside an editorial 16:10 canvas. The campaign
// banner contains text across its full width, so cropping would remove copy.
const seasonBanner = await sharp(join(root, 'assets/campaigns/season-opener-banner.jpg'))
  .resize({ width: 1500 })
  .toBuffer();
const seasonRules = Buffer.from('<svg width="1600" height="1000" xmlns="http://www.w3.org/2000/svg"><path d="M50 171 H1550 M50 829 H1550" stroke="#B89A58" stroke-width="2"/><circle cx="50" cy="171" r="5" fill="#B89A58"/><circle cx="1550" cy="829" r="5" fill="#B89A58"/></svg>');
await sharp({ create: { width: 1600, height: 1000, channels: 3, background: '#14352A' } })
  .composite([
    { input: seasonBanner, left: 50, top: 226 },
    { input: seasonRules, left: 0, top: 0 },
  ])
  .png()
  .toFile(join(root, 'assets/campaigns/season-opener-artwork.png'));

// These are two verified releases from the four-record case. Do not substitute
// the similarly named Black Radio Recovered remix cover for Black Radio III.
const releaseRules = Buffer.from('<svg width="1200" height="750" xmlns="http://www.w3.org/2000/svg"><path d="M60 88 H1140 M60 662 H1140" stroke="#B89A58" stroke-width="2"/><path d="M600 115 V635" stroke="#B89A58" stroke-width="1" opacity=".6"/></svg>');
await sharp({ create: { width: 1200, height: 750, channels: 3, background: '#1D252D' } })
  .composite([
    { input: join(root, 'assets/campaigns/glasper-let-go-cover.jpg'), left: 85, top: 125 },
    { input: join(root, 'assets/campaigns/glasper-code-derivation-cover.jpg'), left: 615, top: 125 },
    { input: releaseRules, left: 0, top: 0 },
  ])
  .png()
  .toFile(join(root, 'assets/campaigns/glasper-selected-cover-art.png'));

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
for (const [file, base, manifestKey] of images) {
  const image = sharp(join(root, file));
  const crop = framing[manifestKey];
  if (crop) image.extract(crop);
  const { width, height } = crop ?? await image.metadata();
  const reference = studioReferences.includes(manifestKey) || deviceImages.includes(manifestKey) || base === 'bre-festival-lineup';
  if (reference) image.keepIccProfile();
  if (!width || !height) throw new Error(`Missing image dimensions: ${file}`);
  const widths = [...new Set([480, 800, 1200, 1600, 2400, Math.min(width, 2400)].filter((value) => value <= width))].sort((a, b) => a - b);
  for (const target of widths) {
    await image.clone()
      .resize({ width: target, withoutEnlargement: true })
      .webp(reference ? { quality: 86, effort: 6, smartSubsample: true } : { quality: 82, effort: 5 })
      .toFile(join(destination, `${base}-${target}.webp`));
  }
  // Source photos stay in assets/; remove older oversized web copies so they
  // cannot be shipped by a later deploy after changing the responsive set.
  for (const existing of await readdir(destination)) {
    const match = existing.match(new RegExp(`^${base}-(\\d+)\\.webp$`));
    if (match && !widths.includes(Number(match[1]))) await unlink(join(destination, existing));
  }
  manifest[manifestKey ?? `${base}.png`] = { base, width, height, widths };
  console.log(`${file} → ${base}: ${widths.join(', ')}`);
}
// The narrow hero uses the same framing as the desktop image's mobile crop,
// without downloading the parts that are outside the mobile viewport.
for (const width of [480, 700]) {
  await sharp(join(root, 'assets/home/untold-downtown-hero-clear-street.png'))
    .extract({ left: 603, top: 0, width: 700, height: 941 })
    .resize({ width })
    .webp({ quality: 77, effort: 5 })
    .toFile(join(destination, `untold-downtown-hero-clear-street-mobile-${width}.webp`));
}
// Frame the man and his phone between the passing commuters on narrow layouts.
for (const width of [480, 800, 1200]) {
  const source = sharp(join(root, 'assets/home/untold-city-crossing.png'));
  const { height } = await source.metadata();
  await source.extract({ left: 625, top: 0, width: 1200, height })
    .resize({ width })
    .webp({ quality: 82, effort: 5 })
    .toFile(join(destination, `untold-city-crossing-mobile-${width}.webp`));
}
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(manifestPath, JSON.stringify(sorted, null, 1) + '\n');
