import { test, expect } from '@playwright/test';
import { mockApi } from './fixtures/api';

test.describe('Search', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('filters the list and reflects search in URL', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

    await page.getByLabel('Search query').fill('rick');
    await page.getByRole('button', { name: 'search items' }).click();

    await expect(page).toHaveURL(/search=rick/u);
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Morty Smith' })).not.toBeVisible();
  });

  test('shows no results message for unknown search', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Search query').fill('zzz');
    await page.getByRole('button', { name: 'search items' }).click();

    await expect(page).toHaveURL(/search=zzz/u);
    await expect(page.getByText('No results found for your search.')).toBeVisible();
  });
});
