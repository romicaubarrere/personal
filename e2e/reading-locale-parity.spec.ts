import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

const locales = {
  es: { home: sitePath(''), route: sitePath('lecturas.html'), alt: /^Portada de/, heading: 'Registro de lectura' },
  en: { home: sitePath('en.html'), route: sitePath('en/lecturas.html'), alt: /^Cover of/, heading: 'Reading record' },
  pt: { home: sitePath('pt.html'), route: sitePath('pt/lecturas.html'), alt: /^Capa de/, heading: 'Registro de leitura' }
} as const;

for (const lang of ['es', 'en', 'pt'] as const) {
  test(`reading locale round trip: ${lang}`, async ({ page }) => {
    const data = locales[lang];
    await page.goto(data.home);
    const homeReading = page.locator('#lecturas .nowbook');
    const time = homeReading.locator('time');
    const iso = await time.getAttribute('datetime');
    expect(iso).toBeTruthy();
    const formatter = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : lang === 'pt' ? 'pt-BR' : 'es-UY', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
    const expectedDate = formatter.format(new Date(iso + 'T12:00:00Z'));
    await expect(time).toContainText(expectedDate);
    await expect(homeReading.locator('img')).toHaveAttribute('alt', data.alt);
    await homeReading.locator('.reading-ledger-link').click();
    await expect(page).toHaveURL(url => url.pathname === data.route);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('#now-title')).toHaveText(data.heading);
    await expect(page.locator('.reading-section-head').first()).toContainText('Imperio de tormentas');
    await expect(page.locator('.reading-now time')).toHaveAttribute('datetime', iso!);
    await expect(page.locator('.reading-now time')).toContainText(expectedDate);
    await expect(page.locator('.reading-now-cover')).toHaveAttribute('alt', data.alt);
    await expect(page.locator('.reading-card')).toHaveCount(5);
    await expect(page.locator('.writing-note')).toHaveCount(2);
    await page.locator('.reading-back').click();
    await expect(page).toHaveURL(url => url.pathname === data.home && url.hash === '#lecturas');
  });
}
