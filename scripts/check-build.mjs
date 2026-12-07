import assert from 'node:assert/strict';
import { access, readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const custom = process.env.PORTFOLIO_CUSTOM_DOMAIN === '1';
const transition = process.env.PORTFOLIO_CUSTOM_DOMAIN === 'transition';
const origin = custom ? 'https://rominacaubarrere.com' : 'https://romicaubarrere.github.io';
const base = custom ? '/' : '/personal/';
const publicUrl = origin + base;
const files = await readdir('dist', { recursive: true });
if (transition) {
  for (const file of files.filter(file => !file.startsWith('personal/'))) {
    // readdir also includes directories; compare only original regular files.
    if (!(await stat(join('dist', file))).isFile()) continue;
    assert.deepEqual(await readFile(join('dist/personal', file)), await readFile(join('dist', file)), `transition copy: ${file}`);
  }
}
const pages = files.filter(file => file.endsWith('.html') && file !== '404.html' && !file.startsWith('personal/'));
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(new Set(locations), new Set(pages.map(page => publicUrl + (page === 'index.html' ? '' : page))));
const robots = await readFile('dist/robots.txt', 'utf8');
assert.ok(robots.includes(`Allow: ${base}\n`));
assert.ok(robots.includes(`Sitemap: ${publicUrl}sitemap.xml`));
const feed = await readFile('dist/feed.xml', 'utf8');
assert.ok(feed.includes(`<link>${publicUrl}</link>`));
assert.ok(feed.includes(`href="${publicUrl}feed.xml"`));

let links = 0;
for (const page of [...pages, '404.html']) {
  const html = await readFile(join('dist', page), 'utf8');
  const canonical = publicUrl + (page === 'index.html' ? '' : page);
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), `${page}: canonical`);
  assert.ok(html.includes(`property="og:url" content="${canonical}"`), `${page}: OG URL`);
  assert.ok(html.includes(`data-domains="${new URL(origin).hostname}"`), `${page}: analytics domain`);
  if (custom) assert.ok(!html.includes('https://romicaubarrere.github.io/personal'), `${page}: stale metadata`);
  for (const match of html.matchAll(/\b(?:href|src|poster|content)="([^"<>]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (!raw.startsWith('/') && !raw.startsWith(origin + '/')) continue;
    const url = new URL(raw, canonical);
    if (url.origin !== origin) continue;
    assert.ok(url.pathname.startsWith(base), `${page}: ${raw} escapes base`);
    if (custom) assert.ok(!url.pathname.startsWith('/personal/'), `${page}: stale internal link ${raw}`);
    const relative = decodeURIComponent(url.pathname.slice(base.length));
    await access(join('dist', relative === '' ? 'index.html' : relative));
    links++;
  }
  for (const block of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const json = JSON.parse(block[1]);
    if (custom) assert.ok(!JSON.stringify(json).includes('romicaubarrere.github.io/personal'), `${page}: stale JSON-LD`);
  }
  if (custom && page !== '404.html') {
    const alias = await readFile(join('dist', 'personal', page), 'utf8');
    assert.ok(alias.includes(`href="${canonical}"`), `${page}: legacy canonical`);
    assert.ok(alias.includes('window.location.search + window.location.hash'), `${page}: preserve deep link`);
    assert.ok(!locations.some(url => new URL(url).pathname.startsWith('/personal/')));
  }
}
// Browser-loaded video paths are compiled into the notebook's JS bundle.
const scripts = await Promise.all(files.filter(file => file.startsWith('_astro/') && file.endsWith('.js')).map(file => readFile(join('dist', file), 'utf8')));
const videoScript = scripts.find(script => script.includes('n5-pedido-de-pausa-v1.mp4'));
assert.ok(videoScript, 'video catalogue bundle');
if (custom) assert.ok(!videoScript.includes('/personal/ahoramediopor/'), 'stale video path');
console.log(`Checked ${pages.length} pages, ${links} internal references, sitemap, RSS, robots, metadata, videos and ${custom ? 'legacy redirects' : 'project base'}.`);
