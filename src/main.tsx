import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

try {
  registerSW({immediate: true});
} catch {
  // Gracefully ignore SW registration issues in restricted browser contexts
}

createRoot(document.getElementById('root')!).render(<App />);
