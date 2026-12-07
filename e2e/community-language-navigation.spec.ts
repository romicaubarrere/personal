import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

const routes = {
  es: sitePath('comunidad-charlas.html'),
  en: sitePath('en/comunidad-charlas.html'),
  pt: sitePath('pt/comunidad-charlas.html')
} as const;

for (const lang of ['es', 'en', 'pt'] as const) {
  test(`community navigation stays accessible in ${lang}`, async ({ page }) => {
    await page.goto(routes[lang]);
    const switcher = page.locator('.language-switcher');
    const back = page.locator('.community-topbar > a');
    await expect(switcher).toBeVisible();
    await expect(back).toBeVisible();
    await expect(switcher.locator('[aria-current="page"]')).toHaveAttribute('hreflang', lang);
    const a = await switcher.boundingBox();
    const b = await back.boundingBox();
    expect(a).not.toBeNull();
    expect(b).not.toBeNull();
    if (a && b) {
      expect(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y).toBe(true);
    }
    const target = lang === 'en' ? 'pt' : 'en';
    const link = switcher.locator(`a[hreflang="${target}"]`);
    await expect(link).toHaveAttribute('href', routes[target]);
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('lang', target);
    const localizedBack = page.locator('.community-topbar > a');
    await localizedBack.focus();
    await expect(localizedBack).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(sitePath('') + target + '\\.html(?:#.*)?$'));
  });
}
