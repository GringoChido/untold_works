/** Original transit-poster artwork: five connected disciplines, with AI across the work. */
export function PracticeNetwork() {
  return <figure className="practice-network">
    <svg viewBox="0 0 640 800" role="img" aria-labelledby="practice-network-title practice-network-description">
      <title id="practice-network-title">The Untold network</title>
      <desc id="practice-network-description">A New York subway-inspired poster. Red Strategy, yellow Design, green Content, magenta Systems and orange Learning routes connect through shared stations. AI runs across every discipline, with human creative direction throughout.</desc>
      <rect width="640" height="800" fill="#080808" />
      <g fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontSize="15" fontWeight="700" letterSpacing="1.2">
        <text x="30" y="39">THE UNTOLD NETWORK</text>
        <text x="610" y="39" textAnchor="end">AI IN MOTION</text>
      </g>
      <path d="M30 61H610 M30 752H610" fill="none" stroke="#fff" strokeWidth="3" />
      <g fill="none" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M161 153V177Q161 194 178 194H503Q520 194 520 211V310" stroke="#f13b40" />
        <path d="M227 283V293Q227 310 244 310H573Q590 310 590 327V720" stroke="#ffd21b" />
        <path d="M309 413V429Q309 446 292 446H275Q258 446 258 463V466Q258 483 275 483H533Q550 483 550 500V720" stroke="#13a85b" />
        <path d="M179 543V563Q179 580 196 580H453Q470 580 470 597V720" stroke="#d3399b" />
        <path d="M367 673V703Q367 720 384 720H590" stroke="#f47b28" />
      </g>
      <g>
        <circle cx="161" cy="122" r="53" fill="#f13b40" />
        <circle cx="227" cy="252" r="53" fill="#ffd21b" />
        <circle cx="309" cy="382" r="53" fill="#13a85b" />
        <circle cx="179" cy="512" r="53" fill="#d3399b" />
        <circle cx="367" cy="642" r="53" fill="#f47b28" />
      </g>
      <g fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontSize="112" fontWeight="750" letterSpacing="-6">
        <text x="30" y="151">Strategy</text>
        <text x="30" y="281">Design</text>
        <text x="30" y="411">Content</text>
        <text x="30" y="541">Systems</text>
        <text x="30" y="671">Learning</text>
      </g>
      <g fill="#fff" strokeWidth="7">
        <circle cx="520" cy="310" r="13" stroke="#f13b40" />
        <circle cx="550" cy="580" r="13" stroke="#13a85b" />
        <circle cx="470" cy="720" r="13" stroke="#d3399b" />
        <circle cx="550" cy="720" r="13" stroke="#13a85b" />
        <circle cx="590" cy="720" r="13" stroke="#ffd21b" />
      </g>
      <text x="30" y="781" fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontSize="17">Human direction. Connected work.</text>
    </svg>
  </figure>;
}
