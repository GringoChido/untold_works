import { useState, type ReactNode } from 'react';
import './WebsiteSamples.css';

type SampleProps = {
  plate: string;
  title: string;
  prompt: string;
  label: string;
  options: { name: string; sheet: ReactNode; scope?: ReactNode }[];
};

/** Each choice changes the worked example. The full project method remains in the page below. */
export function Sample({ plate, title, prompt, label, options }: SampleProps) {
  const [selection, setSelection] = useState(0);
  const active = options[selection];
  return (
    <section className={`ws-sample ${plate}${active.scope ? ' ws-build' : ''}`} aria-labelledby="sample-title">
      <div className="ws-sample-choice">
        <h2 id="sample-title">{title}</h2>
        <p>{prompt}</p>
        <div className="ws-switch" role="group" aria-label={label}>
          {options.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={index === selection} onClick={() => setSelection(index)}>
              {name}<span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </div>
      <div className="ws-sample-result" aria-live="polite" aria-atomic="true">
        <div key={active.name} className="ws-sheet">{active.sheet}</div>
      </div>
      {active.scope}
    </section>
  );
}

const platform = [
  {
    name: 'Public website',
    title: 'A clear view of the company.',
    pages: 'Company, divisions, markets, capabilities, project and product libraries, offices, careers and news.',
    build: 'I connect pages through shared content. A visitor exploring healthcare can see relevant projects, meet the division leaders and find the offices that did the work.',
    team: 'Marketing directs the brand. Regional editors contribute new work without having to rebuild the same page in three places.',
  },
  {
    name: 'Sales and partner portals',
    title: 'A private side to the business.',
    pages: 'Sales libraries, proposal materials, dealer catalogs, training resources, partner onboarding and account dashboards.',
    build: 'I build workspaces around what people need to find and share. A sales director can assemble a presentation from approved material. A dealer can download the latest campaign for their market.',
    team: 'Each group signs in to the records, documents and tools its role allows. The public site can share approved content with both.',
  },
  {
    name: 'Back end and integrations',
    title: 'The systems behind both.',
    pages: 'The content database, search, account access, publishing approvals and connections to sales, inventory and hiring systems.',
    build: 'I map where each record belongs. A product can draw specifications from a catalog, inventory from the ERP and editorial photography from the website. Your staff knows where to correct each one.',
    team: 'IT can see what connects to what, how to spot a failed update and which team owns the source.',
  },
];

export function WebsitePlatform() {
  return <Sample plate="plate-ink" title="What’s in a complete build?"
    prompt="Your customers, partners and people all use the website differently. Explore the three parts I design together."
    label="Parts of a website build"
    options={platform.map(({ name, title, pages, build, team }, index) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Build overview · 0{index + 1}</p>
        <h3>{title}</h3>
        <ol className="ws-path">
          <li><strong>Scope</strong>{pages}</li>
          <li><strong>How it works</strong>{build}</li>
        </ol>
        <p className="ws-check"><strong>Who runs it</strong>{team}</p>
      </>,
    }))} />;
}

const migrations = [
  {
    name: 'Bring multiple brands together',
    title: 'From separate sites to a group portfolio.',
    present: 'An acquisition brings several domains, competing service descriptions and years of regional search history.',
    future: 'One corporate site explains the group. Distinct brands retain the identity and local pages their customers recognize. Offices share a directory, project library and publishing tools.',
    move: 'Map domains and overlapping content, agree which names survive and migrate one brand at a time. Compare search visibility and inquiries by brand and region.',
  },
  {
    name: 'Replace a retail platform',
    title: 'A new storefront across every market.',
    present: 'National promotions, local stock, product information and checkout have grown apart. Stores spend time correcting what customers saw online.',
    future: 'A common storefront supports collections, product comparisons, regional availability, local services, fulfillment and account support.',
    move: 'Reconcile catalog identifiers, variants, stock sources and order history. Rehearse store pickup, delivery and returns with operations before switching traffic.',
  },
  {
    name: 'Modernize a corporate site',
    title: 'A publishing system for every division.',
    present: 'Corporate, recruiting and regional offices maintain separate copies of the same content across an aging website and several microsites.',
    future: 'Shared layouts connect markets, offices, careers, people, projects and news. Local editors own regional stories. The central team controls brand standards and language versions.',
    move: 'Map each content type to a new home, preserve approved documents and test the new editor with every department. Move the public pages once teams can manage them.',
  },
];

