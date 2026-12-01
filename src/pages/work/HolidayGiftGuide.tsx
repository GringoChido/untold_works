import { Link } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Layout } from '../../components/Layout';
import { CaseOpener } from '../../components/CaseOpener';
import { CaseNext } from '../../components/CaseNext';
import { PortfolioFilm } from '../../components/PortfolioFilm';
import { usePageMeta } from '../../hooks/usePageMeta';
import '../ConnectedOffer.css';
import './BilliardFactoryEngagement.css';
import './HolidayGiftGuide.css';

export function HolidayGiftGuide() {
  usePageMeta({ title: 'Holiday Gift Guide: Integrated Campaign | Untold.works', description: 'Joshua Semolik directed Billiard Factory’s Holiday Gift Guide: eight recipient stories, three seasonal editions, shoppable editorial, AI imagery, social, email and streaming TV.', path: '/work/holiday-gift-guide' });
  return <Layout className="offer-site"><Header crumbs={[{label:'Work',to:'/work'},{label:'Billiard Factory',to:'/work/billiard-factory-and-c-l-bailey'},{label:'Holiday Gift Guide'}]} /><main id="main" className="bf-story holiday-case">
    <header className="holiday-opening">
      <p className="pf-meta">Billiard Factory <span>Holiday 2026</span></p>
      <h1>Who’s on your list?</h1>
      <p className="holiday-lead">One family’s way of making a room feel like home. Eight people to shop for. A campaign that carries the story from a shoppable guide to social, email and streaming TV.</p>
      <p>I directed the whole campaign: the concept, family editorial, product stories, AI imagery, guide experience and channel adaptations. Inventory, product selection and pricing were worked through with the logistics team, so the invitation had a real offer behind it.</p>
      <nav className="bf-nav" aria-label="Holiday campaign chapters"><a href="#story">The idea</a><a href="#editions">Three editions</a><a href="#social">Social</a><a href="#film">TV film</a><a href="#response">The response</a></nav>
    </header>
    <div className="holiday-hero-strip" aria-label="Campaign creative">
      {['holiday-grandparents','holiday-brady-post','holiday-teen'].map((image,i)=><figure key={image}><img src={`/images/${image}.webp`} width="864" height="1080" alt={['The cool grandparents’ house: Holiday Gift Guide social creative','Make the room look right: Holiday Gift Guide social creative','Warning, may cause rematches: Holiday Gift Guide social creative'][i]} loading={i===0?'eager':'lazy'} /><figcaption>{['For the grandparents','From Brady: style & design','For the teenagers'][i]}</figcaption></figure>)}
    </div>
    <CaseOpener challenge="Give shoppers a reason to imagine the people and rooms behind a gift, then help them choose and buy it." role="Campaign concept and creative direction across the entire program. I created the imagery with AI in Higgsfield and directed the editorial, shopping experience, organic and paid social, email and streaming TV." collaborators={['Billiard Factory’s marketing and logistics teams','The Stick family’s brand and product expertise','Paid-media specialists for trafficking and delivery']} status={[{label:'Guide, social and TV creative produced',kind:'complete'}]} scope={['Eight recipient stories','Three seasonal editions','Shoppable editorial','Organic & paid social','Email','Showroom screen loops','30-second streaming TV']} ai="AI-created room and lifestyle imagery, motion and film, shaped by my direction of the composition, setting, product and edit." />
    <section id="story" className="bf-chapter">
      <div className="bf-head"><div><p className="pf-meta">The idea</p><h2>Picked by the Sticks.</h2></div><p>Billiard Factory is a family business. I built the editorial around that point of view: Ryan on the brands, Brady on style, Campbell on the game and Charlotte on the home. The recipient chapters make the range approachable: Dad, grandparents, the player, the host, Mom, teenagers, the whole family and stocking stuffers.</p></div>
      <div className="holiday-editorial">
        <figure><a href="/images/holiday-brady-board.webp"><img src="/images/holiday-brady-board.webp" alt="Brady’s shoppable design board with a table sketch, finish swatches, light and coordinated products" width="1440" height="1346" loading="lazy" /></a><figcaption>Brady’s design board. A room idea becomes a set of product decisions. Open image to inspect.</figcaption></figure>
        <figure><a href="/images/holiday-campbell-plan.webp"><img src="/images/holiday-campbell-plan.webp" alt="Campbell’s measured game-room plan with cue clearance and games arranged around the table" width="1440" height="1891" loading="lazy" /></a><figcaption>Campbell’s room plan. Scale and cue clearance make the story useful. Editorial design shown from the campaign working files.</figcaption></figure>
      </div>
    </section>
    <section id="editions" className="bf-chapter">
      <div className="bf-head"><h2>Three moments. A shared story.</h2><p>The campaign changes its rhythm with the season. Each edition has its own motion and offer presentation, while the people, products and editorial voice remain recognizable.</p></div>
      <div className="holiday-editions">
        {[['Black Friday','bf-black-friday-guide-cover.webp','A split-flap savings board gives the offer the feeling of an event.','https://billiardfactory.com/black-friday#list'],['Cyber Week','gift-cyber.webp','An interactive checklist turns a long shopping list into a sequence of choices.','https://bf-landing-pages.netlify.app/cyber-week/'],['Holiday','bf-holiday-guide-cover.webp','A ribbon ties into a bow, leading into recipient stories and whole-room gifts.','https://bf-landing-pages.netlify.app/holiday-gift-guide/']].map(([name,img,line,href])=><article key={name}><img src={`/images/${img}`} alt={`${name} Gift Guide cover`} width="800" height="800" loading="lazy" /><h3>{name}</h3><p>{line}</p><a className="pf-link" href={href}>Explore the guide <span aria-hidden="true">↗</span></a></article>)}
      </div>
    </section>
    <section id="social" className="bf-chapter">
      <div className="bf-head"><h2>A season of stories, built to travel.</h2><p>I carried the guide’s visual direction into recipient-led carousels, vertical stories, motion and email. Paid creative separates gifts for the room from gifts for the player, and links take people into the matching guide chapter. Product selection, copy and imagery stay connected across the journey.</p></div>
      <figure className="holiday-calendar"><a href="/images/holiday-campaign-calendar.webp"><img src="/images/holiday-campaign-calendar.webp" alt="Holiday publishing plan showing coordinated daily recipient and room stories from December into January" width="1800" height="1659" loading="lazy" /></a><figcaption>Selected organic campaign creative across the season. AI-created lifestyle imagery, product merchandising and recurring editorial themes. Open to inspect the campaign sheet.</figcaption></figure>
      <div className="holiday-stores">
        <div><h3>And onto the showroom screens.</h3><p>I directed three loops for the screens in the stores, so the offer a shopper saw at home was waiting on the floor: the split-flap savings board, the “Who’s on your list?” checklist and the Billiard Factory Games offer.</p></div>
        <figure><img src="/images/holiday-store-loops-1000.webp" srcSet="/images/holiday-store-loops-1000.webp 1000w, /images/holiday-store-loops-2000.webp 2000w" sizes="(max-width: 900px) 100vw, 62vw" width="2000" height="563" loading="lazy" decoding="async" alt="Frames from three showroom screen loops: a split-flap board counting up to Spend $12,000, save $1,000; a gift checklist being ticked off; and five Billiard Factory games at half off" /><figcaption>Frames from the three Black Friday screen loops, 1920 × 1080. Campaign creative; offers shown are from that edition.</figcaption></figure>
      </div>
    </section>
    <section id="film" className="bf-chapter">
      <div className="bf-head"><h2>The gift guide, cut for TV.</h2><p>I directed and built the 30-second AI-created Holiday spot and manage the Vibe campaign. The edit moves from family moments to a cue for Dad, a room for the grandparents and the finishing pieces for home. The same shopping question holds the film together.</p></div>
      <PortfolioFilm id="holiday-case-film" src="/video/bf-holiday-tv.mp4" poster="/images/bf-holiday-tv-title.webp" width={1280} height={720} label="Holiday Gift Guide streaming TV spot" controlLabel="Holiday Gift Guide TV film" caption="Holiday Gift Guide · 30 seconds · AI-created film, directed by Joshua Semolik" nativeControls autoPlayWhenVisible={false} />
    </section>
    <section id="response" className="bf-chapter">
      <div className="bf-head"><h2>Bring the response back into the next brief.</h2><div><p>The campaign continues in Data Studio: email sends and forecasts, social response by format and content pillar, TV creative and attributed response, landing-page behavior, lead follow-up and recorded sales. I directed the system that lets the team read those signals together.</p><p>The next decision may be a different recipient story, a clearer landing page or a better sales handoff. Platform attribution and recorded orders keep their own definitions.</p><Link className="pf-link" to="/data-studio#working-system">Inside the working Data Studio <span aria-hidden="true">→</span></Link></div></div>
    </section>
    <CaseNext next={{to:'/work/tierra-cue-line',label:'Tierra cue collection',line:'Three designs I created for Billiard Factory. All approved for February.',image:'/images/tierra-cover-1200.webp',credit:'AI-assisted product design. Design renders.'}} />
  </main><Footer /></Layout>;
}
