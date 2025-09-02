import './assets/main.css';
import './menu.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Set initial theme to dark to match VS Code
document.documentElement.setAttribute('data-theme', 'dark');

// Add VS Code styling to body
document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif';
document.body.style.backgroundColor = '#1e1e1e';
document.body.style.color = '#cccccc';
document.body.style.overflow = 'hidden';
document.body.style.width = '100%';
document.body.style.height = '100%';

// Make sure root div takes up full space
const rootElement = document.getElementById('root') as HTMLElement;
rootElement.style.width = '100%';
rootElement.style.height = '100%';

// Add a drag region for the title bar (primarily for Windows)
// This is handled by the OS title bar now, so we don't need a custom drag region
// But we'll keep this for reference in case we need to add it back

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
