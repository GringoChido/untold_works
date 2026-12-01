import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useLive } from '../hooks/useReveal';

type Tool = { name: string; plate: 'orange' | 'oxblood' | 'ink'; line: string; role: string; reads?: string; credit: string; hands: string; hub?: boolean; link?: { to: string; label: string } };

const tools: readonly Tool[] = [
  { name: 'Engine Room', plate: 'orange', line: 'Briefs, assets, owners, approvals and schedules.', role: 'Organizes campaign briefs, assets, owners, approvals and schedules.',
    credit: 'I designed and built it with Claude Code.', hands: 'An approved brief and its assets',
    link: { to: '/work/engine-room', label: 'Engine Room case' } },
  { name: 'Content Factory', plate: 'oxblood', line: 'Social posts go out after a person approves them.', role: 'Supports the approved social publishing workflow. A post goes out only after a person approves it.',
    credit: 'I designed and directed it. The team built it.', hands: 'Published posts that point people somewhere',
    link: { to: '/work/content-factory', label: 'Content Factory case' } },
  { name: 'Websites & commerce', plate: 'orange', line: 'Pages, forms and the store, where people act.', role: 'Give people somewhere to act: landing pages, inquiry forms and the Shopify store.',
    credit: 'I directed the rebuild and the Shopify transition. The team implemented it.', hands: 'An inquiry or an order',
    link: { to: '/work/off-storis', label: 'The Shopify transition' } },
  { name: 'CRM', plate: 'oxblood', line: 'Customers, owners, conversations and recorded sales.', role: 'Retains relationships, ownership, conversations and recorded sales status.',
    credit: 'The sales team, in GoHighLevel.', hands: 'Owners, timestamps and recorded status',
    link: { to: '/work/landing-pages', label: 'The sales handoff' } },
  { name: 'Data Studio', plate: 'ink', line: 'Puts the evidence side by side and hands a priority to a person.', role: 'Brings supported evidence together and helps people prioritize decisions.',
    reads: 'Reads campaign dates, post results, site behavior, orders and CRM status, each on its own schedule.',
    credit: 'Built through Untold.works for the Billiard Factory team.', hands: 'A priority, its evidence and its limits', hub: true },
  { name: 'People act', plate: 'orange', line: 'In their own tools. Data Studio does not act for them.', role: 'In the relevant tools. Sales replies in the CRM; marketing revises the brief, page or send; leadership approves a test.',
    credit: 'The team. Data Studio does not act for them.', hands: 'What was done, and by whom' },
  { name: 'Review', plate: 'oxblood', line: 'Compare what was expected with what happened.', role: 'Compare what was expected with what happened, then keep, change or stop the work.',
    credit: 'Marketing, sales and leadership. The Notes view keeps the decision record.', hands: 'The next brief, back to Engine Room' },
];

const discs = tools.map((tool, i) => {
  const angle = (i / tools.length) * 2 * Math.PI - Math.PI / 2;
  const at = (radius: number) => ({ x: 300 + radius * Math.cos(angle), y: 300 + radius * Math.sin(angle) });
  return { plate: tool.plate, centre: at(184), numeral: at(222) };
});

/** How the tools relate, printed as a ring of overlapping inks: each tool overlaps the next, and Review overlaps the first. The list beside it carries every word. */
export function StudioRoute() {
  const loop = useLive<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  return <section className="dsc-system" id="system" aria-labelledby="system-title">
    <div className="dsc-system-head">
      <h2 id="system-title" className="pf-print">One part of the system, <em>not the whole system.</em></h2>
      <p>Each tool has a job. Data Studio reads what they record. People decide and act.</p>
    </div>
    <div className="dsc-loop" ref={loop}>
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
          <div className="dsc-tool-main">
            <h3>{tool.name}{tool.hub && <>{' '}<span className="dsc-tool-hub">Evidence meets here</span></>}</h3>
            <p>{tool.line}</p>
            {tool.link && <Link className="dsc-tool-link" to={tool.link.to}>{tool.link.label} <span aria-hidden="true">→</span></Link>}
          </div>
        </li>)}
      </ol>
    </div>
    <p className="dsc-loop-return"><span aria-hidden="true">↺</span> Review feeds the next brief, and the sequence starts again.</p>
  </section>;
}

/** The same seven parts in full: what each does, who runs it and what it hands on. */
export function StudioCredits() {
  return <section className="dsc-credits" id="credits" aria-labelledby="credits-title">
    <div className="dsc-head">
      <h2 id="credits-title">Who runs each part.</h2>
      <p>The work moves through tools that each have a job. Data Studio reads what they record, puts the evidence side by side and hands a priority to a person. The decision, and the work, happen back in the tool where they belong.</p>
    </div>
    <ol className="dsc-credit-rows">
      {tools.map((tool, i) => <li key={tool.name}>
        <h3><span>{i + 1}</span> {tool.name}</h3>
        <p>{tool.role}{tool.reads && ` ${tool.reads}`}</p>
        <dl>
          <div><dt>Who</dt><dd>{tool.credit}</dd></div>
          <div><dt>Hands on</dt><dd>{tool.hands}</dd></div>
        </dl>
      </li>)}
    </ol>
  </section>;
}
