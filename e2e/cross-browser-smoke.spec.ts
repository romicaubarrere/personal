import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

const routes = [
  [sitePath(''), 'es'],
  [sitePath('en.html'), 'en'],
  [sitePath('pt.html'), 'pt'],
  [sitePath('formacion.html'), 'es'],
  [sitePath('como-trabajo.html'), 'es'],
  [sitePath('comunidad-charlas.html'), 'es'],
  [sitePath('lecturas.html'), 'es']
] as const;

test('CROSS-BROWSER · las rutas principales cargan con estructura utilizable', async ({ page }) => {
  for (const [route, lang] of routes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('body')).not.toHaveCSS('overflow-x', 'scroll');
  }
});

test('CROSS-BROWSER · idioma y navegación siguen accesibles', async ({ page }) => {
  await page.goto(sitePath(''), { waitUntil: 'domcontentloaded' });
  const language = page.locator('[aria-label="Elegir idioma"]').first();
  await expect(language).toBeVisible();
  await expect(language.getByRole('link', { name: /EN/i })).toBeVisible();

  const menu = page.locator('.nav-toggle');
  if (await menu.isVisible()) {
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
  } else {
    await expect(page.locator('nav').first()).toBeVisible();
  }
});

test('CROSS-BROWSER · un proyecto abre y cierra como diálogo', async ({ page }) => {
  await page.goto(sitePath(''), { waitUntil: 'domcontentloaded' });
  const trigger = page.locator('.spine[data-book="habitar"]');
  await expect(trigger).toBeVisible();
  const island = trigger.locator('xpath=ancestor::astro-island');
  await expect(island).toHaveCount(1);
  await expect.poll(() => island.getAttribute('ssr')).toBeNull();
  await trigger.click();
  const modal = page.locator('#bookmodal');
  await expect(modal).toHaveAttribute('aria-hidden', 'false');
  await expect(modal).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(modal).toHaveAttribute('aria-hidden', 'true');
});

test('CROSS-BROWSER · reduced motion mantiene contenido visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  await page.goto(sitePath(''), { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.hero')).toBeVisible();
  await expect(page.locator('[data-age]').first()).toBeVisible();

  await page.goto(sitePath('formacion.html'), { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#experiencia')).toBeVisible();
});

test('CROSS-BROWSER · el video del cuaderno avanza y se detiene al cerrar',async({page})=>{
 await page.goto(sitePath('ahora-me-dio-por.html'));
 await page.getByRole('button',{name:'Reproducir acá: ¿La NSA les pidió a OpenAI y Anthropic que frenaran su investigación?',exact:true}).click();
 const video=page.locator('#player video');
 await video.evaluate(async(element:HTMLVideoElement)=>{element.muted=true;await element.play();});
 await expect.poll(()=>video.evaluate((element:HTMLVideoElement)=>element.currentTime),{timeout:20000}).toBeGreaterThan(0);
 await page.getByRole('button',{name:'Cerrar video',exact:true}).click();
 await expect(page.locator('#player video')).toHaveCount(0);
});


test('CROSS-BROWSER · la portada destaca el cuaderno y separa idiomas de navegación', async ({ page }) => {
  for (const route of [sitePath(''), sitePath('en.html'), sitePath('pt.html')]) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const highlight = page.locator('#ahora-me-dio-por');
    await expect(highlight).toBeVisible();
    await expect(highlight.locator('a')).toHaveAttribute('href', sitePath('ahora-me-dio-por.html'));
    await expect(page.locator('.hero + #ahora-me-dio-por')).toHaveCount(1);
    await expect(page.locator('.nowbook')).toHaveCount(0);
    const languages = page.locator('.language-switcher');
    await expect(languages.locator('.language-flag')).toHaveCount(3);
    const bounds = await languages.boundingBox();
    const viewport = page.viewportSize();
    expect(bounds).not.toBeNull();
    expect(viewport).not.toBeNull();
    expect(bounds!.y).toBeGreaterThan(viewport!.height / 2);
    const nav = page.locator('#primary-nav');
    if (await nav.isVisible()) {
      const n = await nav.boundingBox();
      if (n) expect(n.y + n.height).toBeLessThan(bounds!.y);
    }
  }
});

test('CROSS-BROWSER · todos los lomos abren mediante clic real', async ({ page }) => {
  await page.goto(sitePath(''), { waitUntil: 'domcontentloaded' });
  const books = page.locator('#proyectos button.spine[data-project]');
  const island = books.first().locator('xpath=ancestor::astro-island');
  await expect.poll(() => island.getAttribute('ssr')).toBeNull();
  const count = await books.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const book = books.nth(i);
    await book.scrollIntoViewIfNeeded();
    await book.click();
    await expect(page.locator('#bookmodal')).toBeVisible();
    await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'false');
    await expect(page.locator('#bookmodal .pgc.cover h3').first()).not.toBeEmpty();
    await page.keyboard.press('Escape');
    await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'true');
  }
});


test('CROSS-BROWSER · libro móvil muestra una página legible y avanza sin duplicar contenido', async ({ page }) => {
  for (const route of [sitePath(''), sitePath('en.html'), sitePath('pt.html')]) {
    await page.goto(route);
    const trigger = page.locator('.spine[data-book="habitar"]');
    await expect.poll(() => trigger.locator('xpath=ancestor::astro-island').getAttribute('ssr')).toBeNull();
    await trigger.click();
    const modal = page.locator('#bookmodal');
    await expect(modal).toBeVisible();
    const mobile = (page.viewportSize()?.width ?? 1000) <= 720;
    await expect(modal.locator('.pg-left')).toBeVisible();
    if (mobile) {
      await expect(modal.locator('.pg-right')).toBeHidden();
      const width = (await modal.locator('.pg-left').boundingBox())?.width ?? 0;
      expect(width).toBeGreaterThan((page.viewportSize()?.width ?? 0) * .65);
    } else {
      await expect(modal.locator('.pg-right')).toBeVisible();
    }
    await modal.locator('.bm-nav.next').click();
    await expect(modal.locator('.bm-foot span')).toHaveText(/^2\s*\//);
    if (mobile) await expect(modal.locator('.pg-left .pbody')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  }
});
