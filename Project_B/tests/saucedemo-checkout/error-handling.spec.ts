// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { PRODUCTS, fillInfo, goToCheckoutInfo } from './helpers';

test.describe('Error Handling and Validation', () => {
  test.beforeEach(async ({ page }) => {
    await goToCheckoutInfo(page, PRODUCTS.backpack);
  });

  test.afterEach(async ({ page }) => {
    await page.context().clearCookies();
  });

  test.fixme('5.1 Special characters in fields are rejected', async ({ page }) => {
    await fillInfo(page, { firstName: '<script>@#$%', lastName: '!!!***', postalCode: 'ab-$$' });

    await page.locator('[data-test="continue"]').click();

    // BUG-002: the app accepts special characters and proceeds to the overview page
    // AC5: invalid data must show a validation error and block progress
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test.fixme('5.2 Whitespace-only fields are rejected', async ({ page }) => {
    await fillInfo(page, { firstName: '   ', lastName: '   ', postalCode: '   ' });

    await page.locator('[data-test="continue"]').click();

    // BUG-003: whitespace-only values are treated as valid and the user proceeds to the overview

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('5.3 Field values are retained after a validation error', async ({ page }) => {
    await page.locator('[data-test="firstName"]').fill('John');

    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('John');
  });
});
