import type { ReactNode } from 'react';
import { FilmLink } from './FilmLink';
import { Img } from './Img';
import { LabelRow } from './LabelRow';

type Piece = { src: string; alt: string; when: string; format: string };

const posts: Piece[] = [
  { src: 'content-factory-table-is-set.png', alt: 'Carousel cover, The table is set: a candlelit dinner on a hardwood dining top under a dome pendant', when: 'Oct 2, 4:00 pm', format: 'Carousel' },
  { src: 'content-factory-pull-up-a-chair.png', alt: 'Carousel cover, Pull up a chair: two spectator chairs at a stone fireplace, a black dog asleep on the rug', when: 'Oct 9, 4:00 pm', format: 'Carousel' },
  { src: 'content-factory-let-the-room-breathe.png', alt: 'Post, Let the room breathe: the Harlow pool table in a bright room with tall glass doors', when: 'Oct 17, 8:30 am', format: 'Post' },
  { src: 'content-factory-library.png', alt: 'Post, Carved legs, city lights: the Norwich pool table in a brick library, the skyline at dusk in the windows', when: 'Oct 19, 8:30 am', format: 'Post' },
  { src: 'content-factory-open-sky.png', alt: 'Post, Traditional lines, open sky: the Duke pool table on a marble terrace above a harbour', when: 'Oct 20, 8:30 am', format: 'Post' },
  { src: 'content-factory-after-dinner.png', alt: 'Post, After dinner: a cue against a wooden chair, a glass on its arm, a brick wall behind', when: 'Oct 23, 8:30 am', format: 'Post' },
];

const stories: Piece[] = [
  { src: 'content-factory-will-it-fit-story.png', alt: 'Story, Will it fit?: room sizes for a 7-foot and an 8-foot table, drawn to scale', when: 'Oct 5, 11:00 am', format: 'Story' },
  { src: 'content-factory-bench-or-chair-story.png', alt: 'Story poll, Bench or chair?: the Tunbridge bench in a loft and the Viking spectator chair by a brick wall', when: 'Oct 9, 8:00 pm', format: 'Poll' },
  { src: 'content-factory-nine-or-twelve-story.png', alt: 'Story, Nine feet or twelve: the Tunbridge shuffleboard down the length of a pale room', when: 'Oct 21, 11:00 am', format: 'Story' },
];

const Caption = ({ when, format }: { when: string; format: ReactNode }) => (
  <figcaption className="lbl flex justify-between gap-3 border-b border-current py-3 text-[13px]"><span>{when}</span><span>{format}</span></figcaption>
);

/** One October day for C.L. Bailey: the morning post and the evening story, as they ran. */
export const ContentFactoryDay = () => (
  <figure className="m-0">
    <div className="plate-teal relative aspect-square overflow-hidden bg-[var(--plate)] md:aspect-[16/10]">
      <Img
        src="content-factory-orbis-post.png"
        alt="Morning post, A quiet table for a quiet room: the Orbis pool table on a rust rug in a walnut-panelled room"
        eager
        fetchPriority="high"
        sizes="(min-width: 768px) 40vw, 58vw"
        className="absolute left-[3%] top-[14%] h-[72%] w-auto -rotate-3 shadow-[0_28px_60px_rgb(15_20_20/0.55)] md:left-[17%] md:top-[10%] md:h-[80%]"
      />
      <Img
        src="content-factory-brass-or-silver-story.png"
        alt="Evening story poll, Brass or silver?: the C.L. Bailey nameplate in brass on chestnut and in silver on graphite"
        eager
        sizes="(min-width: 768px) 30vw, 46vw"
        className="absolute left-[51%] top-[8%] h-[84%] w-auto rotate-2 shadow-[0_28px_60px_rgb(15_20_20/0.55)] md:left-[53%] md:top-[7%] md:h-[86%]"
      />
    </div>
    <figcaption className="lbl flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-current py-4 text-[13px]">
      <span>Content Factory / Systems / One day on the feed</span>
      <span>C.L. Bailey, October 18: the 8:30 am post and the 8:00 pm story</span>
    </figcaption>
  </figure>
);

/** October on C.L. Bailey's feed: six posts, then a reel and three stories. */
export const ContentFactoryMonth = () => (
  <section className="flex flex-col gap-7 pb-20 md:pb-28" aria-labelledby="cf-month-title">
    <LabelRow left={<span id="cf-month-title">October on the feed</span>} right="C.L. Bailey, AI-made and approved by a person" />
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8">
      {posts.map((post) => (
        <figure key={post.src} className="m-0 min-w-0">
          <Img src={post.src} alt={post.alt} sizes="(min-width: 768px) 30vw, 46vw" className="block aspect-[4/5] h-auto w-full" />
          <Caption when={post.when} format={post.format} />
        </figure>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-6">
      <figure className="m-0 min-w-0">
        <video
          className="block aspect-[9/16] h-auto w-full bg-ink object-cover"
          src="/video/content-factory-reel.mp4"
          poster="/images/content-factory-reel-poster-800.webp"
          width={720}
          height={1280}
          controls
          playsInline
          preload="none"
          aria-label="One room, three evenings: a C.L. Bailey reel"
        />
        <Caption when="Oct 2, 1:30 pm" format={<FilmLink src="/video/content-factory-reel.mp4">Reel</FilmLink>} />
      </figure>
      {stories.map((story) => (
        <figure key={story.src} className="m-0 min-w-0">
          <Img src={story.src} alt={story.alt} sizes="(min-width: 768px) 22vw, 46vw" className="block aspect-[9/16] h-auto w-full" />
          <Caption when={story.when} format={story.format} />
        </figure>
      ))}
    </div>
  </section>
);
