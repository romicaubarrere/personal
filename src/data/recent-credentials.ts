type Lang = 'es' | 'en' | 'pt';
const recent = {
 es:[
 {"meta":"Asistencia verificada · 05/09/2026","title":"IT Builders Live 2026","issuer":"IT Builders Live","body":"Diploma de asistencia al encuentro tecnológico en Montevideo. No equivale a una certificación profesional."},
 {"meta":"Participación verificada · agosto de 2020","title":"Ciencia, tecnología y género","issuer":"Red Peruana de Ciencia, Tecnología y Género · Fundación Friedrich Ebert – Perú","body":"Ciclo de seminarios web de 14 horas sobre los aportes de las mujeres a la ciencia y la tecnología."},
 {meta:'Finalizado · 27/04/2026',title:'Claude Code para Product Managers',issuer:'Product HUB',body:'Curso introductorio a Claude Code para incorporar herramientas de IA al trabajo de producto. Certificado de finalización.'},
 {meta:'En curso · desde diciembre de 2026',title:'Liderazgo y Soft Skills',issuer:'Universidad Alfonso X el Sabio · Santander Open Academy',body:'Microcredencial con beca Santander. Estoy estudiando liderazgo, motivación y habilidades interpersonales.'},
 {meta:'Ciclo completado · noviembre de 2026',title:'Programa de Mentorías PMI',issuer:'PMI Capítulo Montevideo',body:'Un recorrido de desarrollo profesional como mentee, con foco en liderazgo y comunicación.'}
 ],
 en:[
 {"meta":"Verified attendance · 5 Sep 2026","title":"IT Builders Live 2026","issuer":"IT Builders Live","body":"Attendance diploma for the technology event in Montevideo. Not a professional certification."},
 {"meta":"Verified participation · August 2020","title":"Science, technology and gender","issuer":"Red Peruana de Ciencia, Tecnología y Género · Friedrich Ebert Foundation – Peru","body":"A 14-hour webinar series on women’s contributions to science and technology."},
 {meta:'Completed · 27 Apr 2026',title:'Claude Code for Product Managers',issuer:'Product HUB',body:'Introductory Claude Code course on bringing AI tools into product work. Certificate of completion.'},
 {meta:'In progress · since December 2026',title:'Leadership and Soft Skills',issuer:'Universidad Alfonso X el Sabio · Santander Open Academy',body:'Microcredential supported by a Santander scholarship. I am studying leadership, motivation and interpersonal skills.'},
 {meta:'Cycle completed · November 2026',title:'PMI Mentoring Program',issuer:'PMI Montevideo Chapter',body:'Professional development as a mentee, focused on leadership and communication.'}
 ],
 pt:[
 {"meta":"Presença verificada · 05/09/2026","title":"IT Builders Live 2026","issuer":"IT Builders Live","body":"Diploma de participação no encontro de tecnologia em Montevidéu. Não equivale a uma certificação profissional."},
 {"meta":"Participação verificada · agosto de 2020","title":"Ciência, tecnologia e gênero","issuer":"Red Peruana de Ciencia, Tecnología y Género · Fundação Friedrich Ebert – Peru","body":"Ciclo de seminários online de 14 horas sobre as contribuições das mulheres à ciência e à tecnologia."},
 {meta:'Concluído · 27/04/2026',title:'Claude Code para Product Managers',issuer:'Product HUB',body:'Curso introdutório de Claude Code para incorporar ferramentas de IA ao trabalho de produto. Certificado de conclusão.'},
 {meta:'Em andamento · desde dezembro de 2026',title:'Liderança e Soft Skills',issuer:'Universidad Alfonso X el Sabio · Santander Open Academy',body:'Microcredencial com bolsa Santander. Estou estudando liderança, motivação e habilidades interpessoais.'},
 {meta:'Ciclo concluído · novembro de 2026',title:'Programa de Mentoria PMI',issuer:'PMI Capítulo Montevideo',body:'Desenvolvimento profissional como mentorada, com foco em liderança e comunicação.'}
 ]
};
export function recentCredentialsFor(lang: Lang) {return recent[lang];}
