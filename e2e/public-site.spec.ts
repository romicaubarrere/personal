import { sitePath, sitePrefixPattern } from './site-path';
import { expect, test } from '@playwright/test';

const localizedPages = [
  { path: sitePath(''), lang: 'es' },
  { path: sitePath('en.html'), lang: 'en' },
  { path: sitePath('pt.html'), lang: 'pt' },
  { path: sitePath('como-trabajo.html'), lang: 'es' },
  { path: sitePath('en/comunidad-charlas.html'), lang: 'en' },
  { path: sitePath('pt/formacion.html'), lang: 'pt' }
];

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test('las rutas principales cargan en el idioma esperado', async ({ page }) => {
  for (const route of localizedPages) {
    const response = await page.goto(route.path, { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), route.path).toBeTruthy();
    await expect(page.locator('html')).toHaveAttribute('lang', route.lang);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1')).toBeVisible();
  }
});

test('las tres portadas conservan secciones, casos interactivos y CV', async ({ page }) => {
  const homes = [
    { path: sitePath(''), close: 'Cerrar proyecto' },
    { path: sitePath('en.html'), close: 'Close project' },
    { path: sitePath('pt.html'), close: 'Fechar projeto' }
  ];
  for (const home of homes) {
    await page.goto(home.path);
    for (const id of ['top', 'sobre', 'proyectos', 'forma-de-trabajo', 'charlas', 'lecturas', 'contacto']) {
      await expect(page.locator(`#${id}`), `${home.path} #${id}`).toHaveCount(1);
    }
    await expect(page.locator('.spine')).toHaveCount(10);
    await expect(page.locator('[data-analytics-event="contact_cv_download"]')).toHaveAttribute('href', 'cv/romina-caubarrere-cv.pdf');
    await page.locator('.spine[data-book="habitar"]').click();
    await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'false');
    await page.getByRole('button', { name: home.close, exact: true }).first().click();
    await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'true');
  }
});

test('la 404 conserva el idioma y vuelve a la portada equivalente', async ({ page }) => {
  const cases = [
    { path: sitePath('no-existe'), lang: 'es', heading: 'Página no encontrada', home: sitePath(''), privacy: 'Privacidad', privacyHref: sitePath('privacidad.html') },
    { path: sitePath('en/no-existe'), lang: 'en', heading: 'Page not found', home: sitePath('en.html'), privacy: 'Privacy', privacyHref: sitePath('en/privacy.html') },
    { path: sitePath('pt/no-existe'), lang: 'pt', heading: 'Página não encontrada', home: sitePath('pt.html'), privacy: 'Privacidade', privacyHref: sitePath('pt/privacidade.html') }
  ];

  for (const current of cases) {
    const response = await page.goto(current.path, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), current.path).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', current.lang);
    await expect(page.locator('h1')).toHaveText(current.heading);
    await expect(page.locator('[data-i18n="cta"]')).toHaveAttribute('href', current.home);
    await expect(page.locator('[data-i18n="privacy"]')).toHaveText(current.privacy);
    await expect(page.locator('[data-i18n="privacy"]')).toHaveAttribute('href', current.privacyHref);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
  }
});

test('el selector conserva la página al cambiar de idioma', async ({ page }) => {
  await page.goto(sitePath('como-trabajo.html'));
  const languages = page.locator('.language-switcher');

  await languages.locator('a[hreflang="en"]').click();
  await expect(page).toHaveURL(new RegExp(sitePrefixPattern + '/en/como-trabajo\\.html$'));
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.locator('.language-switcher a[hreflang="pt"]').click();
  await expect(page).toHaveURL(new RegExp(sitePrefixPattern + '/pt/como-trabajo\\.html$'));
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt');
});

test('cerrar un proyecto consume su entrada de historial sin duplicar la home', async ({ page }) => {
  await page.goto(sitePath('como-trabajo.html'));
  await page.goto(sitePath(''));

  await page.locator('.spine[data-book="fisica"]').click();
  await expect(page).toHaveURL(/#project=fisica&page=0$/);
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'false');

  await page.getByRole('button', { name: 'Cerrar proyecto', exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp(sitePrefixPattern + '/$'));
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'true');

  await page.goForward();
  await expect(page).toHaveURL(/#project=fisica&page=0$/);
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'false');
  await expect(page.getByRole('button', { name: 'Cerrar proyecto', exact: true }).first()).toBeFocused();

  await page.goBack();
  await expect(page).toHaveURL(new RegExp(sitePrefixPattern + '/$'));
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'true');

  await page.goBack();
  await expect(page).toHaveURL(new RegExp(sitePrefixPattern + '/como-trabajo\\.html$'));
});

test('la navegación móvil abre, navega y vuelve a cerrarse', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'Cobertura exclusiva del viewport móvil');
  await page.goto(sitePath(''));

  const toggle = page.locator('#navToggle');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  await page.getByRole('link', { name: 'Proyectos', exact: true }).click();
  await expect(page).toHaveURL(/#proyectos$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#proyectos')).toBeVisible();
});

test('las notas se despegan antes de navegar con mouse o teclado', async ({ page }) => {
  await page.goto(sitePath(''));
  const note = page.locator('.sticky-link').first();
  await note.click({ noWaitAfter: true });
  await expect(note).toHaveClass(/is-lifting/);
  await page.waitForURL(new RegExp(sitePrefixPattern + '/posts/por-que-hago-tantas-preguntas\\.html$'));

  await page.goto(sitePath(''));
  const keyboardNote = page.locator('.sticky-link').nth(1);
  await keyboardNote.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(new RegExp(sitePrefixPattern + '/posts/cuando-puedas\\.html$'));
});
