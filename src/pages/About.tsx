import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Layout } from '../components/Layout';
import { usePageMeta } from '../hooks/usePageMeta';
import metadata from '../data/seo.json';
import { CONTACT_HREF, EMAIL, LINKEDIN_URL } from '../site';
import './ConnectedOffer.css';
import './About.css';

const pictures = {
  editor: [1365, 2048, 'Joshua Semolik smiling with a hand on his chin'],
  set: [1080, 1920, 'The crew gathered around a camera and a bright light on the set of Can’t Let Go'],
  laugh: [1280, 960, 'Robert Glasper laughing at the keyboard on stage at Blue Note Los Angeles'],
  grow: [1280, 720, 'A grower examines leaves under a light in We Were Here'],
  workshop: [1280, 720, 'A craftsman sanding the base of a pool table in the AI film Custom Built'],
  picnic: [1280, 853, 'A hand reaches for a pink pastry at a picnic spread on blue gingham'],
  hello: [1080, 1620, 'Joshua laughing with his hand over his heart'],
} as const;
type PictureName = keyof typeof pictures;

function Photograph({ name, sizes }: { name: PictureName; sizes: string }) {
  const [width, height, alt] = pictures[name];
  const base = '/images/about-story/' + name + '-';
  return <img src={base + width + '.webp'} alt={alt} width={width} height={height}
    srcSet={[480, 800, width].map(w => base + w + '.webp ' + w + 'w').join(', ')}
    sizes={sizes} loading={name === 'editor' ? 'eager' : 'lazy'}
    fetchPriority={name === 'editor' ? 'high' : 'auto'} decoding="async" />;
}

const practices = [
  ['I’ll listen for the detail you skip.', 'Walk me through a job you just finished. The part you do every time without thinking might be the reason your customers keep coming back.'],
  ['I’ll challenge the brief.', <>If the <Link to="/campaign">campaign</Link> brings people to your site and they leave halfway through an order, let’s look at <Link to="/websites#checkout">checkout</Link> before we buy more ads.</>],
  ['I’ll stay close to the work.', 'I’ll make the case for the budget and sit in on the edit. I want to know if the shot we fought for still earns its place.'],
  ['I’ll bring your people in early.', <>Who answers the phone? Who calls people back? Before we design <Link to="/systems">a better way to follow up</Link>, I want those people in the room.</>],
  ['I’ll ask what happened.', <>Which calls turned into customers? What did they remember? I want <Link to="/data-studio">what we learned</Link> to shape the next brief.</>],
] as const;

const chapters = [
  {
    id: 'photography-and-film', era: '1999 · Broadcast', photo: 'laugh',
    caption: 'Robert Glasper at Blue Note Los Angeles · Photo by Todd Cooper',
    title: 'Look away from the ball.',
    copy: 'At the Sacramento Kings, I worked on stories about Peja Stojaković in Greece and Kevin Martin’s college years. Years later, directing Robert Glasper’s release films, I was still watching for the moments between takes.',
    to: '/work/robert-glasper-blue-note#release-films', link: 'Watch the release films',
  },
  {
    id: 'brand-and-launches', era: '2010 · Global launches', photo: 'grow',
    caption: 'We Were Here · NorCal Cannabis Company',
    title: 'Get out in the field.',
    copy: 'I led global launches at Lowepro and DayMen. With camera bags, I wanted to know what a photographer carries on a long day. At NorCal, I wanted to show what goes into a harvest. We opened the film on a seedling.',
    to: '/work/we-were-here', link: 'See the NorCal launch',
  },
  {
    id: 'integrated-marketing', era: '2020 · Agency and client', photo: 'workshop',
    caption: 'Custom Built · Billiard Factory · AI film still',
    title: 'Both sides of the brief.',
    copy: 'At Ingenia, I led the redesign of Coca-Cola FEMSA’s website. Today, as Head of Brand & Concept at Billiard Factory, I’m the client. When I ask a team for another pass, I owe them a clear reason why.',
    to: '/work/billiard-factory-and-c-l-bailey', link: 'See how I lead the brand',
  },
  {
    id: 'applied-ai', era: 'Today · Untold.works', photo: 'picnic',
    caption: 'Succabone Supper Club · Private events',
    title: 'Stay past the last frame.',
    copy: 'I started Untold.works in 2017 to follow a story further. For a private chef, that means helping someone picture their own friends around the table, then making it easy to ask about a date.',
    to: '/work/succabone-supper-club', link: 'Explore Succabone Supper Club',
  },
] as const;

