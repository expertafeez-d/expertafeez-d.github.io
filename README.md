# Lex Logistics

Compare couriers by price and book a delivery. Built with Next.js and Supabase.

## Run it on your computer
1. Install Node.js (LTS) from nodejs.org.
2. Copy `.env.local.example` to `.env.local` and fill in every value.
3. Run `supabase.sql` once in Supabase's SQL Editor.
4. In this folder run `npm install`, then `npm run dev`.
5. Open http://localhost:3000

## Put it online
Push this folder to GitHub, import it in Vercel, and add the same settings from `.env.local`
under Settings > Environment Variables (mark keys and secrets as Secret).

## Where things are
- `app/page.js`            landing page
- `app/book/page.js`       the booking steps
- `app/api/quotes`         asks every courier for a price and signs the quotes
- `app/api/book`           checks the signed quote and saves the booking
- `app/api/places`         address suggestions (Geoapify)
- `lib/site.js`            your phone numbers, email, social links, About text
- `lib/prices.js`          sample rate cards (server only)
- `lib/couriers/`          one adapter per courier; add API couriers here
- `lib/zones.js`           Nigerian states and zones
- `public/logo.svg`        logo

## Adding a courier that has an API
Copy `lib/couriers/example-api.js`, fill in their endpoints and field names, add their key to
`.env.local` and Vercel, then add the adapter to the list in `lib/couriers/index.js`.
