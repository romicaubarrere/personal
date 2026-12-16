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

for (const lang of ['es','en','pt'] as const) {
  test(`language switcher occupies its own space · ${lang}`, async ({page})=>{
    for(const width of [320,390,1280]) {
      await page.setViewportSize({width,height:844});
      for(const route of ['como-trabajo.html','formacion.html']) {
        await page.goto(sitePath('')+(lang==='es'?'':lang+'/')+route);
        const selector=page.locator('.language-switcher');
        await expect(selector).toHaveCSS('position','relative');
        const a=await selector.boundingBox();
        const b=await page.locator(route==='formacion.html'?'.academic-hero':'.work-page-hero').boundingBox();
        expect(a&&b).toBeTruthy();
        expect(a!.y+a!.height).toBeLessThanOrEqual(b!.y);
        await expect(selector.locator('a')).toHaveCount(3);
        for(const link of await selector.locator('a').all()){
          const box=await link.boundingBox();expect(box!.width).toBeGreaterThanOrEqual(44);expect(box!.height).toBeGreaterThanOrEqual(44);
        }
      }
    }
  });
}
