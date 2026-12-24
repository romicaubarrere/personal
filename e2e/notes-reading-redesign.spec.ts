import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
  await page.route(/https:\/\/covers\.openlibrary\.org\/.*/, (route) => route.abort());
});

test('WEB-138 · home conserva notas y retira la lectura actual', async ({ page }) => {
  await page.goto(sitePath(''));
  const section = page.locator('#lecturas');
  await expect(section.getByRole('heading', { name: /Mis notas/i })).toBeVisible();
  await expect(section.locator('.sticky-link')).toHaveCount(2);
  await expect(section.locator('.nowbook')).toHaveCount(0);
  await expect(section.locator('.reading-now strong', { hasText: 'Reina de sombras' })).toHaveCount(0);
  await expect(section.locator('.reading-ledger-link')).toBeVisible();
  await section.locator('.reading-ledger-link').click();
  await expect(page).toHaveURL(url => url.pathname === sitePath('lecturas.html'));
  await expect(page.locator('.reading-now')).toBeVisible();
});

test('WEB-138 · página completa muestra dos notas y solo cinco lecturas recientes', async ({ page }) => {
  await page.goto(sitePath('lecturas.html'));
  await expect(page.getByRole('heading', { name: /Primero escribo\. Después, leo/i })).toBeVisible();
  await expect(page.locator('.writing-note')).toHaveCount(2);
  await expect(page.locator('.reading-now strong', { hasText: 'Reina de sombras' })).toBeVisible();
  await expect(page.locator('.reading-card')).toHaveCount(5);
  await expect(page.locator('body')).not.toContainText(/export personal|StoryGraph|Por año/i);
});

test('WEB-138 · lecturas no desborda en móvil y mantiene el orden editorial', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(sitePath('lecturas.html'));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
  const firstNote = page.locator('.writing-note').first();
  const current = page.locator('.reading-now');
  await expect(firstNote).toBeVisible();
  await expect(current).toBeVisible();
  const noteTop = await firstNote.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  const currentTop = await current.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  expect(noteTop).toBeLessThan(currentTop);
});
