import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/plus-jakarta-sans/latin-300.css';
import '@fontsource/plus-jakarta-sans/vietnamese-300.css';
import '@fontsource/plus-jakarta-sans/latin-300-italic.css';
import '@fontsource/plus-jakarta-sans/vietnamese-300-italic.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/vietnamese-400.css';
import '@fontsource/plus-jakarta-sans/latin-400-italic.css';
import '@fontsource/plus-jakarta-sans/vietnamese-400-italic.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/vietnamese-500.css';
import '@fontsource/plus-jakarta-sans/latin-500-italic.css';
import '@fontsource/plus-jakarta-sans/vietnamese-500-italic.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/vietnamese-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/vietnamese-700.css';
import './styles.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
