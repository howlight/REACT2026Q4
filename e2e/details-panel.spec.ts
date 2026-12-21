import { test, expect } from '@playwright/test';
import { mockApi } from './fixtures/api';

test.describe('DetailsPanel', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('opens and closes the detail panel', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

    await page.getByRole('heading', { name: 'Rick Sanchez' }).click();

    await expect(page).toHaveURL(/\/details\/1/u);
    await expect(page.getByRole('button', { name: 'Close details' })).toBeVisible();
    await expect(page.getByText('Status:')).toBeVisible();
    await expect(page.getByText('Species:')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();

    await page.getByRole('button', { name: 'Close details' }).click();

    await expect(page).not.toHaveURL(/\/details\/1/u);
    await expect(page.getByRole('button', { name: 'Close details' })).not.toBeVisible();
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  });

  test('opens detail on direct visit', async ({ page }) => {
    await page.goto('/details/1');

    await expect(page.getByRole('button', { name: 'Close details' })).toBeVisible();
    await expect(page.getByText('Status:')).toBeVisible();
    await expect(page.getByText('Species:')).toBeVisible();
  });
});
