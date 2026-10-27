// ============================================================
// HAMBURGER MENU (menu mobile)
// ============================================================

// Seleciona o botão hamburger e a lista de links pelo seletor CSS
const hamburger = document.querySelector('.hamburger');
const navList   = document.querySelector('.nav-links');

// Verifica se os dois elementos existem no DOM antes de usar
// (evita erro caso o HTML esteja em cache sem o botão hamburger)
if (hamburger && navList) {

    // Abre (true) ou fecha (false) o menu, mantendo tudo sincronizado:
    // a classe 'open' no botão e na lista + os atributos de acessibilidade
    function setMenu(isOpen) {
        hamburger.classList.toggle('open', isOpen);
        navList.classList.toggle('open', isOpen);

        // aria-expanded avisa o leitor de tela se o menu está aberto
        hamburger.setAttribute('aria-expanded', isOpen);
        // o texto do botão acompanha a ação que ele vai fazer
        hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    }

    // Clique no hamburger: inverte o estado atual
    hamburger.addEventListener('click', () => {
        setMenu(!navList.classList.contains('open'));
    });

    // Ao clicar em qualquer link do menu, fecha o menu automaticamente
    navList.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });

    // ESC fecha o menu e devolve o foco para o botão hamburger
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navList.classList.contains('open')) {
            setMenu(false);
            hamburger.focus();
        }
    });
}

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

// Guarda o botão que abriu o modal, para devolver o foco a ele ao fechar
// (quem usa teclado continua de onde parou)
let modalTrigger = null;

function openModal(button) {
    const img = button.querySelector('img');
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // trava a rolagem da página atrás
    modalTrigger = button;
    modalClose.focus(); // o foco vai para o "×"
}

function closeModal() {
    if (!modal.classList.contains('open')) return; // já está fechado
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (modalTrigger) modalTrigger.focus();
}

// Cada imagem de projeto fica dentro de um <button class="project-img-btn">
document.querySelectorAll('.project-img-btn').forEach((button) => {
    button.addEventListener('click', () => openModal(button));
});

modalClose.addEventListener('click', closeModal);

// Clique no fundo escuro (fora da imagem) também fecha
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;

    if (e.key === 'Escape') closeModal();

    // Foco preso: o único item clicável do modal é o botão "×",
    // então Tab e Shift+Tab sempre voltam para ele em vez de
    // irem para os links escondidos atrás do modal
    if (e.key === 'Tab') {
        e.preventDefault();
        modalClose.focus();
    }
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
