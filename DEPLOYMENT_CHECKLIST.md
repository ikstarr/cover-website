# COVER Website — Deployment Checklist

**Project:** cover-website
**Stack:** Next.js 16, TypeScript, Tailwind CSS v4, static export (`output: "export"`)
**Target:** Vercel (static CDN)
**Last updated:** 2026-05-19

---

## Before you touch anything

### Replace all placeholders in lib/siteConfig.ts

Open `lib/siteConfig.ts`. Every field containing `PLACEHOLDER` must be updated before deployment.

| Field | Replace with |
|---|---|
| `url` | Your live domain e.g. `https://coverbyrevbenton.com` |
| `supportEmail` | Real support email e.g. `support@coverbyrevbenton.com` |
| `privacyUrl` | `https://yourdomarin.com/privacy` |
| `termsUrl` | `https://yourdomain.com/terms` |
| `supportUrl` | `https://yourdomain.com/support` |
| `appStoreUrl` | Full App Store URL once live |
| `playStoreUrl` | Full Google Play URL once live |
| `ministry.name` | Real ministry name |
| `ministry.url` | Real ministry website URL |

`foundingWitnessLimit` (currently `500`) and `legal.jurisdiction` (currently `"Texas, United States"`) are already set. Confirm with your legal adviser before launch.

`legal.effectiveDate` is set to `2026-06-01`. Update to the actual launch date.

No other files need to be edited for domain or contact details. All values come from `siteConfig.ts`.

---

## Local setup

### Requirements

- Node.js 18 or later
- npm 10 or later

Find your Node version:
```bash
node --version
npm --version
```

### Install dependencies

```bash
cd cover-website
npm install
```

### Run local dev server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser. The site hot-reloads on file save.

### Test on iPhone (same network)

1. Run `npm run dev`
2. Find your Mac's IP: `ipconfig getifaddr en0`
3. Open `http://YOUR_MAC_IP:3000` in Safari on your iPhone

### Preview the production build locally

```bash
npm run build
npx serve out -p 3001
```

Open `http://localhost:3001`. This is the exact output Vercel will deploy.

### TypeScript check only (no build)

```bash
npm run typecheck
```

---

## Routes to verify before launch

Open each URL in a browser after running `npm run dev` or `npx serve out`:

| Route | Page |
|---|---|
| `/` | Home |
| `/founding-witness` | Founding Witness |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Use |
| `/support` | Support FAQ |

All five routes are statically prerendered. There is no server-side code.

---

## Create the GitHub repository

