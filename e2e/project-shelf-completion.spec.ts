import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test('WEB-135 · el estante publica trece libros verificables', async ({ page }) => {
  await page.goto(sitePath(''));
  const books = page.locator('#proyectos .spine');
  const summaries = page.locator('#proyectos .project-summary');
  await expect(books).toHaveCount(13);
  await expect(summaries).toHaveCount(13);
  await expect(page.getByRole('button', { name: 'Abrir proyecto: JavaMoment' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Abrir proyecto: juego mobile multijugador' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Abrir proyecto: El estudio de Romi' })).toBeVisible();
});

test('WEB-135 · JavaMoment abre como caso navegable y conserva su evidencia', async ({ page }) => {
  await page.goto(sitePath('#project=javamoment&page=0'));
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('JavaMoment');
  await page.getByRole('button', { name: 'siguiente' }).click();
  await expect(dialog).toContainText(/2022|datos de campo|Information Technology|Tecnologías de la Información/i);
});

test('WEB-135 · el juego mobile se presenta explícitamente como trabajo pausado', async ({ page }) => {
  await page.goto(sitePath('#project=monopoly-mobile&page=0'));
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('Juego mobile de tablero uruguayo');
  const next = page.getByRole('button', { name: 'siguiente' });
  for (let turn = 0; turn < 20 && !/no lo presento como un producto terminado/i.test(await dialog.innerText()); turn += 1) {
    const before = await page.locator('.bm-foot').innerText();
    await next.click();
    await expect(page.locator('.bm-foot')).not.toHaveText(before);
  }
  await expect(dialog).toContainText(/en pausa|on hold|em pausa/i);
  await expect(dialog).toContainText(/no lo presento como un producto terminado|not present it as a finished product/i);
});

test('WEB-135 · móvil conserva scroll horizontal y acceso a los casos nuevos', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(sitePath(''));
  const shelf = page.locator('#proyectos .shelf-scroll');
  const overflow = await shelf.evaluate((node) => getComputedStyle(node).overflowX);
  expect(['auto', 'scroll']).toContain(overflow);
  await page.getByRole('button', { name: 'Abrir proyecto: presencia digital del Colegio y Liceo Pablo Neruda' }).scrollIntoViewIfNeeded();
  await expect(page.getByRole('button', { name: 'Abrir proyecto: presencia digital del Colegio y Liceo Pablo Neruda' })).toBeVisible();
});

for (const lang of ['es','en','pt'] as const) {
  test(`Cajito case · ${lang}`, async ({page})=>{
    await page.goto((lang==='es'?sitePath(''):sitePath('')+lang+'.html')+'#project=bajamegas&page=0');
    const dialog=page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Cajito');
    await expect(page.locator('#proyectos .spine[data-project="bajamegas"]')).toHaveCount(1);
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`Social Hub private case · ${lang}`, async ({page}) => {
    await page.goto((lang==='es'?sitePath(''):sitePath('')+lang+'.html')+'#project=social-hub&page=0');
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('dialog')).toContainText('Social Hub');
    await expect(page.locator('#proyectos .spine[data-project="social-hub"]')).toHaveCount(1);
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`Performance Hub case · ${lang}`, async ({page}) => {
    await page.goto((lang==='es'?sitePath(''):sitePath('')+lang+'.html')+'#project=performance-hub&page=0');
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('dialog')).toContainText('Performance Hub');
    await expect(page.locator('#proyectos .spine[data-project="performance-hub"]')).toHaveCount(1);
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`Cajito collection · ${lang}`, async ({page}) => {
    const home = lang==='es'?sitePath(''):sitePath('')+lang+'.html';
    await page.goto(home);
    for (const id of ['bajamegas','bajamegas-pdf','bajamegas-ocr','bajamegas-audio']) {
      await expect(page.locator(`#proyectos .spine[data-project="${id}"]`)).toHaveCount(1);
      await page.goto(home+`#project=${id}&page=0`);
      await expect(page.getByRole('dialog')).toBeVisible();
      await expect(page.getByRole('dialog')).toContainText('Cajito');
    }
  });
}

for (const lang of ['es','en','pt'] as const) {
  test(`Private architecture evidence · ${lang}`, async ({page}) => {
    const home = lang==='es'?sitePath(''):sitePath('')+lang+'.html';
    for (const id of ['social-hub','performance-hub']) {
      await page.goto(home+`#project=${id}&page=4`);
      const image = page.locator('#bookmodal img[src*="project-evidence"]');
      const next = page.locator('#bookmodal .bm-nav.next');
      const seen = () => image.first().waitFor({ state: 'visible', timeout: 1500 }).then(() => true, () => false);
      for (let turn = 0; turn < 20 && !(await seen()); turn += 1) {
        const before = await page.locator('.bm-foot').innerText();
        await next.click();
        await expect(page.locator('.bm-foot')).not.toHaveText(before);
      }
      await expect(image.first()).toHaveAttribute('alt', /.+/);
      await image.first().scrollIntoViewIfNeeded();
      await expect.poll(() => image.first().evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0 && img.naturalHeight > 0)).toBe(true);
      const src = await image.first().evaluate((img: HTMLImageElement) => img.currentSrc);
      expect(new URL(src).origin).toBe(new URL(page.url()).origin);
      const asset = await page.request.get(src);
      expect(asset.ok()).toBeTruthy();
      expect(asset.headers()['content-type']).toContain('image/svg+xml');
    }
  });
}
