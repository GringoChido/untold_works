import { Arrow } from '../home/Arrow';
import { Masthead, Symbols } from '../home/Masthead';
import { usePanels } from '../home/usePanels';
import '../HomePortfolio.css';
import './Directory.css';

const assignment = './billiard-factory-and-c-l-bailey/index.html';
const groups = [
  {
    name: 'Billiard Factory',
    id: 'billiard-factory',
    entries: [
      ['Data Studio', 'Sales & marketing analytics', '../data-studio/index.html'],
      ['Billiard Factory & C.L. Bailey', 'AI transformation', assignment],
      ['Marketing Engine', 'AI in marketing operations', './engine-room/index.html'],
      ['Headless Shopify Plus', 'Ecommerce strategy', './off-storis/index.html'],
      ['Spring Showroom', 'Retail & product expansion', './spring-stuebner-store/index.html'],
      ['Gameroom Furniture Partners', 'Trade website', assignment + '#trade-showroom'],
    ],
  },
  {
    name: 'Second Son Productions',
    id: 'second-son',
    entries: [
      ['Artist roster & sites', 'Second Son Productions', './second-son-productions/index.html'],
      ['Lalah Hathaway', 'Direct-to-fan commerce', './lalah-hathaway/index.html'],
      ['Robert Glasper & Blue Note', 'Creative direction', './robert-glasper-blue-note/index.html'],
      ['Black Radio Experience', 'Live production teams', './black-radio-experience/index.html'],
    ],
  },
  {
    name: 'Big Al’s',
    id: 'big-als',
    entries: [['PaperBoy', 'AI film direction', './paperboy/index.html']],
  },
  {
    name: 'Ingenia',
    id: 'ingenia',
    entries: [['Coca-Cola FEMSA', 'Digital transformation', './coca-cola-femsa/index.html']],
  },
  {
    name: 'Studio',
    id: 'studio',
    entries: [['Storytelling with AI.', 'Creative production', '../studio/index.html']],
  },
];
const count = groups.reduce((sum, g) => sum + g.entries.length, 0);

export function Directory() {
  const actions = usePanels();
  return (
    <div id="uw-covers">
      <Symbols />
      <Masthead homeURL="../index.html" actions={actions} current="work" />
      <main className="uw-in uw-directory" id="main" tabIndex={-1}>
        <header>
          <h1 className="ucondensed">
            Work<sup>({count})</sup>
          </h1>
          <a href="#billiard-factory" aria-label="Jump to Billiard Factory">
            <Arrow direction="se" />
          </a>
        </header>
        {groups.map(({ name, id, entries }, index) => (
          <section key={id} id={id} aria-labelledby={id + '-label'}>
            <h2 id={id + '-label'}>
              <span className="uordinal" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="udash" aria-hidden="true" />
              {name}
            </h2>
            <div>
              {entries.map(([title, type, href]) => (
                <a key={href} href={href} id={href.split('#')[1]}>
                  <span>{title}</span>
                  <small>{type}</small>
                  <Arrow direction="ne" />
                </a>
              ))}
            </div>
          </section>
        ))}
        <footer>
          <a href="#uw-start">
            <Arrow direction="u" /> Back to top
          </a>
          <a href="../how-i-work/index.html">
            How I Work <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </div>
  );
}
