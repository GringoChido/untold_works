import { hydrateRoot } from 'react-dom/client';
import { PaperBoy } from './pages/paperboy/PaperBoy';

hydrateRoot(document.getElementById('root')!, <PaperBoy />);
