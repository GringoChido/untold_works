import { hydrateRoot } from 'react-dom/client';
import { Studio } from './pages/cut/Studio';
import { Watch } from './pages/cut/Films';

const id = document.querySelector<HTMLElement>('[data-film]')?.dataset.film;
hydrateRoot(document.getElementById('root')!, id ? <Watch id={id} /> : <Studio />);
