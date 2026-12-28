# SauceDemo Checkout Test Plan (SCRUM-101)

- **Application:** https://www.saucedemo.com
- **User story:** `user-stories/SCRUM-101-ecommerce-checkout.md`
- **Seed:** `tests/seed.spec.ts`
- **Credentials:** `standard_user` / `secret_sauce`
- **Assumption for every scenario:** fresh browser context (empty cart, logged out) unless a precondition says otherwise.

## Key application facts (from exploration)

| Page | URL | Key locators |
|---|---|---|
| Login | `/` | `[data-test=username]`, `[data-test=password]`, `[data-test=login-button]` |
| Products | `/inventory.html` | `[data-test=add-to-cart-<slug>]`, `[data-test=shopping-cart-link]`, `[data-test=shopping-cart-badge]` |
| Cart | `/cart.html` | `.cart_item`, `[data-test=remove-<slug>]`, `[data-test=continue-shopping]`, `[data-test=checkout]` |
| Checkout info | `/checkout-step-one.html` | `[data-test=firstName]`, `[data-test=lastName]`, `[data-test=postalCode]`, `[data-test=continue]`, `[data-test=cancel]`, `[data-test=error]`, `[data-test=error-button]` |
| Overview | `/checkout-step-two.html` | `[data-test=payment-info-value]`, `[data-test=shipping-info-value]`, `[data-test=subtotal-label]`, `[data-test=tax-label]`, `[data-test=total-label]`, `[data-test=cancel]`, `[data-test=finish]` |
| Complete | `/checkout-complete.html` | `[data-test=complete-header]`, `[data-test=complete-text]`, `[data-test=back-to-products]` |

Product test data: Backpack $29.99, Bike Light $9.99, Bolt T-Shirt $15.99, Fleece Jacket $49.99, Onesie $7.99, Red T-Shirt $15.99. Tax is 8% of item total, rounded to 2 decimals.

Error messages observed: `Error: First Name is required`, `Error: Last Name is required`, `Error: Postal Code is required`.

---

## 1. Cart Review (AC1)

**Seed:** `tests/seed.spec.ts`

### 1.1 Cart displays added items with full details
**Steps:**
1. Log in as `standard_user`.
2. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light" from the products page.
3. Click the cart icon.

**Expected:**
- URL is `/cart.html`; cart badge shows `2`.
- Two cart rows each show quantity `1`, name, description and price ($29.99, $9.99).
- "Continue Shopping" and "Checkout" buttons are visible.

### 1.2 Continue Shopping returns to products page
**Steps:** Log in, add one item, open the cart, click "Continue Shopping".
**Expected:** URL is `/inventory.html`; cart badge still shows the item count.

### 1.3 Remove item from cart
**Steps:** Log in, add two items, open the cart, click "Remove" on one item.
**Expected:** Only one row remains; badge shows `1`.

### 1.4 Cart cannot be empty when proceeding to checkout (Business Rule 3)
**Steps:** Log in, open the cart with no items, click "Checkout".
**Expected (per business rule):** user is blocked / shown an error and stays in the cart.
**Known actual behavior:** user is taken to `/checkout-step-one.html` (**defect BUG-001**).

## 2. Checkout Information Entry (AC2)

**Seed:** `tests/seed.spec.ts`

### 2.1 Checkout button opens information form
**Steps:** Log in, add an item, open cart, click "Checkout".
**Expected:** URL is `/checkout-step-one.html`; First Name, Last Name, Zip/Postal Code inputs, "Cancel" and "Continue" are visible.

### 2.2 All fields empty shows First Name error
**Steps:** On the info page click "Continue" with all fields empty.
**Expected:** Error `Error: First Name is required`; stays on step one.

### 2.3 Missing Last Name shows Last Name error
**Steps:** Fill First Name only; click "Continue".
**Expected:** Error `Error: Last Name is required`.

### 2.4 Missing Postal Code shows Postal Code error
**Steps:** Fill First and Last Name; click "Continue".
**Expected:** Error `Error: Postal Code is required`.

### 2.5 Error message can be dismissed
**Steps:** Trigger any validation error; click the error close (x) button.
**Expected:** Error banner disappears.

