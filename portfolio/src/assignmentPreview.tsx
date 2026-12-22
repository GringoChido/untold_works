import { hydrateRoot } from 'react-dom/client';
import { Assignment } from './pages/assignment/Assignment';

hydrateRoot(document.getElementById('root')!, <Assignment />);
