import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

for (const lang of ['es','en','pt'] as const) {
  test(`approved portrait loads in ${lang}`, async ({page}) => {
    await page.goto(lang === 'es' ? sitePath('') : sitePath('') + lang + '.html');
    const photo = page.locator('.polaroid img.portrait-photo');
    await expect(photo).toBeVisible();
    await expect(photo).toHaveAttribute('alt', /Romina Caubarrere/);
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth === 360)).toBe(true);
    expect(await photo.evaluate(img => Math.abs(img.getBoundingClientRect().width - img.getBoundingClientRect().height))).toBeLessThan(2);
    const bounds = await photo.boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  });
}
