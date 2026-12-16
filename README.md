# Portfólio — Deivison Oliveira Costa

Site pessoal de **Desenvolvedor Full Stack Sênior**: backends em TypeScript (Node.js, NestJS) e Java (Spring), interfaces em React e Angular.

🔗 https://deivison-costa.github.io

Feito com [Astro](https://astro.build) (site estático). O visual se inspira no estilo do [openbot.run](https://openbot.run): paleta grafite com lilás, Inter, feixe de luz em WebGL, ícones que se animam no hover e bonequinhos com olhos que seguem o cursor. Ilustrações, personagens e marca são próprios.

## Rodando

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # tipos
npm run build    # gera dist/
```

## Publicando

```bash
npm run deploy   # build + publica dist/ na branch gh-pages (GitHub Pages)
```

Precisa do [gh CLI](https://cli.github.com) logado na conta `Deivison-Costa` (`gh auth status`).

## Onde mexer

- `src/data/profile.ts`: todo o conteúdo (contato, stack, experiências, projetos, FAQ)
- `src/components/`: uma seção por arquivo
- `src/lib/icons.ts` + `src/styles/icons.css`: ícones animados
- `src/components/Blob.astro` + `src/scripts/blobs.ts`: bonequinhos
- `public/cv-deivison-oliveira-costa.pdf`: currículo para download

## Créditos

- Geometria dos ícones de interface: [Lucide](https://lucide.dev) (ISC)
- Logos de tecnologias: [Simple Icons](https://simpleicons.org) (CC0)
- Fonte: [Inter](https://rsms.me/inter/) (SIL OFL) via Fontsource
