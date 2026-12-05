type Lang = 'es' | 'en' | 'pt';
const recent = {
 es:[
 {meta:'Finalizado · 27/04/2026',title:'Claude Code para Product Managers',issuer:'Product HUB',body:'Curso introductorio a Claude Code para incorporar herramientas de IA al trabajo de producto. Certificado de finalización.'},
 {meta:'En curso · desde diciembre de 2026',title:'Liderazgo y Soft Skills',issuer:'Universidad Alfonso X el Sabio · Santander Open Academy',body:'Microcredencial con beca Santander. Estoy estudiando liderazgo, motivación y habilidades interpersonales.'},
 {meta:'Ciclo completado · noviembre de 2026',title:'Programa de Mentorías PMI',issuer:'PMI Capítulo Montevideo',body:'Un recorrido de desarrollo profesional como mentee, con foco en liderazgo y comunicación.'}
 ],
 en:[
 {meta:'Completed · 27 Apr 2026',title:'Claude Code for Product Managers',issuer:'Product HUB',body:'Introductory Claude Code course on bringing AI tools into product work. Certificate of completion.'},
 {meta:'In progress · since December 2026',title:'Leadership and Soft Skills',issuer:'Universidad Alfonso X el Sabio · Santander Open Academy',body:'Microcredential supported by a Santander scholarship. I am studying leadership, motivation and interpersonal skills.'},
 {meta:'Cycle completed · November 2026',title:'PMI Mentoring Program',issuer:'PMI Montevideo Chapter',body:'Professional development as a mentee, focused on leadership and communication.'}
 ],
 pt:[
 {meta:'Concluído · 27/04/2026',title:'Claude Code para Product Managers',issuer:'Product HUB',body:'Curso introdutório de Claude Code para incorporar ferramentas de IA ao trabalho de produto. Certificado de conclusão.'},
 {meta:'Em andamento · desde dezembro de 2026',title:'Liderança e Soft Skills',issuer:'Universidad Alfonso X el Sabio · Santander Open Academy',body:'Microcredencial com bolsa Santander. Estou estudando liderança, motivação e habilidades interpessoais.'},
 {meta:'Ciclo concluído · novembro de 2026',title:'Programa de Mentoria PMI',issuer:'PMI Capítulo Montevideo',body:'Desenvolvimento profissional como mentorada, com foco em liderança e comunicação.'}
 ]
};
export function recentCredentialsFor(lang: Lang) {return recent[lang];}
