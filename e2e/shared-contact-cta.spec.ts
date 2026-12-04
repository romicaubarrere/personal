import { expect, test } from '@playwright/test';

for (const lang of ['es','en','pt'] as const) {
  const prefix = lang === 'es' ? '/personal/' : '/personal/' + lang + '/';
  const home = lang === 'es' ? '/personal/' : '/personal/' + lang + '.html';
  for (const route of ['como-trabajo.html','comunidad-charlas.html']) {
    test(`shared contact CTA ${lang} ${route}`, async ({page}) => {
      await page.goto(prefix + route);
      const cta = page.locator('.contact-tab');
      await expect(cta).toHaveCount(1);
      await expect(cta).toBeVisible();
      await expect(cta).toHaveCSS('position','fixed');
      await expect(cta).toHaveAttribute('href',home + '#contacto');
      await expect(cta).toHaveAttribute('data-analytics-event','persistent_contact_click');
      const box = await cta.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
      const viewport = page.viewportSize()!;
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
      await expect(cta).toBeVisible();
      await page.emulateMedia({reducedMotion:'reduce'});
      await expect(cta).toHaveCSS('transform','none');
      await cta.focus();
      await expect(cta).toBeFocused();
      await expect(cta).toHaveCSS('outline-style','solid');
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(url => url.pathname === home && url.hash === '#contacto');
      await expect(page.locator('#contacto')).toBeVisible();
    });
  }
  test(`home and education retain existing CTA visibility in ${lang}`, async ({page}) => {
    await page.goto(home);
    await expect(page.locator('.contact-tab')).toBeHidden();
    await expect(page.locator('nav a[href="#contacto"]')).toHaveCount(1);
    await page.goto(prefix + 'formacion.html');
    await expect(page.locator('.contact-tab')).toBeHidden();
  });
}
