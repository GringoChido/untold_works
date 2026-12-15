import { Link } from 'react-router-dom';
import { CardGrid } from '../components/ProjectCard';
import { entryFor } from '../data/categories';
import { WebsitePage } from './WebsitePage';
import { MusicPlatforms } from './WebsiteSamples';

const proof = ['/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/black-radio-experience']
  .map((route) => entryFor(route)!.project);

export const Musicians = () => (
  <WebsitePage
    path="/websites/musicians"
    title="Musicians"
    problem="The records, tours, films and festival dates live in different places. Where can someone experience the whole body of work?"
    help="I design and build websites for touring artists, labels, management companies and festivals. I bring the catalog, touring, ticketing, store and fan community together with the publishing tools behind them."
    email={{
      subject: 'Artist, label or festival website',
      action: 'Plan a music site',
      brief: 'Send the artist, roster or festival you represent, the catalog or archive you have and the next dates on your calendar. Tell me who manages releases, touring, tickets, merchandise and the fan list.',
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
          'Who publishes for the artist, label, promoter and venue?',
          'Which announcements, on-sales and tour dates drive the launch?',
          'What stays available after a tour or festival ends?',
        ],
      },
      intro: 'A label may be planning several releases while an artist is touring and the festival team is preparing an announcement. I build around the work that lasts and the dates that change.',
      steps: [
        {
          title: 'Find the visual world and map the archive.',
          work: 'I listen to the music and review covers, live footage, press, credits and photography with your creative team. We decide what gives the site its identity, what deserves a permanent home and which materials still need clearance.',
          output: 'A creative direction, a map of the catalog and a production plan for original film, photographs and approved media.',
        },
        {
          title: 'Design for discovery and professional use.',
          work: 'I prototype the routes between artists, records, performances, venues and tour dates. A listener can follow a guest credit to another record. A presenter can find a live set, current lineup, downloadable press kit and the right booking contact.',
          output: 'An interactive site design with artist, release, event, archive and press layouts suited to your program.',
        },
        {
          title: 'Connect the live business.',
          work: 'I integrate tour calendars, ticket links, merchandise, mailing lists and artist or festival news. We check access for managers and promoters, test signups and purchases, and see how a venue change appears everywhere the show is listed.',
          output: 'A working site and publishing tools connected to the providers your team uses for touring, commerce and fan communication.',
        },
        {
          title: 'Rehearse the season and the handoff.',
          work: 'We preview the announcement, on-sale, release and event-day versions. Your team rehearses updating the schedule from a phone. When the cycle ends, old links still reach the original records and performances while the next campaign takes the lead.',
          output: 'A release calendar, an archive plan, role-specific guides and a report covering listening links, ticket referrals, store orders and fan signups where available.',
        },
      ],
    }}
    tools={{
      title: 'What you get.',
      items: [
        ['A site that feels like the record.', 'Art direction + Claude Code', 'I build a working preview from the artwork, type and motion we choose. Expressive pages also get direct navigation, keyboard access and a quieter version for reduced motion.'],
        ['A connected catalog.', 'Content management + press library', 'I link artist profiles, credits, albums, performance films and press kits. A label can feature collaborations across the roster while managers maintain their own approved assets.'],
        ['A list you own.', 'MailerLite', 'I review existing subscriber permissions, connect signup and welcome emails, and train the team on audience segments for artists, territories and events.'],
        ['Merchandise and fulfillment.', 'Shopify or your existing store', 'I plan the shop around vinyl, limited editions and tour merchandise. We test variants, stock, fulfillment, order notifications and the view your staff uses to manage sales.'],
        ['Films for the release.', 'Camera direction + editing', 'I can direct, shoot and edit original performances or work with supplied footage. We plan full films, short edits, captions and credits together. Any AI artwork is a separate creative decision.'],
        ['A festival, online.', 'Bandsintown + event schedules', 'I can connect tour dates to an existing calendar. A festival site can shift from lineup announcements and passes to stage schedules, accessibility information, maps and live updates, then become the archive for that season.'],
      ],
    }}
    feature={{
      project: 'Lalah Hathaway · Made in Chicago',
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
