import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

if (process.env.PORTFOLIO_CUSTOM_DOMAIN === 'transition') {
  // The current build works under /personal and at the domain root while
  // Pages/DNS switch independently. Copy a fixed inventory, never recursively
  // copy the compatibility directory into itself.
  const entries = (await readdir('dist')).filter(entry => entry !== 'personal');
  await mkdir('dist/personal', { recursive: true });
  for (const entry of entries) await cp(join('dist', entry), join('dist/personal', entry), { recursive: true });
  console.log('Prepared identical routes and resources for both cutover locations');
}

// Pages handles the github.io -> custom-domain HTTP redirect. These documents
// also support previously shared /personal/... paths on the custom domain.
if (process.env.PORTFOLIO_CUSTOM_DOMAIN === '1') {
  const routes = (await readdir('dist', { recursive: true }))
    .filter(path => path.endsWith('.html') && path !== '404.html' && !path.startsWith('personal/'));
  for (const route of routes) {
    const path = route === 'index.html' ? '/' : '/' + route;
    const target = 'https://rominacaubarrere.com' + path;
    const document = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0;url=${path}"><title>Romina Caubarrere</title><script>window.location.replace(${JSON.stringify(path)} + window.location.search + window.location.hash);</script></head><body><a href="${path}">Ir a la página actual</a></body></html>`;
    const alias = join('dist', 'personal', route);
    await mkdir(dirname(alias), { recursive: true });
    await writeFile(alias, document);
  }
  console.log(`Generated ${routes.length} legacy path redirects`);
}
