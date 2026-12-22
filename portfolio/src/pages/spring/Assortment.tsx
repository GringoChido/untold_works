import { Arrow } from '../home/Arrow';
import { base, type Inspect } from './FloorPlan';

const pieces = [
  [
    'Rugs',
    'marlowe',
    'Marlowe Vintage Floral',
    'Layers of the Marlowe rug showing the detail of the weave.',
  ],
  ['Lighting', 'loren', 'Loren Large Table Lamp', 'A sculptural white lamp with a tall drum shade.'],
  ['Artwork', 'palms', 'Palm Springs Party', 'A detail of Slim Aarons’ photograph of a party by a pool.'],
  [
    'Wallpaper',
    'winkworth',
    'Winkworth Espresso',
    'A roll of dark floral wallpaper with green and ochre leaves.',
  ],
  ['Books', 'style-book', 'Slim Aarons: Style', 'The photography book Slim Aarons: Style.'],
];

export function Assortment({ inspect }: { inspect: Inspect }) {
  return (
    <>
      <div className="sr-pair sr-selling">
        <p>
          The showroom had to feel like a home. If a customer fell in love with the lamp
          beside the pool table, they had to be able to buy it, too.
        </p>
        <p>
          I negotiated trade agreements to bring lighting, rugs and artwork into the
          product line. Wallpaper and coffee-table books completed the rooms.
        </p>
      </div>
      <div className="sr-assortment">
        {pieces.map(([category, image, title, alt]) => (
          <button
            key={image}
            aria-label={'Enlarge ' + category + ' · ' + title}
            aria-haspopup="dialog"
            onClick={() => inspect({ file: image + '.webp', title: category + ' / ' + title, alt })}
          >
            <img loading="lazy" src={base + image + '.webp'} alt={alt} />
            <span>
              {category}
              <Arrow direction="ne" />
            </span>
          </button>
        ))}
      </div>
      <a
        className="sr-inline"
        href="https://billiardfactory.com/furniture"
        target="_blank"
        rel="noreferrer"
      >
        Explore the collection <Arrow direction="ne" />
      </a>
    </>
  );
}
