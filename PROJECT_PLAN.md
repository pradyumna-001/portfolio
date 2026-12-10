# Plano do Projeto — Portfolio Site (Consultoria IA/Automação)

---

## Visão Geral

| Item | Decisão |
|------|---------|
| **Stack** | React 18 + TypeScript + Vite + Tailwind CSS + React Router (SPA) |
| **Deploy** | Vercel (GitHub integration) |
| **Páginas** | `/` (Home — 3 cases breves) + `/projetos` (9 cases detalhados) |
| **Tema** | Dark-first, grain overlay, cursor glow (desktop), Inter + JetBrains Mono, gradiente blue/cyan |
| **Referência visual** | Landing BrokerAI (`C:\Users\mayco\Downloads\landing\landing`) — adaptada para consultoria |
| **Conteúdo** | 3 cases Home / 9 cases Projetos + Hero, Sobre/Metodologia, Contato |
| **Brand/Voice** | `BRAND.md` + `VOICE.md` derivados dos posts LinkedIn |
| **Prazo** | ~24h de trabalho efetivo |
| **Gestão** | GitHub Issues + Milestones + Labels padrão |

---

## Milestones

| Milestone | Título | Foco | Estimativa |
|-----------|--------|------|------------|
| **M0** | **Foundation & Brand** | Setup repo, Tailwind config (cores/fonts da landing), BRAND.md, VOICE.md, Visual Identity Doc | 3h |
| **M1** | **Core Layout & Design System** | App shell, Navbar, Footer, Design tokens, Reveal animations, Dark mode toggle | 4h |
| **M2** | **Home Page (`/`)** | Hero, 3 Cases (bento grid), Sobre/Metodologia (estilo "Inteligência proativa"), Contato (WhatsApp + email form) | 6h |
| **M3** | **Projetos Page (`/projetos`)** | 9 Cases detalhados (bento + antes/depois + stack colapsível), navegação por âncora, mini-graph canvas | 5h |
| **M4** | **Polish & Deploy** | Acessibilidade, performance, SEO meta, Vercel deploy, smoke test mobile/desktop | 3h |
| **M5** | **Buffer & Handoff** | Correções finas, documentação de manutenção, README do projeto | 3h |

**Total estimado: ~24h**

---

## Labels Padrão

| Label | Cor | Uso |
|-------|-----|-----|
| `feat` | `#1f77b4` | Nova funcionalidade/componente |
| `content` | `#2ca02c` | Copy, dados, assets, BRAND/VOICE |
| `design` | `#9467bd` | UI, componentes visuais, animações, tailwind config |
| `infra` | `#ff7f0e` | Build, deploy, config, tooling |
| `bug` | `#d62728` | Defeito |
| `chore` | `#7f7f7f` | Manutenção, docs, dependencies |
| `a11y` | `#e377c2` | Acessibilidade |
| `perf` | `#8c564b` | Performance |

---

## Issues por Milestone

### **M0 — Foundation & Brand** (3h)

| # | Título | Label | Descrição | Critério de Aceite |
|---|--------|-------|-----------|-------------------|
| M0-1 | **Init repo: Vite + React + TS + Tailwind + Router** | `infra` | `npm create vite@latest portfolio -- --template react-ts` → instala deps → configura `tailwind.config.js` com cores/fonts da landing BrokerAI → ESLint + Prettier + `npx tsc --noEmit` passa | `npm run dev` sobe, `npm run build` gera dist, lint/typecheck limpam |
| M0-2 | **Criar `BRAND.md` a partir dos posts LinkedIn** | `content` | Extrair: posicionamento, público-alvo, diferenciais, taboo phrases, competitor differentiation, tom de voz. Base: 2 posts fornecidos + perfil GitHub | Arquivo no root com seções: Positioning, Audience, Differentiators, Do/Don't, Taboo Phrases |
| M0-3 | **Criar `VOICE.md` (persona NNGroup 4-dim)** | `content` | Converter brand para persona: Funny-Serious, Formal-Casual, Respectful-Irreverent, Enthusiastic-Matter-of-fact + readability targets, sentence length, vocabulary tier, contraction frequency | Arquivo no root pronto para consumo por componentes |
| M0-4 | **Criar `VISUAL_IDENTITY.md` referenciando landing BrokerAI** | `design` | Documentar: paleta (vars CSS → Tailwind), tipografia, spacing, border radius, sombras, animações (reveal, magnetic, cursor glow), componentes-chave (bento, cards, iPhone mockup → case card), adaptações p/ consultoria (remover pricing/FAQ/stats counters) | Arquivo no root + `tailwind.config.js` sincronizado |
| M0-5 | **Estrutura `src/data/` com tipos TypeScript** | `feat` | `src/data/homeCases.ts` (3 cases), `src/data/projects.ts` (9 cases), `src/data/site.ts` (hero, sobre, contato) — tipos estritos, sem `any` | TypeScript compila, dados mockados para dev |

