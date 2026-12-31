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
Run `db/schema.sql` in the Neon SQL Editor, then `db/seed.sql` if you want sample products.
New arrivals lists products where `is_new` is true. Without a database it shows built-in samples.

## Images
The photos in `lib/placeholder-images.ts` and `db/seed.sql` are temporary links to Moss (moss.co.uk)
photography. Replace them with your own or licensed photos before launch.

## Done so far
Announcement bar, header with mobile menu, animated hero, shop by category, new arrivals,
New Look lookbook, delivery banner,
featured product, features,
new season banner, journal,
brand story, collection banner, perfect-fit blazers, photo gallery, reviews (sample text), FAQ (sample answers), footer, product pages.
Search, wishlist, account and bag buttons are visual only for now.

## Before launch
- Replace the Moss photos with your own or licensed ones.
- Replace sample products, prices and reviews.
- Replace the sample FAQ answers (`components/Faq.tsx`) and product text (`components/ProductView.tsx`); add contact details and social links (`components/Footer.tsx`).
- Confirm the "Free delivery across Pakistan" message and the payment methods.
- Search, wishlist, account, bag and newsletter are not connected yet.

## Hero photos
`public/images/hero-*.jpg`. Confirm you have permission to use each one before launch.

## Colour match
Visitors pick a skin tone and see a different set of suits for each one.
Suits, advice and photos are in `lib/color-tone.ts`. The choice is not saved or sent anywhere.
