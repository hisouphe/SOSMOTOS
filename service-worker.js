// Define um nome e uma versão para o nosso cache.
const CACHE_NAME = 'sos-moto-cache-v1';

// Lista de todos os arquivos que queremos que fiquem guardados (em cache) para o app funcionar offline.
const URLS_TO_CACHE = [
  '/', // A página principal (index.html)
  'index.html', // O arquivo HTML principal
  
  // Arquivos de Estilo (CSS) 🎨
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
  'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css',
  'https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;900&display=swap',

  // Arquivos de Script (JavaScript) 👨‍💻
  'https://cdn.tailwindcss.com',
  'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js',
  'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js',

  // Ícones do App para a Tela Inicial (PWA) 📲 - Adicionados a partir do seu manifest.json
  '/icons/icon-192x192.png', //
  '/icons/icon-512x512.png'  //
];

// Evento 'install': É acionado quando o service worker é instalado pela primeira vez.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache aberto com sucesso!');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// Evento 'activate': É acionado quando o novo service worker é ativado.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Limpando cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Evento 'fetch': É acionado toda vez que o app faz uma requisição.
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Se encontrarmos a resposta no cache, a retornamos imediatamente.
        if (response) {
          return response;
        }
        // Se não, fazemos a requisição à internet.
        return fetch(event.request);
      })
  );
});