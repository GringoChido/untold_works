import { stops, type StopSlug } from '../data/categories';

/** Six dots, one per stop: filled where the project reached, larger at its home stop. */
export const ChainMarker = ({ reached, home }: { reached: StopSlug[]; home: StopSlug }) => {
  const names = stops.filter((stop) => reached.includes(stop.slug)).map((stop) => stop.name);
  const homeName = stops.find((stop) => stop.slug === home)?.name;
  return (
    <span className="chain-marker" role="img" aria-label={`Reached: ${names.join(', ')}. Filed under ${homeName}.`}>
      {stops.map((stop) => (
        <i key={stop.slug} className={[reached.includes(stop.slug) ? 'is-on' : '', stop.slug === home ? 'is-home' : ''].filter(Boolean).join(' ') || undefined} />
      ))}
    </span>
  );
};
