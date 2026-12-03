


# Viral — Personal Portfolio

Original Next.js App Router portfolio application engineered for **Viral**, inspired by the design tokens, layout hierarchy, animation language, and WebGL visuals analyzed in `reference-inspection/`.

> **Content Notice**: All personal details, employment history, projects, certifications, and metrics not explicitly provided are stored as clearly marked placeholders inside `src/data/`. No reference owner photos, logos, or private copy are reused.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router + Turbopack)
- **Language**: TypeScript + React 19
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + custom CSS keyframe tokens
- **Motion & Smooth Scroll**: Framer Motion + Lenis
- **3D / WebGL**: Three.js (particle field & interactive geometric orb, lazy-loaded with graceful static fallback)
- **Forms & Validation**: Zod (client + server) + Resend + sliding-window IP rate limiting + honeypot protection
- **Notifications & Icons**: Sonner + Lucide React
- **Testing**: Playwright (cross-viewport verification & screenshot suite)

---

## Folder Structure

```text
viral-portfolio/
├── public/
│   ├── cv-viral-placeholder.pdf     # Replace with your real CV PDF
│   └── images/
│       ├── hero-placeholder.svg     # Replace with your hero background image
│       └── avatar-placeholder.svg   # Replace with your portrait photo
├── src/
│   ├── app/
│   │   ├── [locale]/                # Localized routes (/en, /de, /privacy, /legal)
│   │   ├── api/contact/route.ts     # Validated Resend + rate-limited API endpoint
│   │   ├── globals.css              # Design tokens, glass surfaces, 13 keyframes
│   │   ├── layout.tsx               # Space Grotesk + DM Sans via next/font
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/                  # Header, MobileDock, Footer
│   │   ├── providers/               # Lenis, SoundEngine, CustomCursor, SessionIntro
│   │   ├── sections/                # Hero, About, Skills, Experience, Projects, Education, FAQ, CTA, Contact
│   │   ├── three/                   # Lazy-loaded Three.js HeroParticles & ThreeOrb
│   │   └── ui/                      # BrandLogo, SectionHeading
│   ├── data/                        # Centralized typed content configs (edit here!)
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── faq.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── i18n/dictionaries.ts         # English & German UI translation dictionaries
│   ├── lib/sound.ts                 # Original Web Audio API ambient + tick synthesizer
│   ├── styles/tokens.ts             # Extracted color/accent tokens
│   └── types/portfolio.ts           # Strict TypeScript data interfaces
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
   Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL`.

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Update your personal content**:
   - Edit `src/data/profile.ts`, `src/data/skills.ts`, `src/data/experience.ts`, `src/data/projects.ts`, `src/data/education.ts`, and `src/data/faq.ts`.
   - Replace `public/images/hero-placeholder.svg`, `public/images/avatar-placeholder.svg`, and `public/cv-viral-placeholder.pdf` with your actual assets.

5. **Verify build, types, and tests**:
   ```bash
   npm run typecheck
   npm run build
   npx playwright test
   ```

---

## Deployment

Deploy directly to **Vercel** (or any Node.js hosting supporting Next.js 15):
1. Push `viral-portfolio` (or set Root Directory to `viral-portfolio` if deploying from the monorepo).
2. Add the environment variables from `.env.example` in your hosting dashboard.
3. Ensure `reference-inspection/` is excluded from deployment (already excluded in `tsconfig.json` and isolated in a sibling directory).
