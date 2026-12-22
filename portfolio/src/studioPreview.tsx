import { hydrateRoot } from 'react-dom/client';
import { DataStudio } from './pages/studio/DataStudio';

hydrateRoot(document.getElementById('root')!, <DataStudio />);
