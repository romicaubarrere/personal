import type { ProjectBook } from './projects';

type Language = 'es' | 'en' | 'pt';

const ADDITIONAL_PROJECTS_ES: ProjectBook[] = [
  {
  id: 'performance-hub',
  "spineClass": "s4",
  "spineLabel": "Performance Hub",
  "ariaLabel": "Abrir proyecto: Performance Hub",
  "bands": 2,
  "tag": "Producto propio · en desarrollo",
  "color": "#55603f",
  "title": "Performance Hub",
  "subtitle": "mi desarrollo profesional, con evidencia",
  "summary": "Un sistema personal para registrar objetivos, feedback y evidencias de mi desarrollo profesional, con la privacidad como punto de partida. El código es privado; acá cuento de qué se trata.",
  "sections": {
    "context": "Cada vez que se acercaba una evaluación de desempeño tenía que reconstruir meses de trabajo de memoria. Performance Hub nace para que eso no pase. Es un lugar donde voy guardando objetivos, logros, feedback y evidencias a medida que ocurren, para llegar a cada revisión con hechos concretos y no con recuerdos sueltos.",
    "challenge": "Son datos muy personales, como evaluaciones, comentarios de otras personas e información de trabajo. El riesgo más grande es que alguien vea lo que no le corresponde, así que cada dato pertenece a una sola persona y el acceso se controla en la base de datos, no solo en la pantalla. El otro riesgo es medir mal. Un dato que falta no puede leerse como un cero, y cada evidencia tiene que conservar de dónde salió. Por eso, por ahora, es una herramienta para mí y no para evaluar a otras personas.",
    "role": "Defino el producto, el alcance, las reglas de medición, las prioridades de seguridad y el roadmap. Lo construyo con agentes de IA. Les doy contexto y criterios de aceptación, reviso lo que entregan y no doy un avance por terminado hasta ver la evidencia de que funciona.",
    "decisions": "Empecé por las reglas de privacidad y de medición antes que por las pantallas. Elegí una arquitectura simple de mantener, inicio de sesión con segundo factor, permisos por persona en la base de datos y copias de seguridad cifradas. Cualquier demo usa solo datos ficticios.",
    "results": "Algo que falló en el camino fue una herramienta de calidad que marcaba el mismo aviso en quince partes de la aplicación y proponía un arreglo que parecía obvio. Antes de aplicarlo revisamos qué hacía ese código, y el arreglo sugerido habría roto la forma en que la app descarta pedidos que ya no hacen falta, con el riesgo de mostrar información vieja. Lo resolvimos con un cambio mínimo que respeta la regla sin tocar el comportamiento, y lo verificamos antes de subirlo. Hoy sigue en desarrollo, y antes de usarlo con datos reales falta validar el inicio de sesión de punta a punta.",
    "learnings": "Aprendí a no aceptar una corrección automática sin entender qué puede romper, y a diseñar primero la privacidad y lo que se puede verificar. <br><br><a href=\"https://rominacaubarrere.com/#contacto\">Si te interesa, escribime y te muestro una demo con datos ficticios.</a>"
  }
},
  {
  id: 'social-hub',
  "spineClass": "s1",
  "spineLabel": "Social Hub",
  "ariaLabel": "Abrir proyecto: Social Hub",
  "bands": 2,
  "tag": "Producto propio · en desarrollo",
  "color": "#3c7549",
  "title": "Social Hub",
  "subtitle": "gestionar contenidos sin perder el control",
  "summary": "Mi propia plataforma para planificar, aprobar y analizar publicaciones en redes sociales, pensada para reemplazar de a poco la herramienta comercial que uso hoy. El código es privado; acá cuento de qué se trata.",
  "sections": {
    "context": "Para «Ahora me dio por…», mi proyecto de divulgación, publico en seis redes. Hoy lo hago con una herramienta comercial y quise construir la mía, con calendario editorial, borradores con versiones, aprobación antes de publicar y las métricas de cada red en un mismo lugar, sabiendo siempre qué se publicó, cuándo y quién lo aprobó.",
    "challenge": "Publicar en nombre de una marca es delicado. Un error puede hacer que algo salga dos veces, a destiempo o en la cuenta equivocada. Además, la plataforma maneja accesos a cuentas reales, que no pueden filtrarse ni mezclarse entre marcas. Por eso la planificación está separada de la publicación real, que sigue apagada, y cada conexión a una red queda aislada y con los permisos mínimos.",
    "role": "Defino la visión, el alcance, el roadmap, los criterios de aceptación y las prioridades de seguridad y calidad. Coordino el desarrollo asistido por agentes de IA, reviso evidencias, decisiones técnicas y regresiones, y valido los incrementos del producto.",
    "decisions": "Cada borrador guarda sus versiones y la aprobación queda atada a la versión aprobada. Los permisos se controlan por marca en la base de datos, los accesos a las redes se guardan cifrados y las métricas distinguen un cero real de un dato que la red no informó. Antes de conectar cada red reviso en su documentación oficial qué permite de verdad, sin dar por hecho que algo se puede solo porque otra herramienta lo hace.",
    "results": "Algo que falló en el camino apareció al probar la lectura de métricas de YouTube. Si el servidor de la red empezaba a responder y después se quedaba callado, la lectura podía quedar esperando para siempre, aunque tenía un límite de tiempo. El error aparecía solo en ciertas condiciones, así que primero lo reprodujimos de forma confiable, después corregimos el código para que corte por su cuenta y verificamos que no se rompiera nada más. Todavía no está conectada a cuentas reales y no la presento como reemplazo hasta que las pruebas lo respalden.",
    "learnings": "Una automatización segura necesita criterios claros para decir que algo está listo y pruebas que se puedan repetir. Probar con datos ficticios y separar la simulación de la publicación real me deja avanzar sin arriesgar cuentas. <br><br><a href=\"https://rominacaubarrere.com/#contacto\">Si te interesa, escribime y te muestro una demo.</a>"
  }
},
  {
    id: 'javamoment',
    spineClass: 's1',
    spineLabel: 'JavaMoment',
    ariaLabel: 'Abrir proyecto: JavaMoment',
    bands: 2,
    tag: 'UTEC · 2022–2024',
    color: '#3c7549',
    title: 'JavaMoment',
    subtitle: 'un sistema que creció conmigo durante la carrera',
    summary: 'Proyecto académico de UTEC que evolucionó desde requerimientos y UML en 2022 hasta el Proyecto Final de Tecnólogo en 2024: un sistema para recolectar y gestionar datos de campo de la LTI.',
    sections: {
      context: 'JavaMoment aparece en mis entregas académicas desde 2022 y fue creciendo a medida que avanzaba la carrera. El problema era desarrollar y verificar un sistema informático para recolectar y gestionar datos de campo de la Licenciatura en Tecnologías de la Información.',
      challenge: 'La misma solución tuvo que incorporar progresivamente análisis, modelado, desarrollo, testing y persistencia de datos. En la etapa final también trabajamos con una base relacional, normalización, restricciones de integridad, procedimientos y un proceso ETL.',
      role: 'Formé parte del equipo de estudiantes durante las distintas etapas del proyecto. Mi nombre figura en la documentación de requerimientos y UML de 2022, en el Plan de Desarrollo de Software de 2023 y en la documentación técnica de base de datos del cierre de 2024.',
      team: 'Proyecto realizado en UTEC, sede Minas, con un equipo estudiantil que fue variando entre etapas. La documentación de 2024 registra a Gianluca Battistin, Gonzalo Ruiz, Federico Martinez y a mí.',
      results: 'El proyecto llegó al cierre del primer ciclo de la carrera como Proyecto Final de Tecnólogo. La documentación final cubre el diseño de la base operativa, relaciones, restricciones, secuencias, triggers y el proceso ETL hacia una base analítica.'
    }
  },
  {
    id: 'monopoly-mobile',
    spineClass: 's3',
    spineLabel: 'Juego mobile',
    ariaLabel: 'Abrir proyecto: juego mobile multijugador',
    bands: 2,
    tag: 'Producto propio · mobile · 2026',
    color: '#cf9a3f',
    title: 'Juego mobile de tablero uruguayo',
    subtitle: 'producto, reglas, UX y arquitectura avanzando en paralelo',
    summary: 'Proyecto personal en pausa: un juego mobile multijugador construido con Flutter/Dart y una arquitectura que separa dominio, contratos y backend.',
    sections: {
      context: 'Después de terminar la carrera empecé a construir un juego mobile de tablero con identidad uruguaya. Lo estoy tratando como un producto completo: research, alcance, reglas, UX/UI, arquitectura, QA, riesgos, métricas y documentación.',
      challenge: 'Un juego de reglas conocidas parece simple hasta que hay que convertir cada excepción en un contrato determinista, resolver multiplayer, reconexión, persistencia y mantener la experiencia entendible en una pantalla chica.',
      role: 'Es un proyecto propio. Llevo producto y coordinación cross-stream y trabajo también sobre diseño, QA governance, documentación y DevOps, mientras separo explícitamente ownership de Engine, UX y Backend para evitar mezclar decisiones.',
      decisions: '<strong>Arquitectura y reglas.</strong> Flutter consume snapshots públicos y envía comandos; Engine en Dart decide dinero, dados, turnos y propiedades. Contratos canónicos y adaptador HTTP separan cliente y autoridad. Firebase Auth y Firestore se prueban en emuladores; las transacciones de salas y operaciones deterministas tienen evidencia de concurrencia. La validación RS256 y la separación de secretos del snapshot público están implementadas. El tablero definitivo y la economía balanceada permanecen pendientes.<br><br>El repositorio usa un cliente Flutter, un dominio de gameplay puro en Dart, contratos canónicos separados y un boundary de backend independiente del transporte. El nombre de desarrollo no está codificado en los paquetes para conservar la posibilidad de rebranding antes de una distribución externa.<br><br><a href="https://github.com/romicaubarrere/monopoly-mobile" target="_blank" rel="noopener noreferrer">Ver repositorio público ↗</a>',
      results: 'El proyecto está en pausa, con intención de retomarlo. Ya tiene workspace técnico, gates de Foundation y una separación explícita entre cliente, reglas de dominio, contratos y composición del backend; no lo presento como un producto terminado.<br><br><strong>UX y calidad.</strong> El repositorio contiene superficies de salas, tablero, subastas, negociación y reconexión, goldens y pruebas de widgets en cuatro tamaños con texto al 130%. La analítica usa diez eventos tipados, deduplicación local y un sink desacoplado; no implica telemetría productiva. El SDK fijado, preflight y CI con emuladores sostienen la entrega. No afirmo pruebas físicas de accesibilidad ni lanzamiento comercial.'
    }
  },
  {
    id: 'portfolio',
    spineClass: 's4',
    spineLabel: 'El estudio de Romi',
    ariaLabel: 'Abrir proyecto: El estudio de Romi',
    bands: 1,
    tag: 'Producto propio · web · 2026',
    color: '#55603f',
    title: 'El estudio de Romi',
    subtitle: 'mi portfolio también es un proyecto',
    summary: 'Mi primer proyecto después de recibirme: producto, dirección de diseño, gestión, QA, testing y DevOps sobre el mismo portfolio que estás recorriendo.',
    sections: {
      context: 'Empecé este portfolio una semana después de recibirme como Licenciada en Tecnologías de la Información. No quería solamente publicar una web: quería usarla para practicar un ciclo de producto completo y dejar visible cómo evolucionó.',
      challenge: 'El desafío fue sostener una identidad propia mientras el sitio crecía, migrar la implementación a Astro sin perder comportamiento, mantener accesibilidad y responsive, y evitar que nuevas iteraciones introdujeran estética o copy genéricos.',
      role: 'Hago producto, dirección de diseño, gestión, QA y testing, DevOps, contenido y priorización. Cada problema que encuentro vuelve al backlog y cada cambio importante deja evidencia en Git o en la documentación.',
      decisions: 'La web usa Astro, una única isla React donde realmente aporta valor, GitHub Pages y un pipeline que compila, ejecuta pruebas de contrato y Playwright antes de integrar cambios. La historia del proyecto queda documentada en el propio repositorio.<br><br><a href="https://github.com/romicaubarrere/personal" target="_blank" rel="noopener noreferrer">Ver repositorio ↗</a><br><br><strong>Producto y diseño.</strong> Convertí observaciones en tickets con alcance y criterios verificables. El lenguaje visual de estudio, libros, crochet y objetos cotidianos se conserva mediante componentes reutilizables. La migración a Astro mantiene contenido estático y reserva React para interacciones complejas. El flujo de entrega usa ramas, PR, CI y GitHub Pages; las pruebas protegen foco, teclado, movimiento reducido, rutas y presupuestos técnicos.',
      results: 'El portfolio funciona como producto vivo y como caso de estudio: sus decisiones, tickets, pruebas, CI y evolución visual son parte de lo que muestra, no solamente infraestructura invisible.<br><br><strong>Evidencia fechada.</strong> El historial del 23/08/2026 registra 23 rutas, 144 pruebas Node y CSS reducido de 88.029 a 86.408 bytes sin aumentar el presupuesto. No son cifras actuales de tráfico. El SEO incluye canonical, hreflang, sitemap y verificación de SHA en producción. El catálogo creció a 13 libros en ES/EN/PT con CI verde en el PR 241. La medición distingue eventos de navegación de resultados de negocio.'
    }
  },
{
  id: 'bajamegas',
  "spineClass": "s5",
  "bands": 1,
  "color": "#657249",
  "spineLabel": "Cajito",
  "ariaLabel": "Abrir proyecto: Cajito · Multimedia",
  "tag": "Colección Cajito · módulo",
  "title": "Cajito · Multimedia",
  "subtitle": "Compresión de video sin subir archivos",
  "summary": "Cajito (antes Bajamegas) nació para resolver tareas cotidianas sin suscripciones, con procesamiento local y servicios externos identificados por separado. Hoy es una suite de cuatro módulos.",
  "sections": {
    "context": "Cajito (antes Bajamegas) nació para resolver tareas cotidianas sin suscripciones, con procesamiento local y servicios externos identificados por separado. Hoy es una suite de cuatro módulos.",
    "challenge": "Resolver tareas intensivas dentro de los límites del navegador; las bibliotecas y modelos externos requieren conexión.",
    "role": "Proyecto propio de producto, diseño y desarrollo asistido por IA. Defino alcance, experiencia, privacidad y criterios de calidad.",
    "decisions": "Compresión por tamaño objetivo aproximado y resolución. MP4 H.264/AAC si el navegador lo admite, WebM como alternativa. El procesamiento es local y requiere mantener la pestaña visible.",
    "results": "Las pruebas documentadas cubren presupuesto de tamaño, orientación, resolución y entradas inválidas.",
    "learnings": "Colección Cajito · módulo Multimedia. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositorio y documentación ↗</a>"
  }
},
{
  id: 'bajamegas-pdf',
  "spineClass": "s2",
  "bands": 1,
  "color": "#8f4230",
  "spineLabel": "PDF y documentos",
  "ariaLabel": "Abrir proyecto: Cajito · PDF y documentos",
  "tag": "Colección Cajito · módulo",
  "title": "Cajito · PDF y documentos",
  "subtitle": "Convertir y editar documentos localmente",
  "summary": "Convertir PDF, EPUB sin DRM, MD, DOCX, TXT y HTML; unir, dividir, rotar, extraer, reordenar y comprimir PDF, además de convertir imágenes.",
  "sections": {
    "context": "Convertir PDF, EPUB sin DRM, MD, DOCX, TXT y HTML; unir, dividir, rotar, extraer, reordenar y comprimir PDF, además de convertir imágenes.",
    "challenge": "Resolver tareas intensivas dentro de los límites del navegador; las bibliotecas y modelos externos requieren conexión.",
    "role": "Proyecto propio de producto, diseño y desarrollo asistido por IA. Defino alcance, experiencia, privacidad y criterios de calidad.",
    "decisions": "PDF.js, PDF-lib, JSZip y pdfmake; PDF hasta 200 MiB para conversión. La conversión textual no conserva tablas, imágenes ni diseño exacto; rasterizar puede perder accesibilidad y firmas digitales.",
    "results": "Las herramientas permiten organizar páginas y exportar documentos sin enviar los originales a servidores.",
    "learnings": "Colección Cajito · módulo PDF y documentos. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositorio y documentación ↗</a>"
  }
},
{
  id: 'bajamegas-ocr',
  "spineClass": "s3",
  "bands": 1,
  "color": "#cf9a3f",
  "spineLabel": "Libros y OCR",
  "ariaLabel": "Abrir proyecto: Cajito · Libros y OCR",
  "tag": "Colección Cajito · módulo",
  "title": "Cajito · Libros y OCR",
  "subtitle": "Preparar lecturas digitales",
  "summary": "Convertir libros a EPUB para Kindle y consultar la guía Kobo; recuperar texto de escaneos.",
  "sections": {
    "context": "Convertir libros a EPUB para Kindle y consultar la guía Kobo; recuperar texto de escaneos.",
    "challenge": "Resolver tareas intensivas dentro de los límites del navegador; las bibliotecas y modelos externos requieren conexión.",
    "role": "Proyecto propio de producto, diseño y desarrollo asistido por IA. Defino alcance, experiencia, privacidad y criterios de calidad.",
    "decisions": "PDF.js y Tesseract.js en un worker reutilizado; procesamiento secuencial en tandas de 500 páginas, rotación, orden de lectura, progreso y cancelación.",
    "results": "Se documentó la conversión de 1.201 páginas a un único EPUB. El OCR en español o inglés es aproximado; no sustituye una revisión editorial.",
    "learnings": "Colección Cajito · módulo Libros y OCR. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositorio y documentación ↗</a>"
  }
},
{
  id: 'bajamegas-audio',
  "spineClass": "s1",
  "bands": 1,
  "color": "#3c7549",
  "spineLabel": "Audio e IA",
  "ariaLabel": "Abrir proyecto: Cajito · Audio e IA",
  "tag": "Colección Cajito · módulo",
  "title": "Cajito · Audio e IA",
  "subtitle": "Transcribir en el navegador",
  "summary": "Transcribir audio o la pista de audio de un video sin enviar contenido a un servidor.",
  "sections": {
    "context": "Transcribir audio o la pista de audio de un video sin enviar contenido a un servidor.",
    "challenge": "Resolver tareas intensivas dentro de los límites del navegador; las bibliotecas y modelos externos requieren conexión.",
    "role": "Proyecto propio de producto, diseño y desarrollo asistido por IA. Defino alcance, experiencia, privacidad y criterios de calidad.",
    "decisions": "Whisper tiny multilingüe cuantizado, Transformers.js, Web Worker y WASM. Hasta 100 MB y 30 minutos; modelo descargado de Hugging Face.",
    "results": "Edición de texto y segmentos, cancelación, exportación TXT/SRT/VTT. No identifica hablantes y los tiempos son aproximados.",
    "learnings": "Colección Cajito · módulo Audio e IA. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositorio y documentación ↗</a>"
  }
},
  {
    id: 'neruda-digital',
    spineClass: 's2',
    spineLabel: 'Neruda digital',
    ariaLabel: 'Abrir proyecto: presencia digital del Colegio y Liceo Pablo Neruda',
    bands: 1,
    tag: 'Web · contenidos · educación',
    color: '#8f4230',
    title: 'Colegio y Liceo Pablo Neruda · presencia digital',
    subtitle: 'sitio y contenidos para contar lo que pasa en el colegio',
    summary: 'Trabajo sobre la presencia digital del Colegio y Liceo Pablo Neruda de Atlántida: sitio web y contenidos de redes pensados para familias y comunidad educativa.',
    sections: {
      context: 'El Colegio y Liceo Pablo Neruda de Atlántida tiene una propuesta que va desde educación inicial hasta bachillerato. El trabajo digital necesita mostrar esa variedad sin convertir la comunicación en un catálogo frío de actividades.',
      challenge: 'La web y las redes hablan con familias actuales, familias que están evaluando el colegio y la propia comunidad. Cada pieza necesita ser clara, reconocible y suficientemente cercana para mostrar la experiencia cotidiana sin perder el objetivo de comunicación institucional.',
      role: 'Trabajo en la gestión de contenidos para Instagram y Facebook y en el sitio web. Planifico piezas, escribo y ajusto copies, organizo material de actividades y mantengo una línea de comunicación consistente entre formatos.',
      decisions: 'Priorizo material real del día a día y textos breves con intención de marketing, evitando una voz corporativa genérica. Para la web, la información central queda organizada alrededor de la propuesta educativa, niveles, actividades y contacto.<br><br><a href="https://www.pabloneruda.edu.uy/" target="_blank" rel="noopener noreferrer">Ver sitio público ↗</a>',
      results: 'El resultado es una presencia digital que permite recorrer la propuesta educativa y, en redes, sostener un registro continuo de actividades, talleres, salidas, deporte, laboratorio, inglés y vida cotidiana del colegio.'
    }
  }
];

