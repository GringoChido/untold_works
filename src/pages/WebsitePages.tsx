import { Link } from 'react-router-dom';
import { WebsitePage } from './WebsitePage';
import { WebsiteBuilds } from './WebsiteBuilds';
import { TeamOperations, RebuildOptions } from './WebsiteSamples';

export const WebsiteRebuild = () => (
  <WebsitePage
    path="/websites/rebuild"
    title="Rebuild"
    problem="Your company has grown through new regions, acquisitions and product lines. The website still reflects the business you used to be."
    help="I lead full website redesigns, brand consolidations and commerce migrations. I rebuild the public experience, content platform and integrations while the current business keeps running."
    email={{
      subject: 'Website redesign and platform migration',
      action: 'Discuss a rebuild',
      brief: 'Send the sites you’re bringing together, the platforms they run on and what’s changing in the business. Include any acquisition, rebrand, contract renewal or peak season that affects the timing.',
    }}
    method={{
      title: 'A new site while the business stays open.',
      takeaway: {
        title: 'Rebuild planning checklist',
        label: 'Copy the migration checklist',
        lines: [
          'List every brand, domain, language, store and portal in scope.',
          'Identify who owns content, customer accounts and product data.',
          'Record search, sales and inquiry performance by business unit.',
          'Map URLs, media, downloads, integrations and access roles.',
          'Name who approves each release and who can reverse it.',
          'Schedule post-launch checks with each department.',
        ],
      },
      intro: 'The public redesign is one part of the move. We also have to account for the material your teams publish, the records your business runs on and the links customers already use.',
      steps: [
        {
          title: 'Audit the whole web presence.',
          work: 'I inventory domains, regional sites, catalogs, media, languages, accounts and the tools behind them. We compare traffic and sales with what departments actually use. A technical library with modest traffic might support the whole dealer network.',
          output: 'An inventory of what stays, moves or retires, a map of dependencies and performance figures to compare after launch.',
        },
        {
          title: 'Redesign for the business you have today.',
          work: 'I lead workshops across divisions and rebuild the navigation, copy and visual identity. We prototype connected sections together, from market and project pages to a regional office, or from a collection and product comparison to checkout.',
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
        ['Results by division.', 'Google Analytics 4 · CRM', 'I compare customer behavior, sales records and inquiry quality by brand, region and device. The team can distinguish a traffic change from a reporting gap.'],
      ],
    }}
    feature={{
      project: 'Billiard Factory',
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
    problem="Your company spans divisions, markets and regional offices. Can a buyer see the full scale of what you build?"
    help="I design and build corporate websites for construction companies, retail franchises and manufacturers. The public site, private sales portals and custom back end are all part of the same build."
    email={{
      subject: 'Corporate website, portals and back-end development',
      action: 'Scope a full build',
      brief: 'Tell me which divisions and regions the site needs to cover, who will use the private portals and which systems you already run. A corporate overview, an RFP or a link to your current site is a good place to start.',
    }}
    method={{
      title: 'How a national website comes together.',
      intro: 'For a major contractor, I’d bring a regional president, a project executive, recruiting, marketing, business development and IT into the process. Each knows something a corporate sitemap alone will miss.',
      takeaway: {
        title: 'Brief for a corporate website build',
        label: 'Copy the project brief',
        lines: [
          'Which brands, divisions, markets and offices belong on the site?',
          'What should an owner, candidate or partner be able to find?',
          'What content, project records and media need to move?',
          'What belongs in a private portal? Who should have access?',
          'Which systems own customer, hiring and project data?',
          'Who approves the launch in each region?',
        ],
      },
      steps: [
        {
          title: 'Map the company and its audiences.',
          work: 'I review the existing sites, project lists, proposals and search data. We map how a healthcare owner evaluates the firm, how a superintendent finds a career and how a trade partner reaches the right office. Those decisions shape the navigation.',
          output: 'A site map, content inventory, integration plan and agreed scope for every division.',
        },
        {
          title: 'Give the work a visual identity.',
          work: 'I direct the photography, film, writing and design. We build the homepage, market pages, project profiles and regional pages together. A hospital expansion might open on the finished campus, then show how the team kept patient access open through construction.',
          output: 'An interactive design prototype, a production plan for field crews and a reusable library of page layouts.',
        },
        {
          title: 'Build the site and the systems behind it.',
          work: 'I build the public pages, search, content management system and private portals. A project editor can connect a hospital to its market, region and team once. The website displays the approved story in each place. Business development can also find the proposal materials cleared for internal use.',
          output: 'A working website, searchable project library, role-based portals and connections to the systems your teams use.',
        },
        {
          title: 'Launch across regions and train the teams.',
          work: 'We migrate the content and rehearse the rollout with a regional team. Editors publish projects. Recruiting checks job listings. Sales traces inquiries to the CRM. IT checks access and recovery. I review redirects, mobile performance, keyboard navigation and analytics before the wider release.',
          output: 'A launch plan by region, verified content and integrations, training for site owners and a schedule for post-launch reviews.',
        },
      ],
    }}
    tools={{
      title: 'What goes into the build.',
      items: [
        ['Corporate identity and content.', 'Creative direction · Photography · Film', 'I shape the company story and direct location shoots, leadership interviews and project films. Each project profile explains the challenge, the work your team performed and the outcome you can document.'],
        ['A website your divisions can manage.', 'React · TypeScript · Content management', 'I build reusable components and linked records for markets, projects, people and locations. Regional editors can update local content while corporate controls shared brand elements and publication rules.'],
        ['Private sales and partner portals.', 'Custom back end · Databases · Sign-in', 'I build the data model, search and permissions behind each workspace. Sales can assemble qualifications from approved projects and team bios. Dealers or trade partners see the documents and resources assigned to them.'],
        ['Connections to your existing systems.', 'APIs · CRM · ERP · Recruiting', 'I work with IT to connect the systems that own the data. A new role can come from your hiring platform, an inquiry can reach the right CRM team and a distributor catalog can draw from approved product records.'],
        ['AI for large content libraries.', 'AI-assisted search and editorial review', 'I can use AI to suggest market tags and draft profiles from approved project sheets. Your project leads verify scopes, roles and outcomes. Private proposal material stays out of public search.'],
        ['Releases and reporting.', 'GitHub · Netlify · Google Analytics 4', 'I use versioned previews for regional sign-off. At launch we check important searches, contact requests by market, job applications where the hiring system reports them and the opportunities sales accepts.'],
      ],
    }}
    feature={{
      project: 'Coca-Cola FEMSA · Corporate website',
      to: '/work/coca-cola-femsa',
      headline: 'One company. Many audiences.',
      copy: 'As project lead for Ingenia, I led Coca-Cola FEMSA’s corporate website redesign. Our team worked with corporate communications, investor relations and sustainability to organize the site for shareholders, journalists and job seekers. I led the work from discovery through launch and training.',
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
    questions="Planning a corporate launch."
  >
    <WebsiteBuilds />
  </WebsitePage>
);

export const WebsiteTeam = () => (
  <WebsitePage
    path="/websites/your-team"
    title="Your team"
    problem="Corporate owns the brand. Regional teams own their markets. Sales, recruiting and operations all need to use the same website."
    help="I build the publishing system, private workspaces and training program that give each department control of its work. Your teams can run the site across locations, languages and campaigns."
    email={{
      subject: 'Website operations, team portals and training',
      action: 'Plan the handoff',
      brief: 'Tell me which departments, locations and outside partners need access. Include your current platforms, who manages them and what you want your teams to be able to run independently.',
    }}
    method={{
      title: 'A handoff for the whole organization.',
      takeaway: {
        title: 'A brief for department leads',
        label: 'Copy the planning questions',
        lines: [
          'Which parts of the site does your team own?',
          'Which records, files and tools do you need?',
          'Who can create, approve, publish and retire content?',
          'Which decisions belong to corporate, regional teams or IT?',
          'Who covers an absence or trains a new colleague?',
          'Which reports tell you the work is reaching customers?',
        ],
      },
      intro: 'I design the way people will run the site while I’m building it. An editor in a branch office and a director approving work across the country need different views of the same system.',
      steps: [
        {
          title: 'Define who owns each part.',
          work: 'I work with department heads, local editors and IT to map how the organization publishes, sells and supports customers. We list who owns each section, which decisions need approval and which teams need access to shared material.',
          output: 'A responsibility map covering departments, regions, agencies, approval limits and backup owners.',
        },
        {
          title: 'Build the workspaces and the rules.',
          work: 'I set up role-based dashboards, templates, shared assets and review queues. A branch can publish an office profile using approved layouts. A product team can update a specification once and see where it appears across the site and dealer portal.',
          output: 'A configured content system, role-specific portals and a library of components your teams can reuse.',
        },
        {
          title: 'Train each group on its own work.',
          work: 'Editors build sections, marketing reviews a campaign and sales checks the records it receives. We bring those groups together for a rehearsal that includes translation, accessibility, approvals, reporting and recovery from a bad release.',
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
        ['Manage content across locations.', 'Content management · Shopify', 'I configure shared templates, local records, product collections and language versions around your platform. We check what each regional role can see, edit and publish.'],
        ['Run private workspaces.', 'Sales portals · CRM connections', 'I connect the resource library, account assignments and approved campaign material. Sales leads can check coverage across territories while dealers see their own resources.'],
        ['Use AI with editorial oversight.', 'ChatGPT · Approved source material', 'I teach teams to draft from approved information, compare versions and mark missing facts. A named reviewer checks the source, brand voice and rights before anything goes live.'],
        ['Control releases.', 'GitHub · Netlify previews', 'For custom builds, reviewers can inspect changes on a preview link. Technical owners review code and manage releases while editors continue working in the content system.'],
        ['Measure adoption and results.', 'Analytics · Sales reports', 'We define what each group reviews, from stale regional pages and missing translations to product searches, dealer inquiries and leads accepted by sales.'],
        ['Keep the system current.', 'Training library · Access reviews', 'I document recurring jobs, approvals and escalation paths. We rehearse removing old permissions, onboarding a new region and recovering content before the handoff is complete.'],
      ],
    }}
    feature={{
      project: 'Engine Room · Billiard Factory',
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
    questions="Planning the handoff."
  >
    <TeamOperations />
  </WebsitePage>
);