const record: { name: string; detail: ReactNode; when?: string }[] = [
  { name: 'MIT Sloan School of Management', detail: 'Executive Education in Artificial Intelligence: Implications for Business Strategy', when: 'October 2025 to January 2026' },
  { name: 'Arizona State University', detail: 'Broadcasting and Music' },
  { name: 'Two regional Emmy nominations', detail: <>At the Sacramento Kings, for <cite>Peja in Greece</cite> and <cite>The College Years: Kevin Martin</cite></>, when: '2006 and 2007' },
  { name: 'English and Spanish', detail: 'Languages' },
];
const details: { label: string; text: ReactNode }[] = [
  { label: 'NBA Entertainment & Sacramento Kings', text: 'At NBA Entertainment I produced and edited sports media and campaign work. At the Sacramento Kings I produced broadcast campaigns and the team’s stories. I received regional Emmy nominations for Peja in Greece (2006, Production Supervisor) and The College Years: Kevin Martin (2007, Producer/Field Producer).' },
  { label: 'Robert Glasper & Blue Note', text: 'I directed, shot and edited the Art Science and R+R=NOW release films, and served as Content Director across four years of Blue Note’s Napa festival.' },
  { label: 'Lowepro / DayMen', text: 'Global product launch and go-to-market work across creative, product and regional teams. I supported the JOBY and Acme Made acquisitions on the creative and marketing side, then worked across both brands.' },
  { label: 'NorCal Cannabis Company', text: 'Brand and go-to-market work in a regulated category, coordinating product positioning, creative, channel plans and compliance review. I directed the 2019 brand launch film, We Were Here, led its preproduction, edited it with the agency and cut it for social, TV, out-of-home and presentations.' },
  { label: 'Ingenia', text: 'Brand and go-to-market strategy for clients entering the U.S. market, with KPI frameworks and executive reporting to guide marketing decisions. Agency project lead for Coca-Cola FEMSA’s digital redesign and TekniPlex’s digital business cards. I ran creator and influencer programs and managed the agencies and content partners behind them.' },
  { label: 'Billiard Factory & C.L. Bailey', text: 'One creative direction runs through room concepts, campaigns, the Shopify rebuild I directed, paid media and streaming TV, across 12 showrooms and C.L. Bailey’s dealer territories. I approve, challenge and improve partner work against one brand voice, because I’ve also been the agency on the other side.' },
  { label: 'Untold.works & MIT Sloan', text: 'Untold.works began in 2017 as an independent practice for brands and artists in the U.S. and Mexico, alongside my other roles. MIT Sloan Executive Education in Artificial Intelligence: Implications for Business Strategy, October 2025 to January 2026, deepened the business side of the work.' },
  { label: 'Toolkit', text: 'I use ChatGPT, Claude and Claude Cowork for research and writing, Claude Code and Codex for design and development, and Higgsfield and Adobe Premiere for production and editing. I use Data Studio to see how the work performs.' },
  { label: 'System credits', text: 'I designed and built Engine Room with Claude Code. I designed and directed Content Factory, which the team built with human review for every post. Data Studio connects campaigns, customer activity and sales. I built Made in Chicago with AI around photography, video and music from the artist’s team.' },
];

