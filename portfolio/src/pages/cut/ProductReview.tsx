import { useState, type CSSProperties } from 'react';

import { Arrow } from '../home/Arrow';

export function ProductReview({playSpot}: {playSpot: () => void}) {
  const [split, setSplit] = useState(39);
  return (
    <div className="cut-review">
      <div className="cut-source">
        <p>
          The gift was an air hockey table. The story was the rematch. I used Higgsfield
          to turn a catalog photo of the Challenger into a game between friends.
        </p>
        <p>
          AI added a center support and a hole in the side rail. A catalog check caught both.
          The corrected image ran in the Holiday Gift Guide and the Black Friday TV spot.
        </p>
        <figure>
          <img src="../cut/holiday-reference.jpg" loading="lazy" width="2048" height="1360"
            alt="The actual air hockey table on two trestles, with a solid side rail." />
          <figcaption>Catalog photograph</figcaption>
        </figure>
      </div>
      <figure className="cut-compare">
        <div className="cut-frames" style={{'--split': split+'%'} as CSSProperties}>
          <img loading="lazy" src="../cut/holiday-final.jpg" width="2400" height="1600"
            srcSet="../cut/holiday-final-small.jpg 1200w, ../cut/holiday-final.jpg 2400w"
            sizes="(max-width: 760px) 90vw, 58vw"
            alt="Approved holiday scene. The table stands on two end supports and the long rail is solid." />
          <img className="cut-pass" loading="lazy" src="../cut/holiday-first.jpg" width="2048" height="1360"
            alt="First AI image of the same game. An extra leg and a black opening appear in the center." />
          <div className="cut-divider" aria-hidden="true" hidden={split === 0 || split === 100}>
            <span><svg viewBox="0 0 32 18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m10 2-7 7 7 7M22 2l7 7-7 7" />
            </svg></span>
          </div>
          <input type="range" min="0" max="100" value={split}
            aria-label="Compare the first AI image on the left with the approved image on the right"
            aria-valuetext={split + '% first image, ' + (100 - split) + '% approved image'}
            onChange={event => setSplit(Number(event.target.value))} />
        </div>
        <figcaption>
          <button aria-pressed={split === 100} onClick={() => setSplit(100)}>First pass</button>
          <button aria-pressed={split > 0 && split < 100} onClick={() => setSplit(39)}>Compare</button>
          <button aria-pressed={split === 0} onClick={() => setSplit(0)}>Approved image</button>
        </figcaption>
      </figure>
      <button type="button" className="cut-textlink cut-cue" aria-haspopup="dialog" onClick={playSpot}>
        See it in the TV spot at 0:15 <Arrow direction="ne" />
      </button>
    </div>
  );
}
