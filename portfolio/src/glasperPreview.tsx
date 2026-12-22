import { hydrateRoot } from 'react-dom/client';
import { Glasper } from './pages/glasper/Glasper';

hydrateRoot(document.getElementById('root')!, <Glasper />);
