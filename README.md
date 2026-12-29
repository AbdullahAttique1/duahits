# Dua Fits

Men's formal wear store built with Next.js, Tailwind CSS, GSAP and Neon PostgreSQL.

## Run it
```bash
npm install
cp .env.example .env.local   # then paste your Neon connection string
npm run dev
```
Open http://localhost:3000. To test the database, open /api/health.

## Database
Run `db/schema.sql` in the Neon SQL Editor.

## Images
The hero photos in `lib/hero-slides.ts` are temporary links to Moss (moss.co.uk)
photography. Replace them with your own or licensed photos before launch.

## Done so far
Announcement bar, header with mobile menu, animated hero.
Search, wishlist, account and bag buttons are visual only for now.
