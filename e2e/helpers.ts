import { type Page, expect } from '@playwright/test';

export const addProductToCart = async (page: Page, productTitle: string) => {
  const card = page.locator('article', { hasText: productTitle });
  await card.getByRole('button', { name: /add to cart/iu }).click();
};

export const openCart = async (page: Page) => {
  await page.getByRole('button', { name: /cart \(/iu }).click();
};

export const expectCartCount = async (page: Page, count: number) => {
  await expect(page.getByLabel(new RegExp(`cart, ${count} items`, 'iu'))).toBeVisible();
};
