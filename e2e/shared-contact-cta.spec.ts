import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

for (const lang of ['es','en','pt'] as const) {
  const prefix = lang === 'es' ? sitePath('') : sitePath('') + lang + '/';
  const home = lang === 'es' ? sitePath('') : sitePath('') + lang + '.html';
  for (const route of ['como-trabajo.html','comunidad-charlas.html']) {
    test(`shared contact CTA ${lang} ${route}`, async ({page}) => {
      await page.goto(prefix + route);
      const cta = page.locator('.contact-tab');
      await expect(cta).toHaveCount(1);
      await expect(cta).toBeVisible();
      const mobile = page.viewportSize()!.width <= 760;
      await expect(cta).toHaveCSS('position',mobile ? 'relative' : 'fixed');
      if (mobile) {
        expect(await cta.evaluate(el => Boolean(el.closest('.contact-dock')?.previousElementSibling?.matches('main')))).toBe(true);
        const initial = await cta.boundingBox();
        expect(initial!.y).toBeGreaterThan(page.viewportSize()!.height);
        await cta.scrollIntoViewIfNeeded();
      }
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
      if (mobile) await cta.scrollIntoViewIfNeeded();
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

test('mobile work hero action is not covered by the contact link', async ({page}) => {
  await page.setViewportSize({width:393,height:852});
  await page.goto(sitePath('como-trabajo.html'));
  const start = page.locator('.kitchen-start');
  await start.scrollIntoViewIfNeeded();
  await expect(start).toBeVisible();
  expect(await start.evaluate(el => { const r=el.getBoundingClientRect(); return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)); })).toBe(true);
  await start.click();
  await expect(page).toHaveURL(/#fortalezas$/);
});
