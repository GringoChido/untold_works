import { Link } from 'react-router-dom';
import { CardGrid } from '../components/ProjectCard';
import { entryFor } from '../data/categories';
import { WebsitePage } from './WebsitePage';
import { MusicPlatforms } from './WebsiteSamples';
import { MusicExample } from './WebsiteExamples';

const proof = ['/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/black-radio-experience']
  .map((route) => entryFor(route)!.project);

export const Musicians = () => (
  <WebsitePage
    path="/websites/musicians"
    title="Musicians"
    problem="Someone hears one song. Give them a whole world to explore."
    help="I design and build music websites that bring the sound, the films, the live experience and the store together. Behind the site, your team can manage the catalog, reach fans directly and launch what comes next."
    email={{
      subject: 'Music website and creative direction',
      action: 'Plan a music site',
      brief: 'Send something to listen to, the site or archive you have now and what’s coming up. Tell me what you want people to discover, how you want to reach them and what your team needs to run.',
    }}
    method={{
      title: 'A site that grows with the music.',
      takeaway: {
        title: 'Music website production brief',
        label: 'Copy the production brief',
        lines: [
          'Which artists, releases, events and archives belong together?',
          'Who clears the music, film, photography and credits?',
          'Which systems manage tour dates, tickets, sales and mailing lists?',
          'Who can publish, and who signs off on announcements?',
          'Which announcements, on-sales and tour dates drive the launch?',
          'What should fans still be able to find years from now?',
        ],
      },
      intro: 'The homepage might change overnight. The catalog might span decades. I plan for both, so the creative direction can evolve while the music, credits and stories stay within reach.',
      steps: [
        {
          title: 'Find the visual world and map the archive.',
          work: 'I listen to the music and review covers, live footage, press, credits and photography with your creative team. We decide what gives the site its identity, what deserves a permanent home and which materials still need clearance.',
          output: 'A creative direction, a map of the catalog and a production plan for original film, photographs and approved media.',
        },
        {
          title: 'Design for discovery and professional use.',
          work: 'I prototype the paths between listening, watching, going to a show and buying music. We try a more immersive design alongside direct routes to the press kit, credits and booking contacts.',
          output: 'An interactive site design with artist, release, event, archive and press layouts suited to your program.',
        },
        {
          title: 'Build the tools behind the music.',
          work: 'I build the publishing tools and connect calendars, ticketing, merchandise and email. We test how changes travel across the site and follow signups and purchases through to confirmation.',
          output: 'A working site and publishing tools connected to the providers your team uses for touring, commerce and fan communication.',
        },
        {
          title: 'Plan the launch and what follows.',
          work: 'We preview how the site changes at each announcement and rehearse updates from a phone. I train your team to bring the next campaign forward while keeping older links to records and performances working.',
          output: 'A release calendar, an archive plan, role-specific guides and a report covering listening links, ticket referrals, store orders and fan signups where available.',
        },
      ],
    }}
    tools={{
      title: 'What you get.',
      items: [
        ['A site that feels like the record.', 'Art direction + Claude Code', 'I build a working preview from the artwork, type and motion we choose. Expressive pages also get direct navigation, keyboard access and a quieter version for reduced motion.'],
        ['A connected catalog.', 'Content management + press library', 'I link artist profiles, credits, albums, performance films and press kits. Shared credits connect the work across the site. Your team can maintain approved media and professional downloads in the same library.'],
        ['A list you own.', 'MailerLite', 'I review existing subscriber permissions, connect signup and welcome emails, and train the team on audience segments for artists, territories and events.'],
        ['Merchandise and fulfillment.', 'Shopify or your existing store', 'I plan the shop around vinyl, limited editions and tour merchandise. We test variants, stock, fulfillment, order notifications and the view your staff uses to manage sales.'],
        ['Films for the release.', 'Camera direction + editing', 'I can direct, shoot and edit original performances or work with supplied footage. We plan full films, short edits, captions and credits together. Any AI artwork is a separate creative decision.'],
        ['Live shows and ticketing.', 'Bandsintown + event schedules', 'I connect tour and event calendars, ticket providers and venue information. We check time zones, on-sale times, accessibility details and what fans see when a show moves or sells out.'],
      ],
    }}
    example={<MusicExample />}
    feature={{
      project: 'Lalah Hathaway · Made in Chicago',
      image: {
        src: '/images/lalah-made-in-chicago-live-1200.webp',
        alt: 'Lalah Hathaway in a room lined with records on her Made in Chicago site, with links to listen and explore',
        width: 1200,
        height: 800,
      },
      to: '/work/lalah-hathaway',
      headline: 'Step inside the record.',
      copy: 'The neon sign opens the videos. The record shelves take you to Lalah’s Chicago playlist. Her team brought the room idea, photography, video and music. I designed and built the site with AI, including a direct menu for fans looking for a particular song.',
      link: 'Explore Lalah Hathaway’s site',
    }}
    moreWork={
      <>
        <div className="ws-evidence">
          <h3>From the first single to the festival gate.</h3>
          <div>
            <p>With Second Son Productions, I directed, shot and edited the Art Science and R+R=NOW release films for Robert Glasper. As Content Director for the Black Radio Experience, I ran the website, content and social channels.</p>
            <Link className="pf-link" to="/work/robert-glasper-blue-note#release-films">Watch the release films <span aria-hidden="true">→</span></Link>
            <Link className="pf-link" to="/work/artist-sites">See Elena Pinderhughes’ live site and three artist previews <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="mu-cards"><CardGrid projects={proof} /></div>
      </>
    }
    questions="Planning a music platform."
  >
    <MusicPlatforms />
  </WebsitePage>
);
