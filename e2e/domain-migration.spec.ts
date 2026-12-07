import { test, expect } from '@playwright/test';
import { siteBase } from './site-path';

test('legacy URLs preserve query strings and fragments on the custom domain', async ({ page }) => {
  test.skip(siteBase !== '/', 'Custom-domain aliases are generated only for the root deployment.');
  await page.goto('/personal/en/como-trabajo.html?from=legacy#process');
  await expect(page).toHaveURL(/\/en\/como-trabajo\.html\?from=legacy#process$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rominacaubarrere.com/en/como-trabajo.html');
});

test('legacy home links retain project deep links on the custom domain', async ({ page }) => {
  test.skip(siteBase !== '/', 'Custom-domain aliases are generated only for the root deployment.');
  await page.goto('/personal/?from=legacy#project=habitar&page=2');
  await expect(page).toHaveURL(/\/\?from=legacy#project=habitar&page=2$/);
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'false');
});
