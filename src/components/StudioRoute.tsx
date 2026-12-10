import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useLive } from '../hooks/useReveal';

type Tool = { name: string; plate: 'orange' | 'oxblood' | 'ink'; role: string; credit: string; hub?: boolean; link?: { to: string; label: string } };

const tools: readonly Tool[] = [
  { name: 'Engine Room', plate: 'orange', role: 'Campaign briefs, assets, owners, approvals and schedules.',
    credit: 'I designed and built it with Claude Code.', link: { to: '/work/engine-room', label: 'Case' } },
  { name: 'Content Factory', plate: 'oxblood', role: 'Social publishing. A post goes out only after a person approves it.',
    credit: 'I designed and directed it. The team built it.', link: { to: '/work/content-factory', label: 'Case' } },
  { name: 'Websites & commerce', plate: 'orange', role: 'Landing pages, inquiry forms and the Shopify store.',
    credit: 'I directed the rebuild and the Shopify transition. The team implemented it.', link: { to: '/work/off-storis', label: 'Case' } },
  { name: 'CRM', plate: 'oxblood', role: 'Relationships, owners, conversations and recorded sales status.',
    credit: 'The sales team, in GoHighLevel.', link: { to: '/work/landing-pages', label: 'Case' } },
  { name: 'Data Studio', plate: 'ink', role: 'Reads what the others record, each on its own schedule, and puts the evidence side by side.',
    credit: 'Built through Untold.works for the Billiard Factory team.', hub: true },
  { name: 'People act', plate: 'orange', role: 'In their own tools: sales in the CRM, marketing in the brief, page or send.',
    credit: 'The team. Data Studio does not act for them.' },
  { name: 'Review', plate: 'oxblood', role: 'Expected against actual: keep, change or stop. The next brief goes back to Engine Room.',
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
      <h3 id="system-title" className="pf-print">One part of the system, <em>not the whole system.</em></h3>
      <p>Each tool has a job and a person who runs it. Data Studio reads what they record and hands a priority to a person. The work happens back in the tools.</p>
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
