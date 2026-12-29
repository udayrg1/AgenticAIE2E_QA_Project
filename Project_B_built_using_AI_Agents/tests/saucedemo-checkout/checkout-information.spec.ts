// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { PRODUCTS, goToCheckoutInfo } from './helpers';

test.describe('Checkout Information Entry', () => {
  test.beforeEach(async ({ page }) => {
    await goToCheckoutInfo(page, PRODUCTS.backpack);
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test('2.1 Checkout button opens information form', async ({ page }) => {
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.getByPlaceholder('First Name')).toBeVisible();
    await expect(page.getByPlaceholder('Last Name')).toBeVisible();
    await expect(page.getByPlaceholder('Zip/Postal Code')).toBeVisible();
    await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(page.locator('[data-test="continue"]')).toBeVisible();
  });

  test('2.2 All fields empty shows First Name error', async ({ page }) => {
    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('2.3 Missing Last Name shows Last Name error', async ({ page }) => {
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('2.4 Missing Postal Code shows Postal Code error', async ({ page }) => {
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('2.5 Error message can be dismissed', async ({ page }) => {
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    await page.locator('[data-test="error-button"]').click();

    await expect(page.locator('[data-test="error"]')).toHaveCount(0);
  });

  test('2.6 Cancel on information page returns to cart', async ({ page }) => {
    await page.locator('[data-test="cancel"]').click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
  });
});