export const About = () => {
  usePageMeta({ ...metadata['/about'], path: '/about' });
  return (
    <Layout className="offer-site">
      <Header crumbs={[{ label: 'About' }]} />
      <main id="main" className="pf-about">
        <section className="ab-hero" aria-labelledby="about-title">
          <header>
            <h1 id="about-title">Joshua Semolik</h1>
            <p className="ab-label">Creative direction &amp; integrated marketing</p>
          </header>
          <div className="ab-intro">
            <h2>I still think like an editor.</h2>
            <p>At NBA Entertainment, I learned how much a story can change when you change the opening shot.</p>
            <p>Today I run Untold.works. Whether we’re making a film, building your website or planning a campaign, I’ll ask you this.</p>
            <p className="ab-question">What are you saving for the end that people need to see first?</p>
            <div className="ab-actions">
              <a className="pf-btn" href={CONTACT_HREF}>Let’s talk <span aria-hidden="true">↗</span></a>
              <a className="pf-link" href="#path">How I got here <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="ab-cover"><Photograph name="editor" sizes="(max-width: 760px) 180vw, (max-width: 1440px) 84vw, 1160px" /></figure>
        </section>

        <section id="how-i-lead" className="ab-lead ab-space" aria-labelledby="lead-title">
          <div>
            <h2 id="lead-title" className="pf-print">What you can expect from me.</h2>
            <figure>
              <Photograph name="set" sizes="(max-width: 760px) 90vw, (max-width: 1440px) 36vw, 500px" />
              <figcaption>On set · Lalah Hathaway, <cite>Can’t Let Go</cite></figcaption>
            </figure>
          </div>
          <ol>{practices.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
        </section>

        <section className="ab-path ab-space" id="path" aria-labelledby="path-title">
          <header>
            <h2 className="pf-print" id="path-title">How I got here.</h2>
            <Link className="pf-link" to="/resume">Full résumé <span aria-hidden="true">→</span></Link>
          </header>
          <ol>{chapters.map(chapter => <li key={chapter.id} id={chapter.id}>
            <figure>
              <Photograph name={chapter.photo} sizes="(max-width: 760px) 94vw, (max-width: 1440px) 45vw, 638px" />
              <figcaption>{chapter.caption}</figcaption>
            </figure>
            <p className="ab-label">{chapter.era}</p>
            <h3>{chapter.title}</h3>
            <p>{chapter.copy}</p>
            <Link to={chapter.to} className="pf-link">{chapter.link} <span aria-hidden="true">→</span></Link>
          </li>)}</ol>
        </section>

        <section className="ab-belief ab-bleed ab-space" aria-labelledby="belief-title">
          <h2 id="belief-title" className="pf-print">The best stories are usually already there.</h2>
          <div>
            <p>They’re in the way your founder talks about the first customer. The reason someone drives across town to buy from you. The detail your team obsesses over that nobody thought to put on the website.</p>
            <p>Let’s find that story together. Then we can decide where to tell it, what we want people to feel and what we hope they’ll do next.</p>
            <Link to="/concept" className="pf-link">How we find the story <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="ab-record ab-space" id="education" aria-labelledby="record-title">
          <h2 id="record-title">Education &amp; recognition</h2>
          <ul>
            {record.map(item => <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.detail}</span>
              {item.when && <span>{item.when}</span>}
            </li>)}
          </ul>
          <details id="toolkit">
            <summary>Project details &amp; credits</summary>
            <dl>
              {details.map(item => <div key={item.label}>
                <dt>{item.label}</dt><dd>{item.text}</dd>
              </div>)}
            </dl>
          </details>
        </section>

        <section className="ab-close ab-bleed" id="contact" aria-labelledby="contact-title">
          <figure><Photograph name="hello" sizes="(max-width: 760px) 126vw, (max-width: 1440px) 48vw, 670px" /></figure>
          <div>
            <h2 id="contact-title" className="pf-print">What’s been on your mind?</h2>
            <p>Maybe you’re rethinking your brand. Maybe your team is doing more than ever and it’s getting harder to stand out.</p>
            <p>I’d like to hear about it.</p>
            <div className="ab-actions">
              <a className="pf-btn" href={CONTACT_HREF}>{EMAIL} <span aria-hidden="true">↗</span></a>
              <a className="pf-link" href={LINKEDIN_URL} rel="me">LinkedIn <span aria-hidden="true">↗</span></a>
              <Link className="pf-link" to="/resume">Résumé <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </Layout>
  );
};
