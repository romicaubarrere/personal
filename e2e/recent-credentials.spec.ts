import { sitePath } from './site-path';
import { test, expect } from '@playwright/test';
for (const lang of ['es','en','pt'] as const) {
 test(`Verified credential statuses · ${lang}`, async ({page}) => {
   await page.goto(sitePath('') + (lang === 'es' ? '' : lang + '/') + 'formacion.html');
   const section=page.locator(lang==='es'?'#complementaria':'#additional');
   await expect(section).toContainText('Product HUB');
   const attendance = section.locator('article.extra-note').filter({hasText:'IT Builders Live 2026'});
   await expect(attendance).toHaveCount(1);
   await expect(attendance).toContainText(/Asistencia verificada|Verified attendance|Presença verificada/);
   const seminar = section.locator('article.extra-note').filter({hasText:/Ciencia, tecnología y género|Science, technology and gender|Ciência, tecnologia e gênero/});
   await expect(seminar).toHaveCount(1);
   await expect(seminar).toContainText(/14 horas|14-hour/);
   await expect(section).toContainText('Santander Open Academy');
   await expect(section).toContainText(/(En curso|In progress|Em andamento)/);
   await expect(section).toContainText(/(Finalizado|Completed|Concluído)/);
   await expect(section).toContainText(/(Programa de Mentorías PMI|PMI Mentoring Program|Programa de Mentoria PMI)/);
 });
}
