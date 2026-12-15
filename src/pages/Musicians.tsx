import { Link } from 'react-router-dom';
import { CardGrid } from '../components/ProjectCard';
import { entryFor } from '../data/categories';
import { WebsitePage } from './WebsitePage';
import { ArtistPaths } from './WebsiteSamples';

const proof = ['/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/black-radio-experience']
  .map((route) => entryFor(route)!.project);

export const Musicians = () => (
  <WebsitePage
    path="/websites/musicians"
    title="Musicians"
    problem="Fans hear the song, then can’t find the rest of you."
    help="I design the site around the sound of the record. A fan can hear the whole track, a promoter can see the band play and your team can reach those fans when the next dates go up."
    email={{
      subject: 'An artist website and release',
      action: 'Send me a track',
      brief: 'Send a song or a live performance, the next date that matters and what you want someone to do after the first listen. Tell me who’s involved on the label, booking and management side.',
    }}
    method={{
      title: 'One address for the life of a record.',
      takeaway: {
        title: 'The release-day link check',
        label: 'Copy the release checklist',
        lines: [
          '1. Open the link in yesterday’s announcement.',
          '2. Play the right version of the track on each service, signed out where possible.',
          '3. Check the artwork, credits and video.',
          '4. Follow the next show to the ticket seller.',
          '5. Join the list and find the welcome email.',
        ],
      },
      intro: 'The QR code on a tour poster might get its first scan six months after the show. I give the record a permanent page and change what leads as the release unfolds.',
      steps: [
        {
          title: 'Listen before designing.',
          work: 'Send the track, a rough cover and a performance you love. I look for a visual idea in the music. A live cut might open on a held shot of the band, with the credits set like liner notes. We try it on a phone with the sound off.',
          output: 'A working first screen, a visual direction and a list of photos, footage and permissions we still need.',
        },
        {
          title: 'Build the announcement and the release together.',
          work: 'We lead with the date, a cleared clip and a pre-save link if your distributor supplies one. I prepare the listening version alongside it. Management can check credits, territories, links and the image people see when they share it before the switch.',
          output: 'Two previews, one public link and a release-day checklist with a name beside each change.',
        },
        {
          title: 'Give the people booking you something to send.',
          work: 'A presenter needs to hear the lineup they can actually book, so I put a live performance up front. A writer needs a current bio and downloadable photos with names, captions and permissions. We separate booking, press and management inquiries.',
          output: 'A shareable electronic press kit with a live clip, approved copy, photo credits and direct contacts.',
        },
        {
          title: 'Keep the back catalog playing.',
          work: 'When a new single takes the front page, the previous record keeps its films, players, credits and links. Your manager practices changing a show from the road. We check that a fan arriving from an old post can still get to the right music.',
          output: 'A repeatable release page, a tour update guide and a check of listening, ticket and signup links.',
        },
      ],
    }}
    tools={{
      title: 'What you get.',
      items: [
        ['A site that feels like the record.', 'Art direction + Claude Code', 'I build a phone preview from the artwork, typography and motion we choose. If the concept invites people to explore, I also give them a direct menu, keyboard access and a quieter version for reduced motion.'],
        ['A list you own.', 'MailerLite', 'We give fans a reason to join, like first notice of hometown tickets. I check who opted in, test the confirmation and welcome email, and show your team how to export the list.'],
        ['Films for the release.', 'Camera direction + editing', 'I can direct, shoot and edit a live take or work with footage you provide. We plan the full performance, vertical cuts, captions and credits together. Any AI artwork is a separate creative decision.'],
        ['A festival, online.', 'Bandsintown + event schedules', 'For a tour, I can pull dates from the calendar your team already updates. For a festival I plan the switch from passes and travel to a phone schedule, venue map and last-minute set changes.'],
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
    questions="Before the release."
  >
    <ArtistPaths />
  </WebsitePage>
);