---

### **M1 — Core Layout & Design System** (4h)

| # | Título | Label | Descrição | Critério de Aceite |
|---|--------|-------|-----------|-------------------|
| M1-1 | **App Shell: Layout, Navbar, Footer** | `feat` | `Layout.tsx` (outlet + scroll restoration), `Navbar.tsx` (fixo, backdrop blur, scrolled state, mobile drawer, logo + links + CTA WhatsApp), `Footer.tsx` (brand + links + copyright) | Navegação SPA funcional, mobile drawer abre/fecha, scrolled state aplica blur |
| M1-2 | **Design Tokens no Tailwind** | `design` | `tailwind.config.js`: colors (bg-deep, bg-base, bg-surface, bg-card, blue, cyan, purple, green, gradients), fonts (Inter, JetBrains Mono), spacing, radius, shadows, animations (reveal-up, reveal-left, reveal-right, reveal-scale, orbit-spin, pulse-dot) | Classes utilitárias disponíveis (`bg-bg-deep`, `font-mono`, `animate-reveal-up`, etc.) |
| M1-3 | **Reveal Animations (IntersectionObserver)** | `design` | Hook `useReveal()` + classes `.reveal`, `.reveal-left`, `.reveal-right`, `.reveal-scale`, `.reveal-blur` + `data-delay` support | Elementos animam ao entrar no viewport, respeitam delay, não re-animam |
| M1-4 | **Dark Mode Toggle** | `feat` | `ThemeProvider` + `useTheme()` + toggle no Navbar (ícone sol/lua) + persistência `localStorage` + `media-query` fallback | Toggle funciona, persiste recarregamento, respeita preferência do sistema se não definido |
| M1-5 | **Grain Overlay + Cursor Glow (desktop only)** | `design` | Componentes `GrainOverlay` (fixed, pointer-events-none, opacity 0.025) + `CursorGlow` (radial gradient follows mouse, disabled ≤768px) | Visual idêntico à landing, desliga no mobile |
| M1-6 | **Button Variants (Primary, Ghost, Outline, Magnetic)** | `feat` | Componente `Button.tsx` com variants + sizes + `magnetic` prop (desktop only, transform follows mouse) | Botões usados no Hero/CTAs, magnetic suave no desktop |

---

### **M2 — Home Page (`/`)** (6h)

