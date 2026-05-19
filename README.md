# cover-website

Marketing and legal site for the COVER app. Built with Next.js 16, TypeScript, Tailwind CSS v4, and deployed to Vercel as a static export.

## Pages

| Route | Purpose |
|---|---|
| `/` | Home |
| `/founding-witness` | Founding Witness programme |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Use |
| `/support` | Support FAQ and contact |

## Setup

```bash
cd cover-website
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output is in `out/` (static export, ready for Vercel or any static host).

## Configuration

All placeholder values are centralised in `lib/siteConfig.ts`. Before launch, replace every value that contains `PLACEHOLDER`.

## Design

- Font: Cormorant Garamond (headings) + Inter (body)
- Palette: defined as CSS custom properties in `app/globals.css`
- No em dashes in copy
- No fake testimonials
- No social media framing
- No miracle claims
