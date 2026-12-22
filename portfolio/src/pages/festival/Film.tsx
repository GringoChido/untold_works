import { useEffect, useRef, useState } from 'react';
import { Arrow } from '../home/Arrow';
import recap from './recap.vtt?raw';
import glasper from './glasper.vtt?raw';
import instrumental from './instrumental.vtt?raw';

const captions = { friday: instrumental, glasper, saturday: instrumental, recap };
const moments = [
  { time: 66.6, label: 'If you dance', stamp: '1:06' },
  { time: 67.76, label: 'If you play', stamp: '1:07' },
  { time: 69.28, label: 'If you’re a poet', stamp: '1:09' },
  { time: 70.96, label: 'If you cook', stamp: '1:11' },
];

type Props = { id: keyof typeof captions; file: string; name: string; duration: string };

export function Film({ id, file, name, duration }: Props) {
  const wide = id === 'recap';
  const video = useRef<HTMLVideoElement>(null);
  const pendingSeek = useRef(0);
  const playButton = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [track, setTrack] = useState('');
  const [moment, setMoment] = useState(-1);
  const source = '../../festival/' + file + '.mp4';
  useEffect(() => {
    const v = video.current!;
    const url = URL.createObjectURL(new Blob([captions[id]], { type: 'text/vtt' }));
    setTrack(url);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !document.fullscreenElement && document.pictureInPictureElement !== v)
        v.pause();
    });
    observer.observe(v);
    return () => {
      observer.disconnect();
      URL.revokeObjectURL(url);
    };
  }, [id]);

  function play(time = 0) {
    const v = video.current!;
    setStarted(true);
    v.controls = true;
    if (!v.hasAttribute('src')) v.src = source;
    // WebKit can defer seeking until the duration is available. Keep only the latest selection.
    pendingSeek.current = time;
    if (v.readyState > 0) v.currentTime = time;
    v.focus({ preventScroll: true });
    // Let the visitor follow the four lines above the player as the interview plays.
    const section = v.closest('figure')!;
    const box = v.getBoundingClientRect();
    if (wide && section.offsetHeight <= window.innerHeight) {
      section.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    } else if (box.top < 0 || box.bottom > window.innerHeight || box.left < 0 || box.right > innerWidth) {
      v.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    }
    void v.play().catch((err) => {
      if (err.name !== 'AbortError') setFailed(true);
    });
  }

  function update() {
    const time = video.current!.currentTime;
    const next = moments.findIndex((cue, i) => time >= cue.time && time < (moments[i + 1]?.time ?? 72.5));
    setMoment(next);
  }

  function end() {
    const restore = document.activeElement === video.current;
    setStarted(false);
    setMoment(-1);
    if (restore) requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true }));
  }
  return (
    <figure className={wide ? 'bre-film bre-finale' : 'bre-film'} id={id}>
      {wide && (
        <div className="bre-cues" role="group" aria-label="Play the film from a line in the interview">
          {moments.map(({ label, time, stamp }, i) => (
            <button
              type="button"
              key={label}
              aria-controls="recap-film"
              aria-label={'Play from ' + stamp + ' — ' + label}
              data-active={moment === i}
              onClick={() => play(time)}
            >
              <span>{label}</span>
              <small>
                {stamp} <Arrow direction="se" />
              </small>
            </button>
          ))}
        </div>
      )}
      <div className="bre-player">
        <video
          ref={video}
          id={id + '-film'}
          width={wide ? 1280 : 720}
          height={wide ? 720 : 1280}
          preload="none"
          playsInline
          controls={started}
          aria-hidden={!started}
          aria-label={name + ' · ' + duration}
          onLoadedMetadata={(e) => {
            if (pendingSeek.current > 0) e.currentTarget.currentTime = pendingSeek.current;
          }}
          onEnded={end}
          onError={() => setFailed(true)}
          onTimeUpdate={wide ? update : undefined}
          onPlay={(e) => {
            for (const other of document.querySelectorAll<HTMLVideoElement>('.bre-film video')) {
              if (other !== e.currentTarget && !other.paused) other.pause();
            }
          }}
        >
          {track && <track src={track} kind="captions" srcLang="en" label="English" />}
        </video>
        {!started && (
          <button
            className="bre-play"
            type="button"
            onClick={() => play()}
            ref={playButton}
            aria-label={'Play ' + name + ' with sound, ' + duration}
          >
            <img
              loading="lazy"
              src={'../../festival/' + id + '.jpg'}
              alt=""
              width={wide ? 1280 : 720}
              height={wide ? 720 : 1280}
            />
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 2L22 12L5 22Z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
        {failed && (
          <a className="bre-error" href={source}>
            Open film <Arrow direction="ne" />
          </a>
        )}
      </div>
      {wide && (
        <figcaption className="bre-bar">
          <span>{name}, 2025</span>
          <button type="button" onClick={() => play()}>
            Play full film <span>{duration}</span>
            <Arrow direction="ne" />
          </button>
        </figcaption>
      )}
    </figure>
  );
}
