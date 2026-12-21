import { test, expect } from '@playwright/test';
import { mockApi } from './fixtures/api';

test.describe('404', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('shows 404 page for unknown route and links back', async ({ page }) => {
    await page.goto('/epam');

    await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
    await expect(page.getByText('Page not found')).toBeVisible();

    await page.getByRole('link', { name: 'Go Home' }).click();

    await expect(page).toHaveURL(/\/$/u);
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  });
});
