import { useState } from 'react';
import { Img } from './Img';

type Props = { id: string; title: string; poster: string; posterAlt: string; caption?: string };

/** A film hosted on YouTube: a local poster until someone presses play, then the privacy-enhanced player with sound. */
export const YouTubeFilm = ({ id, title, poster, posterAlt, caption }: Props) => {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="m-0">
      {playing ? (
        <iframe
          className="block aspect-video w-full border-0 bg-ink"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="relative block aspect-video w-full overflow-hidden bg-ink text-left" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
          <Img src={poster} alt={posterAlt} sizes="(min-width: 1440px) 1312px, 100vw" eager className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute bottom-4 left-4 bg-ink px-5 py-3 font-semibold text-cream md:bottom-7 md:left-7"><span aria-hidden="true">▶ </span>Play film</span>
        </button>
      )}
      <figcaption className="flex flex-wrap items-baseline justify-between gap-3 border-b border-current py-4">
        <span className="flex flex-col gap-1"><span className="name text-[24px] leading-tight">{title}</span>{caption && <span className="text-[15px] leading-snug">{caption}</span>}</span>
        <a className="text-link" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
      </figcaption>
    </figure>
  );
};
