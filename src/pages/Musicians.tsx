import { Link } from 'react-router-dom';
import { CardGrid } from '../components/ProjectCard';
import { entryFor } from '../data/categories';
import { WebsiteExample, WebsitePage } from './WebsitePage';

const offers = [
  {
    n: '01 · Your site',
    plate: 'plate-burgundy',
    title: 'A site that feels like the record.',
    line: 'The artwork, credits and music set the pace. A listener can play the single, a writer can find a photo credit and a presenter can reach your booking contact.',
    proof: ['Four artist sites', '/work/artist-sites'],
  },
  {
    n: '02 · Your fans',
    plate: 'plate-ochre',
    title: 'A list you own.',
    line: 'Give people a reason to sign up, like first notice of a hometown show. I connect the signup, write the welcome and test the confirmation all the way to a fan’s inbox.',
    proof: ['Lalah Hathaway', '/work/lalah-hathaway'],
  },
  {
    n: '03 · Your release',
    plate: 'plate-teal',
    title: 'Films for the release.',
    line: 'A rehearsal, a conversation or a single take can give someone a way into a song. I directed, shot and edited the Art Science and R+R=NOW release films for Robert Glasper.',
    proof: ['Watch the release films', '/work/robert-glasper-blue-note#release-films'],
  },
  {
    n: '04 · Your stage',
    plate: 'plate-ink',
    title: 'A festival, online.',
    line: 'Before the weekend, people need passes and a place to stay. At the gate, they need the map and set times. I ran the site, content and socials for the Black Radio Experience in Napa.',
    proof: ['Black Radio Experience', '/work/black-radio-experience'],
  },
] as const;

const proof = ['/work/lalah-hathaway', '/work/robert-glasper-blue-note', '/work/black-radio-experience']
  .map((route) => entryFor(route)!.project);

export const Musicians = () => (
  <WebsitePage
    path="/websites/musicians"
    title="Musicians"
    problem="Fans hear the song, then can’t find the rest of you."
    help="I build a home for the record, the films and the tour. A fan who finds you in a clip can hear the whole track, find a show and stay in touch for the next one."
    email={{
      subject: 'An artist website and release',
      action: 'Tell me about your next release',
      brief: 'Send a track or performance link, the next date that matters and what you want a fan to do after the first listen. If your manager, label or booking agent is involved, tell me who handles what.',
    }}
    feature={{
      project: 'Lalah Hathaway · Made in Chicago',
      to: '/work/lalah-hathaway',
      headline: 'Step inside the record.',
      copy: 'The neon sign opens the videos. The record shelves take you to Lalah’s Chicago playlist. Her team brought the room idea, photographs, video and music. I designed and built the site with AI, including a menu for fans who want to go straight to the songs.',
      link: 'Explore Lalah Hathaway’s site',
    }}
    faq={{
      title: 'Before the release.',
      intro: 'The date on the calendar matters. So do the assets you have, the links still coming from the label and who will update the site from the road.',
      plate: 'teal',
    }}
  >
    <section className="web-section" aria-labelledby="mu-get-title">
      <div className="web-head">
        <h2 id="mu-get-title">What you get.</h2>
        <p>An artist, a producer and a festival need different things from a site. Here’s how I put the pieces together.</p>
      </div>
      <ul className="web-door-grid">
        {offers.map((offer) => (
          <li key={offer.n}>
            <Link to={offer.proof[1]} className={`web-door ${offer.plate}`}>
              <p className="web-door-n">{offer.n}</p>
              <h3>{offer.title}</h3>
              <p className="web-door-line">{offer.line}</p>
              <span className="web-door-action">{offer.proof[0]} <span aria-hidden="true">→</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <WebsiteExample
      title="One link through release week."
      intro="That QR code on the tour poster will still be there six months from now. I give the record a permanent address and change what a fan finds there as the release unfolds."
      items={[
        ['Announcement', 'Lead with the cover, the date and a clip you’ve cleared to share. If the distributor has a pre-save link, it goes here. Otherwise fans can sign up for a release-day email.'],
        ['Release day', 'Swap the advance invitation for “Listen now.” Test the links on a phone, put the full video and credits beside the record and check the image fans see when they text the link to a friend.'],
        ['On tour', 'Put the city, venue and ticket link together. A sold-out show can point to the venue’s waiting list. A promoter should be able to get an approved bio, press photo and booking contact without hunting through social posts.'],
        ['The next record', 'Move the new release to the front. Keep the old album page, credits, films and listening links together so anyone who saved the original address still lands on the music they came for.'],
      ]}
    >
      <p>Elena Pinderhughes’ site opens with her debut album, <em>I Hope You Feel It Too</em>. A presenter can also find her featured work, film and television credits, press and contact details.</p>
      <Link className="pf-link" to="/work/artist-sites#elena-pinderhughes">See Elena’s artist site <span aria-hidden="true">→</span></Link>
    </WebsiteExample>

    <section className="web-section" aria-labelledby="mu-work-title">
      <div className="web-head">
        <h2 id="mu-work-title">The music work.</h2>
        <p>From an album room to a festival weekend, with Robert Glasper, Blue Note and Second Son Productions among the collaborators.</p>
      </div>
      <div className="mu-cards">
        <CardGrid projects={proof} />
      </div>
    </section>
  </WebsitePage>
);
