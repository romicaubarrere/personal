import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const html = await readFile(new URL('dist/ahora-me-dio-por.html', root), 'utf8');
test('el cuaderno tiene una ruta del portfolio y se descubre desde la portada', async () => {
  const home = await readFile(new URL('dist/index.html', root), 'utf8');
  assert.match(home, /href="\/personal\/ahora-me-dio-por\.html"/);
  assert.match(html, /rel="canonical" href="https:\/\/romicaubarrere\.github\.io\/personal\/ahora-me-dio-por\.html"/);
  assert.doesNotMatch(html, /chatgpt\.site|127\.0\.0\.1/);
});
test('el cuaderno no carga React ni reproductores hasta que se necesitan', async () => {
  assert.doesNotMatch(html, /<astro-island|<iframe\b/);
  const scriptPaths = [...html.matchAll(/<script\b[^>]*src="(\/personal\/[^\"]+)"/g)].map(m => m[1]);
  const cssPaths = [...html.matchAll(/<link\b[^>]*href="(\/personal\/[^\"]+\.css)"/g)].map(m => m[1]);
  const total = async paths => (await Promise.all(paths.map(path => stat(new URL('dist/'+path.slice('/personal/'.length), root))))).reduce((n,s) => n+s.size, 0);
  assert.ok(await total(scriptPaths) < 20 * 1024, 'la página carga menos de 20 KiB de JS propio');
  assert.ok(await total(cssPaths) < 30 * 1024, 'la página carga menos de 30 KiB de CSS propio');
  const app = await readFile(new URL('src/scripts/ahoramediopor/app.js', root), 'utf8');
  assert.match(app, /document\.createElement\('video'\)/);
  assert.match(app, /player\.preload='none'/);
  assert.doesNotMatch(app, /document\.createElement\('iframe'\)/);
  assert.doesNotMatch(app, /autoplay=1/);
});
