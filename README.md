<h1 align="center">✨ IBrunooDev — Portfólio ✨</h1>

<p align="center">
  <a href="https://ibrunoodev.netlify.app/">🌐 Ver ao vivo</a>
</p>

## 📸 Preview

<p align="center">
<img width="1364" height="601" alt="image" src="https://github.com/user-attachments/assets/503558ac-51d6-45da-9943-701c37d30b04" />

</p>


Portfólio pessoal de **Bruno Henrique**, desenvolvedor Front-End em formação. O site reúne apresentação, trajetória, habilidades, certificados, projetos e canais de contato, em um visual escuro e minimalista com destaque azul.

| | |
|---|---|
| **Site online** | https://ibrunoodev.netlify.app/ |
| **GitHub** | https://github.com/IBrunooDev |
| **LinkedIn** | https://www.linkedin.com/in/brunocarus/ |
| **Instagram** | https://www.instagram.com/bruu.dev/ |
| **E-mail** | ibrunood3v@gmail.com |

---

## Sumário

1. [Visão geral](#visão-geral)
2. [Páginas](#páginas)
3. [Funcionalidades](#funcionalidades)
4. [Estrutura do projeto](#estrutura-do-projeto)
5. [Arquitetura do CSS](#arquitetura-do-css)
6. [JavaScript](#javascript)
7. [Como executar](#como-executar)
8. [Guia de manutenção](#guia-de-manutenção)
9. [Conteúdo do portfólio](#conteúdo-do-portfólio)
10. [Histórico de melhorias](#histórico-de-melhorias)

---

## Visão geral

- **Tipo:** site estático multipágina (7 páginas HTML).
- **Tecnologias:** HTML5, CSS3 e JavaScript puro. Não usa framework, dependências nem etapa de build.
- **Objetivo:** apresentar projetos e formação e facilitar o contato para oportunidades, freelances e colaborações.
- **Fontes:** IBM Plex Sans e IBM Plex Mono (Google Fonts). Os ícones da página Skills vêm do Devicon.
- **Publicação:** Netlify.

## Páginas

| Página | Arquivo | CSS da página | O que mostra |
|---|---|---|---|
| Início | `index.html` | `home.css` | Apresentação, currículo em PDF, projetos em destaque e terminal interativo. |
| Sobre | `sobre.html` | `sobre.css` | Apresentação pessoal, interesses e foco profissional. |
| Carreira | `carreira.html` | `carreira.css` | Linha do tempo com projetos, formação e experiências. |
| Projetos | `projetos.html` | `projetos.css` | Galeria com 10 projetos, tecnologias e links de demonstração e código. |
| Skills | `skills.html` | `skills.css` | Tecnologias que já utilizo e as que estou estudando. |
| Certificados | `certificados.html` | `certificados.css` | 15 certificados com filtro, visualização ampliada e download em PDF. |
| Contato | `contato.html` | `contato.css` | GitHub, LinkedIn, Instagram e e-mail. |

## Funcionalidades

- **Responsivo:** layout adaptado de celular a desktop.
- **Menu compartilhado:** destaca a página atual; no celular vira um menu expansível que fecha ao navegar e com a tecla `Esc`.
- **Tela de carregamento** e **animações de entrada** durante a rolagem. A preferência do sistema por movimento reduzido é respeitada.
- **Barra de progresso** de rolagem e efeito de parallax leve na página inicial.
- **Terminal interativo** na página inicial (comandos abaixo).
- **Player de música** com `src/audio/VIEWS.mp3`. O estado e a posição ficam salvos no `localStorage`; o navegador pode bloquear a reprodução automática.
- **Certificados:** filtros por emissor, modal para ampliar a imagem e botão para baixar o PDF.
- **Currículo em PDF** disponível na página inicial.

### Comandos do terminal

Na página inicial, digite o comando e pressione `Enter`.

| Comando | Ação |
|---|---|
| `help` | Lista os comandos. |
| `whoami` | Breve apresentação. |
| `stack` | Principais tecnologias. |
| `ls` | Lista as páginas do site. |
| `clear` | Limpa a tela do terminal. |
| `inicio`, `sobre`, `carreira`, `projetos`, `skills`, `certificados`, `contato` | Abre a página correspondente. |

---

## Estrutura do projeto

```text
Projeto-Portfolio/
├── index.html
├── sobre.html
├── carreira.html
├── projetos.html
├── skills.html
├── certificados.html
├── contato.html
├── README.md
└── src/
    ├── audio/
    │   └── VIEWS.mp3
    ├── css/
    │   ├── root.css           Variáveis: paleta de cores, fontes, espaçamentos
    │   ├── global.css         Base, menu, botões, rodapé e componentes compartilhados
    │   ├── home.css           index.html
    │   ├── sobre.css
    │   ├── carreira.css
    │   ├── projetos.css
    │   ├── skills.css
    │   ├── certificados.css
    │   └── contato.css
    ├── docs/
    │   ├── (CV) - Bruno Dev Novo.pdf
    │   └── certificates/      PDFs dos 15 certificados
    ├── img/
    │   ├── Avatar-Home/       Avatar do menu e do contato
    │   ├── Pagina-Home/       Imagens dos projetos em destaque
    │   ├── Pagina-Projeto/    Imagens dos 10 projetos
    │   ├── Pagina-Sobre/      Foto da página Sobre
    │   └── certificates/      Prévias dos 15 certificados
    └── js/
        ├── navbar.js
        ├── main.js
        ├── motion.js
        ├── terminal.js
        └── certificates.js
```

---

## Arquitetura do CSS

O CSS é dividido em **três camadas**. Cada página HTML carrega apenas três arquivos, nesta ordem:

```html
<link rel="stylesheet" href="src/css/root.css" />      <!-- 1. variáveis -->
<link rel="stylesheet" href="src/css/global.css" />    <!-- 2. base e componentes compartilhados -->
<link rel="stylesheet" href="src/css/sobre.css" />     <!-- 3. estilos só desta página -->
```

| Arquivo | Responsabilidade |
|---|---|
| `root.css` | Somente variáveis (`:root`): cores, fontes, tamanhos, espaçamentos, bordas, sombras, animações e camadas (`z-index`). |
| `global.css` | Reset, tipografia, layout (`.container`, `.page`), menu, botões, rodapé, tela de carregamento, player, barra de rolagem, o selo `.page-kicker` e o título `main.page h1`. |
| `home.css`, `sobre.css`, `carreira.css`, `projetos.css`, `skills.css`, `certificados.css`, `contato.css` | Estilos exclusivos de cada página, incluindo seus `@media` no final do arquivo. |

**Convenções**

- Cada arquivo tem um comentário de cabeçalho e títulos de seção.
- Os `@media` ficam agrupados no fim de cada arquivo, em uma seção própria.
- Selo (`.page-kicker` + `.kicker-dot`) e título (`main.page h1`) são componentes únicos, usados por todas as páginas internas.
- Estilos de um elemento ficam em um único bloco, sem regras repetidas empilhadas.

### Como trocar as cores

Todas as cores estão em `src/css/root.css`, na seção **1. Paleta**. Cada cor é escrita **uma única vez**, no formato `R, G, B`, com o hex no comentário ao lado:

```css
--color-primary-rgb: 96, 165, 250;   /* #60a5fa */
```

Ao alterar esse valor, o site inteiro acompanha, inclusive transparências e degradês (que usam `rgba(var(--color-primary-rgb), 0.2)`). As cores semânticas (`--color-text`, `--color-bg`, `--color-border`...) ficam na seção 2 e apontam para a paleta.

| Uso | Variável | Cor |
|---|---|---|
| Destaque principal | `--color-primary` | `#60A5FA` |
| Destaque claro / hover | `--color-primary-hover` / `--color-primary-light` | `#93C5FD` / `#BFDBFE` |
| Fundo principal | `--color-bg` | `#0B1120` |
| Cards e superfícies | `--color-bg-card` / `--color-bg-elevated` | `#0F172A` / `#111827` |
| Texto principal | `--color-text` | `#F1F5F9` |
| Texto secundário | `--color-text-muted` | `#94A3B8` |
| Degradê dos títulos | `--grad` | `#38BDF8` → `#818CF8` → `#C084FC` |

Outras variáveis úteis em `root.css`:

- `--header-height`: altura do menu fixo.
- `--page-gap-top`: espaço entre o menu e o início do conteúdo das páginas internas.
- `--container-lg`: largura máxima do conteúdo.

---

## JavaScript

| Arquivo | Função | Páginas |
|---|---|---|
| `navbar.js` | Marca a página ativa, controla o menu mobile e o fechamento com `Esc`. | Todas |
| `main.js` | Tela de carregamento, animações de entrada (reveal) e player de música. | Todas |
| `motion.js` | Barra de progresso, estado do menu ao rolar, parallax leve, contadores e efeito de digitação. | Todas |
| `terminal.js` | Comandos do terminal. | Início |
| `certificates.js` | Lista de certificados, filtros, modal e download. | Certificados e Projetos |

---

## Como executar

O projeto é estático e não precisa instalar nada.

```bash
git clone https://github.com/IBrunooDev/Projeto-Portfolio.git
```

1. Abra a pasta no Visual Studio Code.
2. Inicie `index.html` com a extensão **Live Server** ou abra o arquivo direto no navegador.

Não há `npm`, build ou dependências.

---

## Guia de manutenção

### Adicionar um certificado

1. Coloque a prévia (JPG) em `src/img/certificates/`.
2. Coloque o PDF em `src/docs/certificates/`.
3. Inclua um objeto no array `CERTIFICATES` de `src/js/certificates.js`:

```js
{
  id: "onebitcode-javascript",
  name: "Nome do certificado",
  issuer: "OneBitCode",
  date: "2026",
  image: "src/img/certificates/ARQUIVO.jpg",
  pdf: "src/docs/certificates/ARQUIVO.pdf",
},
```

### Adicionar um projeto

1. Coloque a imagem em `src/img/Pagina-Projeto/`.
2. Em `projetos.html`, copie um bloco `<article class="project-card ...">` existente e altere imagem, título, descrição, tecnologias e links.

### Criar uma nova página

1. Duplique um HTML existente, por exemplo `sobre.html`.
2. Crie `src/css/nome-da-pagina.css` com os estilos exclusivos dela.
3. No `<head>`, carregue `root.css`, `global.css` e o novo CSS, nessa ordem.
4. Adicione o link no menu das demais páginas e inclua o nome no objeto `pages` de `src/js/terminal.js`.

### Alterar estilos

- Cor, fonte ou espaçamento do site todo: `root.css`.
- Menu, botões, rodapé ou algo usado em várias páginas: `global.css`.
- Algo específico de uma página: o CSS dessa página.

---

## Conteúdo do portfólio

### Projetos (10)

| Projeto | Descrição | Tecnologias | Links |
|---|---|---|---|
| **Portfólio pessoal** | Site multipágina com perfil, trajetória, habilidades e projetos. | HTML, CSS, JavaScript | [Demo](https://ibrunoodev.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-Portfolio) |
| **Projeto Financeiro** | Sistema de controle financeiro com foco em organização e automação. | React, JavaScript, Vite, Supabase, PostgreSQL | [Demo](https://valtrixx.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-Controle-financeiro) |
| **RIFA.GG** *(em desenvolvimento)* | Plataforma para organizar rifas em um servidor MTA: rifas, números, compras, participantes e resultados. | Next.js, TypeScript, Supabase, PostgreSQL | [Demo](https://rifa-gg.vercel.app/admin) · [Código](https://github.com/IBrunooDev/Projeto-RIFA.GG) |
| **BOT LGC WIN** | Bot de Discord para rifas, compras, reservas, cupons, pagamentos, logs, auditoria e resultados. | Node.js, TypeScript, Discord.js, Supabase | [Código](https://github.com/IBrunooDev/Projeto-BOT) |
| **Social LinkTree** | Página para centralizar redes sociais e portfólio. | HTML, CSS, JavaScript | [Demo](https://iibrunoodev.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-LinkTree) |
| **Legacy RP MTA** | Landing page para uma comunidade de MTA. | HTML, CSS, JavaScript | [Demo](https://legacymta.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-Legacy) |
| **Limpeza de Casa** | Landing page para uma empresa de limpeza. | HTML, CSS, JavaScript | [Demo](https://limpezaa.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-Limpeza) |
| **F1Dev** | Landing page para um campeonato de Fórmula 1. | HTML, CSS, JavaScript | [Demo](https://f1dev.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-F1) |
| **SkyPage Empresa** | Site corporativo responsivo. | HTML, CSS, JavaScript | [Demo](https://skypagee.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-SkyPage) |
| **Pedido de Namoro** | Experiência web com telas, animações, imagens e player de música. | HTML, CSS, JavaScript | [Demo](https://projeto-lovee.netlify.app/) · [Código](https://github.com/IBrunooDev/Projeto-Pedido) |

### Skills

- **Já utilizo:** HTML5, CSS3 e JavaScript.
- **Estudando:** TypeScript, React, Next.js, Tailwind CSS, Git e GitHub.

### Certificados (15)

- **OneBitCode (14):** HTML 5, CSS 3, CSS Moderno, Git e GitHub, JavaScript I a VI, TypeScript, Fundamentos do React, Next.js e Formação Full Stack JavaScript.
- **Rocketseat (1):** Certificado de Participação.

### Carreira

Linha do tempo com projetos independentes (Controle Financeiro, RIFA.GG, Bot para Discord), atuação como Front-End freelancer, Análise e Desenvolvimento de Sistemas (ADS), estudos autodidatas, formação Full Stack na OneBitCode e experiências anteriores em atendimento (Konecta, operação PagBank) e logística (Mercado Livre).

---

## Histórico de melhorias

**Organização do CSS**

- A pasta `css` passou de 15 para 9 arquivos: `root.css`, `global.css` e um arquivo por página.
- Os arquivos antigos (`navbar.css`, `redesign.css`, `pro.css`, `terminal.css`, `teste-card.css`, `projects.css`, `certificates.css`, `certificado.css`, `ajustes.css`) foram incorporados aos novos.
- Regras repetidas foram unificadas em um único bloco por seletor, e cerca de 120 seletores sem uso (restos de designs antigos) foram removidos.
- Todas as cores soltas (hex e `rgba`) viraram variáveis definidas só em `root.css`.

**Padronização visual**

- O espaço entre o menu e o conteúdo é o mesmo em todas as páginas internas.
- O selo de cada página (ex.: ● SOBRE MIM) e o título principal (h1) usam a mesma fonte e o mesmo estilo em todas as páginas.
- O menu e os botões da página inicial agora seguem o mesmo estilo das demais páginas.

**Correções**

- Removida a linha vertical que aparecia sobre os cards na linha do tempo da página Carreira.

---

Desenvolvido por **Bruno Henrique | IBrunooDev**.  
© 2026 Bruno Henrique. Todos os direitos reservados.
