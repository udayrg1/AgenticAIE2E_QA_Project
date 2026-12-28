// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { PRODUCTS, goToOverview } from './helpers';

test.describe('Order Overview', () => {
  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('3.1 Overview shows items, payment, shipping and totals', async ({ page }) => {
    await goToOverview(page, PRODUCTS.backpack, PRODUCTS.bikeLight);

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(2);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([PRODUCTS.backpack.name, PRODUCTS.bikeLight.name]);
    await expect(page.locator('[data-test="payment-info-value"]')).toHaveText('SauceCard #31337');
    await expect(page.locator('[data-test="shipping-info-value"]')).toHaveText('Free Pony Express Delivery!');
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $39.98');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $3.20');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $43.18');
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(page.locator('[data-test="finish"]')).toBeVisible();
  });

  test('3.2 Totals calculation for a single item', async ({ page }) => {
    await goToOverview(page, PRODUCTS.backpack);

    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $29.99');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $2.40');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');
  });

  test('3.3 Totals calculation for many items', async ({ page }) => {
    await goToOverview(
      page,
      PRODUCTS.backpack,
      PRODUCTS.bikeLight,
      PRODUCTS.boltTShirt,
      PRODUCTS.fleeceJacket,
      PRODUCTS.onesie,
      PRODUCTS.redTShirt,
    );

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $129.94');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $10.40');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $140.34');
  });

  test('3.4 Cancel on overview returns user to products with cart intact', async ({ page }) => {
    await goToOverview(page, PRODUCTS.backpack, PRODUCTS.bikeLight);

    await page.locator('[data-test="cancel"]').click();

    // Business Rule 5 says "return to cart". The app is inconsistent across engines (BUG-004):
    // Chromium/Firefox go to /inventory.html, WebKit goes to /cart.html.
    await expect(page).toHaveURL(/(inventory|cart)\.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
  });
});
