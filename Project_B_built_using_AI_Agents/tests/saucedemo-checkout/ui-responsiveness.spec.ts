// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { PRODUCTS, addToCart, goToCheckoutInfo, login, openCart, startCheckout, submitInfo } from './helpers';

test.describe('UI and Responsiveness', () => {
  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('7.1 Checkout flow works on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await login(page);
    await addToCart(page, PRODUCTS.onesie);
    await openCart(page);
    await startCheckout(page);
    await submitInfo(page);

    await expect(page.locator('[data-test="finish"]')).toBeVisible();
    // No horizontal scrolling on the overview page
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });

  test('7.2 Checkout information form field labels', async ({ page }) => {
    await goToCheckoutInfo(page);

    await expect(page.locator('[data-test="firstName"]')).toHaveAttribute('placeholder', 'First Name');
    await expect(page.locator('[data-test="lastName"]')).toHaveAttribute('placeholder', 'Last Name');
    await expect(page.locator('[data-test="postalCode"]')).toHaveAttribute('placeholder', 'Zip/Postal Code');
    await expect(page.locator('[data-test="continue"]')).toHaveAttribute('type', 'submit');
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
  });
});
