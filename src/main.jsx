import './index.css';
import App from './App.jsx';
import AppProviders from './app/providers.jsx';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')).render(
  <AppProviders>
    <App />
  </AppProviders>
);
