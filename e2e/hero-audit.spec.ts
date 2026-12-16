import { sitePath } from './site-path';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

const messages = [
  [sitePath(''), 'Hago muchas preguntas, ordeno lo complejo y convierto decisiones en un plan que el equipo puede ejecutar.'],
  [sitePath('en.html'), 'I ask a lot of questions, bring order to complexity and turn decisions into a plan the team can execute.'],
  [sitePath('pt.html'), 'Faço muitas perguntas, organizo a complexidade e transformo decisões em um plano que a equipe consegue executar.']
] as const;

for (const [path, message] of messages) {
  test(`HERO-AUDIT · propuesta específica en ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('.hero-copy')).toHaveText(message);
    await expect(page.locator('.hero-copy')).not.toContainText(/personas, producto y tecnología|people, product and technology|pessoas, produto e tecnologia/i);
  });
}

test('HERO-AUDIT · CTA tienen costura visible y siguen siendo enlaces accesibles', async ({ page }) => {
  await page.goto(sitePath(''));
  const actions = page.locator('.hero-actions .hero-link');
  await expect(actions).toHaveCount(2);
  await expect(actions.nth(0)).toHaveAttribute('href', '#proyectos');
  await expect(actions.nth(1)).toHaveAttribute('href', '#contacto');

  const stitch = await actions.nth(0).evaluate((node) => {
    const before = getComputedStyle(node, '::before');
    const after = getComputedStyle(node, '::after');
    return {
      beforeBorder: before.borderStyle,
      afterContent: after.content,
      minHeight: node.getBoundingClientRect().height
    };
  });
  expect(stitch.beforeBorder).toBe('dashed');
  expect(stitch.afterContent).not.toBe('none');
  expect(stitch.minHeight).toBeGreaterThanOrEqual(44);
});

test('HERO-AUDIT · reduced motion elimina el desplazamiento del CTA', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(sitePath(''));
  const cta = page.locator('.hero-actions .hero-link').first();
  await cta.focus();
  const transform = await cta.evaluate((node) => getComputedStyle(node).transform);
  expect(transform).toBe('none');
});

for (const [path] of messages) {
  test(`HERO-AUDIT · mobile controls do not overlap · ${path}`, async ({page}) => {
    for (const width of [320,390,760]) {
      await page.setViewportSize({width,height:844});
      await page.goto(path);
      const switcher=page.locator('.language-switcher');
      const portrait=page.locator('.polaroid');
      const hint=page.locator('.scrollhint');
      const note=page.locator('.stickynote');
      const menu=page.locator('.nav-toggle');
      const overlaps=(a:{x:number,y:number,width:number,height:number},b:{x:number,y:number,width:number,height:number})=>a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y;
      const [s,p,h,n,m]=await Promise.all([switcher,portrait,hint,note,menu].map(x=>x.boundingBox()));
      expect(s&&p&&h&&n&&m).toBeTruthy();
      if(!s||!p||!h||!n||!m) throw Error('missing layout');
      expect(overlaps(s,p)).toBe(false);
      expect(overlaps(s,m)).toBe(false);
      expect(overlaps(h,n)).toBe(false);
      expect(s.x+s.width).toBeLessThanOrEqual(width);
      await expect(hint).toHaveCSS('color','rgb(48, 37, 27)');
      await expect(hint).toHaveCSS('background-color','rgb(250, 243, 228)');
      await expect(hint).toHaveCSS('opacity','1');
      await expect(switcher.locator('a')).toHaveCount(3);
    }
  });
}
