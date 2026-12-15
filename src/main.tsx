import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './app/App';
import './styles/index.css';

const root = document.getElementById('root')!;
const path = location.pathname.replace(/\/$/, '') || '/';
if (root.dataset.page === path) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
