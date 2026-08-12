# Lucas Lima | Portfólio

Portfólio pessoal desenvolvido com HTML5, CSS3 e JavaScript puro — sem frameworks, sem dependências de build. Design dark com tema neon azul e suporte a PWA.

**URL de produção:** <https://portfolio.limaatec.com.br>

---

## Estrutura de arquivos

```text
portfoliolucas/
├── index.html                  # Estrutura e conteúdo da página
├── css/
│   └── style.css                # Estilos e responsividade
├── js/
│   └── script.js                 # Interações e animações
├── img/
│   ├── logo.png                  # Favicon / logo da navbar
│   ├── logo-lucas-lima.png       # Logo em alta resolução
│   ├── icon-512.png               # Ícone do app instalável (512×512)
│   ├── og-image.png               # Imagem Open Graph (1200×630)
│   ├── perfil.webp                # Foto usada na seção "Sobre mim"
│   ├── lanchonetepampas.png       # Screenshot do projeto Lanchonete Pampas
│   └── CV LUCAS LIMA.pdf          # Currículo para download (link em Contato)
├── manifest.json                # Configuração do PWA
├── sw.js                         # Service Worker (cache offline)
├── robots.txt                    # Diretivas para crawlers
├── sitemap.xml                   # Sitemap para SEO
└── README.md                     # Este arquivo
```

---

## Seções

| Seção | Descrição |
| --- | --- |
| **Hero** | Abertura com nome, efeito typewriter e botões de ação (GitHub, LinkedIn) |
| **Sobre mim** | 3 parágrafos com personalidade — quem é, o que faz, o que o move |
| **Habilidades** | 5 blocos recolhíveis (`<details>`): Suporte e Infraestrutura de TI, Desenvolvimento de Software, Administrativo & Design, Certificação em Montagem e Manutenção de Computadores, Idiomas |
| **Projetos** | Cards com screenshot, descrição, tags e link "Ver projeto" |
| **Contato** | 5 ícones clicáveis: WhatsApp, Instagram, E-mail, LinkedIn, GitHub — mais botão de download do currículo |

---

## Projetos em destaque

| Projeto | Descrição | Screenshot |
| --- | --- | --- |
| [Site Clínica Médica MP](https://clinicamedicamp.com.br) | Site institucional com especialidades, equipe e agendamento | Gerado ao vivo via [microlink.io](https://microlink.io) |
| [Mega Cartuchos Papelaria](https://megacartuchospapelaria.com.br) | Site estático institucional, otimizado para SEO | Gerado ao vivo via [microlink.io](https://microlink.io) |
| [Cardápio Digital Lanchonete Pampas](https://lanchonetepampas.pages.dev) | Cardápio multipágina com carrinho e pedido via WhatsApp | `img/lanchonetepampas.png` |

Os dois primeiros cards usam a API do **microlink.io** para gerar a miniatura do site em tempo real, sem depender de um screenshot manual salvo no repositório.

---

## Funcionalidades

### Animações

- **Hero:** elementos entram em sequência via CSS `@keyframes` com `animation-delay` crescente
- **Typewriter:** alterna entre três textos usando `setTimeout` recursivo
- **Scroll reveal:** seções entram com `translateY` + `opacity` via `IntersectionObserver` — executa apenas uma vez
- **Stagger interno:** cards de Projetos e blocos de Habilidades aparecem com 150ms de delay entre eles
- **Navbar ativa:** link do menu da seção visível recebe `.active` via cálculo de scroll (`updateActiveLink`)

### UI

- Hover com borda neon em todos os cards
- Navbar fixa com `backdrop-filter: blur` e `scroll-behavior: smooth`
- Logo clicável que retorna ao hero
- Seta animada no hero que navega para `#sobre`
- Hamburger menu no mobile com animação ☰ → ✕ e botão CTA WhatsApp
- **Modal/lightbox:** clique em qualquer screenshot de projeto abre a imagem ampliada (fecha com clique fora, botão ou `Esc`)

### PWA

- `manifest.json` configurado com nome, cores e ícone
- Service Worker (`sw.js`) com cache offline
- Instalável na tela inicial via Chrome/Safari

### SEO / Compartilhamento

- `<meta name="description">` para buscadores
- Open Graph e Twitter Card para prévia no WhatsApp e redes sociais (`img/og-image.png`)
- Dados estruturados Schema.org (`Person`) no `<head>` para exibição de logo nos resultados do Google
- `robots.txt` e `sitemap.xml` na raiz

---

## Tecnologias

- HTML5 semântico (`<main>`, `<header>`, `<section>`, `<article>`, `<address>`, `<footer>`)
- CSS3 com variáveis, Grid, Flexbox e `@keyframes`
- JavaScript ES6+ puro (`IntersectionObserver`, Service Worker)
- [Font Awesome 6.5](https://fontawesome.com) via CDN — ícones de contato e projetos
- Fontes: [Inter](https://fonts.google.com/specimen/Inter) + [Orbitron](https://fonts.google.com/specimen/Orbitron) via Google Fonts

---

## Deploy (Cloudflare)

1. Faça upload de todos os arquivos na raiz do domínio `portfolio.limaatec.com.br`
2. O Cloudflare já serve HTTPS — PWA e Service Worker funcionam na primeira visita
3. Após cada deploy: **Cloudflare → Caching → Purge Everything**

---

## Autor

**Lucas Lima** — Desenvolvedor Web

[LinkedIn](https://www.linkedin.com/in/limaatec) · [GitHub](https://github.com/limaatec) · lucasviniguimalima@gmail.com
