# Visual Identity — Portfolio Gabriel Pradyumna

> Referência principal: **Landing BrokerAI** (`C:\Users\mayco\Downloads\landing\landing`)
> Adaptações para: **Consultoria IA/Automação** (não SaaS)

---

## 1. Paleta de Cores (CSS Variables → Tailwind)

| Token CSS | Hex/Valor | Tailwind Class | Uso |
|-----------|-----------|----------------|-----|
| `--bg-deep` | `#030712` | `bg-bg-deep` | Background principal (hero, sections dark) |
| `--bg-base` | `#0a0f1e` | `bg-bg-base` | Background secundário (sections alternadas) |
| `--bg-surface` | `#111827` | `bg-bg-surface` | Cards, modais, navbar scrolled |
| `--bg-card` | `rgba(15, 23, 42, 0.55)` | `bg-bg-card` | Cards com glassmorphism |
| `--bg-card-hover` | `rgba(20, 30, 55, 0.7)` | `hover:bg-bg-card-hover` | Hover states |
| `--blue` | `#3b82f6` | `bg-blue` / `text-blue` | Primary actions, links, accents |
| `--blue-light` | `#60a5fa` | `bg-blue-light` / `text-blue-light` | Gradient stops, hover states |
| `--cyan` | `#06b6d4` | `bg-cyan` / `text-cyan` | Secondary accent, gradient stops |
| `--purple` | `#8b5cf6` | `bg-purple` / `text-purple` | Tertiary (tags, notificações) |
| `--green` | `#22c55e` | `bg-green` / `text-green` | Sucesso, métricas positivas, badges |
| `--gradient` | `linear-gradient(135deg, var(--blue), var(--cyan))` | `bg-gradient` | Botões primary, borders hover |
| `--gradient-text` | `linear-gradient(135deg, var(--blue-light), var(--cyan))` | `bg-gradient-text` `bg-clip-text` `text-transparent` | Headlines de destaque |
| `--gradient-glow` | `linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.15))` | `bg-gradient-glow` | Box-shadow glow |
| `--text-primary` | `#f1f5f9` | `text-text-primary` | Texto principal (headings, body) |
| `--text-secondary` | `#94a3b8` | `text-text-secondary` | Texto secundário, descrições |
| `--text-muted` | `#64748b` | `text-text-muted` | Labels, captions, placeholders |
| `--border` | `rgba(148, 163, 184, 0.08)` | `border-border` | Borders padrão (cards, inputs) |
| `--border-hover` | `rgba(148, 163, 184, 0.15)` | `hover:border-border-hover` | Borders hover/focus |

**Tailwind Config** — todos tokens mapeados em `tailwind.config.js` → `theme.extend.colors`, `fontFamily`, `borderRadius`, `animation`, `keyframes`.

---

## 2. Tipografia

