// ============================================================
// HAMBURGER MENU (menu mobile)
// ============================================================

// Seleciona o botão hamburger e a lista de links pelo seletor CSS
const hamburger = document.querySelector('.hamburger');
const navList   = document.querySelector('.nav-links');

// Verifica se os dois elementos existem no DOM antes de usar
// (evita erro caso o HTML esteja em cache sem o botão hamburger)
if (hamburger && navList) {

    // Escuta o clique no botão hamburger
    hamburger.addEventListener('click', () => {
        // classList.toggle adiciona a classe se não tiver, remove se já tiver
        // e retorna true/false indicando se ficou aberto ou fechado
        const isOpen = hamburger.classList.toggle('open');

        // Sincroniza a classe 'open' na lista de links com o estado do botão
        navList.classList.toggle('open', isOpen);

        // Atualiza o atributo de acessibilidade (leitores de tela)
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Seleciona todos os links dentro do menu e percorre cada um
    navList.querySelectorAll('a').forEach((link) => {

        // Ao clicar em qualquer link, fecha o menu automaticamente
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navList.classList.remove('open');
            hamburger.setAttribute('aria-expanded', false);
        });
    });
}

// Obs.: o hero não tem mais efeito de digitação. A linha de cargo é
// texto fixo no HTML e o cursor "|" pisca só com CSS (@keyframes blink).

// ============================================================
// SCROLL REVEAL — animação de entrada das seções
// ============================================================

// IntersectionObserver observa elementos e dispara uma função
// quando eles entram ou saem da área visível da tela (viewport)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        // isIntersecting = true quando o elemento está visível na tela
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // adiciona a classe que ativa a animação CSS
            observer.unobserve(entry.target);   // para de observar — anima apenas uma vez
        }
    });
}, { threshold: 0.1 }); // threshold: 0.1 = dispara quando 10% do elemento está visível

// Seleciona todos os elementos com classe 'hidden' e manda o observer vigiar cada um
document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

// ============================================================
// SCROLL REVEAL — animação escalonada dos cards internos
// ============================================================

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); // classe que ativa a animação CSS do card
            cardObserver.unobserve(entry.target);  // anima apenas uma vez
        }
    });
}, { threshold: 0.1 });

// Seleciona todos os elementos com atributo data-animate
document.querySelectorAll('[data-animate]').forEach((el) => {

    // Encontra os irmãos (elementos no mesmo nível) que também têm data-animate
    // :scope > [data-animate] = filhos diretos do pai que têm o atributo
    const siblings = [...el.parentElement.querySelectorAll(':scope > [data-animate]')];

    // Descobre a posição deste elemento entre os irmãos (0, 1, 2...)
    const index = siblings.indexOf(el);

    // Aplica um delay crescente: 0s, 0.15s, 0.30s... — cria o efeito cascata
    el.style.transitionDelay = `${index * 0.15}s`;

    cardObserver.observe(el); // começa a observar o elemento
});

// ============================================================
// NAVBAR ATIVA — destaque do link conforme a seção visível
// ============================================================

// Seleciona todas as seções com id e todos os links do menu
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveLink() {
    const navbarHeight = document.querySelector('.navbar').offsetHeight;

    // soma um respiro (10px) além da navbar antes de considerar a seção "atual"
    const scrollPos = window.scrollY + navbarHeight + 10;

    // true quando o usuário rolou até o fim da página (ou muito perto disso)
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;

    // percorre as seções em ordem e guarda a última cujo topo já foi ultrapassado
    let current = null;
    sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) current = section;
    });

    // no fim da página força a última seção (Contato) mesmo sem espaço de rolagem sobrando
    if (atBottom) current = sections[sections.length - 1];

    navLinks.forEach((link) => {
        // seção "hero" não tem link no menu, então current fica sem match
        // e nenhum link fica ativo enquanto o hero estiver na tela
        const isMatch = current && link.getAttribute('href') === `#${current.id}`;
        link.classList.toggle('active', !!isMatch);
    });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('resize', updateActiveLink);
updateActiveLink();

// ============================================================
// MODAL — lightbox para imagens dos projetos
// ============================================================

const modal      = document.getElementById('modal');
const modalImg   = document.getElementById('modalImg');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.project-img').forEach((img) => {
    img.addEventListener('click', () => {
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
});

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ============================================================
// SERVICE WORKER (PWA — instalação como aplicativo)
// ============================================================

// Verifica se o browser suporta Service Worker
if ('serviceWorker' in navigator) {

    // Aguarda a página carregar completamente antes de registrar
    window.addEventListener('load', () => {
        // Registra o arquivo sw.js como service worker
        // Ele vai cachear os arquivos para funcionar offline
        navigator.serviceWorker.register('/sw.js');
    });
}
