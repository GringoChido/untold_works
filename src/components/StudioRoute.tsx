import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useLive } from '../hooks/useReveal';

type Tool = { name: string; plate: 'orange' | 'oxblood' | 'ink'; role: string; credit: string; hub?: boolean; link?: { to: string; label: string } };

const tools: readonly Tool[] = [
  { name: 'Engine Room', plate: 'orange', role: 'Briefs and approvals.',
    credit: 'I designed and built it with Claude Code.', link: { to: '/work/engine-room', label: 'Case' } },
  { name: 'Content Factory', plate: 'oxblood', role: 'Approved posts.',
    credit: 'I directed and designed it. Our team built it.', link: { to: '/work/content-factory', label: 'Case' } },
  { name: 'Websites & commerce', plate: 'orange', role: 'Forms and online orders.',
    credit: 'I directed the web team.', link: { to: '/work/off-storis', label: 'Case' } },
  { name: 'CRM', plate: 'oxblood', role: 'Replies and sales.',
    credit: 'Sales in GoHighLevel.', link: { to: '/work/landing-pages', label: 'Case' } },
  { name: 'Data Studio', plate: 'ink', role: 'Compares the records.',
    credit: 'I direct it through Untold.works.', hub: true },
  { name: 'People act', plate: 'orange', role: 'Reply or revise.',
    credit: 'Sales and marketing.' },
  { name: 'Review', plate: 'oxblood', role: 'Check the goal.',
    credit: 'Marketing, sales and leadership.' },
];

const discs = tools.map((tool, i) => {
  const angle = (i / tools.length) * 2 * Math.PI - Math.PI / 2;
  const at = (radius: number) => ({ x: 300 + radius * Math.cos(angle), y: 300 + radius * Math.sin(angle) });
  return { plate: tool.plate, centre: at(184), numeral: at(222) };
});

/** How the tools relate, printed as a ring of overlapping inks beside one ruled line per tool: its job, who runs it and its case. */
export function StudioRoute() {
  const loop = useLive<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  return <div className="dsc-system" id="system" ref={loop}>
    <div className="dsc-system-head">
      <h3 id="system-title" className="pf-print">Back to the brief.</h3>
      <p>Who does what at Billiard Factory.</p>
    </div>
    <div className="dsc-loop-art" aria-hidden="true">
      <svg viewBox="0 0 600 600" focusable="false" data-active={active ?? undefined}>
        <defs>
          <pattern id="dsc-loop-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.5" fill="#fff" fillOpacity=".5" /></pattern>
          <linearGradient id="dsc-loop-fade" x1=".15" y1="0" x2="1" y2="1"><stop offset=".38" stopColor="#000" /><stop offset=".95" stopColor="#fff" /></linearGradient>
          <mask id="dsc-loop-mask" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#dsc-loop-fade)" /></mask>
        </defs>
        {discs.map((disc, i) => <g key={i} className={`dsc-disc dsc-disc--${disc.plate}${i === active ? ' is-on' : ''}`} style={{ '--i': i } as CSSProperties}>
          <circle cx={disc.centre.x} cy={disc.centre.y} r="106" />
          <circle cx={disc.centre.x} cy={disc.centre.y} r="106" fill="url(#dsc-loop-dots)" mask="url(#dsc-loop-mask)" />
          <text x={disc.numeral.x} y={disc.numeral.y} textAnchor="middle" dominantBaseline="central">{i + 1}</text>
        </g>)}
        <g className="dsc-loop-register">
          <path className="dsc-loop-register-off" d="M300 262V338M262 300H338M317 300A17 17 0 1 1 283 300A17 17 0 1 1 317 300" />
          <path d="M300 262V338M262 300H338M317 300A17 17 0 1 1 283 300A17 17 0 1 1 317 300" />
        </g>
      </svg>
    </div>
    <ol className="dsc-loop-list">
      {tools.map((tool, i) => <li key={tool.name} className={`dsc-tool dsc-tool--${tool.plate}`} style={{ '--i': i } as CSSProperties}
        onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}>
        <span className="dsc-tool-n" aria-hidden="true">{i + 1}</span>
        <p className="dsc-tool-job"><strong>{tool.name}</strong>{tool.hub && <>{' '}<span className="dsc-tool-hub">Evidence meets here</span></>}{' '}<span>{tool.role}</span></p>
        <p className="dsc-tool-who">{tool.credit}</p>
        {tool.link ? <Link className="dsc-tool-link" to={tool.link.to} aria-label={`${tool.name} case`}>{tool.link.label} <span aria-hidden="true">→</span></Link> : <span aria-hidden="true" />}
      </li>)}
    </ol>
  </div>;
}
