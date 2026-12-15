export type StudioPath = '/studio/commercial' | '/studio/catalog' | '/studio/every-month';

type Production = {
  process: string;
  intro: string;
  steps: [title: string, description: string, output: string][];
  toolsTitle: string;
  tools: [skill: string, tool: string, application: string][];
};

type StudioService = Production & {
  name: string;
  plate: string;
  line: string;
  title: string;
  lead: string;
  question: string;
  options: [choice: string, heading: string, approach: string, delivery: string][];
  proof: string;
  brief: string;
};

export const studioMethod: Production = {
  process: 'From brief to release.',
  intro: 'What do you want people to notice, remember or do? That answer guides the concept, the production and the cut you approve for each channel.',
  steps: [
    ['Set the brief', 'We bring brand, creative and media leads together. What should people remember, where will they see it and what should they do next?', 'A creative brief, channel plan and list of deliverables.'],
    ['Choose the idea', 'We develop the concept, write the story and test the look. We decide which moments need a camera, which suit AI and what you already have that we can use.', 'A treatment, reference frames and production plan for approval.'],
    ['Make the work', 'We direct the shoot or build the scenes from approved references. Your team sees the key frames and first edit while we can still change the story.', 'Selected images, a working cut and a record of revisions.'],
    ['Finish for each channel', 'We review the work at the size people will see it. We check the offer, credits, captions, color and sound, then prepare each version for its destination.', 'Approved masters, channel versions and a delivery list your team can check.'],
  ],
  toolsTitle: 'What goes into the frame.',
  tools: [
    ['Creative direction', 'Writing · Storyboards · Art direction', 'We turn the brand idea into decisions about casting, location, composition, type and pace. A treatment gives everyone a common picture of the work before production.'],
    ['Photography and film', 'Camera · Lighting · Sound', 'For a performance, a place or a moment that needs to be documented, we plan the lenses, light, coverage and sound around what will actually happen.'],
    ['AI production', 'Higgsfield · Reference images', 'We develop settings, lighting and motion from approved material. We compare each take to the references, correct details and decide when to return to the camera.'],
    ['Post-production', 'Adobe Premiere · Color · Audio', 'We edit for story and timing, shape the sound and check the grade across shots. We rebuild framing and titles for wide screens, vertical placements and viewing without sound.'],
  ],
};

