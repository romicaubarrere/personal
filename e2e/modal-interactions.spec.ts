import { sitePath, sitePrefixPattern } from './site-path';
import { expect, test, type Page } from '@playwright/test';

async function openHabitar(page: Page) {
  await page.goto(sitePath(''));
  const trigger = page.locator('.spine[data-book="habitar"]');
  await trigger.focus();
  await trigger.click();
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'false');
  return trigger;
}

async function dispatchSwipe(page: Page, startX: number, endX: number) {
  await page.locator('#bookmodal .bk').evaluate((element, points) => {
    const eventWithTouch = (type: string, clientX: number) => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperty(event, 'changedTouches', {
        value: [{ clientX }],
        configurable: true
      });
      element.dispatchEvent(event);
    };
    eventWithTouch('touchstart', points.startX);
    eventWithTouch('touchend', points.endX);
  }, { startX, endX });
}

async function waitClosed(page: Page) {
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('body')).not.toHaveClass(/modal-open/);
}

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test('TC-MOD-005 · swipe 47/48/49px respeta exactamente el umbral móvil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHabitar(page);
  await expect(page).toHaveURL(/page=0$/);

  await dispatchSwipe(page, 200, 153);
  await expect(page).toHaveURL(/page=0$/);

  await dispatchSwipe(page, 200, 152);
  await expect(page).toHaveURL(/page=1$/);

  await dispatchSwipe(page, 200, 151);
  await expect(page).toHaveURL(/page=2$/);
});

test('TC-MOD-006 · primera/intermedia/última página actualizan controles y límites', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHabitar(page);
  const prev = page.getByRole('button', { name: 'anterior' });
  const next = page.getByRole('button', { name: 'siguiente' });

  await expect(prev).toBeDisabled();
  await expect(next).toBeEnabled();

  await next.click();
  await expect(page).toHaveURL(/page=1$/);
  await expect(prev).toBeEnabled();
  await expect(next).toBeEnabled();

  await page.evaluate(() => document.fonts.ready);
  const total = Number((await page.locator('.bm-foot').innerText()).match(/\/ (\d+)/)?.[1]);
  expect(total).toBeGreaterThanOrEqual(8);
  for (let pageIndex = 2; pageIndex < total; pageIndex += 1) {
    await next.click();
    await expect(page).toHaveURL(new RegExp(`page=${pageIndex}$`));
  }
  await expect(next).toBeDisabled();
  await expect(prev).toBeEnabled();
});

test('TC-MOD-007 · X, backdrop, Escape y botón móvil cierran el modal', async ({ page }) => {
  const methods = ['x', 'backdrop', 'escape', 'mobile'] as const;

  for (const method of methods) {
    await page.setViewportSize({ width: method === 'mobile' ? 390 : 1024, height: 844 });
    await openHabitar(page);

    if (method === 'x') await page.locator('.bm-close').click();
    if (method === 'backdrop') await page.locator('.bm-backdrop').click({ position: { x: 5, y: 5 } });
    if (method === 'escape') await page.keyboard.press('Escape');
    if (method === 'mobile') await page.locator('.bm-close-mobile').click();

    await waitClosed(page);
    await expect(page).not.toHaveURL(/#project=/);
  }
});

test('TC-MOD-008 · cerrar restaura body, inert y foco al disparador', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 844 });
  const trigger = await openHabitar(page);
  const projectShelf = page.locator('#proyectos');

  await expect(page.locator('body')).toHaveClass(/modal-open/);
  await expect(page.locator('#bookmodal')).not.toHaveAttribute('inert', '');
  await expect(projectShelf).toHaveAttribute('inert', '');

  await page.keyboard.press('Escape');
  await waitClosed(page);
  await expect(trigger).toBeFocused();
  await expect(projectShelf).not.toHaveAttribute('inert', '');
  await expect(page.locator('#bookmodal')).toHaveAttribute('inert', '');
});

