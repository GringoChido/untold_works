import { Link } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Layout } from '../../components/Layout';
import { CaseNext } from '../../components/CaseNext';
import { PortfolioFilm } from '../../components/PortfolioFilm';
import { usePageMeta } from '../../hooks/usePageMeta';
import '../ConnectedOffer.css';
import './BilliardFactoryEngagement.css';
import './HolidayGiftGuide.css';

const details = [
  { label: 'The challenge', text: 'Give shoppers a reason to imagine the people and rooms behind a gift, then help them choose and buy it.' },
  { label: 'My role', text: 'Campaign concept and creative direction across the entire program. I created the imagery with AI in Higgsfield and directed the editorial, shopping experience, organic and paid social, email and streaming TV. I directed the concept, family editorial, product stories, AI imagery, guide experience and channel adaptations.' },
  { label: 'With', text: 'Billiard Factory’s marketing and logistics teams; the Stick family’s brand and product expertise; paid-media specialists for trafficking and delivery. Inventory, product selection and pricing were worked through with the logistics team, so the invitation had a real offer behind it.' },
  { label: 'Scope', text: 'Eight recipient stories; three seasonal editions; shoppable editorial; organic and paid social; email; showroom screen loops; 30-second streaming TV.' },
  { label: 'AI in the work', text: 'AI-created room and lifestyle imagery, motion and film, shaped by my direction of the composition, setting, product and edit.' },
  { label: 'Status', text: 'Guide, social and TV creative produced.' },
  { label: 'The idea', text: 'One family’s way of making a room feel like home. Billiard Factory is a family business. I built the editorial around that point of view: Ryan on the brands, Brady on style, Campbell on the game and Charlotte on the home. The recipient chapters make the range approachable: Dad, grandparents, the player, the host, Mom, teenagers, the whole family and stocking stuffers.' },
  { label: 'Editorial', text: 'Brady’s design board turns a room idea into a set of product decisions. In Campbell’s room plan, scale and cue clearance make the story useful. Editorial design shown from the campaign working files.' },
  { label: 'Three editions', text: 'The campaign changes its rhythm with the season. Each edition has its own motion and offer presentation, while the people, products and editorial voice remain recognizable. Black Friday: a split-flap savings board gives the offer the feeling of an event. Cyber Week: an interactive checklist turns a long shopping list into a sequence of choices. Holiday: a ribbon ties into a bow, leading into recipient stories and whole-room gifts.' },
  { label: 'Social and email', text: 'I carried the guide’s visual direction into recipient-led carousels, vertical stories, motion and email. Paid creative separates gifts for the room from gifts for the player, and links take people into the matching guide chapter. The publishing plan shows AI-created lifestyle imagery, product merchandising and recurring editorial themes.' },
  { label: 'Showroom screens', text: 'I directed three loops for the screens in the stores, so the offer a shopper saw at home was waiting on the floor: the split-flap savings board, the “Who’s on your list?” checklist and the Billiard Factory Games offer. Frames shown are 1920 × 1080; offers are from the Black Friday edition.' },
  { label: 'Streaming TV', text: 'I directed and built the 30-second AI-created Holiday spot and manage the Vibe campaign. The edit moves from family moments to a cue for Dad, a room for the grandparents and the finishing pieces for home.' },
  { label: 'The response', text: 'The campaign continues in Data Studio, the system I directed for the team to read these signals together: email sends and forecasts, social response by format and content pillar, TV creative and attributed response, landing-page behavior, lead follow-up and recorded sales. The next decision may be a different recipient story, a clearer landing page or a better sales handoff. Platform attribution and recorded orders keep their own definitions.' },
];

