import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const { PAGE_URL, EXPECTED_SHA } = process.env;
if (!PAGE_URL || !EXPECTED_SHA) throw new Error('PAGE_URL y EXPECTED_SHA son obligatorios');
const base = new URL(PAGE_URL.endsWith('/') ? PAGE_URL : PAGE_URL + '/');
const output = 'production-visual-qa';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const [name, width, height] of [['desktop', 1280, 800], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    await page.route('https://cloud.umami.is/**', route => route.abort());
    const visit = async (path) => {
      const response = await page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded', timeout: 30_000 });
      assert.ok(response?.ok(), 'La ruta pública debe responder correctamente');
      assert.equal(await page.locator('meta[name="build-commit"]').getAttribute('content'), EXPECTED_SHA, 'La captura debe corresponder al commit desplegado');
      await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 5000))]));
    };
    await visit('');
    const heading = page.locator('.hero h1');
    assert.equal((await heading.innerText()).replace(/\s+/g, ' ').trim(), 'Romi Caubarrere');
    await page.locator('.portrait-photo').waitFor({ state: 'visible' });
    await page.waitForFunction(() => { const image = document.querySelector('.portrait-photo'); return image?.complete && image.naturalWidth > 0; });
    await page.locator('.hero').screenshot({ path: output + '/hero-' + name + '.png', animations: 'disabled', timeout: 30_000 });
    await visit('ahora-me-dio-por.html');
    const articles = page.locator('#articulos');
    assert.ok(await articles.locator('.article-card').count() >= 6);
    await articles.screenshot({ path: output + '/articles-' + name + '.png', animations: 'disabled', timeout: 30_000 });
    await page.close();
  }
  console.log('Capturas reales de producción: ' + base.href + ' · ' + EXPECTED_SHA);
} finally {
  await browser.close();
}
