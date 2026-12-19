import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test('AUDIT-UI-001 · selector con banderas no tapa controles del menú', async ({ page }) => {
  await page.goto(sitePath(''));
  const switcher = page.locator('.language-switcher');
  await expect(switcher).toBeVisible();
  await expect(switcher.locator('a')).toHaveCount(3);

  const styles = await switcher.evaluate((node) => {
    const cs = getComputedStyle(node);
    const box = node.getBoundingClientRect();
    return {
      bottom: box.bottom,
      top: box.top,
      viewportHeight: window.innerHeight,
      viewportWidth: window.innerWidth,
      width: box.width,
      height: box.height,
      direction: cs.flexDirection
    };
  });

  await expect(switcher.locator('.language-flag')).toHaveCount(3);
  if (styles.viewportWidth <= 760) expect(styles.top).toBeLessThan(64);
  else expect(styles.top).toBeGreaterThan(styles.viewportHeight / 2);
  expect(styles.top).toBeGreaterThanOrEqual(0);
  expect(styles.bottom).toBeLessThanOrEqual(styles.viewportHeight);
  expect(styles.width).toBeLessThan(styles.viewportWidth);
  expect(styles.direction).toBe('row');
  expect(styles.width).toBeLessThanOrEqual(230);
  expect(styles.height).toBeLessThanOrEqual(64);

  const languageRects = await switcher.locator('a').evaluateAll((nodes) =>
    nodes.map((node) => {
      const r = node.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    })
  );
  const navRects = await page.locator('#primary-nav a:visible').evaluateAll((nodes) =>
    nodes.map((node) => {
      const r = node.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    })
  );

  for (const a of languageRects) {
    expect(a.width).toBeGreaterThanOrEqual(44);
    expect(a.height).toBeGreaterThanOrEqual(44);
    for (const b of navRects) {
      const overlaps = !(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y);
      expect(overlaps).toBe(false);
    }
  }
});

test('AUDIT-UI-002 · experiencia se ve sin depender de IntersectionObserver', async ({ page }) => {
  await page.addInitScript(() => {
    // @ts-expect-error simulated legacy/no-observer environment
    window.IntersectionObserver = undefined;
  });
  await page.goto(sitePath('formacion.html#experiencia'));

  await expect(page.locator('#experiencia')).toBeVisible();
  await expect(page.locator('#experiencia .job-card')).toHaveCount(4);
  for (const card of await page.locator('#experiencia .job-card').all()) {
    await expect(card).toBeVisible();
  }
  await expect(page.locator('.contact-tab')).toBeHidden();
});

test('AUDIT-UI-003 · la transición entre secciones ya no crea un bloque crema', async ({ page }) => {
  await page.goto(sitePath(''));
  const seams = page.locator('.studio-seam');
  await expect(seams).toHaveCount(3);

  const backgrounds = await seams.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).backgroundColor)
  );
  expect(backgrounds.every((value) => value === 'rgba(0, 0, 0, 0)')).toBe(true);
});

test('AUDIT-UI-004 · mobile conserva selector e interacción de menú sin solapamiento', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'Cobertura exclusiva de mobile');
  await page.goto(sitePath(''));

  const switcher = page.locator('.language-switcher');
  const toggle = page.locator('#navToggle');
  await expect(switcher).toBeVisible();
  await expect(toggle).toBeVisible();

  const a = await switcher.boundingBox();
  const b = await toggle.boundingBox();
  if (a && b) {
    const overlaps = !(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y);
    expect(overlaps).toBe(false);
  }

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#primary-nav')).toBeVisible();
});

test('AUDIT-UI-005 · en escritorio bajo el selector no tapa las acciones del hero', async ({ page }) => {
  for (const [width, height] of [[1440, 666], [1440, 688], [1280, 600]]) {
    await page.setViewportSize({ width, height });
    for (const route of [sitePath(''), sitePath('en.html'), sitePath('pt.html')]) {
      await page.goto(route);
      const switcher = await page.locator('.language-switcher').boundingBox();
      expect(switcher).not.toBeNull();
      expect(switcher!.y).toBeGreaterThan(height / 2);
      for (const action of await page.locator('.hero-actions a').all()) {
        const b = await action.boundingBox();
        expect(b).not.toBeNull();
        const apart = switcher!.x + switcher!.width <= b!.x || b!.x + b!.width <= switcher!.x
          || switcher!.y + switcher!.height <= b!.y || b!.y + b!.height <= switcher!.y;
        expect(apart, `${route} ${width}x${height}`).toBe(true);
      }
    }
  }
});
