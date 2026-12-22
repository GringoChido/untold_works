import { hydrateRoot } from 'react-dom/client';
import { Shopify } from './pages/shopify/Shopify';

hydrateRoot(document.getElementById('root')!, <Shopify />);
