# ALTEC Website

New conversion-optimized MSP website for ALTEC Solutions.

## Stack
- [Astro](https://astro.build) (static site)
- Cloudflare Pages
- Geist design system (Vercel) with custom branding
- OpenSpec for specification-driven development

## Priorities
1. **Conversion rate** — clear positioning, outcomes over features, strong specific CTAs, real proof near CTAs
2. **Halo PSA integration** — client portal links, support forms, onboarding flows (API where practical)
3. **Content system** — Ghost headless CMS or Astro content collections for marketing content
4. **Maximum Lighthouse scores** — Performance, Accessibility, Best Practices, and SEO across all pages

## Setup
```bash
npm install
npm run dev
```

## Deploy
Connect repo to Cloudflare Pages:
- Build command: `npm run build`
- Output directory: `dist`

## SEO
Plan 301 redirects for existing altecusa.com URLs. Reuse as much existing content as possible.
