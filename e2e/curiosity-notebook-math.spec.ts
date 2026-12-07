import { sitePath } from './site-path';
import {test,expect} from '@playwright/test';
for(const width of [393,1280]){
 test(`Notebook Euclid and inverse on ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:852});await page.goto(sitePath('ahora-me-dio-por.html'));
  await page.getByRole('tab',{name:'El MCD',exact:true}).click();await expect(page.locator('#gcd-result')).toHaveText('MCD(35, 12) = 1. Son coprimos.');await expect(page.locator('#gcd-steps li')).toHaveCount(3);
  await page.locator('#gcd-example').click();await expect(page.locator('#gcd-result')).toContainText('= 4.');
  await page.locator('#gcd-a').fill('0');await expect(page.locator('#gcd-result')).toContainText('Elegí');
  await page.getByRole('tab',{name:'El inverso',exact:true}).click();await expect(page.locator('#inverse-equation')).toHaveText('4 × 7 ≡ 1 (mod 9)');
  await page.locator('#inverse-reveal').click();await expect(page.locator('#inverse-solution')).toContainText('El inverso es 7');
  await page.locator('#inverse-a').fill('8');await page.locator('#inverse-m').fill('12');await expect(page.locator('#inverse-feedback')).toContainText('No existe inverso');
  await expect(page.locator('#next-page')).toBeDisabled();await expect(page.locator('#page-indicator')).toContainText('7 y 8');
  await page.getByRole('tab',{name:'El inverso',exact:true}).focus();await page.keyboard.press('Home');await expect(page.locator('#sheet-clock')).toBeVisible();await expect(page.locator('#previous-page')).toBeDisabled();
  expect(await page.locator('.chapter-tabs').evaluate(el=>el.scrollWidth<=el.clientWidth+2)).toBe(true);
 });
}
