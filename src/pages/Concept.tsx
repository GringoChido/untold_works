import './Concept.css';
import { Link } from 'react-router-dom';
import { FaqSchema, faqFor } from '../components/Faq';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { stopBySlug } from '../data/categories';
import metadata from '../data/seo.json';
import { EMAIL } from '../site';
import { usePageMeta } from '../hooks/usePageMeta';

const path = '/concept';
const stop = stopBySlug('concept');
const brandEmail = `mailto:${EMAIL}?subject=${encodeURIComponent('Let’s talk about our brand')}`;
// The Brand Bible is linked in the featured example. Keep the other projects
// accessible on their home stop without adding another gallery.
const otherProjects = stop.projects.filter((p) => p.projectPage !== '/work/c-l-bailey-brand-bible');

export const Concept = () => {
  usePageMeta({ ...metadata[path], path });
  return (
    <div id="top" className="site-shell">
      <div className="pf-site mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-16">
        <Header crumbs={[{ label: 'Work', to: '/work' }, { label: stop.name }]} />
      </div>
      <main className="concept-story" id="main">
        <header className="cover">
          <img
            alt="A woman in blue and yellow stripes looks over her sunglasses from the window of a yellow car."
            className="photo street"
            fetchPriority="high"
            height={835}
            src="/images/concept/yellow-car.jpg"
            width={1200}
          />
          <div className="wrap">
            <p className="label" id="stop-concept-title">
              01 / 06 &nbsp; Concept
            </p>
            <h1>We tell your brand’s story wherever people meet you.</h1>
            <nav aria-label="Get started">
              <a className="button" href="#conversation">
                Tell me what you’re after
              </a>
              <a href="#collect">How I work</a>
            </nav>
          </div>
        </header>
        <div className="lead wrap split">
          <div>
            <h2>People experience your brand in pieces.</h2>
            <p>
              A buyer watches your film. She visits your site and calls your team. A week later, she takes your
              proposal into a meeting. You’re not there when someone asks, <strong>“Why them?”</strong>
            </p>
          </div>
          <div className="copy">
            <p className="label">Joshua Semolik &nbsp; / &nbsp; Creative direction</p>
            <p className="pull">What story have you given her to tell?</p>
            <p>
              Show me the slide your sales team always skips ahead to. Then let me ask your customers what made up
              their minds. If those stories are different, I want to know why before we book a shoot or rebuild your
              site.
            </p>
            <a className="jump" href="#deliverables">
              What we’ll build together
            </a>
          </div>
        </div>
        <section className="wrap split rule" id="start">
          <div className="start-head">
            <p className="label">The way in</p>
            <h2>Where do you want to start?</h2>
            <figure>
              <img
                alt="A woman in a floral coat and pink beanie laughs outside a bright pink storefront."
                className="photo shoot"
                data-photographer="Laura D Vargas"
                data-source="https://unsplash.com/photos/woman-in-white-blue-and-red-sweater-wearing-pink-knit-cap-1SdQor4_bec"
                decoding="async"
                height={900}
                loading="lazy"
                src="/images/concept/pink-street.webp"
                width={1350}
              />
            </figure>
          </div>
          <div className="folds">
            <details id="discovery" name="start" open>
              <summary>
                <span aria-hidden="true" className="n">
                  01
                </span>
                <span>“Something’s off. We can’t say what.”</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="answer">
                <p>
                  Let’s put your brand statement, your last pitch and a few customer conversations side by side.
                  Where do they disagree?
                </p>
                <a href="#collect">Start with discovery</a>
              </div>
            </details>
            <details id="rebrand" name="start">
              <summary>
                <span aria-hidden="true" className="n">
                  02
                </span>
                <span>“We’ve outgrown our brand.”</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="answer">
                <p>
                  You’ve added people, capabilities, maybe entire companies. How much of the business you’ve become
                  can anyone see from the outside?
                </p>
                <a href="#connect">Decide what to change</a>
              </div>
            </details>
            <details id="launch" name="start">
              <summary>
                <span aria-hidden="true" className="n">
                  03
                </span>
                <span>“We’re launching something new.”</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="answer">
                <p>
                  What could we show someone in the first ten seconds that would make them want to see the rest?
                </p>
                <a href="#choose">Find the creative idea</a>
              </div>
            </details>
            <details id="onboarding" name="start">
              <summary>
                <span aria-hidden="true" className="n">
                  04
                </span>
                <span>“Every team tells it differently.”</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="answer">
                <p>
                  Sales has a deck. Marketing has a campaign. Your partners have last year’s files. Give them one
                  place to find the story, the words and the work.
                </p>
                <a href="#carry">Inside the Brand Bible</a>
              </div>
            </details>
            <details id="exploring-ai" name="start">
              <summary>
                <span aria-hidden="true" className="n">
                  05
                </span>
                <span>“Where could AI actually help us?”</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="answer">
                <p>
                  Bring a real project. We’ll try a few approaches together and see where AI earns a place in your
                  process.
                </p>
                <a href="#ai">See how I use AI</a>
              </div>
            </details>
            <details id="analysis" name="start">
              <summary>
                <span aria-hidden="true" className="n">
                  06
                </span>
                <span>“We’re putting a lot out there. What’s working?”</span>
                <i aria-hidden="true"></i>
              </summary>
              <div className="answer">
                <p>
                  Pick a campaign. How far can we follow it from the first thing somebody saw to the conversation
                  your team had with them?
                </p>
                <a href="#results">Follow the response</a>
              </div>
            </details>
          </div>
        </section>
        <div className="process">
          <section className="ink" id="collect">
            <div className="wrap">
              <div className="split discovery">
                <figure>
                  <img
                    alt="A black-and-white portrait of a man with a white beard smiling at someone just out of frame."
                    className="photo listen"
                    data-photographer="Kuppism"
                    data-source="https://unsplash.com/photos/a-black-and-white-photo-of-a-man-wearing-a-turban--lfN8n20fcQ"
                    decoding="async"
                    height={1120}
                    loading="lazy"
                    src="/images/concept/street-portrait.webp"
                    width={1680}
                  />
                </figure>
                <div>
                  <p className="label">01 &nbsp; Collect &nbsp; / &nbsp; Discovery</p>
                  <h2>I want to hear the long version.</h2>
                  <div className="copy">
                    <p>
                      I learned to tell stories in an edit bay. You can spend hours going through footage for the
                      two seconds that make the whole piece work.
                    </p>
                    <p>
                      When I sit down with your people, I listen for the moment somebody says, “Oh, we do that all
                      the time. I didn’t think it was worth mentioning.”
                    </p>
                    <p className="pull">That’s when I ask them to walk me through it.</p>
                  </div>
                </div>
              </div>
              <div className="inventory" id="first-questions">
                <h3>Take stock of what you already have.</h3>
                <div className="triples">
                  <article>
                    <span aria-hidden="true" className="n">
                      01
                    </span>
                    <h4>The business</h4>
                    <p>
                      What would you love to be known for a year from now? What would that make possible for the
                      business?
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      02
                    </span>
                    <h4>The brand</h4>
                    <p>
                      Show me your brand statement, guidelines and internal Brand Bible, if you have one. Then show
                      me what the team used to launch the last thing you made.
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      03
                    </span>
                    <h4>Your customers</h4>
                    <p>
                      Who chose you? Who almost did? I want to know who else they considered, what gave them pause
                      and what settled it.
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      04
                    </span>
                    <h4>The work</h4>
                    <p>
                      We lay out the films, photography, ads, site and sales materials in the order somebody might
                      see them. What would they believe about you by the end?
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      05
                    </span>
                    <h4>Your people</h4>
                    <p>
                      Who knows the product inside out? Who makes the work? Who signs off? What lives in the head of
                      the one person everybody calls?
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      06
                    </span>
                    <h4>The numbers</h4>
                    <p>
                      We look at what people watched, where they went, what they asked for and what you sold. We
                      pick a goal, put a number on it and set a date to check in.
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </section>
          <section className="wrap" id="connect">
            <p className="label">02 &nbsp; Connect &nbsp; / &nbsp; Brand strategy</p>
            <div className="split">
              <div className="strategy">
                <h2>What makes someone put their name behind yours?</h2>
                <p>
                  Say a customer tried you at one location. Ask if they were happy with the work and you might get a
                  polite yes. I’d ask them to take me back to a decision.
                </p>
              </div>
              <div className="copy">
                <p className="pull">“When did you decide to trust us with the other eleven?”</p>
                <p>
                  Now you get a story. You hear what was at stake, who stepped in and what made that person
                  comfortable recommending you to their boss.
                </p>
                <p>
                  I take that story back to your team. Do other customers recognize the same thing in you? Can a
                  competitor make the same claim? Can you keep that promise as you grow?
                </p>
              </div>
            </div>
            <div className="aside" id="brand">
              <h3>How much needs to change?</h3>
              <p>
                Sometimes the brand is strong and the best part of it has never made it onto the page. I’ll write
                that story in your voice. If you’ve outgrown your positioning, we’ll decide together how far a
                rebrand needs to go, from the way you introduce yourself to the look of the whole company.
              </p>
            </div>
          </section>
          <section className="wrap rule" id="choose">
            <div className="filmhead">
              <div>
                <p className="label">03 &nbsp; Choose &nbsp; / &nbsp; Creative direction</p>
                <h2>Where do we open?</h2>
              </div>
              <p className="pull">Same story. Two very different films.</p>
            </div>
            <div className="pair">
              <figure>
                <img
                  alt="A strip of aisle lights cuts through rows of empty red cinema seats."
                  className="photo key"
                  data-photographer="Felix Mooneeram"
                  data-source="https://unsplash.com/photos/red-cinema-chair-evlkOfkQ5rE"
                  decoding="async"
                  height={867}
                  loading="lazy"
                  src="/images/concept/aisle.webp"
                  width={1300}
                />
                <figcaption>
                  <span aria-hidden="true">A</span>
                  <p>
                    We could open on the first day. A key turns. The lights come on. Your crew is still there when
                    the doors open.
                  </p>
                </figcaption>
              </figure>
              <figure>
                <img
                  alt="A moviegoer in 3D glasses kicks up her feet with a tub of popcorn."
                  className="photo send"
                  data-photographer="mahdi chaghari"
                  data-source="https://unsplash.com/photos/a-woman-sitting-in-the-middle-of-a-movie-theater-r90AcwsiMRs"
                  decoding="async"
                  height={1500}
                  loading="lazy"
                  src="/images/concept/popcorn.webp"
                  width={1200}
                />
                <figcaption>
                  <span aria-hidden="true">B</span>
                  <p>
                    Or we open six months later. Someone has typed, “I think we should give them all twelve.” Their
                    finger hovers over Send.
                  </p>
                </figcaption>
              </figure>
            </div>
            <div className="split direction">
              <p>
                I’ll bring your team a few ways to tell your story. A rough cut, a sequence of photographs, a page
                you can try on your phone. We’ll show the strongest ideas to people you want to reach. What did they
                remember? What did they want to do next? That helps us choose.
              </p>
              <div className="aside" id="ai">
                <h3>Where AI comes in.</h3>
                <p>
                  I use AI to spot patterns in research, explore how a scene might look and build working
                  prototypes. We check the details with the people who know them. I make the creative call with you.
                </p>
              </div>
            </div>
          </section>
          <section className="reach" id="reach">
            <div className="wrap split">
              <div>
                <p className="label">The story across every touchpoint</p>
                <h2>Give them something to pass along.</h2>
                <p>
                  The person who finds you may have to convince five other people. What can we make that helps them
                  do it?
                </p>
                <div className="ways">
                  <article>
                    <span aria-hidden="true" className="n">
                      01
                    </span>
                    <h3>On their phone</h3>
                    <p>
                      A short film opens on a problem they know by heart. They stop because they’ve been in that
                      room.
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      02
                    </span>
                    <h3>On your site</h3>
                    <p>
                      They get the whole story. The people involved, the decision they made, what changed and the
                      numbers behind it.
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      03
                    </span>
                    <h3>In the meeting</h3>
                    <p>
                      They’ve forwarded a two-minute cut and a one-page brief. Now the people around the table have
                      questions for you.
                    </p>
                  </article>
                  <article>
                    <span aria-hidden="true" className="n">
                      04
                    </span>
                    <h3>After the call</h3>
                    <p>
                      Your team follows up with a demonstration that answers the very thing they asked about. The
                      next conversation starts there.
                    </p>
                  </article>
                </div>
              </div>
              <div className="rider">
                <figure>
                  <img
                    alt="A woman hides her face behind a bunch of yellow flowers in a stairwell."
                    className="photo phone"
                    data-photographer="Ramsés Cervantes"
                    data-source="https://unsplash.com/photos/a-woman-holding-a-bunch-of-flowers-in-front-of-her-face-ixsoP9YUHQQ"
                    decoding="async"
                    height={1651}
                    loading="lazy"
                    src="/images/concept/yellow-bouquet.webp"
                    width={1100}
                  />
                </figure>
                <p className="tail">
                  Your audience might be buying tickets, walking into a store or looking for a local partner. I’ll
                  map out where they meet you, what they need at each stop and what we should make for them.
                </p>
              </div>
            </div>
          </section>
          <section className="wrap" id="carry">
            <div className="split brandopener">
              <div>
                <p className="label">04 &nbsp; Carry &nbsp; / &nbsp; The internal Brand Bible</p>
                <h2>Somebody starts Monday. What do you hand them?</h2>
              </div>
              <div className="copy">
                <p>
                  It’s their first week and you’ve asked them to introduce a new product. Can they find the right
                  words? Pick a photograph? Tell you which promise they can stand behind?
                </p>
                <p>
                  If you have a Brand Bible, we try it on that assignment. If the answers live in six different
                  places, I can build a guide for the whole organization and walk your team through their first
                  project with it.
                </p>
              </div>
            </div>
            <div className="split brandbook">
              <figure>
                <img
                  alt="Four chefs in white T-shirts share a laugh on a break outside."
                  className="photo guide"
                  data-photographer="Temuujin Purevjav"
                  data-source="https://unsplash.com/photos/four-chefs-sitting-on-ledge-tbXYKY7rYh4"
                  decoding="async"
                  height={1201}
                  loading="lazy"
                  src="/images/concept/crew-on-break.webp"
                  width={1800}
                />
              </figure>
              <div className="lines">
                <article>
                  <h3>What you stand for</h3>
                  <p>
                    Your story, who you serve, why people choose you and what backs up your promise. A brand
                    statement your team can explain in their own words.
                  </p>
                </article>
                <article>
                  <h3>How you sound</h3>
                  <p>
                    What changes between a headline, a sales conversation and an apology to a customer. Real writing
                    from your business, with notes on why it works.
                  </p>
                </article>
                <article>
                  <h3>How you look</h3>
                  <p>
                    Logo, type and color, right down to how we light a room, photograph a person, frame a product or
                    cut a film.
                  </p>
                </article>
                <article>
                  <h3>How you work together</h3>
                  <p>
                    Approved files, templates, examples for local teams and partners, rules for AI, who signs off
                    and who keeps the guide current.
                  </p>
                </article>
              </div>
            </div>
          </section>
          <section className="wrap rule" id="deliverables">
            <div className="split scope">
              <div>
                <p className="label">What you leave with</p>
                <h2>What we’ll build together.</h2>
              </div>
              <p>
                I’ll walk you through a review of your brand, show you what I’d keep and tell you where I’d put the
                first dollar. You can take the brief to your own team or ask me to direct the work.
              </p>
            </div>
            <div className="outputs">
              <article>
                <h3>A brand story</h3>
                <p>
                  A positioning statement in plain English, customer stories to back it up and examples of how the
                  same idea comes through in a pitch, on your homepage and in a campaign.
                </p>
              </article>
              <article>
                <h3>A creative direction</h3>
                <p>
                  See the idea in a rough cut, a photo sequence or a working page. If your team needs a Brand Bible,
                  we’ll turn those choices into guidelines for voice, identity and imagery.
                </p>
              </article>
              <article>
                <h3>A working brief</h3>
                <p>
                  Who we need to reach, what we want them to do and how we’ll measure it. We’ll map the work from
                  the first ad to the sales call and agree on what to make first and what can wait.
                </p>
              </article>
            </div>
          </section>
        </div>
        <section className="results" id="results">
          <div className="wrap split" id="the-end">
            <div>
              <p className="label">Results &nbsp; / &nbsp; Data Studio</p>
              <h2>Are you getting the calls you wanted?</h2>
            </div>
            <div className="copy">
              <p>
                Say you’re after bigger accounts. Inquiries double. How many came from the people you wanted to
                reach? How many turned into a meeting, a proposal or a signed deal?
              </p>
              <p>
                We follow each idea from the ad or email to your site and compare the response with what sales
                recorded. I’ll show you which connections we can verify and where we still have questions.
              </p>
              <p>
                Then we sit down with the people who took those calls. The question they keep hearing might be the
                opening line of the next film.
              </p>
              <Link to="/data-studio">See how Data Studio works</Link>
            </div>
          </div>
        </section>
        <section className="wrap" id="work">
          <p className="label">A few examples</p>
          <h2>See the thinking at work.</h2>
          <article className="case split">
            <div>
              <p className="kind">C.L. Bailey · Digital showroom</p>
              <h3>
                The table fits.
                <br /> Can you take the shot?
              </h3>
            </div>
            <div>
              <p>You can fit a pool table in a room and still hit the wall every time you draw the cue back.</p>
              <p>
                C.L. Bailey sells through local dealers. I wanted the website to give buyers the confidence to call
                one. So the <a href="https://clbailey.com/en/room-size">room guide</a> accounts for the length of
                the cue as well as the size of the table.
              </p>
              <p>
                When the dealer follows up, the portal has the specs and photos. The Brand Bible shows how to put
                them together on a sales sheet in English or Spanish.
              </p>
              <div className="case-links">
                <Link to="/work/c-l-bailey-portal-and-concierge">See the showroom and portal</Link>
                <Link data-card="/work/c-l-bailey-brand-bible" to="/work/c-l-bailey-brand-bible">
                  C.L. Bailey Brand Bible
                </Link>
              </div>
            </div>
          </article>
          <div className="proof">
            <Link to="/work/lalah-hathaway">
              <span className="kind">A website</span>
              <h3>Made in Chicago</h3>
              <p>
                Lalah Hathaway’s team brought the room concept and the photograph. My idea was to make the room the
                menu. The records lead to her music. The speaker takes you to tour dates.
              </p>
              <span aria-hidden="true" className="out">
                ↗
              </span>
            </Link>
            <Link to="/work/holiday-gift-guide">
              <span className="kind">A campaign</span>
              <h3>Holiday Gift Guide</h3>
              <p>
                “Who’s on your list?” gave Billiard Factory a way to talk about gifts across TV, social, email and
                showroom screens.
              </p>
              <span aria-hidden="true" className="out">
                ↗
              </span>
            </Link>
          </div>

          <details className="other-projects">
            <summary>
              More Concept projects
              <i aria-hidden="true" />
            </summary>
            <ul>
              {otherProjects.map((p) => (
                <li key={p.projectPage} data-card={p.projectPage}>
                  <Link to={p.projectPage}>
                    {p.name} <span aria-hidden="true">↗</span>
                  </Link>
                  <p>{p.line}</p>
                </li>
              ))}
            </ul>
          </details>
        </section>
        <section className="wrap rule split" id="questions">
          <div>
            <p className="label">Before we talk</p>
            <h2>A few questions.</h2>
          </div>
          <div className="folds">
            {faqFor(path).map(([question, answer]) => (
              <details key={question} name="faq">
                <summary>
                  <span>{question}</span>
                  <i aria-hidden="true" />
                </summary>
                <div className="answer">
                  <p>{answer}</p>
                </div>
              </details>
            ))}
            <FaqSchema path={path} />
          </div>
        </section>
        <section className="closing" id="conversation">
          <img
            alt="A skateboarder and board hang in midair between streaks of light at night."
            className="photo closing"
            data-photographer="Katherine Bandin"
            data-source="https://unsplash.com/photos/skateboarder-in-mid-air-with-motion-blur-effect-x4YlRg8-tGM"
            decoding="async"
            height={2370}
            loading="lazy"
            src="/images/concept/skater.webp"
            width={1580}
          />
          <div className="wrap">
            <p className="label">Talk with Joshua Semolik</p>
            <h2>What’s next for your brand?</h2>
            <p className="pull">
              Tell me what you want to change and what your team is still deciding. We can write the brief together.
            </p>
            <p>A few lines are enough. I’ll tell you where I’d start.</p>
            <a href={brandEmail}>{EMAIL}</a>
          </div>
        </section>

        <div className="wrap onward">
          <a href="#top">Back to the top</a>
          <small>Supporting photography via Unsplash</small>
          <Link to="/studio" rel="next">
            02 &nbsp; Next stop · Studio
          </Link>
        </div>
      </main>
      <div className="pf-site mx-auto w-full max-w-[1440px] px-5 md:px-10 xl:px-16">
        <Footer />
      </div>
    </div>
  );
};
