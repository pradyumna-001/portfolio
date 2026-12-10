# Gabriel Pradyumna — Portfolio

Portfolio site for AI/Automation consulting services. Built with React 18, TypeScript, Vite, and Tailwind CSS. Deployed on GitHub Pages.

## 🌐 Live Demo

**Production:** https://pradyumna-001.github.io/portfolio/

## ✨ Features

- **Hero Section** — Headline with gradient text, dual CTAs (WhatsApp + Projects), animated particle background
- **3 Case Studies (Bento Grid)** — Hub Entidades, Corretora WhatsApp, Consignado WhatsApp
- **Methodology Section** — 4 pillars (Age, Lembra, Antecipa, Aprende) with animated orbit rings
- **Projects Page** — 9 detailed case studies with:
  - Before/After comparison
  - KPIs with progress bars
  - Technical stack chips with category icons
  - Collapsible tech stack accordion
  - Mini Graph Canvas (animated graph memory visualization)
- **Contact Form** — WhatsApp + Email dual submit, Zod validation, toast notifications
- **Dark/Light Mode** — System preference detection, localStorage persistence
- **Responsive** — Mobile-first, breakpoints at 640px, 768px, 1024px
- **Accessibility (WCAG AA)** — Skip link, focus-visible, ARIA labels, reduced motion support

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 18 + TypeScript |
| **Build** | Vite 5 |
| **Styling** | Tailwind CSS (custom design tokens) |
| **Routing** | React Router v6 (SPA with basename) |
| **Forms** | React Hook Form + Zod |
| **Icons** | Inline SVG |
| **Animations** | CSS + IntersectionObserver |
| **Fonts** | Inter + JetBrains Mono (local WOFF2) |
| **Deploy** | GitHub Pages via GitHub Actions |

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm 10+

### Installation

```bash
# Clone repository
git clone https://github.com/pradyumna-001/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run typecheck

# Linting
npm run lint
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Button.tsx           # Button variants (primary/ghost/outline, magnetic)
│   ├── Contact.tsx          # Contact form (RHF + Zod)
│   ├── CursorGlow.tsx       # Desktop-only cursor glow effect
│   ├── Footer.tsx           # Footer with links
│   ├── GrainOverlay.tsx     # Subtle grain texture overlay
│   ├── HomeCases.tsx        # 3-case bento grid
│   ├── Layout.tsx           # App shell (Navbar, Footer, Outlet)
│   ├── Methodology.tsx      # 4-pillar methodology section
│   ├── MiniGraphCanvas.tsx  # Animated graph memory canvas
│   ├── Navbar.tsx           # Fixed navbar with drawer + theme toggle
│   ├── ProjectCaseCard.tsx  # Detailed case card (accordion stack)
│   └── ProjectCard.tsx      # Legacy card (compat wrapper)
├── context/
│   ├── ThemeContext.tsx     # Dark/light/system theme provider
│   └── theme.ts             # Theme types
├── data/
│   ├── homeCases.ts         # 3 cases for home page
│   ├── projects.ts          # 9 detailed project cases
│   └── site.ts              # Hero, methodology, contact content
├── hooks/
│   ├── useReveal.ts         # IntersectionObserver animation hook
│   └── useTheme.ts          # Theme context hook
├── pages/
│   ├── HomePage.tsx         # Hero + Cases + Methodology + Contact
│   └── ProjectsPage.tsx     # 9-case grid with TOC sidebar
├── App.tsx                  # Routes + Layout wrapper
├── main.tsx                 # Entry point (ThemeProvider + BrowserRouter)
└── index.css                # Tailwind + custom CSS variables
```

## 🎨 Design System

### Colors (Tailwind tokens)
```css
--bg-deep: #030712
--bg-base: #0a0f1e
--bg-surface: #111827
--bg-card: rgba(15, 23, 42, 0.55)
--blue: #3b82f6
--cyan: #06b6d4
--purple: #8b5cf6
--green: #22c55e
--gradient: linear-gradient(135deg, var(--blue), var(--cyan))
```

### Typography
- **Sans:** Inter (300-900)
- **Mono:** JetBrains Mono (400, 500)

### Animations
- `reveal-up`, `reveal-left`, `reveal-right`, `reveal-scale`, `reveal-blur`
- `orbit-spin` (8s linear), `pulse-dot` (2s ease)

## 🚀 Deployment

### GitHub Pages (Automatic)

Push to `main` triggers GitHub Actions workflow:
1. `npm ci` → `npm run build` (typecheck + lint + build)
2. Upload `dist/` as pages artifact
3. Deploy to GitHub Pages via `actions/deploy-pages`

**Live URL:** https://pradyumna-001.github.io/portfolio/

### GitHub Pages Setup
1. Settings → Pages → Source: **GitHub Actions**
2. Custom domain: (leave empty for github.io subdomain)
3. Enforce HTTPS: ✅

### Custom Domain (Optional)
1. Add CNAME record: `www` → `pradyumna-001.github.io`
2. Add 4x A records for apex domain:
   - 185.199.108.153
   - 185.199.109.153
   - 185.199.110.153
   - 185.199.111.153
4. Settings → Pages → Custom domain → Enforce HTTPS

## 📊 Performance (Lighthouse)

| Category | Score |
|----------|-------|
| Performance | 81/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

### Core Web Vitals
| Metric | Value | Score |
|--------|-------|-------|
| FCP | 0.9s | ✅ 1.0 |
| LCP | 0.9s | ✅ 1.0 |
| Speed Index | 1.9s | ✅ 1.0 |
| TBT | 830ms | ⚠️ 0.35 |
| CLS | 0 | ✅ 1.0 |
| TTI | 2.2s | ✅ 0.99 |

## ♿ Accessibility (WCAG AA)

- ✅ Skip link to main content
- ✅ Focus-visible styles (3px cyan outline)
- ✅ Semantic HTML (landmarks, heading hierarchy)
- ✅ ARIA labels, roles, states
- ✅ Focus trap in mobile drawer
- ✅ Reduced motion support
- ✅ Color contrast ≥ 4.5:1
- ✅ Skip link to main content
- ✅ Form labels, aria-describedby, role=alert

## 🧪 Testing

```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Build
npm run build

# Preview production build
npm run preview
```

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (localhost:5174/portfolio/) |
| `npm run build` | Production build (typecheck + vite build) |
| `npm run preview` | Preview production build |
| `npm run typecheck` | TypeScript strict check |
| `npm run lint` | ESLint |

## 📄 License

MIT License — feel free to use as reference or starting point.

## 🤝 Contact

- **GitHub:** [@pradyumna-001](https://github.com/pradyumna-001)
- **LinkedIn:** [Gabriel Pradyumna](https://linkedin.com/in/gabriel-pradyumna-alencar-costa-8887a6201/)
- **Email:** gabriel.prady1@gmail.com
- **WhatsApp:** [Click to chat](https://wa.me/5511999999999)