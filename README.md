# Viral Gajera — Personal Portfolio

Personal Next.js 15 App Router portfolio engineered for **Viral Gajera**, featuring interactive 3D WebGL scenes (`HeroParticles`, `HeroShowcase3D`, `ThreeOrb`), Framer Motion animations, Lenis smooth scroll, and a validated contact API.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router + Turbopack)
- **Language**: TypeScript + React 19
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + custom CSS keyframe tokens
- **Motion & Smooth Scroll**: Framer Motion + Lenis
- **3D / WebGL**: Three.js (full-viewport space starfield, interactive 3D gyroscope hero showcase, orbital CTA sphere)
- **Forms & Validation**: Zod (client + server) + Nodemailer (Gmail SMTP) / Resend fallback + sliding-window IP rate limiting + honeypot protection
- **Notifications & Icons**: Sonner + Lucide React
- **Testing**: Playwright (cross-viewport verification & interactive E2E tests)

---

## Folder Structure

```text
viral-portfolio/
├── public/
│   ├── Viral-Gajera-CV.pdf          # Resume / CV PDF
│   └── images/
│       ├── hero-placeholder.svg     # Hero backdrop graphic
│       └── avatar-placeholder.svg   # Profile avatar graphic
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts     # Validated contact endpoint (Gmail SMTP / Resend)
│   │   ├── legal/page.tsx           # Legal notice page
│   │   ├── privacy/page.tsx         # Privacy policy page
│   │   ├── page.tsx                 # Main portfolio route (/)
│   │   ├── globals.css              # Design tokens, glass surfaces, keyframes
│   │   ├── layout.tsx               # Space Grotesk + DM Sans via next/font
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/                  # Header, MobileDock, Footer
│   │   ├── providers/               # PortfolioProviders (Lenis, cursor ring, toast)
│   │   ├── sections/                # Hero, About, Skills, Experience, Projects, CTA, Contact
│   │   ├── three/                   # Lazy-loaded Three.js HeroParticles, HeroShowcase3D, ThreeOrb
│   │   └── ui/                      # BrandLogo, CommandPalette, SectionHeading, SpotlightCard
│   ├── data/                        # Typed content configs
│   │   ├── education.ts             # Languages config
│   │   ├── experience.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── i18n/dictionaries.ts         # UI labels & copy dictionary
│   ├── styles/tokens.ts             # Accent & color tokens
│   └── types/portfolio.ts           # TypeScript data interfaces
├── tests/portfolio.spec.ts          # Playwright E2E + responsive overflow tests
└── .env.example
```

---

## Getting Started

1. **Install dependencies**:
   ```bash
   cd viral-portfolio
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL` (or optional Resend keys).

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Verify build, types, lint, and tests**:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npx playwright test
   ```

---

## Deployment

Deploy directly to **Vercel**:
1. Push `viral-portfolio` to GitHub and import the repository in Vercel.
2. Add the environment variables from `.env.example` in Vercel project settings.
3. Set `NEXT_PUBLIC_SITE_URL` to your deployed domain and trigger a build.
