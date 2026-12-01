import type { CaseFilmProps } from '../components/CaseFilm';

export const clBaileyFactoryFilm: CaseFilmProps = {
  id: 'cl-bailey-factory-event-film',
  src: '/video/cl-bailey-factory-event.mp4',
  mobileSrc: '/video/cl-bailey-factory-event-mobile.mp4',
  poster: '/images/cl-bailey-factory-event-poster.jpg',
  width: 1280,
  height: 720,
  title: 'C.L. Bailey Factory Event / AI campaign film',
  caption: 'A complete 1:05 campaign film I created with AI, prepared for the Factory Event, Oct 16–31, 2026. The outdoor and transit scenes are creative visualizations, not booked placements.',
};

export const factoryFilmScenes = [
  { seconds: 5.25, label: 'The newspaper', thumbnail: '/images/cl-bailey-film-newspaper-480.webp' },
  { seconds: 42, label: 'The street', thumbnail: '/images/cl-bailey-film-street-480.webp' },
  { seconds: 55, label: 'The game room', thumbnail: '/images/cl-bailey-film-game-room-480.webp' },
] as const;

export const velocityLaunchFilm = {
  src: '/video/velocity-ball-launch.mp4',
  mobileSrc: '/video/velocity-ball-launch-mobile.mp4',
  poster: '/images/velocity-ball-launch-poster.webp',
  width: 720,
  height: 1280,
  label: 'Velocity billiard ball-set launch film with oversized balls rolling from a branded shipping container',
  controlLabel: 'Velocity ball-set launch film',
};
