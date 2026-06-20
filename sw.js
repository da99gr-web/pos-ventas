// Service worker minimo: requerido por iOS/Android para permitir "agregar a inicio"
// como app standalone. No cachea nada agresivamente porque necesitamos datos
// siempre frescos (precios y productos pueden cambiar).

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Pasa todas las peticiones directo a la red, sin cache.
  event.respondWith(fetch(event.request));
});