| Token | Valor | Tailwind | Uso |
|-------|-------|----------|-----|
| `--font` | `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | `font-sans` | UI geral, body, headings |
| `--font-mono` | `'JetBrains Mono', monospace` | `font-mono` | Código, números, métricas, badges técnicos |

**Google Fonts** (no `index.html`):
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

**Hierarquia** (clamp para responsivo):
- H1: `clamp(2.8rem, 7vw, 5rem)` / weight 800 / line-height 1.08
- H2: `clamp(2rem, 4.5vw, 3.25rem)` / weight 700
- H3: `1.1rem` / weight 700
- Body: `clamp(1rem, 2vw, 1.2rem)` / line-height 1.7
- Small: `12px` / uppercase / letter-spacing 0.06em / `font-mono`

---

## 3. Espaçamento, Radius, Sombras

| Token | Valor | Tailwind |
|-------|-------|----------|
| `--radius-sm` | `8px` | `rounded-sm` |
| `--radius` | `12px` | `rounded` |
| `--radius-lg` | `16px` | `rounded-lg` |
| `--radius-xl` | `24px` | `rounded-xl` |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | `ease-out` (transições) |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `ease-spring` (animações entrada) |
| `--nav-height` | `72px` | `h-16` (navbar fixa) |

**Sombras padrão:**
- Card: `0 0 20px rgba(59, 130, 246, 0.25), 0 0 60px rgba(59, 130, 246, 0.1)`
- Card hover: `0 0 30px rgba(59, 130, 246, 0.4), 0 0 80px rgba(59, 130, 246, 0.15)`
- Dashboard frame: `0 30px 80px rgba(0,0,0,0.45), 0 0 100px rgba(59,130,246,0.04)`

---

## 4. Animações (CSS Keyframes → Tailwind `animate-*`)

| Nome | Keyframes | Tailwind Class | Uso |
|------|-----------|----------------|-----|
| `reveal-up` | `translateY(110%)` → `0` | `animate-reveal-up` | Hero lines, seções |
| `reveal-left` | `translateX(-60px) + blur(4px)` → `0` | `animate-reveal-left` | Cards esquerda |
| `reveal-right` | `translateX(60px) + blur(4px)` → `0` | `animate-reveal-right` | Cards direita |
| `reveal-scale` | `scale(0.85) + blur(6px)` → `1` | `animate-reveal-scale` | Cards bento, stats |
| `reveal-blur` | `blur(12px)` → `0` | `animate-reveal-blur` | Elementos sutis |
| `orbit-spin` | `rotate(360deg)` | `animate-orbit-spin` | Pilares "Como penso" |
| `pulse-dot` | `opacity 1→0.8, box-shadow 0→6px` | `animate-pulse-dot` | Badge dot hero |
| `scroll-pulse` | `opacity 1→0.3, height 48→32px` | `animate-scroll-pulse` | Scroll indicator |
| `typing-bounce` | `translateY(0→-4px)` | `animate-typing-bounce` | WhatsApp typing indicator |
| `wpp-msg-in` | `translateY(12px) scale(0.95)` → `0,1` | `animate-wpp-msg-in` | Mensagens chat |

**Utility classes** (em `globals.css` ou `@layer utilities`):
```css
.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur {
  opacity: 0; transition: opacity 1s var(--ease-out), transform 1s var(--ease-out), filter 1s var(--ease-out);
}
.reveal { transform: translateY(40px); filter: blur(4px); }
.reveal-left { transform: translateX(-60px); filter: blur(4px); }
.reveal-right { transform: translateX(60px); filter: blur(4px); }
.reveal-scale { transform: scale(0.85); filter: blur(6px); }
.reveal-blur { filter: blur(12px); }
.visible { opacity: 1; transform: translateY(0) translateX(0) scale(1); filter: blur(0); }
```

**IntersectionObserver hook** (`useReveal`): `threshold: 0.08`, `rootMargin: '0px 0px -60px 0px'`, suporte a `data-delay` (ms).

---

## 5. Componentes-Chave (Adaptados da Landing BrokerAI)

| Componente BrokerAI | Adaptação Portfolio | Status |
|---------------------|---------------------|--------|
| **Navbar** (fixa, backdrop blur, scrolled state, mobile drawer) | **Mantém** — logo GP, links Home/Projetos, CTA WhatsApp | ✅ Implementado |
| **Hero** (constellation canvas + reveal lines + dual CTA) | **Simplifica** — remove constellation canvas, foco no copy + CTAs | ✅ Implementado |
| **Problem Cards** (3 cols, hover gradient border) | **Mantém** → **HomeCases** (3 cases breves, link para `/projetos`) | ✅ Implementado |
| **Pillars** (4 cols, orbit rings) | **Mantém** → **Methodology** (4 pilares: Age, Lembra, Antecipa, Aprende) | ✅ Implementado |
| **iPhone WhatsApp Mockup** (chat animado) | **Remove** — não é demo de produto | ❌ Removido |
| **Bento Grid** (mixed 2/1 cols, terminal, mini-graph) | **Mantém** → **HomeCases + ProjectCaseCard** (grid responsivo) | ✅ Parcial |
| **Dashboard Preview** (KPIs, charts, tables) | **Mantém** → **ProjectCaseCard** (métricas + antes/depois) | 🔄 Próximo |
| **Notificações Proativas** (feed cards) | **Adapta** → **Methodology** (como penso: Age/Lembra/Antecipa/Aprende) | ✅ Implementado |
| **Value Chain Bars** (competidor vs BrokerAI) | **Remove** — não se aplica consultoria | ❌ Removido |
| **Comparison Antes/Depois** (2 cols + seta) | **Mantém** → **ProjectCaseCard** (seção Antes/Depois) | 🔄 Próximo |
| **Stats Counters** (números animados) | **Remove** — métricas de SaaS | ❌ Removido |
| **Pricing / FAQ** | **Remove** — não vendemos planos | ❌ Removido |
| **CTA Section** (form + WhatsApp) | **Mantém** → **Contact** (form dual WhatsApp/Email) | ✅ Implementado |
| **Footer** (brand + links) | **Mantém** | ✅ Implementado |

---

## 6. Efeitos Visuais Globais

| Efeito | Implementação | Dispositivo |
|--------|---------------|-------------|
| **Grain Overlay** | Fixed `inset-0`, `pointer-events-none`, `opacity-0.025`, SVG fractal noise bg | Todos |
| **Cursor Glow** | Fixed `600px` radial gradient, `pointer-events-none`, lerp `0.08`, `requestAnimationFrame` | **Desktop only** (≥768px), desliga se `prefers-reduced-motion` |
| **Dark Mode Toggle** | `data-theme` no `<html>`, `localStorage` + `media-query` fallback, script inline no `index.html` para evitar flash | Todos |

---

## 6. Breakpoints Responsivos

| Breakpoint | Tailwind | Ajustes Principais |
|------------|----------|-------------------|
| `sm` | `640px` | Grid 2 cols (bento, stats) |
| `md` | `768px` | Navbar drawer mobile, grid 3 cols (bento, pillars), cursor glow ativa |
| `lg` | `1024px` | Grid 3 cols (problem, bento), sidebar TOC em `/projetos` |
| `xl` | `1280px` | Max-width containers `1200px` |

**Mobile-first** — todas grids colapsam para 1 coluna ≤ `md`.

---

## 7. Acessibilidade (WCAG AA)

- Contraste ≥ 4.5:1 (testado dark + light mode)
- Focus visible em todos interativos (`focus-visible` ring `blue-500`)
- `aria-label` em ícones-only, `aria-expanded`/`aria-controls` em accordions
- `prefers-reduced-motion`: desliga `reveal-*`, `orbit-spin`, `pulse-dot`, canvas animations
- Skip link: `<a href="#main-content" class="skip-link">Pular para conteúdo</a>`
- Semântica HTML: landmarks (`header`, `main`, `section`, `footer`, `nav`), headings hierarchy (h1→h2→h3)

---

## 8. Light Mode (Opcional — Toggle)

**Overrides via `[data-theme="light"]`:**
- `bg-deep` → `#ffffff`
- `bg-base` → `#f8fafc`
- `bg-surface` → `#ffffff`
- `bg-card` → `rgba(15, 23, 42, 0.04)`
- `text-primary` → `#0f172a`
- `text-secondary` → `#475569`
- `border` → `rgba(15, 23, 42, 0.08)`
- `border-hover` → `rgba(15, 23, 42, 0.15)`
- Gradient stops mantidos (brand colors)
- Transição `0.3s` nas cores

