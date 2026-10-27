// ============================================================
// SERVICE WORKER — guarda os arquivos no aparelho (PWA / offline)
// ============================================================

// Nome do cache. TROQUE o número (v14, v15...) a cada deploy que mude
// algum arquivo da lista abaixo: o navegador apaga o cache antigo
// e baixa tudo de novo.
const CACHE = 'portfolio-v13';

// Arquivos guardados na instalação. Se UM deles não existir, a
// instalação inteira falha — confira os caminhos ao mudar algo.
// CSS e JS com o mesmo "?v=" usado no index.html.
const FILES = [
    '/',
    '/css/style.css?v=2',
    '/js/script.js?v=2',
    '/manifest.json',
    '/img/logo.png',
    '/img/icon-512.png',
    '/img/perfil.webp',
    '/img/projetos/clinica-mp.webp',
    '/img/projetos/mega-cartuchos.webp',
    '/img/cv-lucas-lima.pdf'
];

// Instalação: baixa e guarda a lista de arquivos
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll(FILES))
    );
    self.skipWaiting(); // ativa a versão nova sem esperar fechar as abas
});

// Ativação: apaga caches de versões antigas
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (e) => {
    // Só trata leituras (GET); o resto vai direto para a rede
    if (e.request.method !== 'GET') return;

    // Páginas (HTML): REDE PRIMEIRO. Assim o texto novo aparece logo
    // depois do deploy; o cache só é usado quando está sem internet.
    if (e.request.mode === 'navigate') {
        e.respondWith(
            fetch(e.request).catch(() => caches.match('/'))
        );
        return;
    }

    // Demais arquivos (CSS, JS, imagens): CACHE PRIMEIRO, mais rápido
    e.respondWith(
        caches.match(e.request).then((cached) => cached || fetch(e.request))
    );
});