### 2.6 Cancel on information page returns to cart
**Steps:** On info page, click "Cancel".
**Expected:** URL is `/cart.html` and the cart items are retained.

## 3. Order Overview (AC3)

**Seed:** `tests/seed.spec.ts`

### 3.1 Overview shows items, payment, shipping and totals
**Steps:** Add Backpack + Bike Light, go through checkout with `John / Doe / 12345`, click "Continue".
**Expected:**
- URL is `/checkout-step-two.html`.
- Both items listed with quantity, description, price.
- Payment info `SauceCard #31337`; shipping info `Free Pony Express Delivery!`.
- Item total `$39.98`, tax `$3.20`, total `$43.18`.
- "Cancel" and "Finish" visible.

### 3.2 Totals calculation for a single item
**Steps:** Add Backpack only; reach overview.
**Expected:** Item total `$29.99`, tax `$2.40`, total `$32.39`.

### 3.3 Totals calculation for many items
**Steps:** Add all six products; reach overview.
**Expected:** Item total `$129.94`, tax `$10.40`, total `$140.34` (total = subtotal + tax).

### 3.4 Cancel on overview returns user to products with cart intact
**Steps:** Reach overview with 2 items; click "Cancel".
**Expected:** URL is `/inventory.html`; badge still shows `2`.
**Note:** Business Rule 5 says "return to cart"; actual destination is products page (**observation OBS-001**).

## 4. Order Completion (AC4)

**Seed:** `tests/seed.spec.ts`

### 4.1 Finish order shows confirmation
**Steps:** Complete checkout with valid data and click "Finish".
**Expected:** URL is `/checkout-complete.html`; heading `Thank you for your order!`; dispatch text visible; "Back Home" button visible.

### 4.2 Order confirmation clears the cart (Business Rule 4)
**Steps:** Finish an order; observe the cart badge; click "Back Home"; open the cart.
**Expected:** No badge; cart has zero items; "Back Home" lands on `/inventory.html`.

### 4.3 Browser back after order completion
**Steps:** Finish an order, press browser Back.
**Expected:** Observed: returns to `/checkout-step-two.html` (overview with an emptied cart). Recorded as **OBS-002**.

## 5. Error Handling / Validation (AC5)

**Seed:** `tests/seed.spec.ts`

### 5.1 Special characters in fields are rejected
**Steps:** Enter `<script>@#$%` / `!!!***` / `ab-$$`; click "Continue".
**Expected (per AC5):** validation error, user cannot proceed.
**Known actual behavior:** accepted and user proceeds to overview (**defect BUG-002**).

### 5.2 Whitespace-only fields are rejected
**Steps:** Enter three spaces in each field; click "Continue".
**Expected:** "required" error.
**Known actual behavior:** accepted and user proceeds to overview (**defect BUG-003**).

### 5.3 Field values are retained after a validation error
**Steps:** Fill First Name `John`, click "Continue".
**Expected:** First Name still contains `John` alongside the Last Name error.

## 6. Navigation and Access Control

**Seed:** `tests/seed.spec.ts`

### 6.1 Unauthenticated access to checkout pages is blocked (Business Rule 2)
**Steps:** Without logging in, open `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html` directly.
**Expected:** Login page is shown with `Epic sadface: You can only access '<path>' when you are logged in.`

### 6.2 Full end-to-end happy path
**Steps:** Login → add item → cart → checkout → fill info → continue → finish → Back Home.
**Expected:** Every page transition lands on the expected URL; final page is `/inventory.html` with an empty cart.

## 7. UI / Responsiveness

**Seed:** `tests/seed.spec.ts`

### 7.1 Checkout flow works on mobile viewport (375x667)
**Steps:** Set viewport 375x667; run the full checkout flow.
**Expected:** All controls are visible and usable; no horizontal scrolling; order completes.

### 7.2 Checkout information form field labels
**Steps:** Open info page.
**Expected:** Placeholders are `First Name`, `Last Name`, `Zip/Postal Code`; "Continue" is a submit input and "Cancel" a button.
