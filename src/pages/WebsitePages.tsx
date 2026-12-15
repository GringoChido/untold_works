import { Link } from 'react-router-dom';
import { WebsitePage } from './WebsitePage';
import { LaunchOffer, PublishingPractice, RebuildCheck } from './WebsiteSamples';

export const WebsiteRebuild = () => (
  <WebsitePage
    path="/websites/rebuild"
    title="Rebuild"
    problem="The page that brings in the most calls is eight years old. How do you replace it without losing that business?"
    help="I find the pages that bring you business, fix the parts that cost you inquiries and plan the move around your busiest days."
    email={{
      subject: 'Rebuilding my website',
      action: 'Send me your site',
      brief: 'Send the web address, a page that earns its keep and one thing customers still call you to explain. If the site has to be ready before your busy season, tell me when that starts.',
    }}
    method={{
      title: 'A plan for the move.',
      takeaway: {
        title: 'Test one old link before you move',
        label: 'Copy the migration checklist',
        lines: [
          '1. Save the link from an old customer email.',
          '2. Record what the visitor expects to find.',
          '3. Match it to the exact page on the new site.',
          '4. Test the original link after the switch.',
          '5. Complete the task and verify the result with the person who receives it.',
        ],
      },
      intro: 'Bring a recent inquiry and the link that started it. I’ll ask the person who answered what the customer already knew and what they still needed help with.',
      steps: [
        {
          title: 'Find what pays its way.',
          work: 'I look at the pages people arrive on, the searches that led them there and the calls, forms or orders that followed. A low-traffic parts guide can earn its place if every technician sends it to customers.',
          output: 'A page inventory marked keep, rewrite, combine or retire, with the reason for each call.',
        },
        {
          title: 'Rebuild the hardest page first.',
          work: 'If a visitor needs a quote, we work on the service page where they decide to ask. I rewrite the offer, show the service area and build a mobile version. I ask someone new to try it without coaching.',
          output: 'A working preview to try on your phone before we repeat the design across the site.',
        },
        {
          title: 'Account for every old address.',
          work: 'I map each changed address to the closest useful replacement. The printed QR code, the PDF a dealer saved and the Spanish link in a sales email all go on the test list. We agree who can switch back if a critical check fails.',
          output: 'An old-to-new address map, a launch checklist and a fallback plan.',
        },
        {
          title: 'Check the business on the other side.',
          work: 'On launch day we follow a real link through a test inquiry or order. Afterward I compare search visits, errors and completed requests with the earlier site. If visits hold and requests drop, I start with the form and the devices people used.',
          output: 'A before-and-after comparison and a list of the next fixes, in order.',
        },
      ],
    }}
    tools={{
      title: 'What I look for in the data.',
      items: [
        ['Find the missing entrance.', 'Google Search Console', 'I compare queries and landing pages. A drop for a single service sends me to that address, its redirect and the page Google can read.'],
        ['Separate clicks from leads.', 'Google Analytics 4 + your CRM', 'A tap on “Get a quote” is a sign of interest. I check the successful submission separately and look for the matching request on the sales side.'],
        ['Test the phone experience.', 'PageSpeed Insights + Chrome', 'I check when the main image appears, how quickly controls respond and whether a late banner moves the button. Then I repeat the task on a phone.'],
        ['Rehearse the switch.', 'GitHub + Netlify', 'For a custom build I use version history and a separate preview. Your team can test a release while the current site keeps taking inquiries.'],
      ],
    }}
    feature={{
      project: 'Billiard Factory',
      to: '/work/off-storis',
      headline: 'Will it fit in my room?',
      copy: 'A pool table shopper needs to know how much room is left for the shot. The new storefront uses room dimensions, style, finish and budget to narrow the choice. I directed the rebuild and move to Shopify Plus. Brady Stick and the Billiard Factory web team built it.',
      link: 'Explore the storefront',
    }}
    moreWork={
      <div className="ws-evidence">
        <h3>When the navigation was the problem.</h3>
        <div>
          <p>For Coca-Cola FEMSA, journalists, shareholders and job seekers needed different routes through the same corporate material. I led the redesign for Ingenia, from audience workshops through launch and training the people who would publish the next update.</p>
          <Link className="pf-link" to="/work/coca-cola-femsa">See the Coca-Cola FEMSA redesign <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    }
    questions="Before you switch."
  >
    <RebuildCheck />
  </WebsitePage>
);

