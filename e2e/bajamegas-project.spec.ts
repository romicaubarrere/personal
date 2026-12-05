import {test,expect} from '@playwright/test';
for(const lang of ['es','en','pt'] as const){
 test(`Bajamegas project · ${lang}`,async({page})=>{
  const home=lang==='es'?'/personal/':'/personal/'+lang+'.html';
  await page.goto(home);
  const book=page.locator('.spine[data-project="bajamegas"]');
  await expect(book).toHaveCount(1);
  await book.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page).toHaveURL(/#project=bajamegas&page=0/);
  await expect(page.getByRole('dialog')).toContainText('Bajamegas');
  await page.goto(home+'#project=bajamegas&page=4');
  const link=page.getByRole('dialog').locator('a[href="https://romicaubarrere.github.io/bajamegas/"]');
  await expect(link).toBeVisible();
 });
}
