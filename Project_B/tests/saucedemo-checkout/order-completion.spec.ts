// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { PRODUCTS, goToOverview, openCart } from './helpers';

test.describe('Order Completion', () => {
  test.beforeEach(async ({ page }) => {
    await goToOverview(page, PRODUCTS.backpack);
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('4.1 Finish order shows confirmation', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="complete-text"]')).toContainText('Your order has been dispatched');
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
  });

  test('4.2 Order confirmation clears the cart', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html/);

    await openCart(page);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  });

  test('4.3 Browser back after order completion returns to the emptied overview', async ({ page }) => {
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete\.html/);

    await page.goBack();

    // Observed behavior (OBS-002): overview page is shown with an emptied cart
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  });
});