---

## 9. Tailwind Config Sync Checklist

- [x] `theme.extend.colors` — todos tokens acima
- [x] `theme.extend.fontFamily.sans` / `mono`
- [x] `theme.extend.borderRadius`
- [x] `theme.extend.animation` + `keyframes`
- [x] `content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}']`
- [x] `plugins: []`

---

## 10. Decisões de Design Documentadas

| Decisão | Racional |
|---------|----------|
| Dark-only por default | Público-alvo (donos de negócio) abre no celular à noite; identidade técnica séria |
| Gradient blue→cyan como brand | Diferencia de roxo/verde comuns em IA; transmite "técnico mas acessível" |
| Inter + JetBrains Mono | Padrão indústria dev; legibilidade + código |
| Grain + Cursor Glow | Textura sutil eleva percepção de qualidade; cursor glow só desktop evita bateria mobile |
| Reveal animations via IntersectionObserver | Performático, respeita `prefers-reduced-motion`, não bloqueia main thread |
| Bento grid para cases | Visual density alta, scan rápido, mobile-first natural |
| Mini-graph canvas como diferencial | Mostra "graph memory" sem jargão — visual fala por si |
| Dual CTA WhatsApp/Email | WhatsApp = canal real do cliente; Email = fallback corporativo |

---

## 11. Próximos Passos (M2/M3)

- [ ] **ProjectCaseCard** completo: Antes/Depois (comparison), Accordion stack, Métricas KPI, MiniGraphCanvas
- [ ] **MiniGraphCanvas** simplificado (nodes: Cliente, Apólice, Sinistro, Preferência, Evento, Score)
- [ ] **Dados dos 9 cases** em `src/data/projects.ts`
- [ ] **SEO + JSON-LD ItemList** em `/projetos`
- [ ] **Performance**: lazy load canvas, code splitting rotas, fonts `preload` + `font-display: swap`