test('TC-MOD-010 · URL directa normaliza page válida, inválida y fuera de rango sin sumar historial', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const foot = page.locator('.bm-foot');

  await page.goto(sitePath('#project=habitar&page=0'));
  await expect(page).toHaveURL(/#project=habitar&page=0$/);
  // La cantidad de hojas depende de la pantalla: el texto que no entra sigue en la siguiente.
  await page.evaluate(() => document.fonts.ready);
  await expect(foot).toContainText(/^1 \/ \d+/);
  const total = Number((await foot.innerText()).match(/\/ (\d+)/)?.[1]);
  expect(total).toBeGreaterThanOrEqual(8);

  await page.goto(sitePath(`#project=habitar&page=${total - 1}`));
  await expect(page).toHaveURL(new RegExp(`#project=habitar&page=${total - 1}$`));
  await expect(foot).toContainText(`${total} / ${total}`);

  for (const outside of [total, 999]) {
    await page.goto(sitePath(`#project=habitar&page=${outside}`));
    await expect(page).toHaveURL(new RegExp(`#project=habitar&page=${total - 1}$`));
    await expect(foot).toContainText(`${total} / ${total}`);
  }
  await expect(page.getByRole('button', { name: 'siguiente' })).toBeDisabled();

  await page.goto(sitePath('#project=habitar&page=-10'));
  await expect(page).toHaveURL(/#project=habitar&page=0$/);
  await expect(foot).toContainText(`1 / ${total}`);
  await expect(page.getByRole('button', { name: 'anterior' })).toBeDisabled();

  await page.goto(sitePath('#project=habitar&page=abc'));
  await expect(page).toHaveURL(/#project=habitar&page=0$/);
  await expect(foot).toContainText(`1 / ${total}`);

  await page.goto(sitePath('#project=no-existe&page=2'));
  await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('body')).not.toHaveClass(/modal-open/);
});

test('WEB-136 · un project inválido limpia el hash sin sumar otra entrada al historial', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(sitePath(''));

  for (const invalidHash of ['#project=', '#project=no-existe', '#project=%E2%9C%93&page=2']) {
    const historyBefore = await page.evaluate(() => window.history.length);
    await page.evaluate((hash) => {
      window.location.hash = hash;
    }, invalidHash);

    await expect(page).toHaveURL(new RegExp(sitePrefixPattern + '/$'));
    await expect(page.locator('#bookmodal')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('body')).not.toHaveClass(/modal-open/);
    await expect.poll(() => page.evaluate(() => window.history.length)).toBe(historyBefore + 1);
  }
});

// Decisión de Romina (19/12/2026): en móvil el libro muestra una sola página legible.
test('TC-MOD-012 · en móvil se ve una página y avanzar/retroceder muestra la página correcta', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHabitar(page);
  const visible = page.locator('.pg-left');
  await expect(page.locator('.pg-right')).toBeHidden();
  const width = (await visible.boundingBox())?.width ?? 0;
  expect(width).toBeGreaterThan(330);
  const first = (await visible.innerText()).trim();
  const pageBox = await visible.boundingBox();
  for (const name of ['anterior', 'siguiente']) {
    const navBox = await page.getByRole('button', { name }).boundingBox();
    expect(navBox!.y).toBeGreaterThanOrEqual(pageBox!.y + pageBox!.height - 1);
    expect(navBox!.y + navBox!.height).toBeLessThanOrEqual(844);
  }

  await page.getByRole('button', { name: 'siguiente' }).click();
  await expect(page).toHaveURL(/page=1$/);
  await expect(page.locator('.leaf')).toHaveCount(0);
  const second = (await visible.innerText()).trim();
  expect(second).not.toBe(first);

  await page.getByRole('button', { name: 'anterior' }).click();
  await expect(page).toHaveURL(/page=0$/);
  await expect(page.locator('.leaf')).toHaveCount(0);
  expect((await visible.innerText()).trim()).toBe(first);
});

test('ningún libro del estante corta texto', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(sitePath(''));
  const spines = page.locator('#proyectos .spine');
  const next = page.getByRole('button', { name: 'siguiente' });
  for (let book = 0; book < await spines.count(); book += 1) {
    await spines.nth(book).evaluate((element: HTMLElement) => element.click());
    await expect(page.locator('#bookmodal')).toHaveClass(/open/);
    for (let turn = 0; turn < 40; turn += 1) {
      const cut = await page.locator('.bk .pgc').evaluateAll((sheets) =>
        sheets.filter((sheet) => (sheet as HTMLElement).offsetParent && sheet.scrollHeight > sheet.clientHeight + 1).length);
      expect(cut).toBe(0);
      if (await next.isDisabled()) break;
      const before = await page.locator('.bm-foot').innerText();
      await next.evaluate((element: HTMLElement) => element.click());
      await expect(page.locator('.bm-foot')).not.toHaveText(before);
    }
    await page.keyboard.press('Escape');
    await expect(page.locator('#bookmodal')).not.toHaveClass(/open/);
  }
});
