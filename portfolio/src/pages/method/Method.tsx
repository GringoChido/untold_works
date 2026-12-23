import { useState } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import { ToolIndex } from './ToolIndex';
import '../HomePortfolio.css';
import './Method.css';

const decisions = [
  {
    id: 'investment',
    question: 'Where is AI worth the investment?',
    answer: 'I start with how the business makes money and why customers choose it. What does the problem cost today? Could a change in policy, staffing or process solve it for less?',
  },
  {
    id: 'ownership',
    question: 'Who owns the change?',
    answer: 'A business leader takes responsibility for the outcome. I build the first version with the team, test it against real work and agree on which decisions need a person’s approval.',
  },
  {
    id: 'scale',
    question: 'When is it ready to scale?',
    answer: 'I compare adoption, time and errors with the starting point. If one team saves time and another spends it on corrections, I hold the rollout. The test is whether the team can sustain the gains on its own.',
  },
];

export function Method() {
  const actions = usePanels();
  const [showTools, setShowTools] = useState(false);
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL="../index.html" method />
      </div>
      <main id="main" tabIndex={-1} className="hw">
        <header>
          <div className="hw-kicker">
            <span>Joshua Semolik <i aria-hidden="true" /><span>AI Transformation Lead</span></span>
            <a href="../work/index.html">Selected work <Arrow direction="ne" /></a>
          </div>
          <div className="hw-title">
            <h1>How I lead <span>AI adoption.</span></h1>
            <a href="#investment" aria-label="Read the three decisions"><Arrow direction="se" /></a>
          </div>
          <p className="hw-lead">
            I ask leadership where the business needs to grow. Then I ask the people closest
            to the work what gets in the way.
          </p>
        </header>
        {decisions.map(({ id, question, answer }, index) => (
          <section key={id} id={id} aria-labelledby={id + '-title'}>
            <span className="hw-number" aria-hidden="true">0{index + 1}</span>
            <h2 id={id + '-title'}>{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
        <aside id="tools" aria-label="Technical experience">
          <div className="hw-knowledge">
            <h2>How does the technology fit?</h2>
            <div>
              <p>When I evaluate generative AI for a business, I look at how its applications share
                enterprise data. In modern application architectures, APIs can let AI agents read
                records, update them or both. Those permissions are separate decisions.</p>
              <p>For example, a sales manager might ask what the team agreed to last week.
                Retrieval-augmented generation (RAG) gives large language models (LLMs) the
                relevant meeting notes to work from. Recording a new decision should still
                take the manager’s say-so.</p>
            </div>
          </div>
          <button type="button" className="hw-toggle" aria-controls="platforms"
            aria-expanded={showTools} onClick={() => setShowTools(!showTools)}>
            Tools &amp; platforms <span aria-hidden="true">{showTools ? '−' : '+'}</span>
          </button>
          <div id="platforms" hidden={!showTools}>{showTools && <ToolIndex />}</div>
        </aside>
        <footer>
          <a className="hw-close" href="../resume/index.html">
            View résumé <Arrow direction="ne" />
          </a>
          <div className="hw-end">
            <a href="../work/index.html"><Arrow direction="u" /> Back to work</a>
            <a href="mailto:joshua@untold.works">joshua@untold.works <Arrow direction="ne" /></a>
          </div>
        </footer>
      </main>
    </>
  );
}