export function HolidayGiftGuide() {
  usePageMeta({ title: 'Holiday Gift Guide: Integrated Campaign | Untold.works', description: 'Joshua Semolik directed Billiard Factory’s Holiday Gift Guide: eight recipient stories, three seasonal editions, shoppable editorial, AI imagery, social, email and streaming TV.', path: '/work/holiday-gift-guide' });
  return <Layout className="offer-site"><Header crumbs={[{label:'Work',to:'/work'},{label:'Campaign',to:'/campaign'},{label:'Holiday Gift Guide'}]} /><main id="main" className="bf-story holiday-case">
    <header className="holiday-opening">
      <p className="pf-meta">Billiard Factory <span>Holiday 2026</span></p>
      <h1>Who’s on your list?</h1>
      <p className="holiday-lead">Eight people to shop for and one family’s story, carried from a shoppable guide to social, email and TV.</p>
      <p>I directed the whole campaign and made the imagery with AI.</p>
      <nav className="bf-nav" aria-label="Holiday campaign chapters"><a href="#story">The idea</a><a href="#editions">Three editions</a><a href="#social">Social</a><a href="#film">TV film</a><a href="#response">The response</a></nav>
    </header>
    <div className="holiday-hero-strip" aria-label="Campaign creative">
      {['holiday-grandparents','holiday-brady-post','holiday-teen'].map((image,i)=><figure key={image}><img src={`/images/${image}.webp`} width="864" height="1080" alt={['The cool grandparents’ house: Holiday Gift Guide social creative','Make the room look right: Holiday Gift Guide social creative','Warning, may cause rematches: Holiday Gift Guide social creative'][i]} loading={i===0?'eager':'lazy'} /><figcaption>{['For the grandparents','From Brady: style & design','For the teenagers'][i]}</figcaption></figure>)}
    </div>
    <section id="story" className="bf-chapter">
      <div className="bf-head"><div><p className="pf-meta">The idea</p><h2>Picked by the Sticks.</h2></div><p>Four Sticks, four points of view: the brands, style, the game and the home.</p></div>
      <div className="holiday-editorial">
        <figure><a href="/images/holiday-brady-board.webp"><img src="/images/holiday-brady-board.webp" alt="Brady’s shoppable design board with a table sketch, finish swatches, light and coordinated products" width="1440" height="1346" loading="lazy" /></a><figcaption>Brady’s design board. Open to inspect.</figcaption></figure>
        <figure><a href="/images/holiday-campbell-plan.webp"><img src="/images/holiday-campbell-plan.webp" alt="Campbell’s measured game-room plan with cue clearance and games arranged around the table" width="1440" height="1891" loading="lazy" /></a><figcaption>Campbell’s room plan, drawn to scale. Open to inspect.</figcaption></figure>
      </div>
    </section>
    <section id="editions" className="bf-chapter">
      <div className="bf-head"><h2>Three moments. A shared story.</h2><p>Each edition has its own motion and offer.</p></div>
      <div className="holiday-editions">
        {[['Black Friday','bf-black-friday-guide-cover.webp','A split-flap savings board.','https://billiardfactory.com/black-friday#list'],['Cyber Week','gift-cyber.webp','An interactive gift checklist.','https://bf-landing-pages.netlify.app/cyber-week/'],['Holiday','bf-holiday-guide-cover.webp','A ribbon that ties into a bow.','https://bf-landing-pages.netlify.app/holiday-gift-guide/']].map(([name,img,line,href])=><article key={name}><img src={`/images/${img}`} alt={`${name} Gift Guide cover`} width="800" height="800" loading="lazy" /><h3>{name}</h3><p>{line}</p><a className="pf-link" href={href}>Explore the guide <span aria-hidden="true">↗</span></a></article>)}
      </div>
    </section>
    <section id="social" className="bf-chapter">
      <div className="bf-head"><h2>A season of stories, built to travel.</h2><p>The guide’s look, carried into social, stories, motion and email.</p></div>
      <figure className="holiday-calendar"><a href="/images/holiday-campaign-calendar.webp"><img src="/images/holiday-campaign-calendar.webp" alt="Holiday publishing plan showing coordinated daily recipient and room stories from December into January" width="1800" height="1659" loading="lazy" /></a><figcaption>Selected organic creative across the season. Open to inspect.</figcaption></figure>
      <div className="holiday-stores">
        <div><h3>And onto the showroom screens.</h3><p>Three loops put the same offer on the store floor.</p></div>
        <figure><img src="/images/holiday-store-loops-1000.webp" srcSet="/images/holiday-store-loops-1000.webp 1000w, /images/holiday-store-loops-2000.webp 2000w" sizes="(max-width: 900px) 100vw, 62vw" width="2000" height="563" loading="lazy" decoding="async" alt="Frames from three showroom screen loops: a split-flap board counting up to Spend $12,000, save $1,000; a gift checklist being ticked off; and five Billiard Factory games at half off" /><figcaption>Black Friday screen loops. Offers are from that edition.</figcaption></figure>
      </div>
    </section>
    <section id="film" className="bf-chapter">
      <div className="bf-head"><h2>The gift guide, cut for TV.</h2><p>I directed and built the 30-second spot: family moments, then a gift for each person.</p></div>
      <PortfolioFilm id="holiday-case-film" src="/video/bf-holiday-tv.mp4" poster="/images/bf-holiday-tv-title.webp" width={1280} height={720} label="Holiday Gift Guide streaming TV spot" controlLabel="Holiday Gift Guide TV film" caption="Holiday Gift Guide · 30-second AI film, directed by Joshua Semolik" nativeControls autoPlayWhenVisible={false} />
    </section>
    <section id="response" className="bf-chapter">
      <div className="bf-head"><h2>Bring the response back into the next brief.</h2><div><p>Data Studio reads email, social, TV, page and sales response together.</p><Link className="pf-link" to="/data-studio#working-system">Inside the working Data Studio <span aria-hidden="true">→</span></Link></div></div>
    </section>
    <details className="bf-panel border-y border-current">
      <summary className="name cursor-pointer py-5 text-[clamp(23px,2.2vw,32px)]">Project details &amp; credits</summary>
      <dl className="m-0 grid gap-x-16 pb-8 md:grid-cols-2">
        {details.map((item) => <div key={item.label} className="border-t border-current py-4">
          <dt className="lbl text-[13px]">{item.label}</dt>
          <dd className="m-0 pt-2 max-w-prose text-[17px] leading-[1.45]">{item.text}</dd>
        </div>)}
      </dl>
    </details>
    <CaseNext />
  </main><Footer /></Layout>;
}
