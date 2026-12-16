import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

const routes = {
  es: sitePath('comunidad-charlas.html'),
  en: sitePath('en/comunidad-charlas.html'),
  pt: sitePath('pt/comunidad-charlas.html')
} as const;
for (const lang of ['es','en','pt'] as const) {
  test(`community shares the redesigned layout in ${lang}`, async ({page}) => {
    await page.goto(routes[lang]);
    await expect(page.locator('html')).toHaveAttribute('lang',lang);
    await expect(page.locator('.community-note')).toHaveCount(7);
    await expect(page.locator('.talk-card')).toHaveCount(14);
    await expect(page.locator('#organizacion .org-event')).toHaveCount(5);
    const sections = await page.locator('main > section').evaluateAll(nodes => nodes.map(n => n.id));
    expect(sections).toEqual(['comunidades','registro-charlas','organizacion','prensa']);
    const card = page.locator('.community-note').first();
    await card.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(card).toHaveAttribute('open','');
    await expect(card.locator('.contribution')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(card).not.toHaveAttribute('open','');
    const title = page.locator('.hero-copy h1');
    await expect(title).toBeVisible();
    await expect(title.locator('em')).toHaveText(/\.$/);
    const counts = page.locator('.community-counts span');
    await expect(counts).toHaveCount(2);
    await expect(counts.first()).toHaveText(/^7 /);
    await expect(counts.last()).toHaveText(/^14 /);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
    for (const locator of [title, page.locator('.community-counts')]) {
      expect(await locator.evaluate(n => n.scrollWidth <= n.clientWidth + 2)).toBe(true);
    }
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`graduation evidence in community and education · ${lang}`, async ({page}) => {
    const prefix = sitePath('') + (lang === 'es' ? '' : lang + '/');
    const source = 'https://utec.edu.uy/es/actividad/titulaciones-utec-este-noviembre-2026/';
    const video = 'https://www.youtube.com/watch?v=5eC3rXiqtTI&t=654s';
    await page.goto(prefix + 'comunidad-charlas.html');
    const card = page.locator('.talk-card').first();
    await card.locator('summary').click();
    await expect(card.locator('a[href="' + source + '"]')).toBeVisible();
    await expect(card.locator('a[href="' + video + '"]')).toBeVisible();
    await page.goto(prefix + 'formacion.html');
    await expect(page.locator('a[href="' + source + '"]')).toBeVisible();
    await expect(page.locator('a[href="' + video + '"]')).toBeVisible();
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`Campus Party 2026 recap is distinct from 2025 · ${lang}`, async ({page}) => {
    await page.goto(sitePath('') + (lang === 'es' ? '' : lang + '/') + 'comunidad-charlas.html');
    const card = page.locator('.talk-card').filter({hasText:'Campus Party Uruguay'}).filter({hasText:/30 (oct|Oct|out) 2026/});
    await expect(card).toHaveCount(1);
    await card.locator('summary').click();
    await expect(card.locator('a[href="https://es.linkedin.com/posts/sofia-maiolo-cabrera_soy-solo-yo-o-octubre-fue-intens%C3%ADsimo-activity-7523137051349741568-aJ15"]')).toBeVisible();
    await expect(page.locator('.talk-card').filter({hasText:'Campus Party Uruguay'}).filter({hasText:'2025'})).toHaveCount(1);
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`PUMM recorded talk has dated evidence · ${lang}`, async ({page}) => {
    await page.goto(sitePath('') + (lang === 'es' ? '' : lang + '/') + 'comunidad-charlas.html');
    const card = page.locator('.talk-card').filter({hasText:'Programando un Mundo Mejor'});
    await expect(card).toHaveCount(1);
    await expect(card).toContainText(/1 (oct|Oct|out) 2026/);
    await card.locator('summary').click();
    await expect(card.locator('a[href="https://chicasentecnologia.org/es_ar/eventopumm/"]')).toBeVisible();
    await expect(card.locator('a[href*="youtube"]')).toHaveCount(0);
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`PMI congress and mentee records remain distinct · ${lang}`, async ({page}) => {
    await page.goto(sitePath('') + (lang === 'es' ? '' : lang + '/') + 'comunidad-charlas.html');
    const card = page.locator('.talk-card').filter({hasText:/6 (oct|Oct|out) 2026/});
    await expect(card).toHaveCount(1);
    await card.locator('summary').click();
    await expect(card.locator('a[href="https://pmi.uy/eventos/congreso-2026"]')).toBeVisible();
    const mentoring = page.locator('.community-note').filter({hasText:/PMI (Capítulo Montevideo|Montevideo Chapter)/});
    await expect(mentoring).toHaveCount(1);
    await mentoring.locator('summary').click();
    await expect(mentoring.locator('.contribution')).toContainText('Victoria Galatro');
    await expect(mentoring.locator('.contribution')).toBeVisible();
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`CET ambassador preparation contribution · ${lang}`, async ({page}) => {
    await page.goto(sitePath('') + (lang === 'es' ? '' : lang + '/') + 'comunidad-charlas.html');
    const card = page.locator('.community-note').filter({hasText:'Chicas en Tecnología'});
    await card.locator('summary').click();
    await expect(card.locator('.contribution')).toContainText('Letsi López Peza');
    await expect(card.locator('.contribution')).toContainText('2026');
    await expect(card.locator('.contribution')).toBeVisible();
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`Public press evidence · ${lang}`, async ({page}) => {
    await page.goto(sitePath('')+(lang==='es'?'':lang+'/')+'comunidad-charlas.html');
    const press = page.locator('#prensa');
    await expect(press.locator('article')).toHaveCount(4);
    for (const domain of ['utec.edu.uy','montevideo.com.uy','wtm.uy','chicasentecnologia.org']) {
      const link=press.locator(`a[href*="${domain}"]`);
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute('rel','noopener noreferrer');
    }
  });
}