const EXTRA_TRANSLATIONS: Record<'en' | 'pt', Record<string, Partial<ProjectBook>>> = {
  en: {
    'performance-hub': {
  "ariaLabel": "Open project: Performance Hub",
  "tag": "Own product · in development",
  "subtitle": "my professional development, backed by evidence",
  "summary": "A personal system to record goals, feedback and evidence of my professional growth, built with privacy as the starting point. The code is private; here I explain what it is about.",
  "sections": {
    "context": "Every time a performance review came up, I had to rebuild months of work from memory. Performance Hub exists so that does not happen again. It is a place where I keep goals, achievements, feedback and evidence as they happen, so I reach each review with concrete facts instead of loose memories.",
    "challenge": "This is very personal data, such as reviews, other people’s comments and work information. The biggest risk is someone seeing what is not theirs, so each record belongs to a single person and access is enforced in the database, not just on screen. The other risk is measuring badly. Missing data cannot be read as zero, and every piece of evidence has to keep its source. That is why, for now, it is a tool for me and not for evaluating other people.",
    "role": "I define the product, scope, measurement rules, security priorities and roadmap. I build it with AI agents. I give them context and acceptance criteria, review what they deliver and do not consider a step done until I see evidence that it works.",
    "decisions": "I started with privacy and measurement rules before any screens. I chose an architecture that is simple to maintain, sign-in with a second factor, per-person permissions in the database and encrypted backups. Any demo uses synthetic data only.",
    "results": "Something that went wrong along the way was a quality tool that flagged the same warning in fifteen parts of the app and suggested a fix that looked obvious. Before applying it we checked what that code did, and the suggested fix would have broken the way the app drops requests it no longer needs, with the risk of showing stale information. We solved it with a minimal change that satisfies the rule without changing behavior, and verified it before pushing it. It is still in development, and end-to-end sign-in has to be validated before using it with real data.",
    "learnings": "I learned not to accept an automatic fix without understanding what it could break, and to design privacy and verifiable measures first. <br><br><a href=\"https://rominacaubarrere.com/#contacto\">If you are interested, write to me and I will show you a demo with synthetic data.</a>"
  }
},
    'social-hub': {
  "ariaLabel": "Open project: Social Hub",
  "tag": "Own product · in development",
  "subtitle": "manage content without losing control",
  "summary": "My own platform to plan, approve and analyze social media posts, designed to gradually replace the commercial tool I use today. The code is private; here I explain what it is about.",
  "sections": {
    "context": "For «Ahora me dio por…», my outreach project, I publish on six networks. Today I use a commercial tool, and I wanted to build my own, with an editorial calendar, versioned drafts, approval before publishing and each network’s metrics in one place, always knowing what was published, when and who approved it.",
    "challenge": "Publishing on behalf of a brand is delicate. A mistake can make something go out twice, at the wrong time or on the wrong account. The platform also handles access to real accounts, which must not leak or get mixed between brands. That is why planning is separated from real publishing, which is still turned off, and each network connection is isolated with minimal permissions.",
    "role": "I define the vision, scope, roadmap, acceptance criteria and security and quality priorities. I coordinate AI-agent-assisted development, review evidence, technical decisions and regression results, and validate product increments.",
    "decisions": "Each draft keeps its versions and approval is tied to the approved version. Permissions are enforced per brand in the database, network access is stored encrypted and metrics tell a real zero apart from data the network did not report. Before connecting each network I check its official documentation for what it really allows, without assuming something is possible just because another tool does it.",
    "results": "Something that went wrong along the way showed up while testing YouTube metrics. If the network’s server started answering and then went silent, the read could wait forever, even though it had a time limit. The bug only appeared under certain conditions, so we first reproduced it reliably, then fixed the code so it stops on its own and checked that nothing else broke. It is not connected to real accounts yet, and I do not present it as a replacement until the tests back it up.",
    "learnings": "Safe automation needs clear criteria to say something is ready and tests that can be repeated. Testing with synthetic data and separating simulation from real publishing lets me move forward without risking accounts. <br><br><a href=\"https://rominacaubarrere.com/#contacto\">If you are interested, write to me and I will show you a demo.</a>"
  }
},
    'bajamegas': {
  "spineLabel": "Cajito",
  "ariaLabel": "Open project: Cajito · Multimedia",
  "tag": "Cajito collection · module",
  "title": "Cajito · Multimedia",
  "subtitle": "Compress video without uploading files",
  "summary": "Cajito (formerly Bajamegas) began with everyday file tasks without subscriptions, with local processing and separately identified external services. It has evolved into a four-module toolkit.",
  "sections": {
    "context": "Cajito (formerly Bajamegas) began with everyday file tasks without subscriptions, with local processing and separately identified external services. It has evolved into a four-module toolkit.",
    "challenge": "Handle intensive tasks within browser limits; external libraries and models require a connection.",
    "role": "My own product, design and AI-assisted development project. I define scope, experience, privacy and quality criteria.",
    "decisions": "Approximate target-size and resolution controls. MP4 H.264/AAC where supported, WebM otherwise. Local processing requires keeping the tab visible.",
    "results": "Documented tests cover size budgets, orientation, resolution and invalid inputs.",
    "learnings": "Cajito collection · module Multimedia. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Open Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">View repository and documentation ↗</a>"
  }
},
    'bajamegas-pdf': {
  "spineLabel": "PDF and documents",
  "ariaLabel": "Open project: Cajito · PDF and documents",
  "tag": "Cajito collection · module",
  "title": "Cajito · PDF and documents",
  "subtitle": "Convert and edit documents locally",
  "summary": "Convert PDF, DRM-free EPUB, MD, DOCX, TXT and HTML; merge, split, rotate, extract, reorder and compress PDFs, and convert images.",
  "sections": {
    "context": "Convert PDF, DRM-free EPUB, MD, DOCX, TXT and HTML; merge, split, rotate, extract, reorder and compress PDFs, and convert images.",
    "challenge": "Handle intensive tasks within browser limits; external libraries and models require a connection.",
    "role": "My own product, design and AI-assisted development project. I define scope, experience, privacy and quality criteria.",
    "decisions": "PDF.js, PDF-lib, JSZip and pdfmake; PDF conversion supports up to 200 MiB. Text conversion does not preserve tables, images or exact layout; rasterization can lose accessibility and signatures.",
    "results": "Tools organize pages and export documents without uploading originals.",
    "learnings": "Cajito collection · module PDF and documents. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Open Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">View repository and documentation ↗</a>"
  }
},
    'bajamegas-ocr': {
  "spineLabel": "Books and OCR",
  "ariaLabel": "Open project: Cajito · Books and OCR",
  "tag": "Cajito collection · module",
  "title": "Cajito · Books and OCR",
  "subtitle": "Prepare digital reading material",
  "summary": "Convert books to EPUB for Kindle, consult the Kobo guide and recover scanned text.",
  "sections": {
    "context": "Convert books to EPUB for Kindle, consult the Kobo guide and recover scanned text.",
    "challenge": "Handle intensive tasks within browser limits; external libraries and models require a connection.",
    "role": "My own product, design and AI-assisted development project. I define scope, experience, privacy and quality criteria.",
    "decisions": "PDF.js and Tesseract.js with a reused worker; sequential batches of 500 pages, rotation, reading order, progress and cancellation.",
    "results": "A 1,201-page PDF conversion to one EPUB is documented. Spanish or English OCR is approximate and does not replace editorial review.",
    "learnings": "Cajito collection · module Books and OCR. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Open Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">View repository and documentation ↗</a>"
  }
},
    'bajamegas-audio': {
  "spineLabel": "Audio and AI",
  "ariaLabel": "Open project: Cajito · Audio and AI",
  "tag": "Cajito collection · module",
  "title": "Cajito · Audio and AI",
  "subtitle": "Transcribe in the browser",
  "summary": "Transcribe audio or a video's audio track without uploading content.",
  "sections": {
    "context": "Transcribe audio or a video's audio track without uploading content.",
    "challenge": "Handle intensive tasks within browser limits; external libraries and models require a connection.",
    "role": "My own product, design and AI-assisted development project. I define scope, experience, privacy and quality criteria.",
    "decisions": "Quantized multilingual Whisper tiny, Transformers.js, Web Worker and WASM. Up to 100 MB and 30 minutes; model downloaded from Hugging Face.",
    "results": "Text and segment editing, cancellation and TXT/SRT/VTT exports. No speaker identification; timestamps are approximate.",
    "learnings": "Cajito collection · module Audio and AI. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Open Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">View repository and documentation ↗</a>"
  }
},
    javamoment: {
      ariaLabel: 'Open project: JavaMoment', tag: 'UTEC · 2022–2024', subtitle: 'a system that grew with me through university',
      summary: 'A UTEC academic project that evolved from requirements and UML in 2022 to the final Technologist project in 2024: a system for collecting and managing field data for the IT degree.',
      sections: {
        context: 'JavaMoment appears in my academic deliverables from 2022 onward and grew as I moved through the degree. The problem was to develop and verify an information system for collecting and managing field data for UTEC’s Information Technology degree.',
        challenge: 'The same solution progressively incorporated analysis, modeling, development, testing and data persistence. In the final stage we also worked with a relational database, normalization, integrity constraints, procedures and an ETL process.',
        role: 'I was part of the student team across the different stages. My name is present in the 2022 requirements and UML documentation, the 2023 Software Development Plan and the 2024 database technical documentation.',
        team: 'A UTEC Minas academic project with a student team that changed between stages. The 2024 documentation lists Gianluca Battistin, Gonzalo Ruiz, Federico Martinez and me.',
        results: 'The project reached the end of the first degree cycle as the final Technologist project. Its final documentation covers the operational database design, relationships, constraints, sequences, triggers and an ETL process into an analytical database.'
      }
    },
    'monopoly-mobile': {
      spineLabel: 'Mobile game', ariaLabel: 'Open project: multiplayer mobile board game', tag: 'Own product · mobile · 2026',
      title: 'Uruguayan mobile board game', subtitle: 'product, rules, UX and architecture moving in parallel',
      summary: 'Personal project on hold: a multiplayer mobile game built with Flutter/Dart and an architecture separating domain, canonical contracts and backend.',
      sections: {
        context: 'After finishing my degree I started building a mobile board game with a Uruguayan identity. I am treating it as a complete product: research, scope, rules, UX/UI, architecture, QA, risks, metrics and documentation.',
        challenge: 'A familiar ruleset looks simple until every exception must become a deterministic contract, multiplayer and reconnection need to work, state must persist and the experience still has to make sense on a small screen.',
        role: 'It is my own project. I own product and cross-stream coordination and also work on design, QA governance, documentation and DevOps, while keeping explicit ownership boundaries for Engine, UX and Backend.',
        decisions: '<strong>Architecture and rules.</strong> Flutter consumes public snapshots and sends commands; the Dart Engine owns money, dice, turns and properties. Canonical contracts and an HTTP adapter separate client and authority. Firebase Auth and Firestore are tested in emulators; room transactions and deterministic operations have concurrency evidence. RS256 verification and separation of secrets from public snapshots are implemented. The final board and balanced economy remain pending.<br><br>The repository uses a Flutter client, a pure-Dart gameplay domain, separate canonical contracts and a transport-neutral backend boundary. The development product name is not encoded in package identifiers so rebranding remains possible before external distribution.<br><br><a href="https://github.com/romicaubarrere/monopoly-mobile" target="_blank" rel="noopener noreferrer">View public repository ↗</a>',
        results: 'The project is on hold, with plans to resume. It already has a technical workspace, Foundation gates and explicit separation between client, domain rules, contracts and backend composition; I do not present it as a finished product.<br><br><strong>UX and quality.</strong> The repository contains room, board, auction, trading and reconnection surfaces, goldens and widget tests at four screen sizes with 130% text scaling. Analytics uses ten typed events, local deduplication and a decoupled sink; this is not production telemetry. A pinned SDK, preflight and emulator CI support delivery. I do not claim physical-device accessibility testing or a commercial launch.'
      }
    },
    portfolio: {
      spineLabel: "Romi's studio", ariaLabel: "Open project: Romi's studio", tag: 'Own product · web · 2026', title: "Romi's studio", subtitle: 'my portfolio is also a project',
      summary: 'My first project after graduating: product, design direction, management, QA, testing and DevOps on the same portfolio you are browsing.',
      sections: {
        context: 'I started this portfolio one week after graduating in Information Technology. I did not only want to publish a website: I wanted to use it to practice a complete product cycle and keep its evolution visible.',
        challenge: 'The challenge has been preserving a distinct identity as the site grows, migrating the implementation to Astro without losing behavior, maintaining accessibility and responsive layouts, and preventing new iterations from introducing generic visuals or copy.',
        role: 'I handle product, design direction, management, QA and testing, DevOps, content and prioritization. Every problem I find returns to the backlog and every important change leaves evidence in Git or documentation.',
        decisions: 'The site uses Astro, one React island where it actually adds value, GitHub Pages and a pipeline that builds, runs contract tests and Playwright before changes are integrated. The project history lives in the repository itself.<br><br><a href="https://github.com/romicaubarrere/personal" target="_blank" rel="noopener noreferrer">View repository ↗</a><br><br><strong>Product and design.</strong> I turn observations into tickets with scope and verifiable acceptance criteria. The studio visual language, books, crochet and everyday objects are preserved through reusable components. The Astro migration retains static content and reserves React for complex interactions. Delivery uses branches, PRs, CI and GitHub Pages; tests protect focus, keyboard interaction, reduced motion, routes and technical budgets.',
        results: 'The portfolio works as a living product and a case study: its decisions, tickets, tests, CI and visual evolution are part of what it shows, not just invisible infrastructure.<br><br><strong>Dated evidence.</strong> The August 23, 2026 history records 23 routes, 144 Node tests and CSS reduced from 88,029 to 86,408 bytes without raising the budget. These are not current traffic figures. SEO includes canonical URLs, hreflang, sitemap and production SHA verification. The catalog grew to 13 books in ES/EN/PT with green CI in PR 241. Measurement distinguishes navigation events from business outcomes.'
      }
    },
    'neruda-digital': {
      spineLabel: 'Neruda digital', ariaLabel: 'Open project: Colegio y Liceo Pablo Neruda digital presence', tag: 'Web · content · education',
      title: 'Colegio y Liceo Pablo Neruda · digital presence', subtitle: 'website and content to show everyday school life',
      summary: 'I work on the digital presence of Colegio y Liceo Pablo Neruda in Atlántida: its website and social content for families and the school community.',
      sections: {
        context: 'Colegio y Liceo Pablo Neruda in Atlántida offers education from early childhood through high school. Its digital presence needs to show that variety without turning communication into a cold catalog of activities.',
        challenge: 'The website and social channels speak to current families, prospective families and the school community. Each piece must be clear, recognizable and close enough to everyday life while still serving institutional communication goals.',
        role: 'I work on Instagram and Facebook content management and on the website. I plan pieces, write and refine copy, organize activity material and keep communication consistent across formats.',
        decisions: 'I prioritize real everyday material and short marketing-aware copy, avoiding a generic corporate voice. On the website, core information is organized around the educational proposal, levels, activities and contact.<br><br><a href="https://www.pabloneruda.edu.uy/" target="_blank" rel="noopener noreferrer">View public website ↗</a>',
        results: 'The result is a digital presence where families can browse the educational proposal while social channels maintain an ongoing record of activities, workshops, trips, sports, laboratory work, English and everyday school life.'
      }
    }
  },
  pt: {
    'performance-hub': {
  "ariaLabel": "Abrir projeto: Performance Hub",
  "tag": "Produto próprio · em desenvolvimento",
  "subtitle": "meu desenvolvimento profissional, com evidências",
  "summary": "Um sistema pessoal para registrar objetivos, feedback e evidências do meu desenvolvimento profissional, com a privacidade como ponto de partida. O código é privado; aqui conto do que se trata.",
  "sections": {
    "context": "Cada vez que uma avaliação de desempenho se aproximava, eu precisava reconstruir meses de trabalho de memória. O Performance Hub nasce para que isso não aconteça. É um lugar onde vou guardando objetivos, conquistas, feedback e evidências conforme acontecem, para chegar a cada revisão com fatos concretos e não com lembranças soltas.",
    "challenge": "São dados muito pessoais, como avaliações, comentários de outras pessoas e informações de trabalho. O maior risco é alguém ver o que não lhe corresponde, por isso cada dado pertence a uma só pessoa e o acesso é controlado no banco de dados, não apenas na tela. O outro risco é medir mal. Um dado que falta não pode ser lido como zero, e cada evidência precisa conservar sua origem. Por isso, por enquanto, é uma ferramenta para mim e não para avaliar outras pessoas.",
    "role": "Defino o produto, o escopo, as regras de medição, as prioridades de segurança e o roadmap. Construo com agentes de IA. Dou contexto e critérios de aceitação, reviso o que entregam e não considero um avanço concluído até ver a evidência de que funciona.",
    "decisions": "Comecei pelas regras de privacidade e de medição antes das telas. Escolhi uma arquitetura simples de manter, login com segundo fator, permissões por pessoa no banco de dados e backups criptografados. Qualquer demo usa apenas dados fictícios.",
    "results": "Algo que falhou no caminho foi uma ferramenta de qualidade que marcava o mesmo aviso em quinze partes da aplicação e propunha uma correção que parecia óbvia. Antes de aplicá-la revisamos o que aquele código fazia, e a correção sugerida teria quebrado a forma como o app descarta pedidos que não são mais necessários, com o risco de mostrar informação antiga. Resolvemos com uma mudança mínima que respeita a regra sem alterar o comportamento, e verificamos antes de enviá-la. Ainda está em desenvolvimento, e antes de usá-lo com dados reais falta validar o login de ponta a ponta.",
    "learnings": "Aprendi a não aceitar uma correção automática sem entender o que ela pode quebrar, e a desenhar primeiro a privacidade e o que pode ser verificado. <br><br><a href=\"https://rominacaubarrere.com/#contacto\">Se tiver interesse, me escreva e mostro uma demo com dados fictícios.</a>"
  }
},
    'social-hub': {
  "ariaLabel": "Abrir projeto: Social Hub",
  "tag": "Produto próprio · em desenvolvimento",
  "subtitle": "gerenciar conteúdo sem perder o controle",
  "summary": "Minha própria plataforma para planejar, aprovar e analisar publicações em redes sociais, pensada para substituir aos poucos a ferramenta comercial que uso hoje. O código é privado; aqui conto do que se trata.",
  "sections": {
    "context": "Para «Ahora me dio por…», meu projeto de divulgação, publico em seis redes. Hoje faço isso com uma ferramenta comercial e quis construir a minha, com calendário editorial, rascunhos com versões, aprovação antes de publicar e as métricas de cada rede em um só lugar, sabendo sempre o que foi publicado, quando e quem aprovou.",
    "challenge": "Publicar em nome de uma marca é delicado. Um erro pode fazer algo sair duas vezes, fora de hora ou na conta errada. Além disso, a plataforma lida com acessos a contas reais, que não podem vazar nem se misturar entre marcas. Por isso o planejamento é separado da publicação real, que continua desligada, e cada conexão com uma rede fica isolada e com as permissões mínimas.",
    "role": "Defino a visão, o escopo, o roadmap, os critérios de aceitação e as prioridades de segurança e qualidade. Coordeno o desenvolvimento assistido por agentes de IA, reviso evidências, decisões técnicas e regressões e valido os incrementos do produto.",
    "decisions": "Cada rascunho guarda suas versões e a aprovação fica vinculada à versão aprovada. As permissões são controladas por marca no banco de dados, os acessos às redes são guardados criptografados e as métricas distinguem um zero real de um dado que a rede não informou. Antes de conectar cada rede verifico na documentação oficial o que ela realmente permite, sem supor que algo é possível só porque outra ferramenta faz.",
    "results": "Algo que falhou no caminho apareceu ao testar a leitura de métricas do YouTube. Se o servidor da rede começava a responder e depois ficava em silêncio, a leitura podia ficar esperando para sempre, mesmo tendo um limite de tempo. O erro só aparecia em certas condições, então primeiro o reproduzimos de forma confiável, depois corrigimos o código para que ele pare por conta própria e verificamos que nada mais quebrasse. Ainda não está conectada a contas reais e não a apresento como substituta até que os testes comprovem.",
    "learnings": "Uma automação segura precisa de critérios claros para dizer que algo está pronto e de testes que possam ser repetidos. Testar com dados fictícios e separar a simulação da publicação real me permite avançar sem arriscar contas. <br><br><a href=\"https://rominacaubarrere.com/#contacto\">Se tiver interesse, me escreva e mostro uma demo.</a>"
  }
},
    'bajamegas': {
  "spineLabel": "Cajito",
  "ariaLabel": "Abrir proyecto: Cajito · Multimídia",
  "tag": "Coleção Cajito · módulo",
  "title": "Cajito · Multimídia",
  "subtitle": "Comprimir vídeos sem enviar arquivos",
  "summary": "Cajito (antes Bajamegas) nasceu para tarefas cotidianas sem assinaturas, com processamento local e serviços externos identificados separadamente. Evoluiu para uma suíte de quatro módulos.",
  "sections": {
    "context": "Cajito (antes Bajamegas) nasceu para tarefas cotidianas sem assinaturas, com processamento local e serviços externos identificados separadamente. Evoluiu para uma suíte de quatro módulos.",
    "challenge": "Resolver tarefas intensivas dentro dos limites do navegador; bibliotecas e modelos externos exigem conexão.",
    "role": "Projeto próprio de produto, design e desenvolvimento assistido por IA. Defino escopo, experiência, privacidade e critérios de qualidade.",
    "decisions": "Controle de tamanho aproximado e resolução. MP4 H.264/AAC quando suportado, WebM como alternativa. Processamento local com a aba visível.",
    "results": "Testes documentados cobrem orçamento de tamanho, orientação, resolução e entradas inválidas.",
    "learnings": "Coleção Cajito · módulo Multimídia. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositório e documentação ↗</a>"
  }
},
    'bajamegas-pdf': {
  "spineLabel": "PDF e documentos",
  "ariaLabel": "Abrir proyecto: Cajito · PDF e documentos",
  "tag": "Coleção Cajito · módulo",
  "title": "Cajito · PDF e documentos",
  "subtitle": "Converter e editar documentos localmente",
  "summary": "Converter PDF, EPUB sem DRM, MD, DOCX, TXT e HTML; unir, dividir, girar, extrair, reordenar e comprimir PDF, além de converter imagens.",
  "sections": {
    "context": "Converter PDF, EPUB sem DRM, MD, DOCX, TXT e HTML; unir, dividir, girar, extrair, reordenar e comprimir PDF, além de converter imagens.",
    "challenge": "Resolver tarefas intensivas dentro dos limites do navegador; bibliotecas e modelos externos exigem conexão.",
    "role": "Projeto próprio de produto, design e desenvolvimento assistido por IA. Defino escopo, experiência, privacidade e critérios de qualidade.",
    "decisions": "PDF.js, PDF-lib, JSZip e pdfmake; PDF até 200 MiB para conversão. Conversão textual não preserva tabelas, imagens ou layout exato; rasterização pode perder acessibilidade e assinaturas.",
    "results": "As ferramentas organizam páginas e exportam documentos sem enviar os originais.",
    "learnings": "Coleção Cajito · módulo PDF e documentos. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositório e documentação ↗</a>"
  }
},
    'bajamegas-ocr': {
  "spineLabel": "Livros e OCR",
  "ariaLabel": "Abrir proyecto: Cajito · Livros e OCR",
  "tag": "Coleção Cajito · módulo",
  "title": "Cajito · Livros e OCR",
  "subtitle": "Preparar leituras digitais",
  "summary": "Converter livros para EPUB para Kindle, consultar o guia Kobo e recuperar texto digitalizado.",
  "sections": {
    "context": "Converter livros para EPUB para Kindle, consultar o guia Kobo e recuperar texto digitalizado.",
    "challenge": "Resolver tarefas intensivas dentro dos limites do navegador; bibliotecas e modelos externos exigem conexão.",
    "role": "Projeto próprio de produto, design e desenvolvimento assistido por IA. Defino escopo, experiência, privacidade e critérios de qualidade.",
    "decisions": "PDF.js e Tesseract.js com worker reutilizado; lotes sequenciais de 500 páginas, rotação, ordem de leitura, progresso e cancelamento.",
    "results": "Conversão documentada de 1.201 páginas em um EPUB. OCR em espanhol ou inglês é aproximado e não substitui revisão editorial.",
    "learnings": "Coleção Cajito · módulo Livros e OCR. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositório e documentação ↗</a>"
  }
},
    'bajamegas-audio': {
  "spineLabel": "Áudio e IA",
  "ariaLabel": "Abrir proyecto: Cajito · Áudio e IA",
  "tag": "Coleção Cajito · módulo",
  "title": "Cajito · Áudio e IA",
  "subtitle": "Transcrever no navegador",
  "summary": "Transcrever áudio ou a faixa de áudio de um vídeo sem enviar conteúdo.",
  "sections": {
    "context": "Transcrever áudio ou a faixa de áudio de um vídeo sem enviar conteúdo.",
    "challenge": "Resolver tarefas intensivas dentro dos limites do navegador; bibliotecas e modelos externos exigem conexão.",
    "role": "Projeto próprio de produto, design e desenvolvimento assistido por IA. Defino escopo, experiência, privacidade e critérios de qualidade.",
    "decisions": "Whisper tiny multilíngue quantizado, Transformers.js, Web Worker e WASM. Até 100 MB e 30 minutos; modelo baixado do Hugging Face.",
    "results": "Edição de texto e segmentos, cancelamento e exportação TXT/SRT/VTT. Não identifica falantes e os tempos são aproximados.",
    "learnings": "Coleção Cajito · módulo Áudio e IA. <br><br><a href=\"https://rominacaubarrere.com/cajito/\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Cajito ↗</a> · <a href=\"https://github.com/romicaubarrere/cajito\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositório e documentação ↗</a>"
  }
},
    javamoment: {
      ariaLabel: 'Abrir projeto: JavaMoment', tag: 'UTEC · 2022–2024', subtitle: 'um sistema que cresceu comigo durante a graduação',
      summary: 'Projeto acadêmico da UTEC que evoluiu de requisitos e UML em 2022 até o Projeto Final de Tecnólogo em 2024: um sistema para coletar e gerenciar dados de campo da graduação em TI.',
      sections: {
        context: 'JavaMoment aparece nas minhas entregas acadêmicas desde 2022 e foi crescendo conforme eu avançava na graduação. O problema era desenvolver e verificar um sistema informático para coletar e gerenciar dados de campo da graduação em Tecnologia da Informação.',
        challenge: 'A mesma solução incorporou progressivamente análise, modelagem, desenvolvimento, testes e persistência de dados. Na etapa final também trabalhamos com banco relacional, normalização, restrições de integridade, procedimentos e um processo ETL.',
        role: 'Fiz parte da equipe de estudantes nas diferentes etapas. Meu nome aparece na documentação de requisitos e UML de 2022, no Plano de Desenvolvimento de Software de 2023 e na documentação técnica de banco de dados de 2024.',
        team: 'Projeto da UTEC, sede Minas, com uma equipe estudantil que mudou entre etapas. A documentação de 2024 registra Gianluca Battistin, Gonzalo Ruiz, Federico Martinez e eu.',
        results: 'O projeto chegou ao final do primeiro ciclo da graduação como Projeto Final de Tecnólogo. A documentação final cobre banco operacional, relacionamentos, restrições, sequências, triggers e o processo ETL para uma base analítica.'
      }
    },
    'monopoly-mobile': {
      spineLabel: 'Jogo mobile', ariaLabel: 'Abrir projeto: jogo mobile multiplayer', tag: 'Produto próprio · mobile · 2026', title: 'Jogo mobile de tabuleiro uruguaio',
      subtitle: 'produto, regras, UX e arquitetura avançando em paralelo',
      summary: 'Projeto pessoal em pausa: um jogo mobile multiplayer em Flutter/Dart com arquitetura que separa domínio, contratos canônicos e backend.',
      sections: {
        context: 'Depois de terminar a graduação comecei a construir um jogo mobile de tabuleiro com identidade uruguaia. Estou tratando o trabalho como produto completo: pesquisa, escopo, regras, UX/UI, arquitetura, QA, riscos, métricas e documentação.',
        challenge: 'Um conjunto de regras conhecido parece simples até que cada exceção precisa virar um contrato determinístico, multiplayer e reconexão precisam funcionar, o estado precisa persistir e a experiência ainda deve ser clara em uma tela pequena.',
        role: 'É um projeto próprio. Sou responsável por produto e coordenação cross-stream e também trabalho em design, governança de QA, documentação e DevOps, mantendo ownership explícito de Engine, UX e Backend.',
        decisions: '<strong>Arquitetura e regras.</strong> Flutter consome snapshots públicos e envia comandos; o Engine em Dart controla dinheiro, dados, turnos e propriedades. Contratos canônicos e adaptador HTTP separam cliente e autoridade. Firebase Auth e Firestore são testados em emuladores; transações de salas e operações determinísticas têm evidência de concorrência. A validação RS256 e a separação de segredos dos snapshots públicos estão implementadas. Tabuleiro definitivo e economia balanceada permanecem pendentes.<br><br>O repositório usa cliente Flutter, domínio de gameplay puro em Dart, contratos canônicos separados e um boundary de backend independente de transporte. O nome de desenvolvimento não está nos identificadores dos pacotes para manter a possibilidade de rebranding.<br><br><a href="https://github.com/romicaubarrere/monopoly-mobile" target="_blank" rel="noopener noreferrer">Ver repositório público ↗</a>',
        results: 'O projeto está em pausa, com intenção de retomá-lo. Já conta com workspace técnico, gates de Foundation e separação explícita entre cliente, regras de domínio, contratos e composição do backend; não o apresento como produto finalizado.<br><br><strong>UX e qualidade.</strong> O repositório contém interfaces de salas, tabuleiro, leilões, negociação e reconexão, goldens e testes de widgets em quatro tamanhos com texto a 130%. A análise usa dez eventos tipados, deduplicação local e sink desacoplado; não representa telemetria de produção. SDK fixado, preflight e CI com emuladores sustentam a entrega. Não afirmo testes físicos de acessibilidade nem lançamento comercial.'
      }
    },
    portfolio: {
      spineLabel: 'O estúdio da Romi', ariaLabel: 'Abrir projeto: O estúdio da Romi', tag: 'Produto próprio · web · 2026', title: 'O estúdio da Romi', subtitle: 'meu portfólio também é um projeto',
      summary: 'Meu primeiro projeto depois de me formar: produto, direção de design, gestão, QA, testes e DevOps no mesmo portfólio que você está navegando.',
      sections: {
        context: 'Comecei este portfólio uma semana depois de me formar em Tecnologia da Informação. Não queria apenas publicar um site: queria usá-lo para praticar um ciclo de produto completo e deixar sua evolução visível.',
        challenge: 'O desafio é manter uma identidade própria enquanto o site cresce, migrar a implementação para Astro sem perder comportamento, manter acessibilidade e responsividade e evitar que novas iterações introduzam visual ou texto genérico.',
        role: 'Faço produto, direção de design, gestão, QA e testes, DevOps, conteúdo e priorização. Cada problema volta ao backlog e cada mudança importante deixa evidência no Git ou na documentação.',
        decisions: 'O site usa Astro, uma única ilha React onde realmente agrega valor, GitHub Pages e um pipeline que compila, executa testes de contrato e Playwright antes de integrar mudanças. A história do projeto fica no próprio repositório.<br><br><a href="https://github.com/romicaubarrere/personal" target="_blank" rel="noopener noreferrer">Ver repositório ↗</a><br><br><strong>Produto e design.</strong> Transformo observações em tickets com escopo e critérios verificáveis. A linguagem visual de estúdio, livros, crochê e objetos cotidianos é preservada por componentes reutilizáveis. A migração para Astro mantém conteúdo estático e reserva React para interações complexas. A entrega usa branches, PRs, CI e GitHub Pages; testes protegem foco, teclado, movimento reduzido, rotas e orçamentos técnicos.',
        results: 'O portfólio funciona como produto vivo e como estudo de caso: decisões, tickets, testes, CI e evolução visual também fazem parte do que ele mostra.<br><br><strong>Evidência datada.</strong> O histórico de 23/08/2026 registra 23 rotas, 144 testes Node e CSS reduzido de 88.029 para 86.408 bytes sem aumentar o orçamento. Não são números atuais de tráfego. SEO inclui canonical, hreflang, sitemap e verificação de SHA em produção. O catálogo cresceu para 13 livros em ES/EN/PT com CI verde no PR 241. A medição distingue eventos de navegação de resultados de negócio.'
      }
    },
    'neruda-digital': {
      spineLabel: 'Neruda digital', ariaLabel: 'Abrir projeto: presença digital do Colegio y Liceo Pablo Neruda', tag: 'Web · conteúdo · educação', title: 'Colegio y Liceo Pablo Neruda · presença digital',
      subtitle: 'site e conteúdo para mostrar o cotidiano do colégio',
      summary: 'Trabalho na presença digital do Colegio y Liceo Pablo Neruda de Atlántida: site e conteúdo para redes voltado às famílias e à comunidade educativa.',
      sections: {
        context: 'O Colegio y Liceo Pablo Neruda de Atlántida oferece educação desde a etapa inicial até o ensino médio. O trabalho digital precisa mostrar essa variedade sem transformar a comunicação em um catálogo frio de atividades.',
        challenge: 'O site e as redes falam com famílias atuais, famílias que avaliam o colégio e a própria comunidade. Cada peça precisa ser clara, reconhecível e próxima do cotidiano sem perder o objetivo institucional.',
        role: 'Trabalho na gestão de conteúdo para Instagram e Facebook e no site. Planejo peças, escrevo e ajusto textos, organizo material das atividades e mantenho uma linha de comunicação consistente entre formatos.',
        decisions: 'Priorizo material real do cotidiano e textos breves com intenção de marketing, evitando uma voz corporativa genérica. No site, a informação central fica organizada em torno da proposta educativa, níveis, atividades e contato.<br><br><a href="https://www.pabloneruda.edu.uy/" target="_blank" rel="noopener noreferrer">Ver site público ↗</a>',
        results: 'O resultado é uma presença digital que permite percorrer a proposta educativa e, nas redes, manter um registro contínuo de atividades, oficinas, saídas, esporte, laboratório, inglês e vida cotidiana do colégio.'
      }
    }
  }
};

