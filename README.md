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
The photos in `lib/placeholder-images.ts` and `db/seed.sql` are temporary links to Kaamil (kaamil.com.pk)
photography. Replace them with your own or licensed photos before launch.

## Done so far
Announcement bar, header with mobile menu, animated hero, shop by category, new arrivals,
New Look lookbook, delivery banner,
featured product, features,
new season banner, journal,
brand story, collection banner, perfect-fit blazers, photo gallery, reviews (sample text), FAQ, footer.
Also: shop with search, product pages, bag, wishlist, checkout, order tracking and admin.

## Before launch
- Replace the Kaamil photos with your own or licensed ones.
- Replace sample products, prices and reviews.
- Fill in the FAQ answers (`components/Faq.tsx`), contact details and social links (`components/Footer.tsx`).
- Confirm the "Free delivery across Pakistan" message and the payment methods.
- Search, wishlist, account, bag and newsletter are not connected yet.

## Hero photos
`public/images/hero-*.jpg`. Confirm you have permission to use each one before launch.

## Colour match
Visitors pick a skin tone and see a different set of suits for each one.
Suits, advice and photos are in `lib/color-tone.ts`. The choice is not saved or sent anywhere.

## Shop, checkout and admin

1. Run `db/schema.sql` in the Neon SQL Editor (safe to run again on an existing database).
2. Set `DATABASE_URL`, `ADMIN_PASSWORD`, `JAZZCASH_NUMBER` and `EASYPAISA_NUMBER` in `.env.local`, and in Vercel's environment variables.
3. Open `/admin` to add products and see orders. Until you add one, the shop shows sample products that cannot be ordered.

JazzCash and Easypaisa are manual transfers: the customer sends the money, enters the transaction ID, and you check it in your wallet before ticking "Paid". There is no payment gateway.
