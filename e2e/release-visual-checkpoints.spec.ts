import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

// A reviewable image of the actual compiled layout, not a golden baseline
// or an assertion of visual accessibility / real-device compatibility.
for (const lang of ['es', 'en', 'pt'] as const) {
  test(`release visual checkpoints · ${lang}`, async ({ page }, testInfo) => {
    test.setTimeout(120_000);
    const prefix = lang === 'es' ? sitePath('') : sitePath(`${lang}/`);
    const home = lang === 'es' ? sitePath('') : sitePath(`${lang}.html`);
    await page.route('https://cloud.umami.is/**', route => route.abort());

    const capture = async (name: string) => {
      await page.screenshot({
        path: testInfo.outputPath(`visual-${lang}-${name}.png`),
        animations: 'disabled',
        fullPage: false,
        timeout: 15_000
      });
    };
    await page.goto(home, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.portrait-photo')).toBeVisible();
    await expect.poll(() => page.locator('.portrait-photo').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await capture('home');
    for (const [name, selector] of [['curiosity-highlight', '#ahora-me-dio-por'], ['portfolio-case', '.portfolio-case-study']]) {
      const section = page.locator(selector);
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeVisible();
      await section.screenshot({ path: testInfo.outputPath(`visual-${lang}-${name}.png`), animations: 'disabled', timeout: 15_000 });
    }
    const shelf = page.locator('#proyectos');
    await shelf.scrollIntoViewIfNeeded();
    await expect(shelf.locator('.spine')).toHaveCount(13);
    const shelfHeading = shelf.locator('.hd');
    await shelfHeading.scrollIntoViewIfNeeded();
    await expect(shelfHeading).toHaveCSS('opacity', '1');
    await capture('library');
    const book = shelf.locator('button.spine[data-book="habitar"]');
    await expect.poll(() => book.locator('xpath=ancestor::astro-island').getAttribute('ssr')).toBeNull();
    await book.click();
    await expect(page.locator('#bookmodal')).toBeVisible();
    await capture('book-open');
    await page.keyboard.press('Escape');
    await expect(page.locator('#bookmodal')).toBeHidden();
    const index = page.locator('.project-summary-index');
    await index.locator('summary').click();
    await expect(index).toHaveAttribute('open', '');
    await capture('library-index');

    for (const [name, route] of [
      ['community', 'comunidad-charlas.html'],
      ['work', 'como-trabajo.html'],
      ['education', 'formacion.html'],
      ['reading', 'lecturas.html']
    ]) {
      await page.goto(prefix + route, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('h1').first()).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      if (name === 'education' || name === 'community') {
        const bar = page.locator('.topbar');
        await expect(bar).toBeVisible();
        const navigation = await bar.evaluate(node => ({
          left: parseFloat(getComputedStyle(node).paddingLeft),
          clipped: [...node.querySelectorAll('nav a')].some(link => {
            const rect = link.getBoundingClientRect();
            return rect.left < 0 || rect.right > window.innerWidth;
          })
        }));
        expect(navigation.left).toBeLessThanOrEqual(24);
        expect(navigation.clipped).toBe(false);
      }
      await capture(name);
    }
  });
}
