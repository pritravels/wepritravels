# Security Specification — PRI Travels Firestore Rules

## Data Invariants
1. **No PII in Public Collections**: Neither `/reviews/{reviewId}` nor `/customerGallery/{itemId}` stores email addresses, phone numbers, or home street addresses.
2. **Strict Ownership & Admin Override**: Verified authenticated users (`request.auth.token.email_verified == true`) can create reviews or past customer gallery items only with `authorUid == request.auth.uid` and `isPublished == true`. Updates and deletes require either `existing().authorUid == request.auth.uid` or `isAdmin()`.
3. **Immutable Audit Fields & Server Timestamps**: `authorUid` and `createdAt` cannot change after creation. `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
4. **Strict Schema & Bounded Media**: Every document enforces exact `hasAll` / `hasOnly` key lists, type checks, string `.size()` limits, bounded `photos` list (`<= 3`), and valid document ID regex (`^[a-zA-Z0-9_\-]+$`).

## Dirty Dozen Adversarial Payloads
1. **Unauthenticated Create**: Anonymous/unauthenticated user tries to create a review -> `PERMISSION_DENIED`.
2. **Unverified Email Create**: Authenticated user with `email_verified == false` tries to create a review -> `PERMISSION_DENIED`.
3. **Spoofed `authorUid`**: User tries to create a review with `authorUid` set to another user's UID -> `PERMISSION_DENIED`.
4. **Shadow/Ghost Field Injection**: Payload includes extra key `isAdmin: true` or `verified: true` -> `PERMISSION_DENIED`.
5. **Client Timestamp Forgery**: Payload sends `createdAt` or `updatedAt` other than `request.time` -> `PERMISSION_DENIED`.
6. **Immutable `authorUid` Mutate**: Author attempts to change `authorUid` during update -> `PERMISSION_DENIED`.
7. **Unauthorized Edit**: Non-admin user tries to edit another user's review or past customer photo -> `PERMISSION_DENIED`.
8. **Unauthorized Delete**: Non-admin user tries to delete another user's gallery photo -> `PERMISSION_DENIED`.
9. **Rating Out of Bounds / Wrong Type**: Payload sends `rating: 10` or `rating: "5"` -> `PERMISSION_DENIED`.
10. **Oversized Comment / Image Poisoning**: Payload sends a 2KB ID or >1200 char comment or >350KB `imageData` -> `PERMISSION_DENIED`.
11. **Unbounded Photos Array**: Review payload includes 4+ items or non-string items in `photos` -> `PERMISSION_DENIED`.
12. **Admin Privilege Escalation**: Non-bootstrapped user attempts to write to `/admins/{uid}` -> `PERMISSION_DENIED`.
