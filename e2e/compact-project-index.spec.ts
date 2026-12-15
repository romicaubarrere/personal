import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

for (const lang of ['es','en','pt'] as const) {
  test(`compact project index preserves every case in ${lang}`, async ({page}) => {
    const home = lang === 'es' ? sitePath('') : sitePath('') + lang + '.html';
    await page.goto(home);
    const shelf = page.locator('#proyectos');
    const index = shelf.locator('.project-summary-index');
    const toggle = index.locator('summary');
    await expect(shelf.locator('.spine')).toHaveCount(13);
    await expect(index.locator('.project-summary')).toHaveCount(13);
    await expect(toggle).toBeVisible();
    await expect(index).not.toHaveAttribute('open','');
    await expect(index.locator('.project-brief').first()).toBeHidden();
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(index).toHaveAttribute('open','');
    const books = await shelf.locator('.spine').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-project')));
    const buttons = index.locator('.project-brief');
    expect(await buttons.evaluateAll(nodes => nodes.map(n => n.getAttribute('data-project')))).toEqual(books);
    const trigger = buttons.last();
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/#project=neruda-digital&page=0/);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(index).not.toHaveAttribute('open','');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBe(true);
  });
}
