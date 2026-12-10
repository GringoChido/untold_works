import { studioViews } from '../data/dataStudio';

type Zone = 'green' | 'amber' | 'red';

const zoneLabels: Record<Zone, string> = { green: 'On target', amber: 'Below target', red: 'Off target' };

/** Invented figures for an invented retailer. The real screens and numbers stay with the team. */
const tiles: readonly { name: string; value: string; target: string; zone: Zone }[] = [
  { name: 'Online revenue', value: '$48.2k', target: 'Target $45k', zone: 'green' },
  { name: 'Showroom sales', value: '$96.5k', target: 'Target $110k', zone: 'amber' },
  { name: 'Return on ad spend', value: '3.1×', target: 'Target 4.0×', zone: 'red' },
  { name: 'First reply to a lead', value: '11 min', target: 'Target under 15', zone: 'green' },
];

const blind = ['Showroom visits nobody logged', 'Where 1 in 3 online buyers first came from', 'Search terms: not connected yet'];

const reads = [
  ['Every number has a target.', 'So it turns green, amber or red, and nobody argues about what “good” means.'],
  ['Every decision has an owner.', 'Each call says who owns it and how sure the numbers are. Nothing changes on its own.'],
  ['It says what it can’t see.', 'Missing connections are listed, not hidden. A gap is not a zero.'],
] as const;

const areaOrder = ['Leadership', 'Marketing', 'Sales', 'Experience'] as const;

/** One illustrative screen, built from what the real views show. */
export function StudioScreen() {
  return <section className="dsc-screen" id="screen" aria-labelledby="screen-title">
    <div className="dsc-head">
      <h2 id="screen-title">What your team sees.</h2>
      <p>An illustrative screen built from what the real views show: what came in, what’s on target, a decision waiting and what it can’t see yet. Every number is invented.</p>
    </div>
    <figure className="dsc-screen-frame">
      <div className="dsc-screen-bar">
        <p className="dsc-screen-brand"><strong>Data Studio</strong> <span>Home</span></p>
        <p className="dsc-screen-window" aria-label="Time window"><span>Yesterday</span><span className="is-on">7 days</span><span>14 days</span><span>30 days</span></p>
      </div>
      <div className="dsc-screen-body">
        <nav className="dsc-screen-rail" aria-label="The fifteen views">
          {areaOrder.map((area) => <div key={area} data-area={area.toLowerCase()}>
            <p><span className="dsc-dot" aria-hidden="true" />{area}</p>
            <ul>{studioViews.filter((view) => view.group === area).map((view) => <li key={view.id} className={view.id === 'home' ? 'is-on' : undefined}>{view.name}</li>)}</ul>
          </div>)}
        </nav>
        <div className="dsc-screen-main">
          <p className="dsc-screen-lede">The last 7 days brought in $48,200 online from 31 orders, up 12% on the week before.</p>
          <div className="dsc-screen-mark-wrap">
            <span className="dsc-screen-mark" aria-hidden="true">1</span>
            <ul className="dsc-screen-tiles">
              {tiles.map((tile) => <li key={tile.name} data-zone={tile.zone}>
                <p className="dsc-screen-tile-name">{tile.name}</p>
                <p className="dsc-screen-tile-value">{tile.value}</p>
                <p className="dsc-screen-tile-target">{tile.target} <span>{zoneLabels[tile.zone]}</span></p>
              </li>)}
            </ul>
          </div>
          <div className="dsc-screen-pair">
            <div className="dsc-screen-decision">
              <span className="dsc-screen-mark" aria-hidden="true">2</span>
              <p className="dsc-screen-label">Decision to make</p>
              <p className="dsc-screen-call">Move the gift-guide email to Wednesday.</p>
              <dl><div><dt>Owner</dt><dd>Email lead</dd></div><div><dt>How sure</dt><dd>Low. Test it for two weeks.</dd></div></dl>
            </div>
            <div className="dsc-screen-blind">
              <span className="dsc-screen-mark" aria-hidden="true">3</span>
              <p className="dsc-screen-label">What we can’t see yet</p>
              <ul>{blind.map((line) => <li key={line}>{line}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption>Illustrative. Every number is invented; the real screens and figures stay with the team.</figcaption>
    </figure>
    <ol className="dsc-screen-reads">
      {reads.map(([title, line], i) => <li key={title}><span aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{line}</p></li>)}
    </ol>
  </section>;
}
