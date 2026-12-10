# Security Specification — compfiti Laptops & Computers

## Supabase Data Invariants

1. **Row Level Security**: `supabase/schema.sql` enables RLS for every application table. Browser requests use only the public anon key; authorization is enforced by Postgres policies.
2. **Verified administrators**: `public.is_admin()` checks the confirmed Supabase Auth email against the owner email or the `admins` allowlist. Admin allowlist writes are not granted to browser clients.
3. **Superadmin analytics**: `herbertnjagi4@gmail.com` is the only Superadmin. `public.get_superadmin_analytics()` returns aggregate order, inventory, seller-listing, and customer metrics only after checking `public.is_superadmin()`; execution is unavailable to anon users and ordinary admins.
4. **Product visibility**: Public users can read active computer products. Only verified admins can read inactive products or create, update, and remove products.
5. **Store content**: Public users can read the `main` site content record. Only verified admins can change it. A database trigger restricts changes to the hero image and brand logo to the Superadmin; ordinary admins may continue editing other site content.
6. **Seller-only accounts and orders**: Regular verified accounts can submit and view only their own seller listings. Customer accounts cannot read or create order records; only admins can read existing orders and update status, tracking number, and update time. The public storefront directs purchase inquiries to WhatsApp.
7. **Seller listings**: Verified users can submit pending listings owned by their Auth UID and email. The public can read approved listings; owners can read their own records; only admins can update moderation status.
8. **Image storage**: The `computer-images` bucket is public-read so published images are visible. Verified users can upload only under their own Auth UID folder. Admin-only product mutations remain enforced by the products table policies. The Superadmin alone may publish homepage hero and store logo image URLs.
9. **Legacy account migration**: Firebase passwords are not copied. The migration script preserves order/listing ownership by email where possible. Users must create or confirm their Supabase account with the same email to access their migrated seller listings; order history remains admin-only.
