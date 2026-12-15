import { expect, test } from '@playwright/test';
import { sitePath } from './site-path';
for (const locale of ['', 'en.html', 'pt.html']) {
 test('WCAG automated audit '+(locale||'es'), async ({page}, info) => {
  test.skip(!process.env.PORTFOLIO_AXE_PATH, 'Set PORTFOLIO_AXE_PATH to the installed axe-core script');
  await page.goto(sitePath(locale));
  await page.addScriptTag({path:process.env.PORTFOLIO_AXE_PATH!});
  const result=await page.evaluate(async()=> (window as any).axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}}));
  await info.attach('axe-report',{body:JSON.stringify(result,null,2),contentType:'application/json'});
  expect(result.violations.map((v:any)=>({id:v.id,impact:v.impact,nodes:v.nodes.map((n:any)=>n.target)}))).toEqual([]);
 });
}
