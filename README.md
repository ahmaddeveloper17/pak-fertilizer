# Pak Fertilizer — Redesign + Admin Panel

Modern rebuild of zamoraag.com/fertilizer with a full product management backend.

## Stack

- Next.js 16.2 (App Router, TypeScript)
- Tailwind CSS v4.3
- shadcn/ui (hand-integrated, Tailwind v4 compatible)
- MongoDB Atlas via Mongoose
- NextAuth.js v5 (Credentials provider)
- ImageKit (direct client-side uploads)
- Framer Motion

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Copy the env template and fill in your values:

   ```
   cp .env.example .env.local
   ```

   You'll need:
   - `MONGODB_URI` — from MongoDB Atlas
   - `AUTH_SECRET` — generate with `npx auth secret`
   - `IMAGEKIT_PRIVATE_KEY`, `NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY`, `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT` — from your ImageKit dashboard
   - `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` — your desired admin login (only used once, by the seed script)

3. Create your admin user:

   ```
   node scripts/seed-admin.mjs
   ```

4. Run the dev server:

   ```
   npm run dev
   ```

5. Log in at `/admin/login` with the credentials you set in step 2.

## Project structure

- `src/app/(public)` — the redesigned public site: Home, About, Products (category tabs + search), Product detail, Contact
- `src/app/admin/(auth)/login` — admin login (no sidebar)
- `src/app/admin/(dashboard)` — protected admin area: dashboard, products list, add/edit forms
- `src/app/api/products` — Product CRUD REST API
- `src/app/api/contact` — stores contact form submissions as Leads
- `src/app/api/upload-auth` — signs direct-to-ImageKit browser uploads
- `src/models` — Mongoose schemas (Product, Admin, Lead)
- `src/components/ui` — shadcn/ui components (Tailwind v4 + React 19 compatible)
- `src/components/admin` — admin dashboard UI (sidebar, product form, product table)
- `src/components/site` — public site UI (header, footer, product card, NPK nutrient ring, WhatsApp button, contact form)
- `src/auth.config.ts` — edge-safe NextAuth config (used by middleware only)
- `src/auth.ts` — full NextAuth config with the Credentials provider (Node runtime, used by API routes/pages)

## Design system

Palette: deep forest green, leaf green, warm wheat cream base, soil terracotta, amber CTA accent.
Type: Fraunces (display), Inter (body), IBM Plex Mono (specs/NPK data).
Signature element: circular NPK "nutrient ring" badge on product cards.

## Notes

- All public and admin pages are fully functional and wired to MongoDB Atlas + ImageKit.
- Public data pages (`/`, `/products`, `/products/[slug]`) and all admin pages are forced dynamic (no build-time DB dependency, always fresh data) since the catalog is admin-managed.
- Verified with a full `npm run build` (TypeScript, ESLint, and Next.js production build all pass clean).