export const studioServices: Record<StudioPath, StudioService> = {
  '/studio/commercial': {
    name: 'Commercials',
    plate: 'plate-burgundy',
    line: 'Make a brand idea memorable with a campaign film and a family of edits for TV, digital and social.',
    title: 'A story only your brand could tell.',
    lead: 'We develop the concept, write the script and direct the production. From a flagship commercial to a series of short films, we shape the story for the screens where your audience will see it.',
    question: 'What should the film do?',
    options: [
      ['Build recognition', 'Make the brand unmistakable.', 'We look for a visual idea, a sound or a recurring character that people can recognize before the logo appears. We write a story around it and see how the idea holds up in a shorter cut.', 'A campaign treatment, a lead commercial, shorter edits and a recognizable opening or ending you can carry into the next film.'],
      ['Introduce an offer', 'Show the value in action.', 'We identify the moment someone understands why the offer matters. We work backward from that moment to plan the demonstration, the performance and the supporting detail.', 'A launch film, focused feature edits, stills and end cards that match the offer on the destination page.'],
      ['Sustain a campaign', 'Give one story several ways in.', 'We plan scenes that work on their own and together. Different openings, messages and calls to action can speak to new audiences and to people already considering the brand.', 'A series of connected spots, alternate openings, captioned versions and a guide to which cut belongs in each placement.'],
    ],
    process: 'How we direct a commercial.',
    intro: 'The biggest decisions happen before we shoot. You can hear the script, see the visual direction and judge the timing while a change is still a change on paper.',
    steps: [
      ['Find the story', 'We review the audience, the promise, the evidence for it and the media plan. We write the opening, the turn and the moment the brand earns its place in the story.', 'A concept, script and proposed lengths for each placement.'],
      ['See it in sequence', 'We sketch the shots and cut a timed storyboard with a temporary soundtrack. You can judge the pace, see the product in context and flag anything that feels off.', 'A treatment, timed storyboard, casting direction and shot list.'],
      ['Direct the takes', 'We plan what to film, what to create in AI and what to combine in the edit. We check performance, light, continuity and product details from one shot to the next.', 'Selected takes and a first cut for creative and brand review.'],
      ['Finish the campaign', 'We refine the edit, sound, color and titles. Each version gets its own framing and timing. We check captions, required copy and delivery specifications with your media team.', 'A finished master, approved edits, cover frames and files organized by channel.'],
    ],
    toolsTitle: 'Direction, camera and edit.',
    tools: [
      ['Script and timing', 'Storyboards · Timed edits', 'We read lines aloud against the cut and try the opening without sound. A weak beat is easier to fix in the script than after a day on set.'],
      ['Live production', 'Camera · Lenses · Lighting', 'We direct performance and block movement for the edit. We plan wide, close and detail shots so the film can change shape without losing the action.'],
      ['AI cinematography', 'Higgsfield · Still and motion references', 'We set the lens, composition, lighting and movement in the brief for each shot. We approve a still before adding motion, then check the subject, hands, signage and background through the take.'],
      ['Editing and sound', 'Adobe Premiere · Color · Mix', 'We build the rhythm around performance, music and sound design. We check dialogue, captions, graphics and end cards against the requirements of each placement.'],
    ],
    proof: 'From the edit room.',
    brief: 'Tell us what the audience should remember, where the film will run and when it needs to air. A media plan, script or existing footage gives us a place to begin.',
  },
  '/studio/catalog': {
    name: 'Product imagery',
    plate: 'plate-ochre',
    line: 'Give a whole collection a consistent look, from precise product views to scenes that show how people use it.',
    title: 'A visual identity for your entire collection.',
    lead: 'We create product photography, lifestyle scenes and campaign images that work together. Customers can see the details that matter, compare options and picture what they’ll own.',
    question: 'What do buyers need to see?',
    options: [
      ['See the brand', 'Give the collection a signature look.', 'We develop a point of view on lighting, materials, color and composition. We test it on products with different shapes, scales and finishes before committing the collection to one direction.', 'A visual treatment, sample images, styling rules and a shot list for the full collection.'],
      ['Compare products', 'Make the differences easy to see.', 'We match the angle, framing and light across a range. We add closer views wherever finish, construction or scale changes the decision. We plan which images can be shared and which need their own source.', 'Consistent product views, detail images and a file list matched to each product and variant.'],
      ['Picture it in use', 'Show how the product fits into a life.', 'We plan the setting, the people and what is happening in the frame. Scale and contact matter. We check how an object rests, how a person uses it and what the light does to its surface.', 'Campaign images, lifestyle scenes, supporting details and alternate compositions for web, email, retail and social.'],
    ],
    process: 'How we build an image library.',
    intro: 'We agree on the look and identify the product details a buyer will rely on. Your team can judge both before we apply the direction across a catalog.',
    steps: [
      ['Map the range', 'We review the catalog, existing photos, finishes, dimensions and channel needs. We flag missing views and decide where a new photograph will save guesswork.', 'A shot list by product and channel, plus a list of the references we need.'],
      ['Set the art direction', 'We choose representative products, including the ones that are difficult to light or scale. We test the styling, camera position and setting together.', 'A sample set your brand and product teams can approve.'],
      ['Produce and correct', 'We shoot or build the scenes, then compare each result with the original. We review shape, texture, scale, shadows and marks. If a detail cannot be verified, we ask for a better reference.', 'A review gallery with corrections tied to the product record.'],
      ['Prepare the library', 'We finish the approved files and check crops against their final layouts. We name each asset by product, variation and use so it can be found again for the next launch.', 'Full-resolution images, channel crops, a file index and a guide for adding new products.'],
    ],
    toolsTitle: 'What keeps the product true.',
    tools: [
      ['Product photography', 'Camera · Lighting · Reference views', 'We photograph the angles and details that establish shape, finish and scale. For reflective surfaces, we control what the product reflects as carefully as the light falling on it.'],
      ['Art direction', 'Styling · Composition · Shot lists', 'We define surfaces, props, human interaction and the space a designer needs for copy. Each shot has a purpose in the collection.'],
      ['Scene production', 'Higgsfield · AI image generation', 'We build the setting around the reference, then compare the result side by side. We reject a convincing scene if it changes the product.'],
      ['Finishing and delivery', 'Retouching · ImageKit · File organization', 'We check edges, contact shadows and color against approved references. We prepare versions for product pages and campaigns and can organize the library in ImageKit or your existing system.'],
    ],
    proof: 'From reference to final image.',
    brief: 'Share the collection, the channels it needs to serve and a few representative images. Include any details a buyer must be able to see clearly.',
  },
  '/studio/every-month': {
    name: 'Ongoing production',
    plate: 'plate-teal',
    line: 'Give your team a production plan for repeated launches, seasonal campaigns and the work between them.',
    title: 'A creative team for the whole calendar.',
    lead: 'We plan and produce the photography, films and channel versions behind a year of campaigns. Your brand stays recognizable while each launch gets a story of its own.',
    question: 'What sets the pace?',
    options: [
      ['A launch calendar', 'Give each release its own moment.', 'We work back from release dates, connect the stories across launches and schedule creative approvals early. We can develop the next campaign while your team publishes the current one.', 'A rolling production calendar, campaign briefs, launch films, key images and coordinated release files.'],
      ['A steady presence', 'Keep the brand active between campaigns.', 'We build recurring editorial themes around what your audience wants to learn, see or try. We plan the shoots and edits in groups while leaving room for a timely response.', 'A recurring mix of original stills, short films and editorial sequences with a shared library and publishing schedule.'],
      ['Several channels or markets', 'Keep a shared idea across local versions.', 'We identify the story and visual details every version needs to keep. We plan alternate shots, language, offers and approvals with the people responsible for each market.', 'Master creative, channel and market versions, editable end cards where agreed and a release list showing who approves each file.'],
    ],
    process: 'How we run production together.',
    intro: 'We look across your calendar for shoots and stories that can serve several campaigns. Regular reviews give us time to adjust when priorities change.',
    steps: [
      ['Map the calendar', 'We review launches, media commitments, available work and the teams responsible for each date. We mark the moments that deserve original production and the assets worth extending.', 'A calendar with production windows, review dates and owners.'],
      ['Commission each story', 'We write one brief per campaign and agree what each channel needs. We set the concept, visual references and scope before committing time to production.', 'A campaign treatment and a list of files, formats and versions.'],
      ['Produce in parallel', 'We group related shoots, build AI scenes from approved references and cut the films. Reviewers see the lead creative first, then the variations that depend on it.', 'A review set with the current version, feedback and approval status for each piece.'],
      ['Release and learn', 'We deliver the approved files and review what ran with your team. We compare audience response, inquiries or orders where available and carry the next creative question into the next brief.', 'A release library, a record of what ran and a clear decision for the next cycle.'],
    ],
    toolsTitle: 'How we keep the work moving.',
    tools: [
      ['Campaign planning', 'Creative briefs · Editorial calendars', 'We connect the idea to the offer, deadline, format and person responsible. Your team can see what is being made, what is ready and what still needs a decision.'],
      ['Photo and motion', 'Camera production · Higgsfield', 'We plan original shoots around the moments that need them and use AI to explore variations in setting, casting and light. We keep approved references with the work.'],
      ['Channel editing', 'Adobe Premiere · Version control', 'We cut for the pace of each placement and review captions, titles, sound and framing. We keep masters separate from versions with a date, language or offer that will change.'],
      ['Asset management', 'ImageKit · Approval workflows', 'We organize the approved library by campaign and use. We can work inside your existing tools and train the people who will request, review and publish the next round.'],
    ],
    proof: 'Six months of production.',
    brief: 'Send the next few dates on your calendar, the channels you run and who approves the work. We’ll map where to share production and where a new idea deserves its own shoot.',
  },
};
