import { type ReactNode } from 'react';
import { Masthead, Symbols } from '../home/Masthead';
import { Arrow } from '../home/Arrow';
import { usePanels } from '../home/usePanels';
import { ListeningRoom } from './ListeningRoom';
import '../HomePortfolio.css';
import './Lalah.css';
import './ListeningRoom.css';

const home = '../../index.html';

function Chapter({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="lh-chapter" id={id} aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>
        <span aria-hidden="true">{index}</span>
        <i aria-hidden="true" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

const merch = 'https://lalahhathaway.com/merch/';
const products = [
  {
    title: 'Made in Chicago vinyl',
    credit: 'Album sleeve',
    file: 'made-in-chicago-vinyl.jpg',
    alt: 'The listening room printed on the sleeve with the marbled brown record peeking out',
  },
  {
    title: 'Portrait T-shirt',
    credit: 'S – 2XL',
    file: 'black-portrait-tshirt.jpg',
    alt: 'A black T-shirt with Lalah’s portrait against the record shelves',
  },
  {
    title: 'Made in Chicago hoodie',
    credit: 'With Sneakerhead Univ.',
    file: 'lalah-made-in-chicago-hoodie.png',
    alt: 'Tan hooded sweatshirt with cream lettering and Chicago patches',
  },
];

function Merchandise() {
  return (
    <>
      <div className="lh-products">
        {products.map(({ file, title, credit, alt }) => (
          <a
            key={file}
            href={merch}
            target="_blank"
            rel="noreferrer"
            aria-label={title + ' on Lalah’s merchandise page'}
          >
            <img src={'../../lalah/' + file} alt={alt} loading="lazy" />
            <span>
              {title}
              <Arrow direction="ne" />
            </span>
            <small>{credit}</small>
          </a>
        ))}
      </div>
      <div className="lh-pair lh-store">
        <h3>The same room, on a record sleeve and a shirt.</h3>
        <div>
          <p>
            Click the turntable and the photograph appears again, this time on the merchandise. I used AI
            to create the vinyl and T-shirt mockups and build the store behind them.
          </p>
          <p>
            When an XL sells out, a fan can still buy a medium. The store tracks all five sizes and the
            vinyl separately. Lalah’s team manages inventory and shipping from a custom order dashboard.
          </p>
          <p>The hoodie was a separate collaboration. Sneakerhead Univ. handled those orders.</p>
        </div>
      </div>
    </>
  );
}

export function Lalah() {
  const actions = usePanels();
  return (
    <>
      <div id="uw-covers">
        <Symbols />
        <Masthead actions={actions} homeURL={home} />
      </div>
      <main className="lh" id="main" tabIndex={-1}>
        <header>
          <div className="lh-kicker">
            <span>
              Lalah Hathaway <i /> Made in Chicago
            </span>
            <span>Second Son Productions</span>
          </div>
          <div className="lh-title">
            <h1>
              The room is <span>the website.</span>
            </h1>
            <a href="#room" aria-label="Explore the interactive listening room">
              <Arrow direction="se" />
            </a>
          </div>
          <ListeningRoom />
        </header>
        <Chapter id="fan-platforms" index="01" title="One photograph. Nine ways in.">
          <div className="lh-pair lh-experience">
            <div>
              <p>
                Lalah Hathaway’s team had a photograph and an idea for <i>Made in Chicago</i>. Keep the
                picture intact. Let fans find their way through it.
              </p>
              <p>
                I built the first version in ChatGPT, mapping links to the shapes of objects in the
                photograph. The speaker opens tour dates. The amplifier plays Lalah’s story. The shelves
                open her Chicago playlist.
              </p>
            </div>
            <div>
              <p>
                The first outlines competed with the photograph. After the team tried the prototype, a
                soft amber glow replaced them. On a phone, a menu puts every object within reach.
              </p>
              <p className="lh-role">
                <strong>My role</strong> Built the interactive website, moved the mailing list and
                developed the merchandise store and order manager with AI.
              </p>
            </div>
          </div>
        </Chapter>
        <Chapter id="lalah-behind-title" index="02" title="The mailing list.">
          <div className="lh-pair lh-audience">
            <img
              src="../../lalah/lalah-in-concert.jpg"
              width="1200"
              height="750"
              alt="Lalah Hathaway singing into a microphone, one hand extended toward the audience."
              loading="lazy"
            />
            <div>
              <h3>Who asked to hear from Lalah?</h3>
              <p>
                The old site also ran the mailing list. Moving away from Bandzoogle meant sorting through
                more than 5,000 addresses across 11 files. A fan could be subscribed in one and opted out
                in another.
              </p>
              <p>
                An AI-assisted review matched duplicate addresses and flagged conflicting records. Only
                confirmed subscribers moved to MailerLite. Anyone who opted out or had no clear status
                stayed off the list.
              </p>
              <p>New fans sign up on the site and confirm by email before joining the list.</p>
            </div>
          </div>
        </Chapter>
        <Chapter id="merchandise" index="03" title="The merchandise.">
          <Merchandise />
        </Chapter>
        <a className="lh-visit" href="#room">
          Back to the room <Arrow direction="u" />
        </a>
        <footer className="lh-bar">
          <a href="../second-son-productions/index.html#selected-work">
            <Arrow direction="u" /> Back to Second Son
          </a>
          <a href="mailto:joshua@untold.works">
            joshua@untold.works <Arrow direction="ne" />
          </a>
        </footer>
      </main>
    </>
  );
}
