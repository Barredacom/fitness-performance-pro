
// FITNESS PERFORMANCE PRO V24.42
// PRUEBA DE DIAGNÓSTICO iOS - DESACTIVAR CACHÉ PWA

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key => key.startsWith('fitness-performance-pro-'))
          .map(key => caches.delete(key))
      );

      await self.registration.unregister();

      await self.clients.claim();

      console.log('FITNESS PRO: caché limpiada y Service Worker desactivado.');
    } catch (error) {
      console.error('Error al limpiar caché:', error);
    }
  })());
});