| # | Título | Label | Descrição | Critério de Aceite |
|---|--------|-------|-----------|-------------------|
| M2-1 | **Hero Section** | `feat` | `Hero.tsx`: headline (reveal-line), subheadline, dual CTA (WhatsApp primary + "Ver projetos" ghost), stats opcionais (3 métricas-chave), particle canvas sutil (versão leve da constellation) | Copy do BRAND.md, CTAs funcionam (WhatsApp abre API, "Ver projetos" navega para `/projetos`) |
| M2-2 | **3 Cases Breves (Bento Grid)** | `feat` | `HomeCases.tsx`: grid 3 colunas (desktop) / 1 coluna (mobile) usando `src/data/homeCases.ts`. Cada card: tag, título, problema (1 linha), solução (1 linha), resultado (métrica), "Ver detalhes" → âncora `#id` em `/projetos` | Cards responsivos, hover eleva + border gradient, click navega para case correspondente |
| M2-3 | **Sobre/Metodologia — "Como penso"** | `feat` | `Methodology.tsx`: seção estilo "Inteligência proativa" (landing). 4 pilares: **Age** (executa ponta a ponta), **Lembra** (memória relacional), **Antecipa** (detecta padrões), **Aprende** (evolui com feedback). Ícones + orbit rings animados (CSS only) | 4 colunas desktop / 1 mobile, orbit rings giram, copy do VOICE.md |
| M2-4 | **Contato (CTA Section)** | `feat` | `Contact.tsx`: form React Hook Form + validação Zod (nome, email, empresa, mensagem) → submit via `mailto:` fallback + WhatsApp deep link pré-preenchido. Toast de sucesso/erro. | Form valida, WhatsApp abre com mensagem formatada, email abre cliente padrão |
| M2-5 | **Compor `HomePage.tsx` + SEO Meta** | `feat` | Montar seções na ordem: Hero → Cases → Metodologia → Contato. `index.html` meta tags (title, description, og:, twitter:, canonical). JSON-LD `WebSite` + `Person` | Lighthouse SEO ≥ 90, meta tags corretas no view-source |

---

### **M3 — Projetos Page (`/projetos`)** (5h)

| # | Título | Label | Descrição | Critério de Aceite |
|---|--------|-------|-----------|-------------------|
| M3-1 | **Estrutura da Página + Navegação** | `feat` | `ProjectsPage.tsx`: header com breadcrumb + título, grid de 9 cases (bento: 2 large + 7 normal), sticky TOC lateral (desktop) com links âncora `#case-id` | Scroll suave para case, TOC destaca case ativo (IntersectionObserver) |
| M3-2 | **Case Card Detalhado (Bento Item)** | `feat` | `ProjectCaseCard.tsx`: imagem/placeholder (16:9), tag categoria, título, cliente, status badge, **Antes/Depois** (comparison grid), métricas (3-4 KPIs), solução (bullets), **Stack colapsível** (accordion com ícones tech), links (demo/GitHub se houver) | Accordion abre/fecha, stack mostra ícones + labels, responsivo |
| M3-3 | **Mini Graph Canvas (Diferencial Técnico)** | `design` | `MiniGraphCanvas.tsx`: canvas animado (nodes + edges + hover highlight) — versão simplificada do `miniGraph` da landing. Representa "memória em grafo" sem jargão. Legenda: Cliente, Apólice, Sinistro, Preferência, Evento, Score | Animação fluida 60fps, hover destaca nó + conexões, tooltip com label, desliga em `prefers-reduced-motion` |
| M3-4 | **Dados dos 9 Cases (`src/data/projects.ts`)** | `content` | Preencher todos os campos: Hub Entidades, Corretora WhatsApp, Consignado WhatsApp, brokerAI (planejado), FinAgent, bancaemdia, wager, investiga_ai, ONG Heliópolis. Categorias: `Automação WhatsApp`, `Gestão e Processos`, `Crédito e Dados`, `Engenharia Avançada` | 9 objetos tipados, copy em linguagem de negócio, métricas reais, stack técnica |
| M3-5 | **SEO + JSON-LD `ItemList`** | `feat` | Meta tags da página + `ItemList` schema com 9 `ListItem` (name, description, url) | Rich results tester valida |

---

### **M4 — Polish & Deploy** (3h)

