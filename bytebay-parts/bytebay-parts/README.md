# compfiti Computers

Storefront for laptops and desktop computers, backed by Supabase Auth, Postgres, and Storage.

## Run locally

Install the project dependencies, then run `npm start`. The browser client reads the project URL and public anon key from `supabase-config.json`. Never put a Supabase service-role key in that file.

Before using the site, run [`supabase/schema.sql`](../../supabase/schema.sql) in the Supabase SQL Editor. If the schema was already applied, also run [`supabase/superadmin-analytics.sql`](../../supabase/superadmin-analytics.sql) and [`supabase/seller-only-accounts.sql`](../../supabase/seller-only-accounts.sql). The Superadmin analytics SQL also installs the database permission guard for storefront image updates; rerun it on existing projects to enable the hero and logo editor. Enable Email authentication and configure Google under **Authentication → Providers**. Add the deployed site URL to Supabase Auth's allowed redirect URLs.

## Store inventory and seller listings

Manage products and store content through `/admin`. The Superadmin can also upload or set the homepage hero image and store logo in **Storefront Images**. Verified seller accounts can submit a computer listing with a photo, specifications, asking price, phone number, and location. Listings remain private until an admin approves them. Regular accounts are seller-only; buyers contact the store through WhatsApp, and customer accounts cannot place or track online orders.

## Moving data from Firebase

The one-time migration command is `npm run migrate:firebase`. Run it locally after setting `FIREBASE_PROJECT_ID`, `FIREBASE_DATABASE_ID`, `GOOGLE_APPLICATION_CREDENTIALS`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` in your shell. The service-role key and Firebase service-account credentials must stay local and must never be committed or pasted into chat. Firebase passwords are not migrated; users sign up or confirm their Supabase account with the same email to access their migrated seller listings. Order history remains available only to authorized admins.
