// ============================================================
// HAMBURGER MENU (menu mobile)
// ============================================================

const hamburger = document.querySelector('.hamburger');
const navList   = document.querySelector('.nav-links');

if (hamburger && navList) {
    function setMenu(isOpen) {
        hamburger.classList.toggle('open', isOpen);
        navList.classList.toggle('open', isOpen);

        hamburger.setAttribute('aria-expanded', isOpen);
        hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    }

    hamburger.addEventListener('click', () => {
        setMenu(!navList.classList.contains('open'));
    });

    navList.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });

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

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

// ============================================================
// SCROLL REVEAL — animação escalonada dos cards internos
// ============================================================

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('[data-animate]').forEach((el) => {
    const siblings = [...el.parentElement.querySelectorAll(':scope > [data-animate]')];

    const index = siblings.indexOf(el);

    el.style.transitionDelay = `${index * 0.15}s`;

    cardObserver.observe(el);
});

// ============================================================
// NAVBAR ATIVA — destaque do link conforme a seção visível
// ============================================================

const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveLink() {
    const navbarHeight = document.querySelector('.navbar').offsetHeight;

    const scrollPos = window.scrollY + navbarHeight + 10;

    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;

    let current = null;
    sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) current = section;
    });

    if (atBottom) current = sections[sections.length - 1];

    navLinks.forEach((link) => {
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

let modalTrigger = null;

function openModal(button) {
    const img = button.querySelector('img');
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalTrigger = button;
    modalClose.focus();
}

function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (modalTrigger) modalTrigger.focus();
}

document.querySelectorAll('.project-img-btn').forEach((button) => {
    button.addEventListener('click', () => openModal(button));
});

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;

    if (e.key === 'Escape') closeModal();

    if (e.key === 'Tab') {
        e.preventDefault();
        modalClose.focus();
    }
});

// ============================================================
// SERVICE WORKER (PWA — instalação como aplicativo)
// ============================================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js');
    });
}
