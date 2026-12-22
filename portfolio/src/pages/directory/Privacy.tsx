import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import '../HomePortfolio.css';
import './Directory.css';

export function Privacy() {
  const actions = usePanels();
  return (
    <div id="uw-covers">
      <Symbols />
      <Masthead homeURL="../index.html" actions={actions} />
      <main id="main" className="uw-in uw-directory uw-privacy" tabIndex={-1}>
        <header><h1 className="ucondensed">Privacy</h1></header>
        <section>
          <h2>Visits</h2>
          <p>Untold Works serves its own media and fonts. The site has no advertising pixels or visitor analytics. Netlify processes requests to deliver the site, which can include your IP address, browser and the page you visit.</p>
        </section>
        <section>
          <h2>Interactive examples</h2>
          <p>The example orders, dealer search and review tools run in your browser. Entering a ZIP code or trying a task here does not send your entry to a client or place an order.</p>
        </section>
        <section>
          <h2>Links and email</h2>
          <p>Other websites handle visits under their own privacy policies. Email links open your email app. If you send a message, Joshua Semolik receives your address and the details you include so he can reply.</p>
        </section>
        <footer>
          <a href="../index.html"><Arrow direction="u" /> Home</a>
          <a href="mailto:joshua@untold.works">joshua@untold.works <Arrow direction="ne" /></a>
        </footer>
      </main>
    </div>
  );
}
