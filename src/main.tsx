import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root');

if (!root) throw new Error('The portfolio root element is missing.');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build contains pre-rendered content for search engines and
// visitors with JavaScript disabled. Development starts with an empty root.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
