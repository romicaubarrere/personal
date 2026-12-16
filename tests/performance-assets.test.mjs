import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const repositoryRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = join(repositoryRoot, 'dist');

async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesUnder(path) : [path];
  }))).flat();
}

async function totalBytes(paths) {
  const sizes = await Promise.all(paths.map(async (path) => (await stat(path)).size));
  return sizes.reduce((total, size) => total + size, 0);
}

test('la tarjeta social conserva sus dimensiones con un peso optimizado', async () => {
  const imagePath = join(distRoot, 'social-preview.png');
  const image = await readFile(imagePath);

  assert.equal(image.subarray(1, 4).toString(), 'PNG');
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(image.length <= 50 * 1024, `La tarjeta social pesa ${image.length} bytes`);
});

test('los recursos compilados respetan presupuestos de transferencia', async () => {
  const files = await filesUnder(distRoot);
  const javascript = files.filter((path) => extname(path) === '.js');
  const styles = files.filter((path) => extname(path) === '.css');
  const downloadableDocuments = files.filter((path) => extname(path) === '.pdf');
  // Videos are requested only after selecting a card, never as page resources.
  const media = files.filter((path) => extname(path) === '.mp4');
  const sharedResources = files.filter((path) => !['.pdf', '.html', '.mp4'].includes(extname(path)));
  assert.equal(media.length, 6, 'Solo los seis videos ya publicados');
  assert.ok(await totalBytes(media) <= 20 * 1024 * 1024, 'Los videos superan 20 MiB');
  for (const path of media) assert.ok((await stat(path)).size <= 5 * 1024 * 1024, 'Cada video debe pesar menos de 5 MiB');
  const htmlDocuments = files.filter((path) => extname(path) === '.html');

  // The independent notebook does not load the portfolio's React island.
  // Keep the original 220 KiB portfolio budget, and cap the notebook-exclusive bundle separately.
  const notebook = await readFile(join(distRoot, 'ahora-me-dio-por.html'), 'utf8');
  const notebookScripts = new Set([...notebook.matchAll(/<script\b[^>]*src="\/personal\/([^"]+\.js)"/g)].map(match => join(distRoot, match[1])));
  const otherScripts = new Set();
  for (const document of htmlDocuments.filter(path => !path.endsWith('/ahora-me-dio-por.html'))) {
    const html = await readFile(document, 'utf8');
    for (const match of html.matchAll(/<script\b[^>]*src="\/personal\/([^"]+\.js)"/g)) otherScripts.add(join(distRoot, match[1]));
  }
  const exclusiveNotebook = javascript.filter(path => notebookScripts.has(path) && !otherScripts.has(path));
  assert.ok(exclusiveNotebook.length > 0, 'El cuaderno tiene un bundle independiente');
  assert.ok(await totalBytes(javascript.filter(path => !exclusiveNotebook.includes(path))) <= 220 * 1024, 'El JavaScript del portfolio supera 220 KiB');
  assert.ok(await totalBytes(exclusiveNotebook) <= 20 * 1024, 'El JavaScript exclusivo del cuaderno supera 20 KiB');
  assert.ok(await totalBytes(javascript) <= 240 * 1024, 'El JavaScript total supera 240 KiB');
  const cssBytes = await totalBytes(styles);
  const cssBundles = await Promise.all(styles.map(async path => ({path:path.slice(distRoot.length+1),bytes:(await stat(path)).size})));
  cssBundles.sort((a,b)=>b.bytes-a.bytes);
  console.log('CSS budget:', cssBytes, '/', 110*1024, 'bytes', JSON.stringify(cssBundles));
  assert.ok(cssBytes <= 110 * 1024, `El CSS supera 110 KiB: ${cssBytes} bytes`);
  assert.ok(await totalBytes(sharedResources) <= 500 * 1024, 'Los recursos compartidos superan 500 KiB');
  for (const document of htmlDocuments) {
    assert.ok((await stat(document)).size <= 100 * 1024, `${document} supera 100 KiB`);
  }
  assert.equal(downloadableDocuments.length, 1, 'Debe publicarse solo el CV aprobado');
  assert.ok(downloadableDocuments[0].endsWith('cv/romina-caubarrere-cv.pdf'));
  assert.ok(
    await totalBytes(downloadableDocuments) <= 125 * 1024,
    'Los documentos descargables superan 125 KiB'
  );
  assert.equal(files.some((path) => path.endsWith('.map')), false, 'No se publican source maps');
});

test('las fuentes externas conservan conexiones anticipadas', async () => {
  const home = await readFile(join(distRoot, 'index.html'), 'utf8');

  assert.match(home, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
  assert.match(home, /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/);
  assert.match(home, /family=Fraunces:[^"']+family=DM\+Sans:[^"']+family=Caveat:[^"']+display=swap/);
});

test('la isla React interactiva se hidrata al cargar', async () => {
  const home = await readFile(join(distRoot, 'index.html'), 'utf8');
  const pageSource = await readFile(join(repositoryRoot, 'src', 'components', 'home', 'Home.astro'), 'utf8');

  assert.match(pageSource, /<ProjectBookcase \{lang\} \{projects\} client:load \/>/);
  assert.doesNotMatch(pageSource, /client:idle/);
  assert.match(home, /client="load"/);
});
