import { Link } from 'react-router-dom';
import { WebsitePage } from './WebsitePage';
import { RebuildExample, TeamExample } from './WebsiteExamples';
import { LaunchExample, WebsiteBuilds } from './WebsiteBuilds';
import { TeamOperations, RebuildOptions } from './WebsiteSamples';

export const WebsiteRebuild = () => (
  <WebsitePage
    path="/websites/rebuild"
    title="Rebuild"
    problem="Bring your website up to the scale of the business you’ve built."
    help="I lead the redesign from brand strategy through migration. We can rethink the public site, store and private portals, rebuild the systems behind them and keep the parts your customers rely on."
    email={{
      subject: 'Website redesign and platform migration',
      action: 'Discuss a rebuild',
      brief: 'Send your current site or a project brief. Tell me where the business is headed, what the site makes difficult today and what needs to keep working through the transition.',
    }}
    method={{
      title: 'A new site while the business stays open.',
      takeaway: {
        title: 'Rebuild planning checklist',
        label: 'Copy the rebuild checklist',
        lines: [
          'Define what people should understand or be able to do after the rebuild.',
          'List the brands, domains, languages, stores and portals in scope.',
          'Identify who owns content, customer accounts and product data.',
          'Record search, sales and inquiry performance by business unit.',
          'Map URLs, media, downloads, integrations and access roles.',
          'Name who approves each release and who can reverse it.',
          'Schedule post-launch checks with each department.',
        ],
      },
      intro: 'I start by asking what a new site should make possible and what you’d miss if the old one disappeared. Those answers shape the design and the order in which we move.',
      steps: [
        {
          title: 'Audit the whole web presence.',
          work: 'I inventory domains, regional sites, catalogs, media, languages, accounts and the tools behind them. I compare traffic and sales with what customers and staff say they depend on. That helps us catch valuable parts of the site the numbers alone could miss.',
          output: 'An inventory of what stays, moves or retires, a map of dependencies and performance figures to compare after launch.',
        },
        {
          title: 'Redesign for the business you have today.',
          work: 'I bring your teams together to rethink the navigation, voice and visual identity. I prototype the most important routes through the site. We watch people use the new design to find information, compare options and take action.',
          output: 'A working prototype, design system and content model that cover each major audience and page type.',
        },
        {
          title: 'Rehearse the migration.',
          work: 'I build the new templates and back end, map old addresses to relevant destinations and run a trial import. The teams reconcile records and permissions, check search and translations, and test integrations against real business scenarios.',
          output: 'A preview with migrated content, a redirect map, test results and a plan for changes made while the old site is live.',
        },
        {
          title: 'Release in stages and measure the change.',
          work: 'We sequence the switch by region, brand or platform dependency. Each owner knows when to proceed or pause. We monitor broken links, search traffic, orders, qualified inquiries and publishing issues against the original baseline.',
          output: 'A release and recovery plan, department training and a performance review broken down by business unit.',
        },
      ],
    }}
    tools={{
      title: 'What moves with you.',
      items: [
        ['Brand and content libraries.', 'Creative direction · Content management', 'I consolidate duplicated pages, plan new photography and copy, and organize content into reusable records. Each language and regional team has a clear publishing role.'],
        ['Commerce and account data.', 'Shopify Plus · APIs · ERP', 'I plan the transition with your commerce and IT teams. We match products and variants, confirm what customer data can move and verify inventory, tax, fulfillment and returns before release.'],
        ['Search visibility.', 'Google Search Console · Redirects', 'I map high-value landing pages, PDFs and multilingual content. We check that old links reach the appropriate replacement and watch for indexing changes after the move.'],
        ['Performance and accessibility.', 'PageSpeed Insights · Chrome', 'I test representative layouts on phones and desktops, including menus, filters, forms and checkout. We check how quickly pages respond, keyboard access, captions and error messages.'],
        ['Deployment and recovery.', 'GitHub · Netlify', 'For custom sites, I use previews and version history to separate development from the live site. We plan how to recover the front end and reconcile data changes separately.'],
        ['Results you can compare.', 'Google Analytics 4 · CRM', 'I compare customer behavior, sales records and inquiry quality by brand, region and device. The team can distinguish a traffic change from a reporting gap.'],
      ],
    }}
    example={<RebuildExample />}
    feature={{
      project: 'Billiard Factory',
      image: {
        src: '/images/bf-table-finder.webp',
        alt: 'Billiard Factory’s table finder asks about the shopper’s room, style, finish and budget',
        width: 1440,
        height: 900,
      },
      to: '/work/off-storis',
      headline: 'A new storefront and commerce platform.',
      copy: 'I directed the Billiard Factory storefront rebuild and move to Shopify Plus. Brady Stick and the web team built the storefront, integrated checkout and brought the catalog online. Guided shopping helps customers compare tables by room size, style, finish and budget.',
      link: 'Explore the storefront',
    }}
    moreWork={
      <div className="ws-evidence">
        <h3>A corporate redesign across departments.</h3>
        <div>
          <p>For Coca-Cola FEMSA, journalists, shareholders and job seekers needed different routes through the same corporate material. I led the redesign for Ingenia, from audience workshops through launch and training the people who would publish the next update.</p>
          <Link className="pf-link" to="/work/coca-cola-femsa">See the Coca-Cola FEMSA redesign <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    }
    questions="Before you switch."
  >
    <RebuildOptions />
  </WebsitePage>
);

