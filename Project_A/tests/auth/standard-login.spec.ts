// spec: specs/saucedemo-login.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';
import users from '../data/users.json';

test.describe('SauceDemo Login', () => {
  test(
    'Standard user logs in successfully',
    { tag: ['@smoke', '@critical'] },
    async ({ page }) => {
      const loginPage = new LoginPage(page);

      await test.step('Open the login page', async () => {
        await loginPage.goto();
      });

      // 1. Fill Username with `standard_user`
      // 2. Fill Password with `secret_sauce`
      // 3. Click the Login button
      const inventoryPage = await loginPage.login(
        users.standard.username,
        users.standard.password,
      );

      await test.step('Verify the inventory page is shown', async () => {
        await expect(page).toHaveURL(/\/inventory\.html$/);
        await expect(inventoryPage.title).toBeVisible();
        await expect(inventoryPage.sortDropdown).toBeVisible();
        await expect(inventoryPage.addToCartButtons).toHaveCount(6);
        await expect(loginPage.errorMessage).toBeHidden();
      });
    },
  );
});
