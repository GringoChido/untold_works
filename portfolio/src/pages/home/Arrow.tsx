export function Arrow({ direction }: { direction: 'u' | 'd' | 'ne' | 'se' }) {
  return (
    <svg className="ua" aria-hidden="true">
      <use href={'#uw-' + direction} />
    </svg>
  );
}
