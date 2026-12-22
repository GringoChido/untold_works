import { renderToString } from 'react-dom/server';
import { Home } from './pages/Home';

import { Shopify } from './pages/shopify/Shopify';
import { DataStudio } from './pages/studio/DataStudio';
import { MarketingEngine } from './pages/engine/MarketingEngine';
import { SpringShowroom } from './pages/spring/SpringShowroom';
import { Lalah } from './pages/lalah/Lalah';

import { Glasper } from './pages/glasper/Glasper';

import { Festival } from './pages/festival/Festival';

import { PaperBoy } from './pages/paperboy/PaperBoy';

import { Femsa } from './pages/femsa/Femsa';

export const renderFemsa = () => renderToString(<Femsa />);
export const renderPaperBoy = () => renderToString(<PaperBoy />);
export const renderFestival = () => renderToString(<Festival />);
export const renderGlasper = () => renderToString(<Glasper />);
export const renderLalah = () => renderToString(<Lalah />);
export const renderSpring = () => renderToString(<SpringShowroom />);
export const renderEngine = () => renderToString(<MarketingEngine />);
export const renderShopify = () => renderToString(<Shopify />);
export const renderCase = () => renderToString(<DataStudio />);
export const renderHome = () => renderToString(<Home />);

import { Studio } from './pages/cut/Studio';
import { films, Watch } from './pages/cut/Films';
import { Method } from './pages/method/Method';
import { Assignment } from './pages/assignment/Assignment';
import { Directory } from './pages/directory/Directory';
export const renderDirectory = () => renderToString(<Directory />);
export const renderAssignment = () => renderToString(<Assignment />);
export const renderMethod = () => renderToString(<Method />);
export { films };
export const renderCut = () => renderToString(<Studio />);
export const renderWatch = (id: string) => renderToString(<Watch id={id} />);
import { Privacy } from './pages/directory/Privacy';
export const renderPrivacy = () => renderToString(<Privacy />);
import { Hiring } from './pages/hiring/Hiring';
export const renderHiring = (page:'about'|'resume'|'contact') => renderToString(<Hiring page={page} />);

import { SecondSon } from './pages/second-son/SecondSon';
export const renderSecondSon = () => renderToString(<SecondSon />);
