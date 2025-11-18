import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// register service worker for PWA
if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(reg => {
        console.log('✓ Service Worker registrado');
        // verificar atualizações a cada 1 hora
        setInterval(() => reg.update(), 3600000);
      })
      .catch(err => {
        console.warn('⚠ Falha ao registrar Service Worker:', err);
      });
  });
}
