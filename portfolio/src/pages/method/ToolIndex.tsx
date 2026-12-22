import { Arrow } from '../home/Arrow';

const groups = [
  {
    name: 'AI & prototyping',
    link: '../work/lalah-hathaway/index.html',
    proof: 'Try the record room',
    tools: [
      [
        'Claude Code',
        'Built a shared calendar linking campaign briefs, assignments, artwork and approvals.',
      ],
      [
        'OpenAI Codex',
        'Tested whether editors could save drafts and return to the right version for review.',
      ],
      [
        'ChatGPT',
        'Turned a photograph into a working website prototype so the team could test navigation before launch.',
      ],
      [
        'Claude',
        'Cross-checked showroom plans against merchandising notes and turned the differences into checklists for the floor team.',
      ],
      [
        'OpenAI API',
        'Built a tool that drafts copy for each channel from a brief, verified site content and a film frame.',
      ],
    ],
  },
  {
    name: 'Product & commerce',
    link: '../work/off-storis/index.html',
    proof: 'Explore the Shopify rebuild',
    tools: [
      [
        'Shopify Plus',
        'Directed the buying experience for a headless storefront. The web team connected product configurations and pricing to checkout.',
      ],
      [
        'STORIS / eSTORIS',
        'Traced the gap between an online purchase and the order a showroom employee still had to enter by hand.',
      ],
      [
        'XoroERP',
        'Helped plan how orders would move through the new retail system as part of an ongoing transition.',
      ],
    ],
  },
  {
    name: 'Marketing & CRM',
    link: '../work/engine-room/index.html',
    proof: 'See the marketing ecosystem',
    tools: [
      [
        'GoHighLevel',
        'Used tagged forms to route inquiries to Sales, then checked who owned each lead and what happened next.',
      ],
      ['Klaviyo', 'Oversaw email planning, review and scheduling. Tracked sends, clicks and list growth.'],
      ['Google Ads', 'Directed paid search with media specialists and compared spend with store revenue.'],
      [
        'Meta Ads',
        'Led paid social and connected campaign results to an editorial tool for read-only review.',
      ],
      [
        'Vibe.co',
        'Produced the connected TV spots, managed the account and checked how the platform credited sales.',
      ],
    ],
  },
  {
    name: 'Data & measurement',
    link: '../data-studio/index.html',
    proof: 'Open Data Studio',
    tools: [
      ['Google Analytics 4', 'Compared GA4 traffic sources and purchase events with actual orders.'],
      [
        'Google Tag Manager',
        'Oversaw shared tracking across the store and campaign pages, including chat and phone calls.',
      ],
      ['Google Search Console', 'Led search monitoring as the team changed pages, metadata and redirects.'],
      [
        'Supabase',
        'Connected saved drafts, version history and approvals so editors could review changes.',
      ],
    ],
  },
  {
    name: 'Creative production',
    link: '../work/spring-stuebner-store/index.html',
    proof: 'Walk the Spring showroom',
    tools: [
      [
        'Higgsfield',
        'Directed campaign stills and motion from product references. Taught the team to check generated images against the merchandise.',
      ],
      ['Adobe Premiere Pro', 'Edited AI-generated scenes into product launches and retail campaigns.'],
      [
        'SketchUp',
        'Led the showroom redesign, mapping 34 stations with the team to plan how customers would move through the store.',
      ],
      [
        'Blender',
        'Directed the team’s use of 3D views to judge room layouts and sightlines before installation.',
      ],
    ],
  },
];

export function ToolIndex() {
  return (
    <div className="hw-index">
      {groups.map((group) => (
        <details key={group.name}>
          <summary>
            <span>{group.name}</span>
            <span>{group.tools.map(([name]) => name).join(' · ')}</span>
            <i aria-hidden="true" />
          </summary>
          <div className="hw-credit">
            <dl>
              {group.tools.map(([name, use]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{use}</dd>
                </div>
              ))}
            </dl>
            <a href={group.link}>
              {group.proof} <Arrow direction="ne" />
            </a>
          </div>
        </details>
      ))}
    </div>
  );
}
