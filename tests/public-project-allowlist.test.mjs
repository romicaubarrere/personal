import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const approvedIds = ['fisica','pmi','habitar','javamoment','monopoly-mobile','portfolio','bajamegas','neruda-digital'].sort();
for (const route of ['index.html','en.html','pt.html']) {
  test(`Only approved public project cases in ${route}`, async () => {
    const source = await readFile(new URL('../dist/' + route, import.meta.url), 'utf8');
    const ids = [...source.matchAll(/data-project="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual([...new Set(ids)].sort(), approvedIds);
  });
}