export const WebsiteLaunch = () => (
  <WebsitePage
    path="/websites/launch"
    title="Launch"
    problem="You can explain the business in person. What do you send someone who’s never met you?"
    help="I shape the offer, write and design your first site, and make the launch content that brings people to the right page."
    email={{
      subject: 'Launching my first website',
      action: 'Plan a launch',
      brief: 'Tell me what you’re opening, who you’d love to serve first and when you want to take orders. A voice note, a menu or a picture of what you make is enough to start.',
    }}
    method={{
      title: 'From a conversation to opening day.',
      takeaway: {
        title: 'Try this with a first customer',
        label: 'Copy the interview questions',
        lines: [
          'Show them the first screen without explaining it. Ask these questions and write down their exact words.',
          'What do you think you can get here?',
          'What would you need to know before paying?',
          'Where would you tap next?',
          'What do you expect to happen when you do?',
        ],
      },
      intro: 'You know what the first customer will ask. I’ll get those answers out of your head, onto the page and into the invitation you send out.',
      steps: [
        {
          title: 'Make the first offer specific.',
          work: 'Tell me about the last person who asked what you do. I turn that conversation into a headline, an example of the work and one clear action. We decide which promises you’re ready to make in public.',
          output: 'A one-page brief with the audience, offer, evidence, main action and opening date.',
        },
        {
          title: 'Give people something to recognize.',
          work: 'I try the type, colors, words and images on a phone screen and a launch post side by side. A real sample, the process or the people doing the work can answer a buyer’s doubts before you have reviews.',
          output: 'A visual direction, the opening copy and a working page you can show a prospective customer.',
        },
        {
          title: 'Rehearse the first order.',
          work: 'I connect the domain, build the pages and set up the booking, store or inquiry route. We try a good request, a missing detail and a sold-out or unavailable option. The person doing the work checks what comes through.',
          output: 'A tested customer path, the confirmation message and instructions for handling the first response.',
        },
        {
          title: 'Give the announcement somewhere to land.',
          work: 'I plan the opening email, social pieces and follow-up around the same offer. Each link opens the page that delivers what the post promised. After launch, we use actual questions and completed bookings to choose the next edit.',
          output: 'The agreed launch assets, a publishing calendar and a way to track which invitations bring people in.',
        },
      ],
    }}
    tools={{
      title: 'What belongs in your launch.',
      items: [
        ['Try the story on a phone.', 'ChatGPT + Claude Code', 'I use your notes to explore headlines, then code a preview you can tap through. You check the offer, tone and details against what you can deliver.'],
        ['Show what people will get.', 'Photography, film + Higgsfield', 'I plan what needs to be photographed, what you already have and where AI can illustrate a concept. An actual product, space or person gets checked against the original.'],
        ['Choose the right checkout.', 'Shopify or your booking tool', 'A product needs stock, shipping and a receipt. A class needs a seat count. If each job needs a quote, I build an inquiry that gives you enough detail to reply.'],
        ['See what brought them in.', 'Business Profile + GA4', 'For a local business, I check that hours, services and booking links agree across Google and the site. Tagged launch links help separate email visits from social visits.'],
      ],
    }}
    feature={{
      project: 'Succabone Supper Club',
      to: '/work/succabone-supper-club',
      headline: 'Who’s cooking at your place?',
      copy: 'A host meets the chefs and sends the date, location and guest count. The menu and quote come next. I designed and built the live 14-page site with four chef profiles and a journal. I worked with supplied photography, used AI for image work and prepared 28 social pieces for launch.',
      link: 'See the site and launch kit',
    }}
    moreWork={
      <div className="ws-evidence">
        <h3>What if your customer buys by the truckload?</h3>
        <div>
          <p>For Noxguard, distributors and fleet buyers had to recognize the product in the warehouse and on the road. I delivered the rebrand, website and photo and video campaign with their team. The packaging and fleet designs in the case are concepts.</p>
          <Link className="pf-link" to="/work/noxguard">See Noxguard <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    }
    questions="Getting ready to open."
  >
    <LaunchOffer />
  </WebsitePage>
);

