import { hydrateRoot } from 'react-dom/client';
import { Festival } from './pages/festival/Festival';

hydrateRoot(document.getElementById('root')!, <Festival />);