| # | Título | Label | Descrição | Critério de Aceite |
|---|--------|-------|-----------|-------------------|
| M4-1 | **Acessibilidade (WCAG AA)** | `a11y` | Semântica HTML (landmarks, headings hierarchy), contraste ≥ 4.5:1, focus visible em todos interativos, `alt` em imagens, `aria-label` em ícones, `prefers-reduced-motion` desliga animações, form labels associados | `axe-core` 0 violations, navegação por teclado completa |
| M4-2 | **Performance & Core Web Vitals** | `perf` | Imagens otimizadas (WebP, `loading=lazy`, `width`/`height`), code splitting por rota (`React.lazy` + `Suspense`), fonts `preload` + `font-display: swap`, bundle analyzer (`vite-bundle-analyzer`) | Lighthouse Performance ≥ 90, CLS < 0.1, LCP < 2.5s |
| M4-3 | **Vercel Deploy + Preview** | `infra` | Conectar repo → Vercel, configurar `vercel.json` (SPA rewrite), variáveis de ambiente (se houver), custom domain (opcional), preview deploy em PRs | `main` deploya em produção, PRs geram preview URLs |
| M4-4 | **Smoke Test Cross-Device** | `feat` | Testar: Desktop (Chrome, Firefox, Safari), Mobile (iOS Safari, Chrome Android), Tablet. Verificar: navbar drawer, bento grids, forms, WhatsApp links, animações, dark mode toggle | Checklist assinado, screenshots de regressão visual |
| M4-5 | **README do Projeto** | `chore` | `README.md`: stack, comandos (`dev`, `build`, `lint`, `typecheck`), estrutura pastas, como editar cases (`src/data/`), deploy, decisões de design (link `VISUAL_IDENTITY.md`) | Novo dev consegue rodar e editar conteúdo em < 10 min |

---

### **M5 — Buffer & Handoff** (3h)

| # | Título | Label | Descrição | Critério de Aceite |
|---|--------|-------|-----------|-------------------|
| M5-1 | **Correções Finais (Bug Bash)** | `bug` | Resolver issues encontrados no M4, ajustes finos de copy/spacing/cores solicitados | 0 issues abertos críticos |
| M5-2 | **Documentação de Manutenção** | `chore` | `MAINTENANCE.md`: como adicionar case, atualizar stack, trocar cores, deploy manual, troubleshooting comum | Doc cobre 90% das tarefas recorrentes |
| M5-3 | **Entrega Final + Demo** | `chore` | Gravar Loom curto (2-3 min) navegando Home → Projetos → Contato, mostrar admin de conteúdo (`src/data/`), commit final tag `v1.0.0` | Link produção funcionando, demo gravada |

---

## Dependências entre Issues (Crítico)

```
M0-1 → M0-2, M0-3, M0-4, M0-5  (setup antes de brand/data)
M0-4 → M1-2                    (visual identity → tailwind config)
M0-5 → M2-2, M3-1, M3-4        (data types → componentes que consomem)
M1-1 → M2-1, M2-2, M2-3, M2-4, M3-1  (layout → páginas)
M1-2, M1-3, M1-5, M1-6 → M2-1, M2-2, M2-3, M3-2  (design system → UI)
M2-1 → M4-5                    (hero meta → SEO)
M3-4 → M3-2                    (dados → cards)
M3-2 → M3-3                    (card → mini graph opcional)
M4-1, M4-2 → M4-3              (a11y/perf antes de deploy)
M4-3 → M4-4                    (deploy antes de smoke test)
M4-4 → M5-1                    (testes → bug bash)
```

---

## Riscos & Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Tailwind config não cobre todos os tokens da landing | Média | Alto | M0-4 valida cada token; M1-2 implementa incrementalmente + teste visual |
| Mini-graph canvas performance no mobile | Média | Baixo | `prefers-reduced-motion` + `IntersectionObserver` só anima quando visível + fallback estático |
| Copy dos 9 cases não fica pronto a tempo | Alta | Médio | M0-5 cria estrutura com dados mock; M3-4 preenche em paralelo ao dev dos componentes |
| Vercel SPA rewrite falha | Baixa | Alto | `vercel.json` testado local com `vercel dev` antes de push |
| Dark mode flash ao carregar | Média | Baixo | Script inline no `index.html` lê `localStorage` antes do React hidratar |

---

## Próximos Passos (após sua aprovação)

1. **Você confirma o plano** → eu mudo para modo agente
2. **Crio milestones + issues no GitHub** (repo `portfolio`) via GitHub CLI
3. **Começo execução na ordem M0 → M5**, reportando progresso por milestone