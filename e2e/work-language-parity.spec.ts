import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

for(const lang of ['es','en','pt'] as const){
  test(`shared kitchen and work interactions · ${lang}`,async({page})=>{
    await page.emulateMedia({reducedMotion:'reduce'});
    const prefix=sitePath(lang==='es'?'':`${lang}/`);
    await page.goto(prefix+'como-trabajo.html');
    await expect(page.locator('html')).toHaveAttribute('lang',lang);
    await expect(page.locator('.work-page-kitchen')).toBeVisible();
    await expect(page.locator('.kitchen-utensil')).toHaveCount(2);
    await expect(page.locator('.work-page-index a')).toHaveCount(3);
    await expect(page.locator('.strength-row')).toHaveCount(4);
    await expect(page.locator('.workflow-step')).toHaveCount(4);
    await expect(page.locator('.offer-card')).toHaveCount(5);
    const toggle=page.locator('#navToggle');
    const nav=page.locator('#primary-nav');
    if(await toggle.isVisible()){
      await toggle.click();await expect(nav).toBeVisible();
    }
    const langBox=await page.locator('.language-switcher').boundingBox();
    const navBox=await nav.boundingBox();
    expect(langBox).not.toBeNull();expect(navBox).not.toBeNull();
    const a=langBox!,b=navBox!;
    // The full-width desktop nav has pointer-events:none; compare actionable links instead.
    for(const link of await nav.locator('a').all()){
      const c=(await link.boundingBox())!;
      expect(a.x<c.x+c.width&&a.x+a.width>c.x&&a.y<c.y+c.height&&a.y+a.height>c.y).toBe(false);
    }
    await nav.locator('a[href="#fortalezas"]').click();
    await expect(page).toHaveURL(/#fortalezas$/);
    const buttons=page.locator('.crochet-loop');
    await buttons.first().focus();await page.keyboard.press('Enter');
    await expect(buttons.first()).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('#crochet-status')).toContainText({es:'Punto destacado',en:'Highlighted stitch',pt:'Ponto destacado'}[lang]);
    await buttons.nth(1).click();
    await expect(buttons.first()).toHaveAttribute('aria-pressed','false');
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed','true');
    await page.locator('.yarn-ball').click();
    await expect(page.locator('#crochet-status')).toContainText({es:'sin movimiento',en:'without motion',pt:'sem movimento'}[lang]);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
    if(lang!=='es')for(const id of ['strengths','process','services'])await expect(page.locator('#'+id)).toHaveCount(1);
  });
}
