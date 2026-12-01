const gallery = [
  { src: 'noxguard-packaging.webp', alt: 'Packaging mockup of Noxguard DEF cartons stacked on a pallet', caption: 'Packaging concept', width: 782, height: 750, position: '50% 50%' },
  { src: 'noxguard-product.webp', alt: 'Label mockup on a Noxguard automotive urea container', caption: 'Product label concept', width: 1260, height: 680, position: '10% 50%' },
  { src: 'noxguard-worker.webp', alt: 'Uniform concept: a technician in a hard hat and a white coat bearing the Noxguard mark, working at a computer', caption: 'Uniform concept', width: 1024, height: 1092, position: '50% 50%' },
];

export const NoxguardGallery = () => (
  <div className="cs-trio">
    {gallery.map((image) => (
      <figure key={image.src} className="cs-figure" data-reveal>
        <div className="cs-frame cs-frame--square">
          <img src={`/images/${image.src}`} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" style={{ objectPosition: image.position }} />
        </div>
        <figcaption className="cs-cap"><strong>{image.caption}</strong></figcaption>
      </figure>
    ))}
  </div>
);