export function RebuildOptions() {
  return <Sample plate="plate-burgundy" title="What are you replacing?"
    prompt="A merger, a new commerce platform and a corporate redesign call for different moves. Compare the scope of each rebuild."
    label="Rebuild strategy"
    options={migrations.map(({ name, title, present, future, move }) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Illustrative rebuild</p>
        <h3>{title}</h3>
        <p>{present}</p>
        <p className="ws-check"><strong>The new site</strong>{future}</p>
        <p className="ws-check"><strong>The transition</strong>{move}</p>
      </>,
    }))} />;
}

const music = [
  {
    name: 'Touring artist',
    title: 'A home for the entire catalog.',
    scope: 'Albums, credits, live sessions, films, tour dates, tickets, merchandise, press and booking share a permanent address. The look can change with each era.',
    team: 'Management updates the calendar, the label supplies release links and the artist’s team controls the fan list, media library and store.',
  },
  {
    name: 'Label or management roster',
    title: 'Distinct artists. One shared catalog.',
    scope: 'Every artist has a profile with their own visual direction, releases, videos, shows and press materials. A collaboration appears under each credited act and in the label catalog.',
    team: 'The label sets release dates and territories. Managers can update their artists. Press and booking teams find approved biographies, images, credits and contacts.',
  },
  {
    name: 'Festival or concert series',
    title: 'The whole weekend, all year long.',
    scope: 'Lineup, programming by stage, passes, travel, accessibility, sponsors and a mobile guide work together. After the last encore, performances and interviews become an archive people can return to.',
    team: 'Programming owns the schedule. Production updates venue details. Marketing publishes announcements, partner features and the invitation to next year’s event.',
  },
];

export function MusicPlatforms() {
  return <Sample plate="plate-teal" title="Who is the site for?"
    prompt="A touring act, a label roster and a festival each need their own identity and a different set of tools behind the scenes."
    label="Music website"
    options={music.map(({ name, title, scope, team }, index) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Example · {name}</p>
        <div className={`ws-album ws-album--${index}`} aria-hidden="true">
          <span className="ws-record" style={{ transform: `rotate(${index * 45}deg)` }} />
          <span className="ws-sleeve">{['Night', 'Record', 'Live'][index]}<br />{['Service', 'Label', 'Series'][index]}</span>
        </div>
        <h3>{title}</h3>
        <p>{scope}</p>
        <p className="ws-check"><strong>Behind the site</strong>{team}</p>
      </>,
    }))} />;
}

const teams = [
  {
    name: 'Corporate and regional teams',
    title: 'A newsroom across offices.',
    responsibilities: 'Corporate owns the brand, navigation and company announcements. Regional editors publish local projects, leadership changes and recruiting stories. Language reviewers approve translations.',
    workspace: 'A shared content library, regional permissions, editorial calendar, review queue and previews for each language.',
    handoff: 'Editors launch a new regional section, connect it to company pages and train a second office using the same guide.',
  },
  {
    name: 'Retail and franchise teams',
    title: 'Headquarters and stores in sync.',
    responsibilities: 'Merchandising owns the catalog. Marketing directs the campaign. Operators manage local details, participation and staffing. Sales owns customer follow-up.',
    workspace: 'A franchise portal with approved artwork, campaign schedules, store records, local landing pages and access to territory-specific reporting.',
    handoff: 'A regional lead prepares the rollout, store managers verify their pages and sales confirms that inquiries reach the correct teams.',
  },
  {
    name: 'Sales and dealer networks',
    title: 'One source for the sales force.',
    responsibilities: 'Product teams own specifications. Marketing maintains photography, presentations and case studies. Sales directors decide what each partner can share.',
    workspace: 'A private resource center with role-based libraries, account contacts, current product records, expiration dates and CRM connections.',
    handoff: 'The product team releases a collection. Sales builds a presentation and a dealer checks their own portal. Everyone verifies that superseded material is out of circulation.',
  },
];

export function TeamOperations() {
  return <Sample plate="plate-ink" title="Who will run it?"
    prompt="Explore how I’d divide responsibility across departments, give people the right tools and prepare them to manage the site together."
    label="Team structure"
    options={teams.map(({ name, title, responsibilities, workspace, handoff }) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Illustrative team structure</p>
        <h3>{title}</h3>
        <p>{responsibilities}</p>
        <p className="ws-check"><strong>What I build</strong>{workspace}</p>
        <p className="ws-check"><strong>How we rehearse the handoff</strong>{handoff}</p>
      </>,
    }))} />;
}
