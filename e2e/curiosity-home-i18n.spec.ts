import { sitePath } from './site-path';
import { test, expect } from '@playwright/test';
const routes = {es:sitePath(''),en:sitePath('en.html'),pt:sitePath('pt.html')} as const;
for(const lang of ['es','en','pt'] as const) {
 test(`Curiosity notebook entry and language disclosure · ${lang}`, async ({page}) => {
   for(const width of [393,1280]){
    await page.setViewportSize({width,height:852});
    await page.goto(routes[lang]);
    const note=page.locator('.curiosity-invitation');
    await expect(note).toBeVisible();
    await expect(note.locator('h2')).toHaveText('Ahora me dio por…');
    const link=note.locator('a');
    await expect(link).toHaveAttribute('href',sitePath('ahora-me-dio-por.html'));
    await expect(link).toHaveAttribute('hreflang','es');
    await expect(page.locator(`footer a[href="${sitePath('ahora-me-dio-por.html')}"]`)).toHaveCount(1);
    if(lang !== 'es') await expect(link).toContainText(lang==='en'?'Spanish':'espanhol');
    expect(await note.evaluate(el=>el.scrollWidth <= el.clientWidth+2)).toBe(true);
    await link.click();
    await expect(page).toHaveURL(/ahora-me-dio-por\.html$/);
    await expect(page.locator('main#main-content')).toBeVisible();
   }
 });
}
