# TopGEO.ai — Marketing Website

Production-ready Next.js 14 marketing site for **TopGEO.ai**, the Generative Engine Optimization platform.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** with custom brand theme + glassmorphism
- **Framer Motion** for scroll reveals, counters, micro-interactions
- **Lucide Icons**
- **Inter** typography (via Google Fonts)

## Getting started

```bash
npm install
npm run dev
# → http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Pages

| Route        | File                       |
|--------------|----------------------------|
| `/`          | `app/page.tsx`             |
| `/features`  | `app/features/page.tsx`    |
| `/solutions` | `app/solutions/page.tsx`   |
| `/pricing`   | `app/pricing/page.tsx`     |
| `/resources` | `app/resources/page.tsx`   |
| `/contact`   | `app/contact/page.tsx`     |

## Brand tokens

Defined in `tailwind.config.ts`:

- `brand.primary` — `#6D5EF9`
- `brand.secondary` — `#00D4FF`
- `brand.accent` — `#8B5CF6`
- `brand.bg` — `#0B1020`
- `brand.card` — `#111827`

Reusable utility classes in `app/globals.css`: `.glass`, `.glass-strong`, `.btn-primary`, `.btn-secondary`, `.text-gradient`, `.grid-bg`, `.card-hover`, `.container-x`, `.section-pad`, `.eyebrow`.

## Component library (`components/`)

- `Navbar`, `Footer`, `Logo`
- `Hero`, `DashboardMockup`, `DashboardPreview`
- `Features`, `HowItWorks`, `Benefits`, `Testimonials`
- `PricingCards` (toggle monthly/annual)
- `FAQ`, `Newsletter`, `CookieBanner`, `BackToTop`, `ThemeToggle`
- `CTABanner`, `TrustedBy`, `PageHeader`, `SectionHeader`
- Primitives: `GlassCard`, `Reveal`, `Counter`, `ContactForm`

## SEO

- Per-page `metadata` exports
- JSON-LD `SoftwareApplication` schema in `app/layout.tsx`
- OpenGraph + Twitter card metadata
- Semantic HTML and accessible landmark structure
