import { expect, type Page } from '@playwright/test';

export const USER = { username: 'standard_user', password: 'secret_sauce' };
export const VALID_INFO = { firstName: 'John', lastName: 'Doe', postalCode: '12345' };

export const PRODUCTS = {
  backpack: { slug: 'sauce-labs-backpack', name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { slug: 'sauce-labs-bike-light', name: 'Sauce Labs Bike Light', price: 9.99 },
  boltTShirt: { slug: 'sauce-labs-bolt-t-shirt', name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  fleeceJacket: { slug: 'sauce-labs-fleece-jacket', name: 'Sauce Labs Fleece Jacket', price: 49.99 },
  onesie: { slug: 'sauce-labs-onesie', name: 'Sauce Labs Onesie', price: 7.99 },
  redTShirt: { slug: 'test.allthethings()-t-shirt-(red)', name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
} as const;

export async function login(page: Page) {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(USER.username);
  await page.locator('[data-test="password"]').fill(USER.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory\.html/);
}

export async function addToCart(page: Page, ...products: { slug: string }[]) {
  for (const p of products) {
    await page.locator(`[data-test="add-to-cart-${p.slug}"]`).click();
  }
}

export async function openCart(page: Page) {
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart\.html/);
}

export async function startCheckout(page: Page) {
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
}

export async function fillInfo(page: Page, info: { firstName: string; lastName: string; postalCode: string }) {
  const fields = [
    ['firstName', info.firstName],
    ['lastName', info.lastName],
    ['postalCode', info.postalCode],
  ] as const;
  // WebKit occasionally resets a field right after fill() (form re-render), so verify and re-fill
  await expect(async () => {
    for (const [name, value] of fields) {
      await page.locator(`[data-test="${name}"]`).fill(value);
    }
    for (const [name, value] of fields) {
      await expect(page.locator(`[data-test="${name}"]`)).toHaveValue(value, { timeout: 1000 });
    }
  }).toPass({ timeout: 15000 });
}

/** Login, add products, and walk to the checkout information page. */
export async function goToCheckoutInfo(page: Page, ...products: { slug: string }[]) {
  await login(page);
  await addToCart(page, ...(products.length ? products : [PRODUCTS.backpack]));
  await openCart(page);
  await startCheckout(page);
}

/**
 * Fill the information form (verified) and click Continue, retrying the whole
 * fill + submit sequence if the form is reset by a re-render.
 */
export async function submitInfo(page: Page, info = VALID_INFO) {
  await expect(async () => {
    if (!/checkout-step-two\.html/.test(page.url())) {
      await fillInfo(page, info);
      await page.locator('[data-test="continue"]').click();
    }
    await expect(page).toHaveURL(/checkout-step-two\.html/, { timeout: 3000 });
  }).toPass({ timeout: 20000 });
}

/** Login, add products, and walk to the checkout overview page with valid info. */
export async function goToOverview(page: Page, ...products: { slug: string }[]) {
  await goToCheckoutInfo(page, ...products);
  await submitInfo(page);
}
