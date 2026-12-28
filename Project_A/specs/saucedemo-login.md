# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** tests/seed.spec.ts
**Date:** 2026-12-28

## Overview
Covers the login form on SauceDemo: one successful login, the locked-out user, and three failure paths (empty username, empty password, invalid credentials). Scenarios are independent and each starts from a fresh login page. Note: this plan was drafted without live browser exploration; selectors and messages should be verified by the Generator.

## Preconditions
- Browser context is fresh (no cookies or storage), user is not logged in.
- Navigate to the base URL; Username, Password and Login controls are visible.
- Credentials come from `tests/data/users.json`; all passwords are `secret_sauce`.

## Scenarios

### Scenario 1.1 — Standard user logs in successfully
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** Login page loaded.
- **Steps:**
  1. Fill Username with `standard_user` — expected: field shows the value.
  2. Fill Password with `secret_sauce` — expected: value is masked.
  3. Click the Login button — expected: navigation to `/inventory.html`.
- **Assertions:**
  - URL matches `/inventory.html`.
  - "Products" page title and the product list are visible.
  - No error message is shown.
- **Edge cases considered:**
  - Direct visit to `/inventory.html` while logged out is redirected to login (separate plan).

### Scenario 1.2 — Locked-out user sees locked error
- **Priority:** P0
- **Tags:** @regression @critical
- **Preconditions:** Login page loaded.
- **Steps:**
  1. Fill Username with `locked_out_user` and Password with `secret_sauce` — expected: values entered.
  2. Click Login — expected: stays on the login page.
- **Assertions:**
  - Error text is visible: "Epic sadface: Sorry, this user has been locked out."
  - URL is still the base URL; the inventory is not shown.
- **Edge cases considered:**
  - Error can be dismissed with its close button.
  - Fields keep their values after the error.

### Scenario 1.3 — Empty username submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page loaded.
- **Steps:**
  1. Leave Username empty, fill Password with `secret_sauce` — expected: only the password has a value.
  2. Click Login — expected: stays on the login page.
- **Assertions:**
  - Error text is visible: "Epic sadface: Username is required".
  - URL is not `/inventory.html`.
- **Edge cases considered:**
  - Whitespace-only username (not covered).

### Scenario 1.4 — Empty password submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page loaded.
- **Steps:**
  1. Fill Username with `standard_user`, leave Password empty — expected: only the username has a value.
  2. Click Login — expected: stays on the login page.
- **Assertions:**
  - Error text is visible: "Epic sadface: Password is required".
  - URL is not `/inventory.html`.
- **Edge cases considered:**
  - Both fields empty shows "Username is required" first.

### Scenario 1.5 — Invalid credentials
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page loaded.
- **Steps:**
  1. Fill Username with `invalid_user` and Password with `wrong_password` — expected: values entered.
  2. Click Login — expected: stays on the login page.
- **Assertions:**
  - Error text is visible: "Epic sadface: Username and password do not match any user in this service".
  - URL is not `/inventory.html`.
- **Edge cases considered:**
  - Valid username with wrong password.
  - Wrong-case username (usernames are case-sensitive).

## Not covered (and why)
- Other users (`problem_user`, `performance_glitch_user`, `error_user`, `visual_user`): outside the requested scope.
- Logout and session persistence: separate feature area.
- Whitespace-only and special-character inputs: low value for this demo app.

## Notes for the Generator
- SauceDemo uses the `data-test` attribute, not `data-test-id`. `getByTestId` would need `testIdAttribute` configured, which requires approval to change `playwright.config.ts`.
- The error banner has no accessible role or name. Per the locator rules, use `getByText` on the exact error string; this is acceptable because the text is static.
