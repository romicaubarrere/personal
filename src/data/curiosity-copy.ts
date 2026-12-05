import type { HomeLanguage } from './home-copy';
export const curiosityPath = '/personal/ahora-me-dio-por.html';
export const curiosityCopy: Record<HomeLanguage, {kicker:string;description:string;cta:string;footer:string}> = {
 es: {kicker:'Quedó otro cuaderno abierto',description:'Lo que voy aprendiendo por curiosidad. Apuntes para probar y videos para mirar sin salir del estudio.',cta:'Abrir el cuaderno',footer:'Ahora me dio por…'},
 en: {kicker:'Another notebook is open',description:'What I learn out of curiosity. Notes to try out and videos to watch without leaving the studio. The notebook and videos are in Spanish.',cta:'Open the notebook (Spanish)',footer:'Ahora me dio por… (Spanish)'},
 pt: {kicker:'Tem outro caderno aberto',description:'O que vou aprendendo por curiosidade. Anotações para experimentar e vídeos para assistir sem sair do estúdio. O caderno e os vídeos estão em espanhol.',cta:'Abrir o caderno (espanhol)',footer:'Ahora me dio por… (espanhol)'}
};
