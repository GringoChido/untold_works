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
      <svg viewBox="0 0 520 225" aria-hidden="true">
        <rect width="520" height="225" fill="#1f1f1b" />
        <circle cx="260" cy="116" r="99" fill="#c96e48" />
        {[0, 1].map(i => (
          <g key={i} transform={i ? 'translate(520) scale(-1 1)' : undefined}>
            <path d="M0 13H135V225H0Z" fill="#2a5c5f" />
            <path d="M65 13L318 200H194Z" fill="#f2ebdd" />
            <path d="M148 13L246 200H96Z" fill="#d8b47f" />
            <circle cx="65" cy="13" r="12" fill="#c96e48" />
            <circle cx="148" cy="13" r="12" fill="#c96e48" />
          </g>
        ))}
        <g fill="#6b1e2f">
          <path d="M196 205v-46h44v46m42 0v-46h44v46M250 205l3-66h14l5 66" />
          <circle cx="260" cy="131" r="10" />
          <path d="M232 121l28 29 32-29" fill="none" stroke="#6b1e2f" strokeWidth="8" />
        </g>
        {Array.from({ length: 24 }, (_, i) => (
          <g key={i} transform={`translate(${i * 23} ${[184, 172, 186, 179, 192][i % 5]})`}>
            <circle r="9" fill="#1f1f1b" /><rect x="-13" y="7" width="26" height="51" rx="8" fill="#1f1f1b" />
          </g>
        ))}
      </svg>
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
      <svg viewBox="0 0 520 225" aria-hidden="true">
        <rect width="520" height="225" fill="#d8b47f" />
        <circle cx="265" cy="135" r="122" fill="#c96e48" />
        <path d="M0 193h520v32H0z" fill="#1f1f1b" />
        {['#2a5c5f', '#6b1e2f', '#1f1f1b'].map((color, i) => (
          <g key={color} transform={`translate(${18 + i * 166} ${i === 1 ? 36 : 64})`}>
            <rect width="152" height="157" fill="#f2ebdd" />
            <path d="M8 8h136v31H8zm4 78h71v64H12zm80 0h48v80H92z" fill={color} />
            <path d="M20 117l25-25m-12 38l34-34m33 26v13" stroke="#f2ebdd" strokeWidth="4" />
            {Array.from({ length: 8 }, (_, j) => (
              <path key={j} transform={`translate(${j * 19})`} d="M0 45h19v20a9.5 9.5 0 0 1-19 0Z" fill={j % 2 ? '#c96e48' : color} />
            ))}
          </g>
        ))}
      </svg>
    </aside>
  );
}