const FISICA_ENRICHMENT: Record<Language, Partial<ProjectBook>> = {
  es: {
    summary: 'Cofundé Física Mente Posible en 2019 dentro del programa Quiero ser Científica. El objetivo fue divulgar distintas ramas de la física en un lenguaje accesible y despertar vocaciones científicas; el equipo obtuvo el segundo premio a nivel nacional.',
    sections: {
      context: 'Física Mente Posible nació en 2019 a partir de Quiero ser Científica, una iniciativa de OWSD Uruguay con apoyo de Plan Ceibal y la Embajada de Estados Unidos. El equipo surgió del interés común por distintas ramas de la física.',
      challenge: 'Queríamos hablar de física clásica, moderna, cuántica y contemporánea sin volver el contenido inaccesible para quienes recién se acercaban al tema.',
      role: 'Fui cofundadora del proyecto y parte del equipo que definió su enfoque de divulgación.',
      decisions: 'Priorizamos lenguaje ameno y accesible, cubrimos distintas áreas de la física y sumamos entrevistas con personas del ámbito científico y académico para acercar investigaciones y proyectos al público.',
      results: 'El proyecto recibió el segundo premio a nivel nacional dentro del programa Quiero ser Científica.'
    }
  },
  en: {
    summary: 'I co-founded Física Mente Posible in 2019 through the Quiero ser Científica program. We aimed to explain different areas of physics in accessible language and spark scientific vocations; the team won second prize nationally.',
    sections: {
      context: 'Física Mente Posible began in 2019 through Quiero ser Científica, an OWSD Uruguay initiative supported by Plan Ceibal and the US Embassy. The team came together around a shared interest in different branches of physics.',
      challenge: 'We wanted to talk about classical, modern, quantum and contemporary physics without making the content inaccessible to people approaching the subject for the first time.',
      role: 'I co-founded the project and helped define its science-communication approach.',
      decisions: 'We prioritized approachable language, covered multiple areas of physics and added interviews with people from scientific and academic fields to bring research and projects closer to the public.',
      results: 'The project received second prize nationally within the Quiero ser Científica program.'
    }
  },
  pt: {
    summary: 'Cofundei Física Mente Posible em 2019 dentro do programa Quiero ser Científica. O objetivo foi divulgar diferentes áreas da física em linguagem acessível e despertar vocações científicas; a equipe recebeu o segundo prêmio nacional.',
    sections: {
      context: 'Física Mente Posible nasceu em 2019 a partir do Quiero ser Científica, iniciativa da OWSD Uruguay com apoio do Plan Ceibal e da Embaixada dos Estados Unidos. A equipe surgiu do interesse comum por diferentes áreas da física.',
      challenge: 'Queríamos falar de física clássica, moderna, quântica e contemporânea sem tornar o conteúdo inacessível para quem estava se aproximando do tema.',
      role: 'Fui cofundadora do projeto e parte da equipe que definiu sua abordagem de divulgação científica.',
      decisions: 'Priorizamos linguagem simples e acessível, cobrimos diferentes áreas da física e incluímos entrevistas com pessoas dos meios científico e acadêmico para aproximar pesquisas e projetos do público.',
      results: 'O projeto recebeu o segundo prêmio em nível nacional dentro do programa Quiero ser Científica.'
    }
  }
};

