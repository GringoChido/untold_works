import { Arrow } from './Arrow';
import type { PanelActions } from './usePanels';

export function Symbols() {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="0"
        height="0"
        style={{ display: 'block', position: 'absolute' }}
        aria-hidden="true"
      >
        <defs>
          <symbol viewBox="0 0 24 24" id="uw-ne">
            <path d="M3 21 21 3M4 3h17v17" />
          </symbol>
          <symbol viewBox="0 0 24 24" id="uw-se">
            <path d="M3 3 21 21M4 21h17V4" />
          </symbol>
          <symbol viewBox="0 0 24 24" id="uw-d">
            <path d="M12 2v20M3 13l9 9 9-9" />
          </symbol>
          <symbol viewBox="0 0 24 24" id="uw-u">
            <path d="M12 22V2M3 11l9-9 9 9" />
          </symbol>
        </defs>
      </svg>
    </>
  );
}

export function Masthead({
  actions,
  homeURL = '',
  method = false,
  current,
}: {
  actions: PanelActions;
  homeURL?: string;
  method?: boolean;
  current?: 'about' | 'resume' | 'contact' | 'work';
}) {
  const root = homeURL.slice(0, homeURL.lastIndexOf('/') + 1) || './';
  return (
    <>
      <header id="uw-start" tabIndex={-1} className={actions.menu ? 'uw-in utop ushow' : 'uw-in utop'}>
        <a className="usign" href={homeURL + '#uw-start'} aria-label="Untold Works home">
          untold<em></em>
          <i>works</i>
        </a>
        <nav className="unav" aria-label="Untold Works">
          <button
            type="button"
            className="uopen"
            aria-expanded={actions.menu}
            ref={actions.menuButton}
            onClick={actions.toggleMenu}
          >
            Menu
          </button>
          <a href={root + 'work/index.html'} aria-current={current === 'work' ? 'page' : undefined}>Work</a>
          <a href={root + 'how-i-work/index.html'} aria-current={method ? 'page' : undefined}>How I Work</a>
          <a href={root + 'about/index.html'} aria-current={current === 'about' ? 'page' : undefined}>About</a>
          <a href={root + 'resume/index.html'} aria-current={current === 'resume' ? 'page' : undefined}>
            Résumé <Arrow direction="ne" />
          </a>
          <a href={root + 'contact/index.html'} className="uhire" aria-current={current === 'contact' ? 'page' : undefined}>
            Contact <Arrow direction="se" />
          </a>
        </nav>
      </header>
    </>
  );
}
