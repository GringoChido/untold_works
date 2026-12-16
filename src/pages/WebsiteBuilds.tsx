import { Img } from '../components/Img';
import { BuildScreen } from '../components/WebsiteDevices';
import { Sample } from './WebsiteSamples';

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

export function WebsiteBuilds() {
  return <Sample
    plate="plate-ochre"
    title="What’s driving the launch?"
    prompt="Your priorities may overlap. Choose one to see how it shapes the design, the content and the tools your team will use."
    label="Launch priority"
    options={goals}
    art={index => <BuildScreen index={index} group="launch" />}
  />;
}

export function LaunchExample() {
  return (
    <aside className="ws-project-example" id="launch-example" aria-labelledby="launch-example-title">
      <div>
        <p className="ws-kicker">One example · Construction</p>
        <h2 id="launch-example-title">From portfolio to proposal.</h2>
        <p>For a construction company, I’d connect the project portfolio to the firm’s services, offices, people and careers. A prospective client could explore similar work, while a candidate could meet the team behind it.</p>
        <p>Inside a private portal, the sales team could use the same approved photos and project details in a proposal, then add staffing and pricing information for that client alone.</p>
      </div>
      <figure className="ws-venue">
        <div>
          <a href="https://planning.lacity.gov/dcpapi2/meetings/document/78884#page=2" title="View the proposed floor plan (PDF, page 2)" target="_blank" rel="noopener noreferrer">
            <Img src="blue-note-build-plan.png" sizes="(max-width: 899px) 30vw, 200px"
              alt="Proposed floor plan showing the main seating around the Blue Note stage" />
            <b>Plan <span aria-hidden="true">↗</span></b>
          </a>
          <a href="https://modaainc.com/commercial-construction-projects/blue-note/" target="_blank" rel="noopener noreferrer">
            <Img src="blue-note-build-stage.png" sizes="(max-width: 899px) 67vw, (min-width: 1440px) 460px, 33vw"
              alt="The finished stage framed by blue curtains, with tables set for the audience" />
            <b>Build <span aria-hidden="true">↗</span></b>
          </a>
          <a href="https://www.bluenotejazz.com/la/tm-event/robert-glasper-grand-opening-celebration/" target="_blank" rel="noopener noreferrer">
            <Img src="blue-note-build-opening.jpg" sizes="(max-width: 899px) 67vw, (min-width: 1440px) 460px, 33vw"
              alt="The same room full of people facing the warmly lit stage on opening night" />
            <b>Opening night <span aria-hidden="true">↗</span></b>
          </a>
        </div>
        <figcaption>
          <strong>Blue Note Los Angeles</strong>
          <span>Plan via LA City Planning · Build by MODAA</span> <span>Opening photo by Todd Cooper</span>
        </figcaption>
      </figure>
    </aside>
  );
}
