// ============================================================
// SERVICE WORKER (PWA / offline)
// ============================================================

// Troque a versão a cada deploy que mude algum arquivo da lista
const CACHE = 'portfolio-v17';

// Se um arquivo da lista não existir, a instalação inteira falha
const FILES = [
    '/',
    '/css/style.css?v=5',
    '/js/script.js?v=2',
    '/manifest.json',
    '/img/logo-lt.png',
    '/img/favicon-lt.png',
    '/img/icon-lt-512.png',
    '/img/perfil.webp',
    '/img/projetos/clinica-mp.webp',
    '/img/projetos/mega-cartuchos.webp',
    '/img/cv-lucas-lima.pdf'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll(FILES))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;

    // HTML: rede primeiro (cache só quando estiver offline)
    if (e.request.mode === 'navigate') {
        e.respondWith(
            fetch(e.request).catch(() => caches.match('/'))
        );
        return;
    }

    // CSS, JS e imagens: cache primeiro
    e.respondWith(
        caches.match(e.request).then((cached) => cached || fetch(e.request))
    );
});
