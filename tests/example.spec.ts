import { test, expect } from '@playwright/test';

test.describe('Mentark UI', () => {
  test('example: page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/.+/);
  });
});
