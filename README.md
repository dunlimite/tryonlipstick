# Tyron Lipstick – Official Website

SEO-optimized landing page for **Tyron Lipstick**, a photo-based virtual lipstick try-on mobile application for Android.

## Project Structure

- `src/config/site.ts` — Central configuration for Google Play URL, support email, SEO defaults, and replaceable app screenshot paths.
- `src/data/lipstickData.ts` — Lipstick shade palette, verified app features, 3-step workflow, benefits, educational guide, and FAQ entries.
- `src/components/` — Reusable UI components (`Navbar`, `HeroSection`, `FeaturesSection`, `HowItWorksSection`, `LipstickShadesSection`, `WhyChooseSection`, `AppScreenshotsSection`, `EducationalGuideSection`, `FaqSection`, `FinalCtaSection`, `Footer`).
- `src/pages/` — Route views (`HomePage`, `PrivacyPolicyPage`, `TermsPage`, `ContactPage`, `NotFoundPage`).
- `public/` — Static SEO assets (`robots.txt`, `sitemap.xml`, `favicon.svg`).

## Local Development

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000`.

## Configuration

1. Open `src/config/site.ts` and update `googlePlayUrl`, `siteUrl`, and `supportEmail` for your live release.
2. Add your real Android screenshots inside `public/screenshots/` and set their paths in `siteConfig.screenshotAssets`.
3. Update canonical/sitemap URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` to match your production domain.

## Production Build & Deployment

```bash
npm run build
```

Deploy the generated `dist/` directory to any static host (Firebase Hosting, Cloudflare Pages, Vercel, Netlify, or Nginx) with SPA fallback routing configured to serve `index.html`.
