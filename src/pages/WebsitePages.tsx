import { Link } from 'react-router-dom';
import { WebsiteDeliverables, WebsiteExample, WebsitePage } from './WebsitePage';

export const WebsiteRebuild = () => (
  <WebsitePage
    path="/websites/rebuild"
    title="Rebuild"
    problem="You still get calls from a page nobody on your team knows how to edit."
    help="I trace what brings people in, rebuild the parts that slow them down and check that a customer can still find you through an old link."
    email={{
      subject: 'Rebuilding my website',
      action: 'Send me your current site',
      brief: 'Send your web address, one page that still brings you business and one thing you wish you could change yourself. Tell me if a busy season or a launch sets the date.',
    }}
    feature={{
      project: 'Billiard Factory',
      to: '/work/off-storis',
      headline: 'Will it fit in my room?',
      copy: 'A shopper can love a pool table and still have no idea if there’s room to play. The new storefront asks about the room, style, finish and budget, then recommends three tables. I directed the rebuild and move to Shopify Plus. Brady Stick and the Billiard Factory web team built it.',
      link: 'Explore the storefront',
    }}
    faq={{
      title: 'Before you switch.',
      intro: 'If a customer can still book a job through a page you published eight years ago, I want to know how they got there.',
      plate: 'oxblood',
    }}
  >
    <WebsiteDeliverables
      title="What’s worth keeping?"
      intro="Show me the page you send to customers after a phone call. It’s often a better place to start a redesign than the homepage."
      items={[
        ['Keep the useful pages.', 'I compare search visits, calls and inquiries with the pages your staff actually uses. A parts guide with a handful of visits can be essential if every service technician sends it to customers.'],
        ['Rewrite the hard parts.', '“Do you come out this far?” If that’s the first question on every call, the service area belongs beside the estimate button. I use AI to build a working preview so you can try the change on your phone.'],
        ['Retire the duplicates.', 'When three pages describe the same service, I bring the useful details together, choose the address to keep and map the old links to it. You can review each move before anything goes live.'],
      ]}
    />

    <WebsiteExample
      title="Follow one old link."
      intro="Imagine a customer opening last year’s estimate email on a phone. The link goes straight to a service you’ve since renamed. Here’s how I’d test the move."
      items={[
        ['The old address', 'I open the exact link from the email. It should take me straight to the service under its new name. I check the printed QR code and the link in your business listing, too.'],
        ['The new page', 'I check the service area, examples of recent work and what a quote includes. If you serve customers in two languages, I follow the same route in English and Spanish.'],
        ['The inquiry', 'I send a test request. The person who quotes the work checks the details in their inbox or sales system and replies. A thank-you screen only tells us half the story.'],
        ['After the switch', 'I look for broken links and compare visits and completed requests with the old site. If the page still gets traffic but inquiries fall off, we have a specific form, device and path to investigate.'],
      ]}
    >
      <p>For Coca-Cola FEMSA, a journalist, a shareholder and a job seeker each needed a different way in. I led the redesign for Ingenia, from workshops with the internal teams through launch and publishing training.</p>
      <Link className="pf-link" to="/work/coca-cola-femsa">See the Coca-Cola FEMSA redesign <span aria-hidden="true">→</span></Link>
    </WebsiteExample>
  </WebsitePage>
);

export const WebsiteLaunch = () => (
  <WebsitePage
    path="/websites/launch"
    title="Launch"
    problem="You can explain the business in person. What do you send someone who’s never met you?"
    help="I turn the way you talk about your work into a first website, a look people recognize and an invitation they can act on the day you open."
    email={{
      subject: 'Launching my first website',
      action: 'Tell me what you’re opening',
      brief: 'What are you opening, who’s your first customer and what should they be able to do on day one? Send an opening date if you have one. A voice note or a rough menu works, too.',
    }}
    feature={{
      project: 'Succabone Supper Club',
      to: '/work/succabone-supper-club',
      headline: 'Dinner for twelve. At your place.',
      copy: 'Before a host asks for a quote, they want to know who’s cooking and how the evening will work. I wrote, designed and built a 14-page site with four chef profiles and a journal. The site is live. I prepared 28 social pieces for launch.',
      link: 'See the site and launch kit',
    }}
    faq={{
      title: 'Getting ready to open.',
      intro: 'Your opening date, the promises you can make and who handles that first request shape the launch plan.',
      plate: 'paper',
    }}
  >
    <WebsiteDeliverables
      title="What you open with."
      intro="Bring the things you’re already showing people. A sample, a sketch, a menu or a thread of customer questions gives me the raw material for the site."
      items={[
        ['A look and a voice.', 'I design the type, color and image direction around what you sell. We try the homepage and an announcement side by side. You can see how the business will look in a feed and where that post takes people.'],
        ['A way to book or buy.', 'I write the pages, build them with AI and connect your domain. We walk through a purchase or inquiry together. For a service, that might be a quote request with a date and location. For a shop, it’s a product, delivery options and checkout.'],
        ['An opening campaign.', 'I plan the announcement, follow-up posts and email around the questions people ask before they commit. You get the agreed images, copy, links and publishing order, with a way to see which invitations bring people back.'],
      ]}
    />

    <WebsiteExample
      title="Fill a Saturday class."
      intro="Say you’re opening a print studio. You have a press, a stack of blank paper and six seats to fill. Here’s what I’d put in front of your first students."
      items={[
        ['The invitation', '“Carve your first block and go home with six prints.” Open the post on a hand pulling a fresh print off the block. Link straight to Saturday’s class.'],
        ['The decision', 'Show the print they’ll take home, who teaches, start and finish times, the total cost and what materials are included. Put “Beginners welcome” where someone who’s never held a carving tool will see it.'],
        ['The booking', '“Reserve a seat” opens that session with the date already selected. After payment, the student gets directions and a reminder about what to wear. The instructor gets the updated class list.'],
        ['The seventh student', 'Once the sixth seat sells, the same link offers the next class or a waiting list. The post you made on opening day can keep working all month.'],
      ]}
    >
      <p>For a distributor, the first conversation sounds different. With the Noxguard team, I carried a rebrand across the website, photography and video so fleet buyers could see the product formats and the operation behind them.</p>
      <Link className="pf-link" to="/work/noxguard">See the Noxguard rebrand <span aria-hidden="true">→</span></Link>
    </WebsiteExample>
  </WebsitePage>
);

