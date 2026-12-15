import metadata from '../data/seo.json';
import { Sample } from './WebsiteSamples';
import './WebsiteBuilds.css';

const goals = [
  {
    name: 'Reposition the brand',
    title: 'Show what you’ve become.',
    overview: 'People know you for the work that made your name. The next website needs to show them what else you can do and why it matters to them.',
    scope: [
      ['Positioning', 'I interview the people who know your customers best. We decide what the company should be known for and identify the work, expertise and results that back it up.'],
      ['Creative direction', 'I shape the voice, photography, film and design around that idea. We see how the identity works on the homepage, in a detailed case study and in the campaign that introduces the site.'],
      ['A connected body of work', 'I build a searchable library that links capabilities, people and results. Teams can publish new work once and feature it across the site and in sales presentations.'],
    ],
  },
  {
    name: 'Expand into new markets',
    title: 'Give a global brand a local voice.',
    overview: 'A new audience needs to know what’s available where they are, who understands their market and how to do business with you in their language.',
    scope: [
      ['Brand structure', 'We decide which brands and markets share a website, where a local presence needs its own identity and how people move between them.'],
      ['Local experiences', 'I design navigation, language choices, regional content and search around what people can actually access in each market. Local teams review the words, images and offers.'],
      ['Regional publishing', 'I give teams the tools to manage their own material within shared brand standards. We rehearse a market launch and document how to bring the next region online.'],
    ],
  },
  {
    name: 'Connect sales and service',
    title: 'Make the site useful long after the sale.',
    overview: 'A customer who first visited to compare options may come back to manage an account, find support or start the next purchase. I design those experiences together.',
    scope: [
      ['Discovery and commerce', 'I organize products, services, comparisons and customer stories around how people decide. The next step could be a conversation, a proposal or online checkout.'],
      ['Account and partner access', 'I design private spaces for account history, shared documents, sales resources and support. People see the records and tools their role allows.'],
      ['Connected operations', 'I work with your technical team to connect customer, order and service records. We agree where each record belongs and how teams will handle a failed update.'],
    ],
  },
] as const;

const brand = metadata['/websites/launch'].image;

function GoalPrint({ index }: { index: number }) {
  if (index === 0) return <img className="ws-goal-print" src={brand.src} width={brand.width} height={brand.height} alt="" />;
  return (
    <svg className="ws-goal-print" viewBox="0 0 600 315" aria-hidden="true">
      <rect width="600" height="315" fill="#2a5c5f" />
      {index === 1 ? <>
        <circle cx="87" cy="157" r="86" fill="#c96e48" />
        <circle cx="513" cy="157" r="86" fill="#d8b47f" />
        <circle cx="300" cy="157" r="145" fill="#6b1e2f" />
        <g fill="none" stroke="#f2ebdd" strokeWidth="4">
          {[145, 125, 84, 32].map(rx => <ellipse key={rx} cx="300" cy="157" rx={rx} ry="145" />)}
          <path d="M156 157h288m-274-61h260m-260 122h260M203 50h194M203 264h194" />
          <ellipse cx="300" cy="157" rx="296" ry="44" transform="rotate(-17 300 157)" />
        </g>
        <circle cx="468" cy="71" r="12" fill="#f2ebdd" />
      </> : <>
        <rect x="300" width="300" height="315" fill="#6b1e2f" />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <path key={i} d={`M0 ${40 + 20 * i}h176c103 0 141 135 247 135h177`} stroke="#d8b47f" fill="none" strokeWidth="9" />
        ))}
        {[0, 1, 2, 3, 4, 5].map(i => (
          <path key={i} d={`M0 ${175 + 20 * i}h176c103 0 141-135 247-135h177`} stroke="#f2ebdd" fill="none" strokeWidth="9" />
        ))}
        <circle cx="300" cy="158" r="63" fill="#1f1f1b" />
        <circle cx="300" cy="158" r="39" fill="#c96e48" />
      </>}
    </svg>
  );
}

export function WebsiteBuilds() {
  return <Sample
    plate="plate-ochre"
    title="What’s driving the launch?"
    prompt="Your priorities may overlap. Choose one to see how it shapes the design, the content and the tools your team will use."
    label="Launch priority"
    options={goals.map(({ name, title, overview, scope }, index) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Launch priority · 0{index + 1}</p>
        <GoalPrint index={index} />
        <h3>{title}</h3>
        <p>{overview}</p>
      </>,
      scope: <ol className="ws-build-scope" aria-label={name}>
        {scope.map(([heading, detail]) => (
          <li key={heading}><h3>{heading}</h3><p>{detail}</p></li>
        ))}
      </ol>,
    }))}
  />;
}

export function LaunchExample() {
  return (
    <aside className="ws-launch-example" id="launch-example" aria-labelledby="launch-example-title">
      <div>
        <p className="ws-kicker">One example · Construction</p>
        <h2 id="launch-example-title">From portfolio to proposal.</h2>
        <p>For a construction company, I’d connect the project portfolio to the firm’s services, offices, people and careers. A prospective client could explore similar work, while a candidate could meet the team behind it.</p>
        <p>Inside a private portal, the sales team could use the same approved photos and project details in a proposal, then add staffing and pricing information for that client alone.</p>
      </div>
      <svg className="ws-skyline" viewBox="0 0 520 225" aria-hidden="true">
        <defs>
          <pattern id="ws-windows" width="15" height="14" patternUnits="userSpaceOnUse">
            <rect x="2" y="2" width="9" height="9" fill="#f2ebdd" />
          </pattern>
          <pattern id="ws-beams" width="26" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 1l13 12L26 1" stroke="currentColor" fill="none" strokeWidth="2.5" />
          </pattern>
          <pattern id="ws-ribs" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M2 0v6" stroke="#f2ebdd" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="520" height="225" fill="#d8b47f" />
        <circle cx="388" cy="105" r="88" fill="#c96e48" />
        <path fill="#2a5c5f" d="M0 225V106h38V85h30v43h42v-24h28v32h66v-16h54V96h39v18h28V88h28v46h73V88h32v22h24V97h38v128Z" />
        <g fill="currentColor">
          <path d="M216 220V5h10v215M67 32h333l18 14H67z" fill="url(#ws-beams)" stroke="currentColor" strokeWidth="3" />
          <path d="M89 32 221 5l115 27m27 14v45m-5 0h10l-5 9z" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M75 46h52v16H75zM226 46h19v17h-19zM0 225v-56l113-22v78zm28-67V86h94v72z" />
          <path d="M32 89h87v72H32z" fill="url(#ws-windows)" />
          <path d="M120 225V77l73-19 52 20v147z" />
          <path d="M124 80l68-17v153h-68z" fill="url(#ws-ribs)" />
          <path d="M245 225v-78l63-23 145 26v75z" fill="#6b1e2f" />
          {[0, 1, 2, 3].map(i => <path key={i} transform={`translate(0 ${i * 22})`} d="M237 147l71-26 153 28v7l-153-27-71 25z" fill="#f2ebdd" />)}
          <path d="M278 225V100h5v125m26 0V99h5v126m30 0V106h5v119m30 0V113h5v112m30 0V119h5v106m30 0V125h5v100" />
          <path d="M0 225v-10h520v10M460 225v-51h60v51" />
        </g>
      </svg>
    </aside>
  );
}
