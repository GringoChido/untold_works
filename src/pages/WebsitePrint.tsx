import metadata from '../data/seo.json';

type Path = '/websites/musicians' | '/websites/your-team';

const paper = '#f2ebdd', ink = '#1f1f1b', teal = '#2a5c5f', ochre = '#d8b47f', orange = '#c96e48', wine = '#6b1e2f';

// The first print on each page doubles as the share image.
export function WebsitePrint({ path, index }: { path: Path; index: number }) {
  const { src, width, height } = metadata[path].image;
  if (index === 0) return <img className="ws-goal-print" src={src} width={width} height={height} alt="" />;
  return (
    <svg className="ws-goal-print" viewBox="0 0 600 315" aria-hidden="true">
      <rect width="600" height="315" fill={index === 1 ? teal : wine} />
      <PrintDetails path={path} second={index === 1} />
    </svg>
  );
}

function PrintDetails({ path, second }: { path: Path; second: boolean }) {
  switch (path) {
    case '/websites/musicians':
      return second ? <>
        {[ochre, wine, paper, orange, ink].map((color, i) => (
          <g key={color} transform={`translate(${12 + i * 89} 44)`}>
            <rect width="227" height="227" fill={color} />
            <circle cx="113" cy="113" r="104" fill={i === 4 ? orange : teal} />
            <circle cx="113" cy="113" r="40" fill={color} />
            <circle cx="113" cy="113" r="8" fill={paper} />
          </g>
        ))}
      </> : <>
        {[orange, ink, ochre, wine, paper, teal].map((color, i) => (
          <circle key={color} cx="300" cy="158" r={275 - i * 45} fill={color} />
        ))}
        <path d="M284 130v56l43-28Z" fill={paper} />
      </>;
    case '/websites/your-team':
      return second ? <>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`translate(${(i % 6) * 100} ${i < 6 ? 0 : 158})`}>
            <rect width="100" height="158" fill={[wine, ink, ochre, orange][i % 4]} />
            <path d="M9 88V62a41 41 0 0 1 82 0v26Z" fill={paper} />
            <path d="M9 103h82M9 118h60M9 133h42" stroke={paper} strokeWidth="6" />
          </g>
        ))}
      </> : <>
        <path d="M0 0h300v315H0Z" fill={ochre} />
        {[0, 1, 2, 3].map(i => (
          <g key={i} fill="none" strokeWidth="11">
            <circle cx="210" cy="158" r={139 - i * 17} stroke={ink} />
            <circle cx="390" cy="158" r={139 - i * 17} stroke={paper} />
          </g>
        ))}
      </>;
  }
}
