import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

for (const lang of ['es','en','pt'] as const) {
  const routes = ['formacion.html']; // Work pages have dedicated shared-kitchen navigation regression.
  for (const route of routes) {
    test(`internal header avoids overlap · ${lang} · ${route}`, async ({page}) => {
      await page.goto(sitePath('') + (lang === 'es' ? '' : lang + '/') + route);
      const switcher = page.locator('.language-switcher');
      const back = page.locator('.internal-topbar > a');
      const nav = page.locator('.internal-topbar nav');
      await expect(switcher).toBeVisible();
      await expect(back).toBeVisible();
      await expect(nav).toBeVisible();
      await expect(nav).toHaveCSS('position','static');
      await expect(nav).toHaveCSS('flex-direction','row');
      const a = await switcher.boundingBox();
      const b = await back.boundingBox();
      const n = await nav.boundingBox();
      expect(a).not.toBeNull(); expect(b).not.toBeNull(); expect(n).not.toBeNull();
      const overlaps = (x: NonNullable<typeof a>, y: NonNullable<typeof b>) => x.x < y.x + y.width && x.x + x.width > y.x && x.y < y.y + y.height && x.y + x.height > y.y;
      expect(overlaps(a!,b!)).toBe(false);
      expect(overlaps(a!,n!)).toBe(false);
      expect(n!.height).toBeLessThan(80);
      await nav.locator('a').last().focus();
      await expect(nav.locator('a').last()).toBeFocused();
    });
  }
}
