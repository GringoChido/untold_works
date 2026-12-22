import { hydrateRoot } from 'react-dom/client';
import { Hiring } from './pages/hiring/Hiring';

const page = document.querySelector('main')?.dataset.hiring;
if (page === 'resume' || page === 'contact' || page === 'about') {
  hydrateRoot(document.getElementById('root')!, <Hiring page={page} />);
}
