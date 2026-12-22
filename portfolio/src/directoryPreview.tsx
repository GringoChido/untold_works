import { hydrateRoot } from 'react-dom/client';
import { Directory } from './pages/directory/Directory';

hydrateRoot(document.getElementById('root')!, <Directory />);