export const WebsiteTeam = () => (
  <WebsitePage
    path="/websites/your-team"
    title="Your team"
    problem="Friday’s promotion is ready. The one person who can update the homepage is on vacation."
    help="I build reusable page layouts and train your team on real changes, from the first AI draft to approval, publishing and taking an offer down."
    email={{
      subject: 'Running our website in-house',
      action: 'Discuss training',
      brief: 'Send a page and tell me where the last edit got stuck. What does your team use today, and who would you like to handle the next update?',
    }}
    method={{
      title: 'The second edit is the test.',
      takeaway: {
        title: 'A prompt for reviewing an offer',
        label: 'Copy the AI prompt',
        lines: [
          'Compare the draft below with the approved terms. Flag changed prices, dates, time zones, locations, products and exclusions. Quote both versions for each difference. Mark missing details as unknown. Leave the draft unchanged.',
          'Approved terms [paste public offer here]',
          'Draft [paste customer copy here]',
        ],
      },
      intro: 'Bring the person who writes the offer and the person who approves it. We’ll use the last change that took too long and the next one on your calendar.',
      steps: [
        {
          title: 'Watch one update happen.',
          work: 'I follow the request from the first email to the live page. We look for the missing photo, the approval buried in a chat or a routine edit that requires someone with access to the whole site.',
          output: 'A map of who drafts, who checks, who publishes and who covers an absence.',
        },
        {
          title: 'Turn a good page into a template.',
          work: 'I build around the parts your editors should be able to change, like the offer, end time, image and destination. The type, cropping rules and phone layout stay consistent. We separate routine edits from changes to payments or code.',
          output: 'A reusable layout, an approved example and a list of changes that need technical help.',
        },
        {
          title: 'Practice publishing and recovery.',
          work: 'I demonstrate one edit in preview. Your editor repeats it with a different offer, a colleague checks it on a phone and we deliberately undo the change. We also check connected forms and pricing rules.',
          output: 'A publishing checklist, reusable prompts, a review step and illustrated recovery instructions for your platform.',
        },
        {
          title: 'Hand the next one to a colleague.',
          work: 'A second person works through the guide while I observe. Every question they have to ask me is a place to improve the instructions. We agree who handles software updates, backups and exceptions after training.',
          output: 'A guide tested by your backup editor and a maintenance plan with names beside the tasks.',
        },
      ],
    }}
    tools={{
      title: 'Who controls what?',
      items: [
        ['Write from the approved offer.', 'ChatGPT', 'I teach editors to supply the source, an example in your voice and a list of facts that must stay exact. The draft comes back with missing details called out for review.'],
        ['Give editors the right access.', 'Your CMS or Shopify', 'We check what each account can actually change. A person updating product descriptions needs a different set of controls from the person managing checkout.'],
        ['Review the page together.', 'Netlify previews + GitHub', 'On custom sites, the team can open a preview link and review the change on a phone. The technical owner can inspect the revision and track approval before publishing.'],
        ['Check what went live.', 'Browser + order or lead record', 'A reviewer opens the public link outside the editor, tries the button, finds the resulting record and checks the end date. Someone owns the follow-up even when the regular editor is away.'],
      ],
    }}
    feature={{
      project: 'Engine Room · Billiard Factory',
      to: '/work/engine-room',
      headline: 'Which version is approved?',
      copy: 'I designed and built Engine Room with Claude Code so the marketing team can find the campaign brief, artwork, owner, approvals and dates together. I also designed and directed Content Factory, which the Billiard Factory team built. A person approves the posts.',
      link: 'Look inside Engine Room',
    }}
    moreWork={
      <div className="ws-evidence">
        <h3>One layout the team could carry forward.</h3>
        <div>
          <p>Untold.works supplied the Labor Day creative direction and page template. The Billiard Factory team wrote the search copy, built the page and adapted the layout for other campaigns.</p>
          <Link className="pf-link" to="/work/landing-pages">See the campaign pages <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">Billiard Factory &amp; C.L. Bailey <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    }
    questions="Planning the handoff."
  >
    <PublishingPractice />
  </WebsitePage>
);
