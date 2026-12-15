# Lucas Lima | Portfólio

Portfólio pessoal para vagas de **estágio em TI**, desenvolvido com HTML5, CSS3 e JavaScript puros (sem frameworks). Design dark com tema neon azul e suporte a PWA.

**URL de produção:** <https://portfolio.limaatec.com.br>

---

## Estrutura de arquivos

```text
portfoliolucas/
├── index.html                  # Estrutura e conteúdo da página
├── css/
│   └── style.css               # Estilos, responsividade e acessibilidade
├── js/
│   └── script.js               # Menu mobile, animações de entrada, lightbox
├── img/
│   ├── logo-lt.png             # Logo da navbar (símbolo LT Sistemas, 160×160)
│   ├── favicon-lt.png          # Favicon (símbolo sobre fundo azul-marinho, 192×192)
│   ├── icon-lt-512.png         # Ícone do app instalável (512×512)
│   ├── og-image-lt.jpg         # Imagem de prévia em redes sociais (1200×630)
│   ├── perfil.webp             # Foto usada na seção "Sobre mim"
│   ├── cv-lucas-lima.pdf       # Currículo para download
│   └── projetos/               # Screenshots dos projetos (1280×800, .webp)
├── manifest.json               # Configuração do PWA
├── sw.js                       # Service Worker (cache offline)
├── _headers                    # Cabeçalhos de cache do Cloudflare Pages
├── _redirects                  # Redirecionamentos (link antigo do currículo)
├── robots.txt                  # Diretivas para crawlers
├── sitemap.xml                 # Sitemap para SEO
└── README.md                   # Este arquivo
```

---

## Seções (na ordem da página)

| Seção | Descrição |
| --- | --- |
| **Hero** | Nome, linha de cargo, áreas de interesse, selo "Disponível para estágio", botões "Ver projetos" e "Baixar currículo" |
| **Sobre mim** | Texto curto e destaque do trabalho como técnico de TI |
| **Formação** | Dois grupos compactos: Acadêmica (ADS e técnico, com período) e Cursos e certificações |
| **Habilidades** | Tags agrupadas (Front-end; Dados e back-end; Suporte e infraestrutura de TI; Ferramentas; Idiomas), separando "Na prática", "Formação" e "Em estudo" |
| **Projetos** | Cards com screenshot, papel no projeto, "O que eu fiz", tags e link do site |
| **Contato** | WhatsApp, e-mail, LinkedIn, GitHub e download do currículo |
| **Serviços** | Link para o limaatec.com.br, para ver o site funcionando |

---

## Funcionalidades

### Animações

- **Hero:** elementos entram em sequência via `@keyframes` com atrasos curtos
- **Scroll reveal:** seções e cards entram com `opacity` + `translateY` via `IntersectionObserver` (uma vez só)
- **Movimento reduzido:** com `prefers-reduced-motion`, nada anima e tudo aparece direto

### Acessibilidade

- Link "Pular para o conteúdo" e contorno de foco ciano (`:focus-visible`)
- Menu mobile com `aria-expanded`/`aria-controls`, fecha com `Esc`
- Lightbox abre pelo teclado, prende o foco no botão Fechar e fecha com `Esc`
- Ícones em SVG com `aria-hidden` e links com `aria-label`

### PWA

- `manifest.json` com nome, cores e ícone
- Service Worker (`sw.js`): HTML pela rede primeiro (conteúdo sempre novo) e demais arquivos pelo cache

### SEO / Compartilhamento

- Title, description, canonical e `robots`
- Open Graph e Twitter Card (`img/og-image-lt.jpg`)
- Dados estruturados Schema.org (`Person` + `WebSite`)
- `robots.txt` e `sitemap.xml` na raiz

---

## Tecnologias

- HTML5 semântico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`)
- CSS3 com variáveis, Grid, Flexbox e `@keyframes`
- JavaScript ES6+ puro (`IntersectionObserver`, Service Worker)
- Ícones SVG inline com desenhos do [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0)
- Fontes: [Inter](https://fonts.google.com/specimen/Inter) + [Orbitron](https://fonts.google.com/specimen/Orbitron) via Google Fonts

---

## Manutenção

- **Mudou `style.css` ou `script.js`?** Troque o `?v=` no `index.html` e no `sw.js`, e o nome do cache (`CACHE`) no `sw.js`.
- **Trocou uma imagem?** Salve com outro nome (as imagens ficam 1 ano em cache).
- **Atualizou o currículo?** Basta substituir `img/cv-lucas-lima.pdf` (cache de 1 hora).
- **Projeto novo?** Copie um `<article class="project-card">` da seção Projetos e troque textos, links e imagem (screenshot 1280×800 em `.webp`, menos de 120 KB, na pasta `img/projetos/`).
- **Repositório público?** Adicione no card um link "Ver código" com `class="project-link project-link--outline"` e o ícone `#i-code`.

## Deploy (Cloudflare Pages)

O Cloudflare Pages está ligado ao repositório: cada `git push` na branch principal publica o site sozinho.

---

## Autor

**Lucas Lima** — Estudante de TI e desenvolvedor front-end

[LinkedIn](https://www.linkedin.com/in/limaatec) · [GitHub](https://github.com/limaatec) · lucasviniguimalima@gmail.com
