import { Link } from 'react-router-dom';
import { FaqSchema, faqFor } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { StopNav } from '../components/Stop';
import { stopBySlug } from '../data/categories';
import metadata from '../data/seo.json';
import { usePageMeta } from '../hooks/usePageMeta';
import { EMAIL } from '../site';
import './Campaign.css';

const path = '/campaign';
const stop = stopBySlug('campaign');
const email = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Let’s talk about a campaign');
const paperboy = metadata['/films/paperboy'].image;
const pictures = {
  succabone: [960, 1200, 'Hands cradle a ripe tomato in Succabone’s “Good things have their moment” launch post'],
  bailey: [1200, 678, metadata[path].image.alt],
  noxguard: [900, 620, 'A worker on the phone beneath the Noxguard identity on a storage tank'],
  savor: [960, 540, 'Trays of golden croissants in the Savor film'],
  homefield: [960, 540, 'Two friends laugh as they rack the balls in Billiard Factory’s Home Field film'],
  elena: [960, 636, 'Elena Pinderhughes plays flute at a microphone during an album session'],
  omi: [960, 540, 'The starter motor separates into its component parts in OMI’s brand film'],
  games: [880, 1100, 'Two people playing backgammon above the Gift Guide offer “Five games. Half off.”'],
  host: [880, 1100, 'A boxed set of playing cards in the Gift Guide post for hosts, “The house always wins.”'],
  supper: [1080, 1920, 'Dinner guests raise their glasses in Succabone Supper Club’s “Didn’t Cook” reel'],
} as const;

type Picture = keyof typeof pictures;

function Shot({ name, slot = 'wide' }: { name: Picture; slot?: 'opening' | 'card' | 'pair' | 'wide' }) {
  const [width, height, alt] = pictures[name];
  const file = '/images/campaign-story/' + name + '-';
  const large = file + width + '.webp';
  const sizes = {
    opening: '(max-width: 820px) 47vw, (max-width: 1440px) 25vw, 340px',
    card: '(max-width: 600px) 94vw, (max-width: 1120px) 46vw, (max-width: 1440px) 23vw, 320px',
    pair: '(max-width: 820px) 46vw, (max-width: 1440px) 25vw, 340px',
    wide: '(max-width: 820px) 94vw, (max-width: 1440px) 46vw, 630px',
  };
  return <img src={large} alt={alt} width={width} height={height} sizes={sizes[slot]}
    srcSet={file + '480.webp 480w, ' + large + ' ' + width + 'w'}
    loading={slot === 'opening' ? 'eager' : 'lazy'} fetchPriority={name === 'succabone' ? 'high' : 'auto'} decoding="async" />;
}

const opening = [
  ['succabone', 'Succabone Supper Club', '/work/succabone-supper-club'],
  ['bailey', 'C.L. Bailey · Ad concept', '/work/c-l-bailey-factory-event'],
  ['noxguard', 'Noxguard · Identity', '/work/noxguard'],
] as const;

const examples = [
  {
    image: 'savor', need: 'Product launch', question: 'Will people get it?',
    story: 'How do you explain fat made from carbon? Start with a warm croissant. On Savor’s site, familiar food gives people a reason to dig into the science.',
    label: 'Savor', role: 'Website story with IDW Studio', to: '/work/savor',
  },
  {
    image: 'homefield', need: 'Retail demand', question: 'Why buy it now?',
    story: '“This year, everyone comes to you.” Billiard Factory’s fall campaign gave people a reason to get the game room ready before kickoff.',
    label: 'Home Field', role: 'Creative direction', to: '/work/home-field',
  },
  {
    image: 'elena', need: 'Audience growth', question: 'Where do fans go?',
    story: 'A fan wants the record. A talent buyer wants to hear more and get in touch. Elena’s debut album site gives each of them a clear next step.',
    label: 'Elena Pinderhughes', role: 'Debut album website', to: '/work/artist-sites#elena-pinderhughes',
  },
  {
    image: 'omi', need: 'Sales', question: 'Who follows up?',
    story: 'I directed a film that takes buyers inside an OMI motor. When a buyer asks for details, the inquiry goes straight to the right person on the sales team.',
    label: 'OMI', role: 'Brand film & lead routing', to: '/work/omi-lead-intake',
  },
] as const;

const moreWork = [
  ['landing-pages', 'Give a customer a way to reach sales.'],
  ['black-radio-experience', 'Keep fans in the loop before, during and after the festival.'],
  ['preferred-customer-event', 'Make one date stick across twelve showrooms.'],
  ['season-opener', 'Get a team ready for the start of football season.'],
  ['labor-day-sale', 'Show shoppers exactly what they’ll save at checkout.'],
];

function Decisions() {
  return (
    <section id="decisions" className="cp-start" aria-labelledby="decisions-title">
      <h2 id="decisions-title">What’s standing in the way?</h2>
      <div className="cp-choices">
        {examples.map(({ image, need, question, story, label, role, to }, index) =>
          <article key={to} className="cp-choice">
            <figure><Shot name={image} slot="card" /></figure>
            <p className="cp-label">0{index + 1} · {need}</p>
            <h3>{question}</h3>
            <p>{story}</p>
            <Link to={to} data-card={to === '/work/home-field' ? to : undefined}>
              <span><strong>{label}</strong><small>{role}</small></span>
              <span aria-hidden="true">→</span>
            </Link>
          </article>)}
      </div>
      <details className="cp-index">
        <summary>Explore five more projects</summary>
        <ul>
          {moreWork.map(([slug, description]) => {
            const to = '/work/' + slug;
            const project = stop.projects.find(p => p.projectPage === to)!;
            return <li key={to}><Link to={to} data-card={to}>
              <strong>{project.name}</strong><span>{description}</span><span aria-hidden="true">→</span>
            </Link></li>;
          })}
        </ul>
      </details>
    </section>
  );
}

