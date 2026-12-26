import '@fontsource-variable/assistant';
import '@fontsource-variable/frank-ruhl-libre';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { demoShopApi } from './services/demoShopApi';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App api={demoShopApi} />
    </BrowserRouter>
  </StrictMode>,
);
