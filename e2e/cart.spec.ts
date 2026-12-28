import { test, expect } from '@playwright/test';

import { addProductToCart, expectCartCount, openCart } from './helpers';

test.describe('Cart', () => {
  test('adds product to cart', async ({ page }) => {
    await page.goto('/');
    await addProductToCart(page, 'Fresh Avocado');
    await expectCartCount(page, 1);
    await expect(page.getByText('$4.99').first()).toBeVisible();
  });

  test('increases and decreases quantity', async ({ page }) => {
    await page.goto('/');
    await addProductToCart(page, 'Fresh Avocado');
    await openCart(page);

    const item = page.getByRole('listitem');
    await item.getByRole('button', { name: /increase/iu }).click();
    await expect(item.getByText('2', { exact: true })).toBeVisible();

    await item.getByRole('button', { name: /decrease/iu }).click();
    await expect(item.getByText('1', { exact: true })).toBeVisible();
  });

  test('removes item when decreasing from 1', async ({ page }) => {
    await page.goto('/');
    await addProductToCart(page, 'Fresh Avocado');
    await openCart(page);

    await page
      .locator('aside')
      .getByRole('button', { name: /decrease/iu })
      .click();
    await expect(page.locator('aside')).toBeHidden();
  });
});
