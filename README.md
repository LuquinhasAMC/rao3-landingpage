# RAO3 — landing page

**[English](#english) · [Português](#português)**

The official landing page for **RAO3 / Read AO3**, an unofficial, open-source reader for Archive of Our Own (AO3) fanfics on Android.

Application repository: [LuquinhasAMC/rao3-capacitor](https://github.com/LuquinhasAMC/rao3-capacitor)

---

## English

### What this project is

A single-page site that presents the Android app: its features, how the project came to be and its privacy policy. It is not affiliated with the OTW or Archive of Our Own.

### Screens

| Route | Screen |
| --- | --- |
| `/` | Home (hero, download links, footer) |
| `/recursos` | Features |
| `/sobre` | About, technologies used and credits |
| `/privacidade` | Privacy policy |
| anything else | Custom 404 page |

Screens switch vertically with a wheel or touch gesture, mirroring the app's tab transition, and on mobile a sidebar opens from the top bar.

### Tech stack

- **React 19** + **TypeScript**
- **Vite 8** for the dev server and build
- **Tailwind CSS 4** with **shadcn/ui** components
- **React Router** for the routes (with `vercel.json` rewrites so deep links work)
- **i18next** / `react-i18next` for Portuguese and English
- **Phosphor Icons**, **Lucide** and **simple-icons** for the artwork

### Running locally

```bash
npm install
npm run dev      # dev server on http://localhost:5173
npm run build    # production build in dist/
npm run lint     # eslint
```

### Deployment

The site is a client-side SPA. `vercel.json` rewrites every path to `index.html`, so opening `/sobre` or `/privacidade` directly (or reloading there) works on Vercel. Unknown paths are rendered by the app's own 404 page.

### Data

No cookies, analytics, accounts or backend. The only network request the page makes on its own is the public GitHub API call used to show the repository's star count. All text lives in `src/i18n/pt.json` and `src/i18n/en.json`.

---

## Português

### O que é este projeto

Um site de página única que apresenta o app Android: seus recursos, como o projeto surgiu e sua política de privacidade. Não possui vínculos com a OTW ou com o Archive of Our Own.

### Telas

| Rota | Tela |
| --- | --- |
| `/` | Início (hero, links de download, rodapé) |
| `/recursos` | Recursos |
| `/sobre` | Sobre, tecnologias usadas e créditos |
| `/privacidade` | Política de privacidade |
| qualquer outra | Página 404 própria |

As telas trocam na vertical com a roda do mouse ou por toque, imitando a transição de abas do app, e no mobile uma barra lateral abre a partir da topBar.

### Tecnologias

- **React 19** + **TypeScript**
- **Vite 8** para servidor de desenvolvimento e build
- **Tailwind CSS 4** com componentes **shadcn/ui**
- **React Router** para as rotas (com rewrites no `vercel.json` para links diretos funcionarem)
- **i18next** / `react-i18next` para português e inglês
- **Phosphor Icons**, **Lucide** e **simple-icons** nos ícones e logos

### Rodando localmente

```bash
npm install
npm run dev      # servidor em http://localhost:5173
npm run build    # build de produção em dist/
npm run lint     # eslint
```

### Publicação

O site é uma SPA no cliente. O `vercel.json` redireciona todos os caminhos para `index.html`, então abrir `/sobre` ou `/privacidade` direto (ou recarregar nelas) funciona na Vercel. Caminhos inexistentes caem na página 404 do próprio app.

### Dados

Sem cookies, analytics, contas ou backend. A única requisição própria da página é a chamada pública à API do GitHub para mostrar as estrelas do repositório. Todo o texto fica em `src/i18n/pt.json` e `src/i18n/en.json`.
