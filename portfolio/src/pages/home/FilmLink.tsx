import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import captions from './paperboy-final.vtt?raw';

const watch = './films/paperboy/index.html';

export function FilmLink({ children }: { children: ReactNode }) {
  const opener = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [track, setTrack] = useState('');
  useEffect(() => {
    if (
      typeof HTMLDialogElement === 'undefined' ||
      !HTMLDialogElement.prototype.showModal ||
      !document.createElement('video').canPlayType('video/mp4')
    )
      return;
    // Local files have opaque origins. A same-document track also works offline.
    const url = URL.createObjectURL(new Blob([captions], { type: 'text/vtt' }));
    setTrack(url);
    setReady(true);
    return () => URL.revokeObjectURL(url);
  }, []);
  function play(e: MouseEvent<HTMLAnchorElement>) {
    const screen = dialog.current,
      movie = video.current;
    if (!screen || !movie || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    setFailed(false);
    if (!movie.hasAttribute('src') || movie.error) movie.src = './home/paperboy-final.mp4';
    screen.showModal();
    if (movie.ended) movie.currentTime = 0;
    void movie.play().catch((err) => {
      if (err.name !== 'AbortError') setFailed(true);
    });
  }
  function stop() {
    video.current?.pause();
    opener.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <a
        ref={opener}
        href={watch}
        className="ubstill ubplay"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Play the PaperBoy launch film, 56 seconds"
        onClick={play}
        aria-haspopup={ready ? 'dialog' : undefined}
      >
        {children}
      </a>
      {ready &&
        createPortal(
          <dialog
            ref={dialog}
            id="uw-launch-player"
            aria-label="PaperBoy launch film"
            onClose={stop}
            onClick={(e) => {
              if (e.target !== e.currentTarget) return;
              const rect = e.currentTarget.getBoundingClientRect();
              if (
                e.clientX < rect.left ||
                e.clientX > rect.right ||
                e.clientY < rect.top ||
                e.clientY > rect.bottom
              )
                e.currentTarget.close();
            }}
          >
            <header>
              <span>PaperBoy &nbsp; / &nbsp; Big Al’s</span>
              <button type="button" onClick={() => dialog.current?.close()}>
                Close
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M2 2L18 18M18 2L2 18" />
                </svg>
              </button>
            </header>
            <video
              ref={video}
              preload="none"
              controls
              playsInline
              aria-label="PaperBoy, directed by Joshua Semolik"
              onError={() => setFailed(true)}
            >
              <track kind="captions" srcLang="en" label="English" src={track} />
            </video>
            <a hidden={!failed} href={watch} target="_blank" rel="noopener noreferrer">
              Watch at Untold Works ↗
            </a>
          </dialog>,
          document.body,
        )}
    </>
  );
}
