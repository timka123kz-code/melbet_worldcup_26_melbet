const CACHE_NAME = 'melbet-pwa-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/icons/app-icon-192.png',
    '/icons/app-icon-512.png',
    '/images/screenshot1.jpg',
    '/images/screenshot2.jpg'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

self.addEventListener('beforeinstallprompt', event => {
    // Предотвращаем автоматический показ баннера установки
    event.preventDefault();
    // Сохраняем событие, чтобы можно было вызвать его позже
    window.deferredPrompt = event;
});

self.addEventListener('appinstalled', () => {
    console.log('PWA installed successfully!');
    // Здесь можно добавить логику для перенаправления после установки
    // Например, открыть реферальную ссылку в новом окне или текущем
    // window.open('ВАША_РЕФЕРАЛЬНАЯ_ССЫЛКА', '_blank');
});
