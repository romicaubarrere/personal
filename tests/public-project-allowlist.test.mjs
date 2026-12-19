import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const approvedIds = ['fisica','pmi','habitar','javamoment','monopoly-mobile','portfolio','bajamegas','bajamegas-pdf','bajamegas-ocr','bajamegas-audio','neruda-digital','social-hub','performance-hub'].sort();
for (const route of ['index.html','en.html','pt.html']) {
  test(`Only approved public project cases in ${route}`, async () => {
    const source = await readFile(new URL('../dist/' + route, import.meta.url), 'utf8');
    const ids = [...source.matchAll(/data-project="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual([...new Set(ids)].sort(), approvedIds);
  });
}

/* Carry forward the withdrawal regression from superseded PR #224. */
const withdrawn = /veo[\s_-]*casas|\b5[\s_-]*bit\b/i;
async function scanPublicOutput(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await scanPublicOutput(path);
    else if (/\.(html|js|mjs|json|xml|txt|css)$/i.test(entry.name)) {
      assert.doesNotMatch(await readFile(path, 'utf8'), withdrawn, path);
    }
  }
}
test('withdrawn cases are absent from generated public pages and bundles', async () => {
  await scanPublicOutput(fileURLToPath(new URL('../dist/', import.meta.url)));
});

/* Decisión del 19/12/2026: los productos propios van al frente del estante. */
for (const route of ['index.html','en.html','pt.html']) {
  test(`Performance Hub y Social Hub abren el estante en ${route}`, async () => {
    const source = await readFile(new URL('../dist/' + route, import.meta.url), 'utf8');
    const ids = [...new Set([...source.matchAll(/data-project="([^"]+)"/g)].map(match => match[1]))];
    assert.deepEqual(ids.slice(0, 2), ['performance-hub', 'social-hub']);
    assert.doesNotMatch(source, /github\.com\/romicaubarrere\/(social-hub|performance-hub)/i);
  });
}
