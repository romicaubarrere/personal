import { sitePath } from './site-path';
import {expect,test} from '@playwright/test';
for(const lang of ['es','en','pt'] as const){
 test(`shared academic binder · ${lang}`,async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(sitePath('')+(lang==='es'?'':lang+'/')+'formacion.html');
  await expect(page.locator('html')).toHaveAttribute('lang',lang);
  await expect(page.locator('.open-folder')).toBeVisible();
  await expect(page.locator('.desk-fern')).toHaveCount(2);
  await expect(page.locator('.binder-rings span')).toHaveCount(4);
  await expect(page.locator('.semester')).toHaveCount(8);
  await expect(page.locator('.semester li')).toHaveCount(45);
  await expect(page.locator('.job-card')).toHaveCount(4);
  await expect(page.locator('.project-sheet')).toHaveCount(4);
  await expect(page.locator('.extra-note')).toHaveCount(8);
  const first=page.locator('.semester').first();
  await first.locator('summary').focus();await page.keyboard.press('Enter');
  await expect(first).toHaveAttribute('open','');
  await expect(first.locator('li').first()).toBeVisible();
  await expect(first.locator('li').first()).toHaveText({es:'Curso Inicial Virtual',en:'Introductory Online Course',pt:'Curso Inicial Virtual'}[lang]);
  await page.keyboard.press('Enter');await expect(first).not.toHaveAttribute('open','');
  await expect(page.locator('#complementaria')).toContainText('Santander Open Academy');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
  if(lang!=='es')for(const id of ['experience','projects','additional'])await expect(page.locator('#'+id)).toHaveCount(1);
 });
}
