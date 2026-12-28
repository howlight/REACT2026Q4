import { test, expect } from '@playwright/test';

import { addProductToCart, expectCartCount } from './helpers';

test.describe('Cart persistence', () => {
  test('cart persists across navigation', async ({ page }) => {
    await page.goto('/');
    await addProductToCart(page, 'Fresh Avocado');
    await expectCartCount(page, 1);

    await page.getByRole('link', { name: /about/iu }).click();
    await expect(page).toHaveURL(/\/about/u);
    await expectCartCount(page, 1);

    await page.getByRole('link', { name: /catalog/iu }).click();
    await expect(page).toHaveURL(/\/$/u);
    await expectCartCount(page, 1);
  });

  test('cart persists across reload', async ({ page }) => {
    await page.goto('/');
    await addProductToCart(page, 'Fresh Avocado');
    await expectCartCount(page, 1);

    await page.reload();
    await expectCartCount(page, 1);
  });
});
