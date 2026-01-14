
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Simple service worker for PWA support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(
      URL.createObjectURL(new Blob([`
        self.addEventListener('fetch', function(event) {
          event.respondWith(fetch(event.request));
        });
      `], { type: 'text/javascript' }))
    ).catch(err => console.log('SW registration failed: ', err));
  });
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
