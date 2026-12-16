import { Img } from '../components/Img';

export function RebuildExample() {
  return (
    <aside className="ws-project-example" id="rebuild-example" aria-labelledby="rebuild-example-title">
      <div>
        <p className="ws-kicker">One example · After a merger</p>
        <h2 id="rebuild-example-title">Two histories, one new company.</h2>
        <p>Imagine two firms joining forces. A buyer who searches for either name still needs to recognize the people and work they know. I’d give the new company a shared identity and bring both portfolios into one searchable library.</p>
        <p>I’d move the sites in stages, keeping familiar links useful and connecting each account to the right team. We’d track inquiries under both former names to see where customers still need help finding their way.</p>
      </div>
      <svg viewBox="0 0 520 225" aria-hidden="true">
        <rect width="520" height="225" fill="#2a5c5f" />
        <path d="M260 0H520V225H260z" fill="#6b1e2f" />
        <path d="M0 174L118 58l142 60L402 58l118 116v51H0Z" fill="#1f1f1b" />
        {[0, 1].map(i => (
          <g key={i} transform={i ? 'translate(520) scale(-1 1)' : undefined}>
            {[42, 34, 26, 18, 10, 2].map(y => (
              <path key={y} transform={`translate(0 ${y})`} d="M260 68Q184 10 58 38V167Q184 139 260 197Z" fill="#f2ebdd" stroke="#1f1f1b" strokeWidth="2" />
            ))}
            <path d="M259 70Q184 12 58 40V169Q184 141 259 199Z" fill={i ? '#c96e48' : '#d8b47f'} />
          </g>
        ))}
        <circle cx="152" cy="94" r="46" fill="#6b1e2f" />
        <path d="M305 145L366 47l70 98Z" fill="#2a5c5f" />
        <path d="M259 70V199" stroke="#1f1f1b" strokeWidth="3" />
        <path d="M245 16h30v106l-15-15-15 15Z" fill="#f2ebdd" />
      </svg>
    </aside>
  );
}

export function MusicExample() {
  return (
    <aside className="ws-project-example" id="musicians-example" aria-labelledby="musicians-example-title">
      <div>
        <p className="ws-kicker">One example · A music festival</p>
        <h2 id="musicians-example-title">The festival between festivals.</h2>
        <p>I’d build a site that changes with the season. When the lineup drops, fans could sample the music and buy passes. On opening day, the same site would put stage times, maps, accessible routes and schedule changes first.</p>
        <p>After the last set, a performance film could take a visitor back to the lineup, into an artist’s catalog and onto the list for next year. The team could plan the next edition without taking a decade of performances offline.</p>
      </div>
      <a className="ws-festival" href="https://www.bluenotejazz.com/black-radio-experience/experiences/" target="_blank" rel="noopener noreferrer">
        <Img src="bre-festival-lineup.png" sizes="(max-width: 899px) 92vw, (min-width: 1440px) 680px, 48vw"
          alt="Blue Note Jazz Festival’s three-day Black Radio Experience lineup with artist in residence Robert Glasper" />
        <span>Explore the Black Radio Experience <span aria-hidden="true">↗</span></span>
      </a>
    </aside>
  );
}

export function TeamExample() {
  return (
    <aside className="ws-project-example" id="your-team-example" aria-labelledby="your-team-example-title">
      <div>
        <p className="ws-kicker">One example · A franchise network</p>
        <h2 id="your-team-example-title">One campaign, a hundred local versions.</h2>
        <p>For a national rollout, I’d connect the public website to a private portal for operators. The brand team would set the creative direction and terms. Local teams could choose where to participate and publish the right offer for each location.</p>
        <p>Before launch, a regional lead could see which locations were ready. After launch, the team could follow inquiries into the sales system, compare results and reuse the campaign structure across the network.</p>
      </div>
      <div className="ws-local-campaign" role="img"
        aria-label="Campaign concept with the line “Come play in” paired with Billiard Factory showrooms in San Antonio, Scottsdale and Las Vegas.">
        {[
          ['San Antonio', 'bf-showroom-san-antonio.jpg'],
          ['Scottsdale', 'bf-showroom-scottsdale-az.jpg'],
          ['Las Vegas', 'bf-showroom-las-vegas-nv.jpg'],
        ].map(([city, src]) => (
          <div key={city}>
            <Img src={src} alt="" sizes="(max-width: 899px) 70vw, (min-width: 1440px) 390px, 27vw" />
            <span><small>Come play in</small>{city}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
