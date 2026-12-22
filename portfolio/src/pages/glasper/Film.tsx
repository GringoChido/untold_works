import { useEffect, useRef, useState, type ReactNode } from 'react';

function clock(seconds: number) {
  return '0:' + String(Math.floor(seconds)).padStart(2, '0');
}

type FilmProps = {
  id: string;
  name: string;
  description: string;
  file: string;
  poster: string;
  endPoster?: string;
  width: number;
  height: number;
  length: number;
  children: ReactNode;
};

export function Film({
  id,
  name,
  description,
  file,
  poster,
  endPoster = poster,
  width,
  height,
  length,
  children,
}: FilmProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(poster);
  const [playing, setPlaying] = useState(false);
  const [idle, setIdle] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [failed, setFailed] = useState(false);
  const src = '../../glasper/' + file;

  useEffect(() => {
    const element = video.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
    });
    observer.observe(element);
    const pauseHidden = () => {
      if (document.hidden) element.pause();
    };
    document.addEventListener('visibilitychange', pauseHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', pauseHidden);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const screen = video.current!.parentElement!;
    let timer: number;
    const showControls = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), 1800);
    };
    showControls();
    screen.addEventListener('pointermove', showControls);
    return () => {
      screen.removeEventListener('pointermove', showControls);
      window.clearTimeout(timer);
    };
  }, [playing]);

  function toggle() {
    const element = video.current!;
    if (!element.paused) {
      element.pause();
      return;
    }
    element.play().catch((error) => {
      if (error.name !== 'AbortError') setFailed(true);
    });
  }

  return (
    <figure className="rg-film" id={id}>
      <div className={'rg-screen' + (playing ? ' rg-playing' : '') + (playing && idle ? ' rg-idle' : '')}>
        <video
          ref={video}
          src={src}
          width={width}
          height={height}
          muted
          playsInline
          preload="none"
          poster={'../../glasper/' + still}
          aria-label={description}
          onPlaying={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onPause={() => setPlaying(false)}
          onEnded={(event) => {
            // Hold the closing photograph after playback, even when the opening thumbnail differs.
            setStill(endPoster);
            setPlaying(false);
            setStarted(false);
            setTime(0);
            event.currentTarget.load();
          }}
          onError={() => setFailed(true)}
        />
        {failed ? (
          <a className="rg-file" href={src}>
            Open the silent film
          </a>
        ) : (
          <button
            className="rg-toggle"
            type="button"
            aria-label={(playing ? 'Pause ' : started ? 'Resume ' : 'Play ') + name + ' (silent)'}
            onClick={toggle}
          >
            <span>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path
                  fill="currentColor"
                  d={playing ? 'M6 4h7v24H6z M19 4h7v24h-7z' : 'M7 2 30 16 7 30Z'}
                />
              </svg>
            </span>
          </button>
        )}
        {started && !failed && (
          <div className="rg-time">
            <span aria-hidden="true">{clock(time)}</span>
            <input
              aria-label={'Seek in ' + name}
              aria-valuetext={clock(time) + ' of ' + clock(length)}
              type="range"
              min="0"
              max={video.current?.duration || length}
              step="0.1"
              value={time}
              onChange={(event) => {
                const seconds = event.currentTarget.valueAsNumber;
                video.current!.currentTime = seconds;
                setTime(seconds);
              }}
            />
          </div>
        )}
      </div>
      <figcaption className="rg-bar">
        <span>
          {name} <span className="rg-duration">Silent · {clock(length)}</span>
        </span>
        {children}
      </figcaption>
    </figure>
  );
}
