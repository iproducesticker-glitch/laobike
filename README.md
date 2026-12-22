# LaoBike

Used-motorbike marketplace for Laos (Lao + English).

- Free posting, listings go live instantly; the admin gets an email for each one.
- Sign in with Google, or with an email and password (via Supabase Auth). Email sign-up asks for name, email, phone and password, and confirms the email with a code.
- Seller's WhatsApp number is hidden until a buyer taps to reveal it; every reveal is counted.
- Word search: `honda`, `pcx`, `160` or `honda pcx 160` all find a Honda PCX 160.
- Filters: province, type, brand, max price, year, engine size, mileage, papers (complete / usage certificate / none).
- Sellers price in LAK, USD or THB; prices are shown as entered, with no exchange rates.
- Admin page (`/admin`): totals, reveals per listing, hide/show, email log, progress to the 1,000-listing free limit.

**Setup guide (Lao): [docs/SETUP-LO.md](docs/SETUP-LO.md)**

## Stack

Next.js 16 (App Router) · Supabase (Postgres, Auth, Storage) · Resend (email) · Vercel (hosting)

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the keys; without them the site shows sample data
npm run dev
```

Then run `supabase/schema.sql` once in the Supabase SQL editor.

## Layout

| Path | What |
|---|---|
| `app/page.tsx` | Home: search, filters, results |
| `app/bike/[id]` | Listing page with WhatsApp reveal |
| `app/motorbikes/[slug]` | Brand, province and type pages for Google (list in `lib/landing.ts`); only those with bikes are linked and indexed |
| `app/en` | English home page at its own address |
| `lib/seo.ts` | Page titles, descriptions, canonical addresses and schema.org data |
| `app/sell` | Post a listing (sign-in required), photo upload, admin email |
| `app/signin` | Sign in, sign up, forgotten password. The email form appears only when `EMAIL_FROM` uses a verified domain |
| `app/admin` | Admin dashboard (emails in `ADMIN_EMAILS`) |
| `app/api/listings/[id]/reveal` | Returns the number and counts the reveal (once per browser per 30 days) |
| `lib/search.ts` | Word search text + tests (`npm test`) |
| `lib/i18n.ts` | All Lao/English text |
| `lib/constants.ts` | Provinces, brands, exchange rates, free-listing limit |
| `supabase/schema.sql` | Tables, row-level security, reveal function, photo bucket |

Phone numbers live in `listing_contacts`, which has no read policy; only the `reveal_phone()` database function hands a number out.
