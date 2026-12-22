import { useRef, useState } from 'react';
import { Arrow } from '../home/Arrow';

const poster = '../../glasper/robtober-season-8.webp';
const lineup = [
  'October 1–4, Robert Glasper.',
  'October 7–10, Terrace Martin with special guest Phoelix.',
  'October 11, Glasper and Lalah Hathaway duo.',
  'October 14, Blue Note’s 45th anniversary hosted by Glasper.',
  'October 15–18, OG Acoustic Piano Trio.',
  'October 21, Questlove with special guest Bilal.',
  'October 22–23, Wyclef and Glasper present Q Theory.',
  'October 24–25, Kem and Glasper present Alkemy.',
  'October 28–30, Derrick Hodge and Chris Dave.',
  'October 31, Halloween.',
  'November 1, finale with Derrick Hodge and Chris Dave.',
].join(' ');
const alt =
  'Robtober Season 8 poster. Eleven episodes at Blue Note New York, October 1 to November 1, 2026.';

export function Residency() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);

  return (
    <div className="rg-archive">
      <figure>
        <button
          type="button"
          className="rg-poster"
          aria-label="View the Robtober 2026 lineup"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <img src={poster} width="2146" height="2674" alt={alt} loading="lazy" />
          <span className="rg-bar">
            <span>Season 8, 2026</span>
            <span>
              View lineup <Arrow direction="ne" />
            </span>
          </span>
        </button>
      </figure>
      <figure>
        <img
          src="../../glasper/robtober-nyc.webp"
          width="1440"
          height="900"
          loading="lazy"
          alt="The crowd just feet from Glasper and the band beneath the Blue Note sign in New York"
        />
        <figcaption className="rg-bar">From the Robtober archive</figcaption>
      </figure>
      <dialog
        aria-label="Robtober 2026 lineup"
        ref={dialog}
        onClose={() => setZoom(false)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="rg-lineup">
          <div className="rg-bar">
            <button type="button" onClick={() => setZoom(!zoom)} aria-pressed={zoom}>
              {zoom ? 'Fit poster' : 'Zoom in'} <span aria-hidden="true">{zoom ? '−' : '+'}</span>
            </button>
            <button type="button" onClick={() => dialog.current?.close()}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="rg-sheet" tabIndex={0} data-zoom={zoom}>
            <img
              src={poster}
              width="2146"
              height="2674"
              alt={alt}
              aria-description={lineup}
              loading="lazy"
            />
          </div>
          <p>Supplied artwork, upscaled with AI</p>
        </div>
      </dialog>
    </div>
  );
}
