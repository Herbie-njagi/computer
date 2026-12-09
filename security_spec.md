# Security Specification — Herbie Computer Spares & Repair

## Data Invariants
1. **Default Deny**: Unmatched Firestore paths (`/{document=**}`) deny all reads and writes.
2. **Admin Identity Integrity**: Admin writes require `request.auth != null`, `request.auth.token.email_verified == true`, and either a matching `/admins/{uid}` document or the bootstrapped owner email (`herbertnjagi24@gmail.com`). No user can self-assign admin status in `/admins/{userId}`.
3. **Public vs. Hidden Products**: Public shoppers can only `get` or `list` `/products/{productId}` where `resource.data.active == true` (enforced inside the rule, never delegated solely to client queries). Inactive/draft products are readable only by verified admins.
4. **Site Content Singleton**: Only `/siteContent/main` can be publicly fetched via `get`; `list` on `/siteContent` is restricted to admins. Deleting `/siteContent/main` is forbidden.
5. **Strict Schema & Server Timestamps**: Every create and update passes `isValidProduct`, `isValidSiteContent`, or `isValidAdminUser` with exact `keys().hasAll(...) && keys().hasOnly(...)` / `affectedKeys().hasOnly(...)`, length/regex bounds matching `firebase-blueprint.json`, immutable `createdAt`/`addedAt`, and server-enforced `request.time`.

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Product Create**: Anonymous request to `POST /products/p-1` with valid product fields -> DENIED (`!isAdmin()`).
2. **Unverified Admin Email Spoof**: Signed-in user with `email: 'herbertnjagi24@gmail.com'` and `email_verified: false` attempting `update /siteContent/main` -> DENIED (`email_verified == true` check fails).
3. **Self-Privilege Escalation**: Non-admin signed-in user attempting `set /admins/{myUid}` with `role: 'admin'` -> DENIED (`!isBootstrappedAdmin()`).
4. **Hidden Product Scraping**: Unauthenticated shopper running `list /products` without `where('active', '==', true)` or `get /products/hidden-1` where `active == false` -> DENIED (`resource.data.active == true` fails).
5. **Shadow Field Injection on Product Create**: Admin sending valid `Product` fields plus ghost field `discountOverride: 99` -> DENIED (`keys().hasOnly(...)` rejects shadow key).
6. **Shadow Field Injection on Update**: Admin updating `price` + adding unexpected `ghostFlag: true` -> DENIED (`affectedKeys().hasOnly(...)` rejects).
7. **Resource Poisoning via Oversized ID**: Admin attempting `set /products/` with 200-char doc ID or invalid `$` character -> DENIED (`isValidId(productId)` fails).
8. **Negative Price / Stock Poisoning**: Admin writing `price: -500` or `stock: -3` -> DENIED (`price >= 0 && stock >= 0`).
9. **Spoofed UpdatedBy UID**: Admin A writing `updatedBy: 'other-admin-uid'` -> DENIED (`incoming().updatedBy == request.auth.uid` fails).
10. **Client-Forged Timestamp**: Admin writing `updatedAt: Timestamp(2020-01-01)` instead of `serverTimestamp()` -> DENIED (`incoming().updatedAt == request.time` fails).
11. **Immutable `createdAt` Tampering**: Admin updating a product while altering `createdAt` -> DENIED (`incoming().createdAt == existing().createdAt` & `affectedKeys().hasOnly(...)` fail).
12. **SiteContent Deletion / Wrong Doc ID**: Admin attempting `delete /siteContent/main` or `set /siteContent/other` -> DENIED (`docId == 'main'` and `allow delete: if false`).
