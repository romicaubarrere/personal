import { sitePath } from '../utils/urls';
import type { HomeLanguage } from './home-copy';
export const curiosityPath = sitePath('ahora-me-dio-por.html');
export const curiosityCopy: Record<HomeLanguage, {kicker:string;description:string;cta:string;footer:string}> = {
 es: {kicker:'Quedó otro cuaderno abierto',description:'Mi proyecto de divulgación: comparto lo que voy aprendiendo, con videos, fuentes y un cuaderno interactivo. Ahora, criptografía.',cta:'Conocer el proyecto',footer:'Ahora me dio por…'},
 en: {kicker:'Another notebook is open',description:'My personal learning project: videos, sources and an interactive notebook about what I am exploring. Currently, cryptography. Content is in Spanish.',cta:'Open the notebook (Spanish)',footer:'Ahora me dio por… (Spanish)'},
 pt: {kicker:'Tem outro caderno aberto',description:'Meu projeto de divulgação: compartilho o que estou aprendendo, com vídeos, fontes e um caderno interativo. Agora, criptografia. Conteúdo em espanhol.',cta:'Abrir o caderno (espanhol)',footer:'Ahora me dio por… (espanhol)'}
};