export const WebsiteTeam = () => (
  <WebsitePage
    path="/websites/your-team"
    title="Your team"
    problem="A Friday promotion is ready. The one person who can change the homepage is on vacation."
    help="I build reusable pages and teach your team to draft with AI, preview, approve and publish a real update. Then someone else on the team runs the next one."
    email={{
      subject: 'Running our website in-house',
      action: 'Send me an update that got stuck',
      brief: 'Send a link to the page and tell me where the last edit got stuck. What does your team use today, and who would you like to handle the next update?',
    }}
    feature={{
      project: 'Engine Room · Billiard Factory',
      to: '/work/engine-room',
      headline: 'Which version is approved?',
      copy: 'A campaign can have a dozen files with “final” in the name. I designed and built Engine Room with Claude Code so the marketing team can find the brief, artwork, owner, approvals and dates together. A person signs off before work goes out.',
      link: 'Look inside Engine Room',
    }}
    faq={{
      title: 'Who does what?',
      intro: 'Bring the person who usually asks for the change and the person who makes it. The gap between those two jobs is where we start.',
      plate: 'teal',
    }}
  >
    <WebsiteDeliverables
      title="What your team takes over."
      intro="Pick something you change often. We use your own site, your own words and the tools the next person will have when they take over."
      items={[
        ['Pages you can reuse.', 'I build a layout for a job you repeat, like a service page, event or sale. Your editor can swap the headline, image, date and destination while the type, spacing and mobile layout stay consistent.'],
        ['Prompts with examples.', 'We turn an approved page into a writing example and save the prompt beside it. I show the team how to give AI the facts, ask for a draft and flag anything missing for the person who knows the offer.'],
        ['A publishing guide.', 'Your team gets a checklist for previewing, getting approval, publishing and undoing a change. We record who has access, where the files live, who covers an absence and which changes go to a developer.'],
      ]}
    />

    <WebsiteExample
      title="Run Friday’s offer."
      intro="Here’s a rehearsal I’d run with a retail team. The offer is free local delivery on dining tables through Sunday. A marketing coordinator drafts it, the store manager checks it and a second editor takes it down."
      items={[
        ['Draft with AI', '“Use the approved offer below to write a homepage headline and a button. Keep the product and cutoff date exact. List any missing delivery limits as questions for the store manager.”'],
        ['Catch the omission', 'What counts as local? Does Sunday mean closing time or midnight? The manager confirms the eligible ZIP codes and cutoff. The editor puts those terms beside the offer and links to eligible tables.'],
        ['Test the promise', 'A second person opens the preview on a phone, checks one eligible address and one outside the area, and confirms the delivery charge at checkout. If the price is wrong, the store team fixes the rule before the page goes live.'],
        ['Close the offer', 'The backup editor restores the regular homepage, checks that the offer has ended at checkout and opens the original email link. A late visitor should still be able to shop the tables.'],
      ]}
    >
      <p>At Billiard Factory and C.L. Bailey, I directed the creative and the website rebuild. Untold.works supplied the Labor Day page template. The team wrote the search copy, built the page and adapted the layout for other campaigns.</p>
      <Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">Billiard Factory &amp; C.L. Bailey <span aria-hidden="true">→</span></Link>
      <Link className="pf-link" to="/work/landing-pages">See the campaign pages <span aria-hidden="true">→</span></Link>
    </WebsiteExample>
  </WebsitePage>
);