export const WebsiteLaunch = () => (
  <WebsitePage
    path="/websites/launch"
    title="Launch"
    problem="What should people understand about your company in the first minute? What will bring them back a year from now?"
    help="I lead the strategy, creative direction and development of your new website. I bring the brand, content, commerce, private portals and custom back end together in one build."
    email={{
      subject: 'Planning a new website and digital platform',
      action: 'Discuss your launch',
      brief: 'Tell me what’s changing in the business, who the website needs to serve and what you want to make possible. Send a brief, an RFP or a link to your current site if you have one.',
    }}
    method={{
      title: 'How the website takes shape.',
      intro: 'I start with two conversations. The first is about where you’re taking the business. The second is with the people who will use the site every day. Their answers guide what we build and how we measure success.',
      takeaway: {
        title: 'Brief for a new website',
        label: 'Copy the project brief',
        lines: [
          'What is changing in the business, and why launch now?',
          'Who do we need to reach? What should they understand about us?',
          'What should people be able to do on the public site and after signing in?',
          'Which stories, products, services and resources should the site bring together?',
          'What systems need to connect, and who will manage the site?',
          'What would a successful first year look like?',
        ],
      },
      steps: [
        {
          title: 'Define the ambition and the scope.',
          work: 'I bring leadership, marketing, sales, operations and technology into the same conversation. We compare what customers ask for with what the company wants to be known for. Then we map the audiences, content and capabilities the site needs.',
          output: 'A positioning brief, site map, content inventory and plan for what to launch together or in phases.',
        },
        {
          title: 'Put the brand into a working design.',
          work: 'I direct the writing, photography, film, typography and motion. We try them in a working prototype, from the opening impression through the deeper pages where people compare options, explore your work or decide to get in touch.',
          output: 'A creative direction you can experience on desktop and mobile, a production plan and a reusable design system.',
        },
        {
          title: 'Build the public site and the private tools.',
          work: 'I build the pages, search and content management system alongside the features your business needs. Your team can manage a library of work, run a store or share resources through a private portal. We connect the systems that already hold the information.',
          output: 'A working website with the agreed portals, data connections, publishing tools and access controls.',
        },
        {
          title: 'Launch with the people who will run it.',
          work: 'Before release, we rehearse publishing, check accessibility and performance, and test the connections with your teams. I coordinate the site launch with the campaign, train the people taking over and review results against the goals we set together.',
          output: 'A release plan, launch materials, team training and a schedule for reviewing performance and making improvements.',
        },
      ],
    }}
    tools={{
      title: 'What goes into the build.',
      items: [
        ['A distinctive identity.', 'Creative direction · Photography · Film', 'I translate the brand into a visual and editorial approach that works across a flagship homepage, a detailed catalog, a campaign and a signed-in experience.'],
        ['Content that works across the site.', 'React · TypeScript · Content management', 'I build reusable layouts and connect related content. An editor can update a service, profile or product once and see the change wherever that information belongs.'],
        ['Private sales and partner portals.', 'Custom back end · Databases · Sign-in', 'I build the search, permissions and account views behind the site. Sales teams can assemble presentations from approved assets. Partners can access the resources assigned to their accounts.'],
        ['Commerce and business systems.', 'Shopify · APIs · CRM · ERP', 'I map where customer, product and order information lives. Then I work with your technical team to connect the site to those systems and test how changes travel between them.'],
        ['AI for large content libraries.', 'AI-assisted search and editorial review', 'I can use AI to suggest tags, group related material and draft summaries from approved sources. Your editors check facts, usage rights and language before publication.'],
        ['Launch and measurement.', 'GitHub · Netlify · Google Analytics 4', 'I use versioned previews for review. After launch we compare performance with the business goals, using sales records, orders, account activity and audience data where available.'],
      ],
    }}
    example={<LaunchExample />}
    feature={{
      project: 'Coca-Cola FEMSA · Corporate website',
      to: '/work/coca-cola-femsa',
      image: {
        src: '/images/coca-cola-femsa-card-1200.webp',
        alt: 'Coca-Cola FEMSA audience diagram connecting journalists, shareholders and job seekers to corporate navigation',
        width: 1200,
        height: 675,
      },
      headline: 'One company. Many audiences.',
      copy: 'As project lead for Ingenia, I guided Coca-Cola FEMSA’s corporate redesign from discovery through launch and training. Our team worked with communications, investor relations and sustainability to organize the site around the needs of shareholders, journalists and job seekers.',
      link: 'Explore the corporate redesign',
    }}
    moreWork={
      <div className="ws-evidence">
        <h3>What happens behind the public site?</h3>
        <div>
          <p>At C.L. Bailey, buyers compare products in English and Spanish and find an authorized dealer. Dealers sign in to access product details, images and brand assets. The inventory and order screens are prototypes.</p>
          <Link className="pf-link" to="/work/c-l-bailey-portal-and-concierge">Explore the C.L. Bailey dealer portal <span aria-hidden="true">→</span></Link>
          <p>For Billiard Factory, I directed the storefront rebuild and move to Shopify Plus. Brady Stick and the web team built it. The wider program connects campaign pages to the sales team through GoHighLevel.</p>
          <Link className="pf-link" to="/work/off-storis">See the Billiard Factory storefront <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/work/landing-pages">Follow the campaign into sales <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    }
    questions="Planning your launch."
  >
    <WebsiteBuilds />
  </WebsitePage>
);

export const WebsiteTeam = () => (
  <WebsitePage
    path="/websites/your-team"
    title="Your team"
    problem="Run a growing website in-house and keep your brand consistent as more people contribute."
    help="I design the site around the way your people work. I build the publishing system, private portals and review tools, then train your team to launch campaigns, manage access and measure results."
    email={{
      subject: 'Website operations, team portals and training',
      action: 'Talk about your team',
      brief: 'Tell me what your people want to run themselves, where work gets held up and which systems you already use. A brief or a link to the current site is a good start.',
    }}
    method={{
      title: 'From the first design to the first release you run.',
      takeaway: {
        title: 'A brief for department leads',
        label: 'Copy the planning questions',
        lines: [
          'Which parts of the site does your team own?',
          'Which records, files and tools do you need?',
          'Who can create, approve, publish and retire content?',
          'Which decisions can you make independently? When do you need another team?',
          'Who covers an absence or trains a new colleague?',
          'Which reports tell you the work is reaching customers?',
        ],
      },
      intro: 'I design the editing experience alongside the public website. Your team gets to try both while we can still change how they work. By launch, the people taking over have already run a release together.',
      steps: [
        {
          title: 'Define who owns each part.',
          work: 'I follow work from the original brief through approval, publication and customer response. We list who owns each section, which decisions need approval and which teams need access to shared material.',
          output: 'A responsibility map covering departments, regions, agencies, approval limits and backup owners.',
        },
        {
          title: 'Build the workspaces and the rules.',
          work: 'I build the content management system, dashboards, shared library and private spaces. I connect them to the systems your people already use. We check which changes can go live directly and where the work should pause for review.',
          output: 'A configured content system, role-specific portals and a library of components your teams can reuse.',
        },
        {
          title: 'Train each group on its own work.',
          work: 'We use your material in hands-on sessions for contributors, reviewers and administrators. Then we rehearse a full release together, including accessibility, translations, reporting and how to recover from a mistake.',
          output: 'Role-based workshops, documented procedures, AI review prompts and a practice environment for new staff.',
        },
        {
          title: 'Transfer ownership and plan support.',
          work: 'Department leads run the next release themselves. I watch for decisions that still depend on one person, revise the guides and confirm who takes care of access changes, maintenance and technical incidents.',
          output: 'An onboarding kit, a release calendar, support contacts and a schedule for reviewing access, content quality and results.',
        },
      ],
    }}
    tools={{
      title: 'The tools each team needs.',
      items: [
        ['Manage the whole site.', 'Content management · Shopify', 'I build reusable page layouts, collections and language versions around your platform. We test creating a section, previewing its impact across the site and retiring it cleanly.'],
        ['Run private workspaces.', 'Sales portals · CRM connections', 'I connect account records, shared resources and activity reports. We check how the information and tools available to each person change when their responsibilities change.'],
        ['Use AI with editorial oversight.', 'ChatGPT · Approved source material', 'I teach teams to draft from approved information, compare versions and mark missing facts. A named reviewer checks the source, brand voice and rights before anything goes live.'],
        ['Control releases.', 'GitHub · Netlify previews', 'For custom builds, reviewers can inspect changes on a preview link. Technical owners review code and manage releases while editors continue working in the content system.'],
        ['Measure adoption and results.', 'Analytics · Sales reports', 'We define what each group reviews, from time spent waiting for approvals to content quality, account activity and leads accepted by sales.'],
        ['Keep the system current.', 'Training library · Access reviews', 'I document recurring jobs, approvals and escalation paths. We rehearse changing permissions, adding a new team and recovering content before the handoff is complete.'],
      ],
    }}
    example={<TeamExample />}
    feature={{
      project: 'Engine Room · Billiard Factory',
      image: {
        src: '/images/engine-room-studio-artwork-1200.webp',
        alt: 'Billiard Factory’s Engine Room studio view shows a campaign offer and the team’s publishing checklist',
        width: 1200,
        height: 750,
      },
      to: '/work/engine-room',
      headline: 'A shared system for campaign teams.',
      copy: 'I designed and built Engine Room with Claude Code so the marketing team can find the campaign brief, artwork, owner, approvals and dates together. I also designed and directed Content Factory, which the Billiard Factory team built. A person approves the posts.',
      link: 'Look inside Engine Room',
    }}
    moreWork={
      <div className="ws-evidence">
        <h3>How the team carried the work forward.</h3>
        <div>
          <p>Untold.works supplied the Labor Day creative direction and page template. The Billiard Factory team wrote the search copy, built the page and adapted the layout for other campaigns.</p>
          <Link className="pf-link" to="/work/landing-pages">See the campaign pages <span aria-hidden="true">→</span></Link>
          <Link className="pf-link" to="/work/billiard-factory-and-c-l-bailey">Billiard Factory &amp; C.L. Bailey <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    }
    questions="Taking ownership."
  >
    <TeamOperations />
  </WebsitePage>
);
