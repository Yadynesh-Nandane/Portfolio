import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Here order matters for styles first token.css then global.css
import './styles/tokens.css';
import './styles/global.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
