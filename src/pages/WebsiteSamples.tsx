import { useState, type ReactNode } from 'react';
import { BuildScreen } from '../components/WebsiteDevices';
import './WebsiteSamples.css';
import './WebsiteBuilds.css';

type SampleProps = {
  plate: string;
  title: string;
  prompt: string;
  label: string;
  imprint?: string;
  art: (index: number) => ReactNode;
  options: readonly {
    name: string;
    title: string;
    overview: string;
    scope: readonly (readonly [string, string])[];
  }[];
};

export function Sample({ plate, title, prompt, label, imprint = label, art, options }: SampleProps) {
  const [selection, setSelection] = useState(0);
  return (
    <section className={`ws-sample ${plate} ws-build`} aria-labelledby="sample-title">
      <div className="ws-sample-choice">
        <h2 id="sample-title">{title}</h2>
        <p>{prompt}</p>
        <div className="ws-switch" role="group" aria-label={label}>
          {options.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={index === selection}
              aria-controls={`sample-sheet-${index} sample-scope-${index}`} onClick={() => setSelection(index)}>
              {name}<span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </div>
      <div className="ws-sample-result" aria-live="polite" aria-atomic="true">
        {options.map((option, index) => (
          <div key={option.name} className="ws-sheet" id={`sample-sheet-${index}`} hidden={selection !== index}>
            <p className="ws-imprint">{imprint} · 0{index + 1}</p>
            {selection === index && art(index)}
            <h3>{option.title}</h3>
            <p>{option.overview}</p>
          </div>
        ))}
      </div>
      {options.map((option, index) => (
        <ol key={option.name} className="ws-build-scope" id={`sample-scope-${index}`} hidden={selection !== index} aria-label={option.name}>
          {option.scope.map(([heading, detail]) => (
            <li key={heading}><h3>{heading}</h3><p>{detail}</p></li>
          ))}
        </ol>
      ))}
    </section>
  );
}

export function WebsitePlatform() {
  return <Sample plate="plate-ink" title="What’s in a complete build?"
    prompt="Explore the public site, the tools your team uses and the connections that keep both up to date."
    label="Parts of a website build" imprint="Build overview"
    art={index => <BuildScreen index={index} />}
    options={[
      {
        name: 'Public website',
        title: 'Make the case on any page.',
        overview: 'The page that wins you the work might be the one a buyer forwards to a colleague. What does it say about you when you’re not in the room?',
        scope: [
          ['Brand and story', 'I shape the words, typography, photography, illustration and film around what makes you worth choosing. A visitor should recognize you before they see the logo.'],
          ['A design system', 'I build reusable sections for comparisons, customer stories and calls to action. Your team can put a campaign page together quickly and keep it true to the brand.'],
          ['The buying decision', 'I design navigation and search around the questions buyers ask. They can compare options, see the work behind a claim and go straight to a purchase or a conversation.'],
        ],
      },
      {
        name: 'Sales and partner portals',
        title: 'Keep the relationship going.',
        overview: 'A customer, a partner and your sales team may all be working on the same decision. Each needs a different view of the work and a clear next step.',
        scope: [
          ['Customer accounts', 'I design signed-in spaces for shared documents, activity, orders and support. We decide what customers can manage directly and what requires your team’s attention.'],
          ['Sales tools', 'I build searchable libraries and proposal tools that draw on the same approved work as your website. Account teams can add private material for each conversation.'],
          ['Partner access', 'I give partners a place to find training, campaign assets and account resources. We define access by relationship, market and role, then test those views together.'],
        ],
      },
      {
        name: 'Back end and integrations',
        title: 'Change one part at a time.',
        overview: 'Your store, publishing tools and sales software move at different speeds. I design the connections so you can change one and keep the rest.',
        scope: [
          ['Shared content', 'I give each piece of information a home. Change a product detail once and preview where it appears on the public site, in the sales portal and in translation.'],
          ['Business systems', 'I work with IT to connect your CRM, commerce and operations software through their available APIs. We define what moves, in which direction and how often.'],
          ['Reliability', 'We test incomplete records, delayed updates and interruptions. I build reporting around the problems your team needs to spot and document how to correct them.'],
        ],
      },
    ]} />;
}

export function RebuildOptions() {
  return <Sample plate="plate-burgundy" title="What needs to change?"
    prompt="A redesign can change how people see you, how they use the site and what your team can build next. Explore each priority."
    label="Rebuild priority"
    art={index => <BuildScreen index={index} group="rebuild" />}
    options={[
      {
        name: 'Reintroduce the brand',
        title: 'Show what you can do today.',
        overview: 'If your best sales conversation tells a different story from your homepage, the rebuild starts with that conversation.',
        scope: [
          ['A sharper story', 'I compare what customers value, what your people say and what the site actually shows. We decide which strengths deserve more space and which claims need evidence.'],
          ['A new visual identity', 'I direct the writing, design, photography and motion. We try the new look on the homepage and on the deeper pages where people compare options and decide who to trust.'],
          ['A stronger body of work', 'I turn years of scattered material into a library of expertise and results. Your team can connect new work to the right people, services and campaigns as it comes in.'],
        ],
      },
      {
        name: 'Unify the experience',
        title: 'Make the whole business easy to explore.',
        overview: 'People should be able to find what they need without learning your organization chart. I rebuild the site around the decisions they came to make.',
        scope: [
          ['A map of the whole site', 'We decide which sites, audiences and languages belong together, where a separate identity matters and how a visitor can move between them.'],
          ['Navigation and search', 'I use the words customers use to name sections, organize related material and design filters. We try the new structure with people who know the business and people meeting it for the first time.'],
          ['Continuity', 'I connect the public pages to commerce, accounts and support. We preserve important entry points and check that customers can pick up where they left off.'],
        ],
      },
      {
        name: 'Replace aging technology',
        title: 'Change the platform on your terms.',
        overview: 'A rebuild is a chance to retire years of workarounds. We can keep the systems that serve you well and replace the parts that limit your growth.',
        scope: [
          ['A platform decision', 'I compare the cost of adapting what you have with the cost of moving. We weigh operating costs, publishing freedom, integration limits and the skills your team already has.'],
          ['A working migration', 'I move a representative set of content and data into a pilot build. Your people can test editing, search, access and critical connections before the full transfer.'],
          ['A controlled release', 'We plan the sequence around business deadlines. I document how to reconcile changes during the move, what would pause a release and how to recover if a check fails.'],
        ],
      },
    ]} />;
}

export function MusicPlatforms() {
  return <Sample plate="plate-teal" title="Where should the music take people?"
    prompt="Start with the experience you want fans to have. See how the creative direction, catalog and business fit together."
    label="Music website priority"
    art={index => <BuildScreen index={index} group="music" />}
    options={[
      {
        name: 'Create a visual identity',
        title: 'Make the site sound like you.',
        overview: 'The pace of a cut, the grain of a photograph and the space around a line of type can tell someone a lot about the music before they press play.',
        scope: [
          ['Art direction', 'I start with the sound and the artwork. We try different colors, layouts and ways of moving through a page until the site feels at home alongside the music.'],
          ['Photography and film', 'I can direct and shoot new work or edit from material you supply. We plan full performances for the site and shorter edits that bring people there.'],
          ['Room to change', 'I build a design that can take on a new look for each era. Listening, tickets, shopping and press stay easy to find as the art changes around them.'],
        ],
      },
      {
        name: 'Connect the catalog',
        title: 'Give every song a way into the next.',
        overview: 'One performance can open up years of music. The site can make the connections between recordings, collaborators and live shows part of the story.',
        scope: [
          ['A living archive', 'I build permanent pages for releases, performances and people. Your team can connect the same recording to a film, a collaboration and a tour without rebuilding each page.'],
          ['Credits and context', 'I bring liner notes, photography, interviews and credits into the listening experience. We agree who verifies names, rights and release dates before publication.'],
          ['Press and booking', 'I create a direct route to current biographies, approved images, video and contacts. Your team can update professional materials as the public catalog grows.'],
        ],
      },
      {
        name: 'Grow a direct audience',
        title: 'Give fans a reason to come back.',
        overview: 'When a listener is ready to see a show, buy a record or hear about the next release, the site should make that relationship easy to start and easy to keep.',
        scope: [
          ['Live events', 'I connect calendars, show pages, ticket providers and on-sale dates. Your team can manage announcements and keep event details current across the site.'],
          ['A direct store', 'I bring music, editions and merchandise into the same visual world. We plan inventory, checkout, fulfillment and the support a fan needs after ordering.'],
          ['Fan communication', 'I build signup and welcome emails around what people choose to hear about. We track which releases and shows bring in new subscribers where your tools can report it.'],
        ],
      },
    ]} />;
}

export function TeamOperations() {
  return <Sample plate="plate-ink" title="What should your team be able to do?"
    prompt="Choose a priority to see what I’d build into the website and what your people would learn to run themselves."
    label="Team priority"
    art={index => <BuildScreen index={index} group="team" />}
    options={[
      {
        name: 'Publish independently',
        title: 'Put the people closest to the work in charge.',
        overview: 'Your people know when the story changes. I give them the tools to plan, build and launch whole sections of the site on their own schedule.',
        scope: [
          ['A flexible editor', 'I turn your design into reusable page sections, navigation and content types. Editors can assemble a campaign or expand the site while the typography, spacing and mobile layouts hold together.'],
          ['A clear route to release', 'I build previews, review stages and scheduling around how your people work. Everyone can see what is ready, what is waiting and who can take it live.'],
          ['Hands-on training', 'Your team runs a release from brief to results. I use that rehearsal to simplify awkward steps and leave a playbook your next hire can follow.'],
        ],
      },
      {
        name: 'Protect the brand',
        title: 'Give people room to create within the brand.',
        overview: 'The challenge is deciding which details should always be consistent and where local knowledge or editorial judgment makes the work stronger.',
        scope: [
          ['A shared design system', 'I build the approved type, color, motion and accessibility choices into the editor. Your people can see which combinations work before they publish.'],
          ['An asset library', 'I organize approved copy, images and video by use, language and rights. Editors can see what is current and where a replacement will appear.'],
          ['Editorial standards', 'We agree which changes need a second pair of eyes. I train reviewers to check sources, voice, translations and AI-assisted drafts against your own standards.'],
        ],
      },
      {
        name: 'Bring partners into the work',
        title: 'Open the right parts of the site to others.',
        overview: 'Your website can be a shared place to work with people outside the organization. The right access depends on what each relationship involves.',
        scope: [
          ['Private portals', 'I build signed-in spaces for shared work, training and approved resources. We decide which information comes from the public site and which belongs to an account alone.'],
          ['Permissions', 'I connect roles to the records, actions and reporting each person needs. We test what people can see, contribute, approve and share with others.'],
          ['Ongoing ownership', 'I train your team to bring new partners on board, change responsibilities and close access. The guides include who handles questions and when to involve IT.'],
        ],
      },
    ]} />;
}
