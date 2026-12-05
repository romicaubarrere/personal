import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';

const withdrawn = /veo[\\s_-]*casas/i;
async function scan(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await scan(path);
    else if (/\\.(html|js|mjs|json|xml|txt|css)$/i.test(entry.name)) {
      assert.doesNotMatch(await readFile(path, 'utf8'), withdrawn, path);
    }
  }
}
test('withdrawn client is absent from all generated public text and JavaScript', async () => {
  await scan(new URL('../dist/', import.meta.url).pathname);
});
