import { sitePath } from './site-path';
import {test,expect} from '@playwright/test';

test('the selected video plays on the page without contacting YouTube',async({page})=>{
 const mediaRequests:string[]=[];
 const youtubeRequests:string[]=[];
 page.on('request',request=>{
  if(request.resourceType()==='media')mediaRequests.push(request.url());
  if(/youtube|googlevideo|ytimg/.test(request.url()))youtubeRequests.push(request.url());
 });
 await page.goto(sitePath('ahora-me-dio-por.html'));
 await expect(page.locator('.news-paper')).toHaveCount(6);
 expect(mediaRequests).toHaveLength(0);
 await page.getByRole('button',{name:'Reproducir acá: ¿La NSA les pidió a OpenAI y Anthropic que frenaran su investigación?',exact:true}).click();
 const video=page.locator('#player video');
 await expect(page.locator('#video-dialog')).toBeVisible();
 await expect(video).toHaveAttribute('controls','');
 await expect(video).toHaveAttribute('playsinline','');
 await expect(video).toHaveAttribute('preload','none');
 expect(mediaRequests).toHaveLength(0);
 await video.evaluate(async(element:HTMLVideoElement)=>{element.muted=true;await element.play();});
 await expect.poll(()=>video.evaluate((element:HTMLVideoElement)=>element.currentTime),{timeout:20000}).toBeGreaterThan(0);
 expect(youtubeRequests).toHaveLength(0);
 expect(mediaRequests.every(url=>url.includes(sitePath('ahoramediopor/videos/n5-pedido-de-pausa-v1.mp4')))).toBe(true);
 await page.getByRole('button',{name:'Cerrar video',exact:true}).click();
 await expect(page.locator('#player video')).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Reproducir acá: ¿La NSA les pidió a OpenAI y Anthropic que frenaran su investigación?',exact:true})).toBeFocused();
});

test('failed video requests offer recovery and do not leak into the next video',async({page})=>{
 await page.route('**/ahoramediopor/videos/n5-pedido-de-pausa-v1.mp4',route=>route.abort());
 await page.goto(sitePath('ahora-me-dio-por.html'));
 await page.getByRole('button',{name:'Reproducir acá: ¿La NSA les pidió a OpenAI y Anthropic que frenaran su investigación?',exact:true}).click();
 await page.locator('#player video').evaluate(async(element:HTMLVideoElement)=>{element.muted=true;await element.play().catch(()=>{});});
 await expect(page.locator('#player-status')).toContainText('No se pudo cargar');
 await expect(page.getByRole('button',{name:'Volver a intentar'})).toBeVisible();
 await expect(page.getByRole('link',{name:'Abrir video (nueva pestaña)',exact:true})).toHaveAttribute('href',sitePath('ahoramediopor/videos/n5-pedido-de-pausa-v1.mp4'));
 await page.getByRole('button',{name:'Cerrar video',exact:true}).click();
 await page.getByRole('button',{name:'Reproducir acá: ¿Van a jubilar los candados de internet antes de tiempo?',exact:true}).click();
 await expect(page.locator('#player video')).toHaveAttribute('src',sitePath('ahoramediopor/videos/n1-nist-candados-v2.mp4'));
 await expect(page.getByRole('button',{name:'Volver a intentar'})).toBeHidden();
 await expect(page.locator('#player-status')).not.toContainText('No se pudo cargar');
 await page.keyboard.press('Escape');
 await expect(page.locator('#video-dialog')).not.toBeVisible();
 await expect(page.locator('#player video')).toHaveCount(0);
});