const steps = [
  ['Get the right people in the room.', 'I want to hear from the people who set the business goal and the people who speak to customers every day. Put a lost sale beside a recent win. What made the difference?'],
  ['Write a brief everyone can use.', 'We look at your brand guidelines, past campaigns and customer research. We agree on the audience, the decision we want to influence, the budget and how we’ll know the work earned its keep.'],
  ['Put the idea to the test.', 'I bring a few ways to tell the story. We might watch the first six seconds of a film beside the page it leads to. Does the thing that caught your attention still matter when you get there?'],
  ['Decide where to spend.', 'A creator might introduce the idea. A product demonstration can settle a doubt. An email can bring someone back. Each channel has to earn its share of the budget.'],
  ['Direct the work.', 'I lead production with your team and partners. We agree on the calendar, who signs off and what needs to be ready for launch. ' + stop.aiLine],
  ['Walk through the whole experience.', 'We follow the ad, try the offer on a phone and send a test inquiry. We check what your team receives and who responds. Then we agree on when to review the first results.'],
];

function Questions({ rows, numbered = false }: { rows: string[][]; numbered?: boolean }) {
  return <div className="cp-questions">
    {rows.map(([question, answer], index) =>
      <details key={question} open={numbered && index === 0}>
        <summary>{numbered && <span aria-hidden="true">0{index + 1}</span>}{question}</summary>
        <p>{answer}</p>
      </details>)}
  </div>;
}

export function Category() {
  usePageMeta({ ...metadata[path], path });
  return (
    <Layout className="stop-page campaign-page">
      <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      <main id="main">
        <header className="stop-head">
          <div className="cp-title">
            <div className="cp-label">{stop.index} / 06 <h1>{stop.name}</h1><span>Joshua Semolik</span></div>
            <p className="cp-line">{stop.pageLine}</p>
          </div>
          <div className="cp-spread">
            {opening.map(([name, caption, to]) =>
              <Link key={name} to={to} className="cp-print" data-card={name === 'bailey' ? to : undefined}>
                <Shot name={name} slot="opening" />
                <span>{caption} <span aria-hidden="true">↗</span></span>
              </Link>)}
          </div>
          <div className="cp-intro">
            <p>A fleet manager trusts a longtime supplier. A host loves to cook but misses half the party. What would give either one a reason to change?</p>
            <p><span className="sr-only">How I help </span>{stop.lead}</p>
            <div className="cp-actions">
              <a className="cp-cta" href={email}>Talk about a campaign <span aria-hidden="true">↗</span></a>
              <a className="cp-textlink" href="#decisions">See the work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </header>
        <Decisions />
        <section id="process" className="cp-band cp-process" aria-labelledby="process-title">
          <Link to="/work/paperboy" className="cp-print">
            <figure>
              <img src={paperboy.src} width={paperboy.width} height={paperboy.height} alt={paperboy.alt} loading="lazy" decoding="async" />
            </figure>
            <span>Big Al’s · PaperBoy launch film <span aria-hidden="true">↗</span></span>
          </Link>
          <div>
            <p className="cp-label">How we’ll work together</p>
            <h2 id="process-title">Before we spend a dollar on media.</h2>
            <p>Bring me in while the brief is still open. That’s when we can decide what’s worth making, what your team can handle and where the money will do the most good.</p>
            <Questions rows={steps} numbered />
          </div>
        </section>
        <section id="results" className="cp-band cp-results" aria-labelledby="results-title">
          <div>
            <p className="cp-label">After launch</p>
            <h2 id="results-title">Would you run it again?</h2>
            <p>Two posts for the same Holiday Gift Guide. One leads with half off. The other gets you thinking about the friend who always hosts. Which one earned another round?</p>
            <p>I’d follow each post from first click to checkout. If shoppers leave when they see the delivery date, a better headline won’t fix it.</p>
            <Link className="cp-textlink" to="/data-studio">See how I measure results <span aria-hidden="true">→</span></Link>
          </div>
          <Link className="cp-print cp-pair" to="/work/holiday-gift-guide" data-card="/work/holiday-gift-guide">
            <div><Shot name="games" slot="pair" /><Shot name="host" slot="pair" /></div>
            <span>Billiard Factory · Holiday Gift Guide <span aria-hidden="true">↗</span></span>
            <small>{stop.thread}</small>
          </Link>
        </section>
        <section id="questions" className="cp-band cp-faq" aria-labelledby="questions-title">
          <div><p className="cp-label">Campaign questions</p><h2 id="questions-title">Before we talk.</h2></div>
          <Questions rows={faqFor(path)} />
          <FaqSchema path={path} />
        </section>
        <section id="brief" className="cp-invite" aria-labelledby="brief-title">
          <div>
            <h2 id="brief-title">What do you need this campaign to change?</h2>
            <p>Tell me who you need to reach, what you’ve tried and what’s riding on it. We’ll figure out where to start.</p>
            <a className="cp-cta" href={email}>Talk about a campaign <span aria-hidden="true">↗</span></a>
          </div>
          <Link to="/work/succabone-supper-club" className="cp-print">
            <figure><Shot name="supper" /></figure>
            <span>Succabone Supper Club · Didn’t Cook <span aria-hidden="true">↗</span></span>
          </Link>
        </section>
        <StopNav stop={stop} />
      </main>
      <Footer />
    </Layout>
  );
}
