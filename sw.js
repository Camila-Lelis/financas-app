// Service worker mínimo — só o suficiente para o app ser instalável.
// Nada é cacheado: o conteúdo vem sempre ao vivo do Apps Script.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