1. Go to [github.com](https://github.com) and sign in
2. Click **New repository**
3. Name it `cover-website`
4. Set visibility to **Private** (recommended until launch)
5. Do not initialise with a README (the project already has one)
6. Click **Create repository**

GitHub will show you push instructions. Use the SSH or HTTPS remote URL shown.

---

## Push the project to GitHub

Run these commands from inside the `cover-website` directory:

```bash
cd /Users/ikeopene/Projects/COVER/cover-website

git init
git add .
git commit -m "Initial commit — COVER website"
git branch -M main
git remote add origin git@github.com:YOUR_USERNAME/cover-website.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

**What is committed:** all source files, `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `README.md`, this checklist, `.gitignore`.

**What is not committed:** `node_modules/`, `.next/`, `out/` (all excluded by `.gitignore`).

---

## Deploy on Vercel

### First deployment

1. Go to [vercel.com](https://vercel.com) and sign in (or create a free account)
2. Click **Add New Project**
3. Click **Import Git Repository** and authorise GitHub if prompted
4. Select the `cover-website` repository
5. Vercel will detect Next.js automatically
6. Leave all build settings at their defaults:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `out`
   - **Install Command:** `npm install`
7. Click **Deploy**

Vercel will build and publish the site. You will receive a `.vercel.app` preview URL immediately (e.g. `cover-website-abc123.vercel.app`). Share this for internal review before connecting the real domain.

### Subsequent deployments

Every `git push` to the `main` branch on GitHub triggers a new Vercel build automatically. No further action is required.

---

## Connect a custom domain

### Add the domain in Vercel

1. In your Vercel project, go to **Settings** > **Domains**
2. Enter your domain (e.g. `coverbyrevbenton.com`) and click **Add**
3. Vercel will show you the DNS records to set

### DNS configuration (via your domain registrar)

You will need to add one of the following at your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.):

**Option A: Root domain only (e.g. coverbyrevbenton.com)**

Add an `A` record:
```
Type:  A
Name:  @ (or leave blank)
Value: 76.76.21.21
TTL:   Auto or 3600
```

**Option B: www subdomain only (e.g. www.coverbyrevbenton.com)**

Add a `CNAME` record:
```
Type:  CNAME
Name:  www
Value: cname.vercel-dns.com
TTL:   Auto or 3600
```

**Recommended: both root and www**

Add the `A` record for the root and the `CNAME` for `www`. In Vercel, set the root domain as primary and enable redirect from www (or the reverse). Vercel handles this automatically once both records are added.

DNS propagation can take up to 48 hours, but is usually under 1 hour.

### SSL certificate

Vercel provisions a free SSL certificate (Let's Encrypt) automatically once DNS is verified. No action required.

---

## URLs for App Store Connect and Google Play

Once the domain is live, these are the URLs to enter in the store submissions:

| Field | URL |
|---|---|
| App Store — Privacy Policy URL | `https://yourdomain.com/privacy` |
| App Store — Support URL | `https://yourdomain.com/support` |
| App Store — Marketing URL (optional) | `https://yourdomain.com` |
| Google Play — Privacy Policy URL | `https://yourdomain.com/privacy` |
| Google Play — Website | `https://yourdomain.com` |

Update these fields in `lib/siteConfig.ts` (`privacyUrl`, `supportUrl`, `url`) before deployment so the correct URLs render in the app's footer links.

---

## Pre-launch checklist

Work through this list in order:

- [ ] All `PLACEHOLDER` values replaced in `lib/siteConfig.ts`
- [ ] `legal.effectiveDate` updated to actual launch date
- [ ] Privacy policy reviewed by a lawyer (especially GDPR and OpenAI moderation disclosure)
- [ ] Terms of Use reviewed by a lawyer (especially jurisdiction clause)
- [ ] Test all five routes in a browser on desktop
- [ ] Test all five routes on an iPhone in Safari
- [ ] Confirm support email address is monitored
- [ ] Confirm domain DNS is propagated and SSL certificate is active
- [ ] Confirm App Store Connect privacy URL resolves
- [ ] Confirm Google Play privacy URL resolves
- [ ] Remove or activate App Store / Google Play buttons in `app/page.tsx` once stores are live (currently shown as "Coming soon")

---

## When the app goes live on the stores

In `app/page.tsx`, the App Store and Google Play buttons are currently rendered as inert `<span>` elements labelled "Coming soon". When the apps are published:

1. Update `appStoreUrl` and `playStoreUrl` in `lib/siteConfig.ts`
2. Replace the two `<span>` buttons in `app/page.tsx` hero with `<a>` links pointing to those URLs
3. Commit and push — Vercel rebuilds automatically

---

## What not to change

- Do not edit `postcss.config.mjs` or `tsconfig.json` unless you know what you are doing
- Do not change `output: "export"` in `next.config.ts` — the whole site depends on static export
- Do not add API routes (`app/api/`) — they are not compatible with static export
- Do not add `getServerSideProps` or server components that make network calls at render time
- Do not commit `.env.local` or any file containing real credentials

---

## Troubleshooting

**Build fails with TypeScript errors**
Run `npm run typecheck` to see the exact error before rebuilding.

**Vercel shows wrong output directory**
Confirm `Output Directory` is set to `out` in Vercel project settings. Next.js static export writes to `out/`, not `.next/`.

**DNS not resolving after 48 hours**
Check that the `A` record value is exactly `76.76.21.21` with no trailing spaces. Use [dnschecker.org](https://dnschecker.org) to inspect propagation.

**Turbopack lockfile warning in build logs**
A warning about multiple lockfiles may appear because the `cover-website` project is nested inside the `COVER` monorepo folder. The warning does not affect the build. It can be suppressed by moving `cover-website` to its own top-level directory or by removing the parent `package-lock.json`.

---

## Support

For deployment questions, contact the developer or open an issue in the GitHub repository.
For app and content questions: `support@PLACEHOLDER.com` (update before launch).
