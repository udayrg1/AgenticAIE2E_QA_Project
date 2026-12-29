// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { PRODUCTS, addToCart, login, openCart, startCheckout, submitInfo } from './helpers';

test.describe('Navigation and Access Control', () => {
  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  for (const path of ['cart.html', 'checkout-step-one.html', 'checkout-step-two.html', 'checkout-complete.html']) {
    test(`6.1 Unauthenticated access to /${path} is blocked`, async ({ page }) => {
      await page.goto(`/${path}`);

      await expect(page.locator('[data-test="login-button"]')).toBeVisible();
      await expect(page.locator('[data-test="error"]')).toContainText(`You can only access '/${path}' when you are logged in`);
    });
  }

  test('6.2 Full end-to-end happy path', async ({ page }) => {
    await login(page);
    await addToCart(page, PRODUCTS.onesie);
    await openCart(page);
    await startCheckout(page);
    await submitInfo(page);

    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });
});
