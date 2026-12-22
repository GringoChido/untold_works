import { hydrateRoot } from 'react-dom/client';
import { MarketingEngine } from './pages/engine/MarketingEngine';

hydrateRoot(document.getElementById('root')!, <MarketingEngine />);
