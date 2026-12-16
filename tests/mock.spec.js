import { test, expect } from '@playwright/test';

test('A6 mock the fruits API', { tag: '@mock' }, async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async (route) => {
    await route.fulfill({ json: [{ name: 'Swati Mango', id: 1 }] });
  });
  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Swati Mango')).toBeVisible();
});