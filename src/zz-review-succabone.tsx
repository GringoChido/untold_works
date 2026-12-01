import './index.css';
import './analog.css';
import './portfolio.css';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Succabone } from './pages/work/Succabone';

createRoot(document.getElementById('root') as HTMLElement).render(<BrowserRouter><Succabone /></BrowserRouter>);
