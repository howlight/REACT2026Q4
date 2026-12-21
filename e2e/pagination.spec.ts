import { test, expect } from '@playwright/test';
import { mockApi } from './fixtures/api';

test.describe('Pagination', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
  });

  test('paginates the list and updates the URL', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
    await expect(page.getByText('Page 1 of 2')).toBeVisible();

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page).toHaveURL(/[?&]page=2/u);
    await expect(page.getByRole('heading', { name: 'Summer Smith' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).not.toBeVisible();
    await expect(page.getByText('Page 2 of 2')).toBeVisible();

    await page.getByRole('button', { name: 'Prev' }).click();

    await expect(page).toHaveURL(/[?&]page=1/u);
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  });

  test('loads page from URL on direct visit', async ({ page }) => {
    await page.goto('/?page=2');

    await expect(page.getByRole('heading', { name: 'Summer Smith' })).toBeVisible();
    await expect(page.getByText('Page 2 of 2')).toBeVisible();
  });
});
