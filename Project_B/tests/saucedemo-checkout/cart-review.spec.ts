// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { PRODUCTS, login, addToCart, openCart } from './helpers';

test.describe('Cart Review', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('1.1 Cart displays added items with full details', async ({ page }) => {
    // 2. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    await addToCart(page, PRODUCTS.backpack, PRODUCTS.bikeLight);

    // 3. Click the cart icon
    await openCart(page);

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
    const rows = page.locator('[data-test="inventory-item"]');
    await expect(rows).toHaveCount(2);
    await expect(page.locator('[data-test="item-quantity"]')).toHaveText(['1', '1']);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([PRODUCTS.backpack.name, PRODUCTS.bikeLight.name]);
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveCount(2);
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(['$29.99', '$9.99']);
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  });

  test('1.2 Continue Shopping returns to products page', async ({ page }) => {
    await addToCart(page, PRODUCTS.backpack);
    await openCart(page);

    await page.locator('[data-test="continue-shopping"]').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  test('1.3 Remove item from cart', async ({ page }) => {
    await addToCart(page, PRODUCTS.backpack, PRODUCTS.bikeLight);
    await openCart(page);

    await page.locator(`[data-test="remove-${PRODUCTS.bikeLight.slug}"]`).click();

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(PRODUCTS.backpack.name);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });

  test.fixme('1.4 Cart cannot be empty when proceeding to checkout', async ({ page }) => {
    await openCart(page);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);

    await page.locator('[data-test="checkout"]').click();

    // BUG-001: the app lets users proceed to /checkout-step-one.html with an empty cart
    // Business Rule 3: checkout must be blocked for an empty cart
    await expect(page).not.toHaveURL(/checkout-step-one\.html/);
  });
});
