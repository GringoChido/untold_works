import { PortfolioFilm } from './PortfolioFilm';

export const ShowroomFilm = () => <PortfolioFilm
  id="bf-storefront-film"
  src="/video/bf-storefront.mp4"
  mobileSrc="/video/bf-storefront-mobile.mp4"
  poster="/images/bf-storefront-poster.jpg"
  width={1280}
  height={464}
  label="Billiard Factory storefront film showing the entrance and exterior sign"
  controlLabel="storefront film"
  caption={null}
  autoPlayWhenVisible={false}
  eagerPoster
/>;