const PROJECT_EVIDENCE: Record<Language, Record<string, string>> = {
  "es": {
    "bajamegas": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/cajito-recorrido.webp\" alt=\"Recorrido por Cajito en el celular: se busca una herramienta, se abre y se cambia el idioma a inglés\" width=\"200\" height=\"407\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Cajito en el celular · búsqueda, accesos rápidos e inglés</figcaption></figure>",
    "social-hub": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/social-es.svg\" alt=\"Arquitectura de Social Hub. Calendario y borradores. Aprobación y preflight. Simulación de publicación. PostgreSQL · RLS. Publicación real deshabilitada\" width=\"320\" height=\"220\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Arquitectura de Social Hub · Publicación real deshabilitada</figcaption></figure>",
    "performance-hub": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/performance-es.svg\" alt=\"Arquitectura propuesta de Performance Hub. Next.js · interfaz inicial. Dominio · medición. Adaptadores previstos. PostgreSQL · Supabase previstos. Solo base inicial implementada\" width=\"320\" height=\"220\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Arquitectura propuesta de Performance Hub · Solo base inicial implementada</figcaption></figure>"
  },
  "en": {
    "bajamegas": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/cajito-recorrido.webp\" alt=\"Walkthrough of Cajito on a phone: searching for a tool, opening it and switching the language to English\" width=\"200\" height=\"407\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Cajito on a phone · search, quick access and English</figcaption></figure>",
    "social-hub": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/social-en.svg\" alt=\"Social Hub architecture. Calendar and drafts. Approval and preflight. Publishing simulation. PostgreSQL · RLS. Real publishing disabled\" width=\"320\" height=\"220\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Social Hub architecture · Real publishing disabled</figcaption></figure>",
    "performance-hub": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/performance-en.svg\" alt=\"Proposed Performance Hub architecture. Next.js · initial UI. Domain · measurement. Planned adapters. Planned PostgreSQL · Supabase. Only initial foundation implemented\" width=\"320\" height=\"220\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Proposed Performance Hub architecture · Only initial foundation implemented</figcaption></figure>"
  },
  "pt": {
    "bajamegas": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/cajito-recorrido.webp\" alt=\"Percurso pelo Cajito no celular: buscar uma ferramenta, abri-la e mudar o idioma para inglês\" width=\"200\" height=\"407\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Cajito no celular · busca, acessos rápidos e inglês</figcaption></figure>",
    "social-hub": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/social-pt.svg\" alt=\"Arquitetura do Social Hub. Calendário e rascunhos. Aprovação e preflight. Simulação de publicação. PostgreSQL · RLS. Publicação real desativada\" width=\"320\" height=\"220\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Arquitetura do Social Hub · Publicação real desativada</figcaption></figure>",
    "performance-hub": "<br><br><figure style=\"margin:0\"><img src=\"images/project-evidence/performance-pt.svg\" alt=\"Arquitetura proposta do Performance Hub. Next.js · interface inicial. Domínio · medição. Adaptadores previstos. PostgreSQL · Supabase previstos. Apenas base inicial implementada\" width=\"320\" height=\"220\" style=\"max-width:100%;height:auto\" loading=\"lazy\"><figcaption>Arquitetura proposta do Performance Hub · Apenas base inicial implementada</figcaption></figure>"
  }
};

export function completeProjectsFor(baseProjects: ProjectBook[], lang: Language): ProjectBook[] {
  const enrichedBase = baseProjects.map((project) => {
    if (project.id !== 'fisica') return project;
    return { ...project, ...FISICA_ENRICHMENT[lang] };
  });

  const additions = lang === 'es'
    ? ADDITIONAL_PROJECTS_ES
    : ADDITIONAL_PROJECTS_ES.map((project) => ({ ...project, ...EXTRA_TRANSLATIONS[lang][project.id] }));

  // Proyectos propios destacados al frente del estante (decisión de Romina, 19/12/2026).
  const featuredFirst = ['performance-hub', 'social-hub'];
  const all = [...enrichedBase, ...additions];
  const ordered = [
    ...featuredFirst.map(id => all.find(project => project.id === id)).filter((project): project is ProjectBook => Boolean(project)),
    ...all.filter(project => !featuredFirst.includes(project.id))
  ];
  return ordered.map(project => {
    const evidence = PROJECT_EVIDENCE[lang][project.id];
    return evidence ? { ...project, sections: { ...project.sections, decisions: (project.sections.decisions ?? '') + evidence } } : project;
  });
}
