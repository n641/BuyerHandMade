# HandMade — Plan 3 of 3: User-App (Buyer)

The third build. The public-facing buyer app (`role = user`), with **public signup**. Reuses the shared foundation (`packages/shared`) and the backend RPCs already built.

**Depends on:** Plan 1 backend (BE-13 green) + Plan 2 Phase 0 (`packages/shared`: tokens, i18n/RTL, Supabase client, auth, UI kit). **Companion:** `HandMade_Design_Tokens.md` + Figma `HandMade-v2`. **RPC rule:** place/advance orders only through the Plan-1 RPCs.

---

## Phase 1 — Auth (flow U7)
**U-1 — Splash** `→` route to Home or Login (animated logo polish can come last).
**U-2 — Signup** `1:166/1:249` (name, email, phone, password) → creates `users` row with `role='user'` → **Verify Email** `1:323/1:394`.
**U-3 — Login** `1:9/1:91`, **Forgot** `1:464/1:620`, **Reset** `1:531/1:679`.
**DoD:** new buyer can sign up, verify, log in, reset password.

---

## Phase 2 — Discovery (flow U1)
**U-4 — Home** `1:1235/1:1005`: banner slider, Hot Deals, New Arrivals, Categories grid, Our Partners, Become-a-Partner CTA, search entry.
**U-5 — Search** results `1:1604/1:1880` + empty `1:1498/1:1798`: query, filters (category, price range, provider), sort.
**U-6 — Category Listing** `1:2045/1:2228`: grid + quick-favourite ♥.
**U-7 — Provider Storefront** `2:817/2:1035`: banner/logo/bio + that provider's products.
**DoD:** browse → filter → favourite works against seeded catalog.

---

## Phase 3 — Product & cart (flows U1, U2)
**U-8 — Product Detail**: image gallery; reviews list + average rating; quantity; custom note; Add to Cart; **Contact provider on WhatsApp** (provider's number).
  - **Variant products:** SwatchSelector requires **one value per provider-defined option type** (e.g. Color *and* Size); the chosen combination resolves to a specific **SKU**, swapping photo + price + stock. Add-to-Cart disabled until every option is chosen and the SKU is in stock.
**U-9 — Cart** `2:1348/2:1627` + empty `2:1528/2:1763`: lines show full variant combination + custom note + qty; subtotal; proceed.
**DoD:** a multi-option product adds to cart as the correct SKU; cart reflects per-SKU price.

---

## Phase 4 — Checkout & ordering (flow U2)
**U-10 — Checkout / Order Summary** `1:1546`-area: review items + total; choose **Bank Transfer or COD**; **delivery block** —
  - `delivery_type`: **Address** (→ `delivery_address`) or **Meetup** (→ place description in `delivery_notes`);
  - `delivery_contact` (phone) **required** for both;
  - place order via `place_order` RPC. Provider emailed.
**U-11 — Order Placed (pending)** confirmation state.
**DoD:** both payment methods + both delivery types produce a `PLACED` order with all delivery fields persisted.

---

## Phase 5 — Tracking & payment (flows U3, U4, U8)
**U-12 — My Orders** `3:1821/3:1985`: list with status badges (status-map driven).
**U-13 — Order Detail** `3:2255/3:2113`: status timeline, items, delivery info, payment-method label.
  - **Transfer (U3):** once provider confirms, **Upload Receipt** appears; show provider's **bank details + WhatsApp number** for coordinating the transfer. **Upload Receipt** `3:2420/3:2572` → `submit_receipt`. If rejected → back to `AWAITING_PAYMENT`, re-upload.
  - **COD (U4):** shows "Pay on delivery" (no upload); coordinate via WhatsApp.
  - **Cancel (U8):** available **only while `PLACED`** (`cancel_order`).
**U-14 — My Payments**: method (Transfer/COD); transfers show receipt thumbnail + verification status; COD shows Pending/Collected.
**DoD:** full transfer path (confirm → bank details → upload → verified → completed) and full COD path (confirm → out-for-delivery → collected → completed) both work from the buyer side.

---

## Phase 6 — Reviews & account (flows U5, U6, U7)
**U-15 — Rate Order** `3:3141/3:3258`: after `COMPLETED` — stars + written review + optional photo (writes `reviews`).
**U-16 — Favourites** `3:2661/3:2945` + empty `3:2842/3:3070`.
**U-17 — Profile** `3:3353/3:3657`, **Edit Profile** `3:3451/3:3775` (name/phone/avatar/language), **Settings** `3:3529/3:3847` (language, change password, logout).
**U-18 — Become a Business Partner** `3:3953/3:4059`: application form (store name, category, description, WhatsApp, sample photos) → `submit_application` (goes to super admin in admins-app).
**DoD:** completed order can be rated; favourites persist; partner application reaches the super-admin queue.

---

## Phase 7 — User-app polish
Mobile-first responsive (**bottom tab bar** ≤480); full RTL pass; empty/loading/error states everywhere; image lazy-loading; splash animation.
**DoD:** buyer journey is smooth in EN + AR across mobile/tablet/desktop.

**Build order:** Phase 1 → 7. This app shares the backend and `packages/shared` with the admins-app — reuse, don't rebuild. After this, run the combined deploy + final RLS re-test (Plan 1 BE-13) before launch.
