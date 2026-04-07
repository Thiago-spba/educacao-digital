const CACHE_NAME = 'olloapp-cache-v2';

// 1. Arquivos exatos do seu projeto com caminhos relativos de segurança (./)
const urlsToCache = [
  './',
  './index.html',
  './eletronica.html',
  './circuitos.html',
  './redes.html',
  './quiz.html',
  './historia.html',
  './admin.html',
  './js/visitas.js',
  './manifest.json',
  './icons/android-chrome-192x192.png',
  './icons/android-chrome-512x512.png',
  './icons/favicon.ico'
];

// 2. Instalação: Baixa os arquivos para o cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Service Worker] Fazendo cache dos arquivos');
      return cache.addAll(urlsToCache);
    })
  );
});

// 3. Ativação (NOVO): Faxina o cache antigo (v1) para não travar seu navegador
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] Limpando cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// 4. Interceptação: Responde offline se estiver no cache
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});