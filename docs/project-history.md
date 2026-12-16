# Historial del proyecto: El estudio de Romi

Este documento registra la evolución del portfolio personal de Romina Caubarrere como un proyecto de producto y software. No es una lista exhaustiva de commits: reúne los hitos que explican decisiones, cambios de alcance, problemas encontrados, validaciones y aprendizajes.

## El punto de partida

El proyecto comenzó una semana después de que Romina se recibiera como Licenciada en Tecnologías de la Información. El objetivo no era solamente tener un portfolio publicado: era construir una pieza que pudiera mostrar cosas que un CV tradicional no deja ver bien, como la forma de pensar un problema, priorizar, diseñar, gestionar, probar, corregir y operar un producto digital.

Por eso el propio portfolio se trabaja como producto. Tiene backlog, decisiones de alcance, sistema visual, arquitectura, QA, CI, despliegue, documentación y evolución basada en problemas encontrados durante el uso real.

## Responsabilidad de punta a punta

### Producto

Romina define qué problema intenta resolver cada cambio, qué entra en alcance, qué se posterga y cómo se traduce una observación en trabajo verificable. Las ideas no se incorporan automáticamente como features: pasan por decisiones de prioridad, coherencia con el producto y valor para quien recorre el portfolio.

### Dirección de diseño y UX

La identidad no se resolvió con una plantilla. Se construyó un lenguaje propio alrededor de la idea de estudio: libros, carpetas, papeles, crochet, cocina, plantas y objetos funcionan como recursos narrativos y de interacción. Parte del trabajo consistió también en detectar componentes que se sentían genéricos o con estética de sitio generado por IA, descartarlos o rediseñarlos y llevarlos nuevamente al sistema visual del portfolio.

### Gestión del proyecto

El trabajo se organiza en backlog y tickets pequeños. Los cambios significativos se aíslan en ramas, se revisan, se validan y recién después se integran. La documentación funciona como memoria de producto y arquitectura; Git conserva el detalle de implementación.

### QA y testing

La definición de terminado no es solamente que una pantalla se vea bien. Se verifican build, comportamiento funcional, responsive, navegación por teclado, foco, semántica, accesibilidad, movimiento reducido, enlaces, rutas, SEO y presupuestos de performance. Los problemas encontrados en uso real vuelven al ciclo como trabajo de producto.

### DevOps y entrega

El proyecto utiliza Git, ramas, pull requests, integración continua con GitHub Actions y publicación mediante GitHub Pages. El pipeline actúa como gate: una modificación que rompe contratos funcionales, accesibilidad, SEO o presupuestos técnicos no se considera lista para integrar.

## Cómo pasa una observación a producción

El flujo que fue tomando forma durante el proyecto es:

1. aparece una necesidad, una idea o un problema durante el uso real;
2. se determina si pertenece al producto y cuál es su alcance;
3. se convierte en ticket o tarea verificable;
4. se implementa de forma aislada cuando corresponde;
5. se prueba funcional y visualmente;
6. CI ejecuta los contratos automatizados;
7. si los checks pasan, el cambio se integra en `main`;
8. se despliega y vuelve a revisarse en contexto real;
9. si el cambio modifica significativamente el producto o el proceso, se registra en este historial.

No todos los cambios necesitan una entrada aquí. Los fixes menores quedan trazados en Git.

## Historial

### Agosto de 2026 · convertir el portfolio en producto

La primera etapa dejó de tratar el sitio como una landing estática y lo convirtió en un producto iterativo. Se definió una identidad visual propia alrededor del concepto de “estudio”, con materiales, libros, crochet, plantas y microinteracciones como parte del lenguaje del sitio.

El trabajo se organizó en tickets pequeños y verificables. Los cambios pasaron a desarrollarse en ramas específicas y a integrarse después de revisión, en lugar de acumular modificaciones sin trazabilidad.

Documentación relacionada:

- [Estrategia de branching](./branching-strategy.md)
- [Sistema visual](./visual-system.md)
- [Backlog](./backlog.md)

### Agosto de 2026 · construir una identidad y después cuestionarla

Una parte importante del diseño fue revisar críticamente lo ya construido. Cuando una sección se veía demasiado genérica, repetitiva o cercana a patrones visuales típicos de sitios generados automáticamente, se volvió a trabajar en lugar de conservarla solo porque funcionaba técnicamente.

Eso llevó a retirar numeración decorativa, unificar tokens visuales, integrar mejor el crochet y trasladar intereses personales como la cocina a recursos de interfaz sin convertir cada sección en un estilo distinto. El criterio pasó a ser que cada elemento debía poder explicar por qué pertenece a este portfolio.

Documentación relacionada:

- [Sistema visual](./visual-system.md)
- [Checkpoints visuales](./checkpoints/)

### Agosto de 2026 · migración a Astro

Se decidió migrar la implementación base a Astro para que el portfolio pudiera crecer con una estructura mantenible, componentes reutilizables y rutas independientes sin perder la personalidad visual ya definida.

La decisión es también un ejemplo de cambio de criterio técnico: una arquitectura anterior quedó documentada como decisión histórica y luego fue reemplazada cuando las necesidades del producto justificaron la migración. React quedó acotado a la interacción que realmente lo necesitaba, en lugar de convertir todo el sitio en una aplicación cliente.

Documentación relacionada:

- [Plan de migración a Astro](./astro-migration-plan.md)
- [Decisión de arquitectura](./architecture-decision.md)

### Agosto de 2026 · calidad como requisito de producto

La revisión dejó de limitarse a “se ve bien”. El proyecto incorporó verificaciones funcionales, responsive, navegación por teclado, manejo de foco, `prefers-reduced-motion`, semántica, enlaces internos y externos, rutas públicas y correcciones específicas para el comportamiento de los libros y modales en móvil.

Un caso concreto apareció al abrir los proyectos desde la home en celular: el modal podía dejar a la persona atrapada, sin una forma práctica de cerrar o continuar navegando. El problema observado en uso real volvió al ciclo, se corrigió y quedó cubierto por contratos automatizados relacionados con interacción y accesibilidad.

Documentación relacionada:

- [Estrategia de QA y Definition of Done](./qa-strategy.md)

### Agosto de 2026 · los tests también son documentación

La suite automatizada pasó a expresar contratos del producto. No comprueba solamente funciones aisladas: protege estructura de Astro, rutas públicas, comportamiento de proyectos, accesibilidad, navegación, SEO, recursos locales, enlaces seguros, movimiento reducido y presupuestos de transferencia.

Durante la incorporación del propio portfolio como caso de estudio, varios tests fallaron porque asumían que el estante tenía exactamente tres proyectos. Esa falla fue útil: mostró que los tests estaban protegiendo una decisión anterior. En lugar de modificar el contrato sin pensar, se distinguieron los tres casos cerrados del nuevo caso vivo. Después aparecieron dos controles adicionales: seguridad de enlaces externos y presupuesto de CSS. La implementación se ajustó hasta recuperar la suite completa, que cerró en 93/93 verificaciones antes de integrar el cambio.

### Agosto de 2026 · performance como restricción de diseño

El pipeline incluye presupuestos explícitos de transferencia. Esto significa que una mejora visual no puede crecer indefinidamente a costa del peso del sitio. Al agregar el caso vivo, el CSS superó el presupuesto de 86 KiB. En lugar de aumentar el límite para hacer pasar CI, se simplificó la implementación y se reutilizaron estilos existentes.

Ese episodio consolidó una regla: los límites técnicos forman parte del diseño del producto, no son una validación posterior.

### Agosto de 2026 · el estado del trabajo también se vuelve auditable

Después de varias integraciones consecutivas, Trello y GitHub llegaron a mostrar estados distintos para algunos tickets. Se definió un límite de tres tickets de entrega en curso, una revisión de duplicados y dependencias antes de reclamar y un cierre que exige PR, commit, CI y publicación. Así, Done deja de ser una intención y pasa a representar evidencia comprobable.

Documentación relacionada:

- [Trazabilidad de entrega](./delivery-traceability.md)

### Agosto de 2026 · contenido, SEO y multilenguaje

El sitio evolucionó hacia una experiencia en español, inglés y portugués. También se trabajó la jerarquía de contenido, metadatos, enlaces internos, estados activos, sitemap, feed y SEO técnico.

La estrategia de idiomas quedó documentada para mantener consistencia a medida que se agreguen nuevas páginas y notas. La traducción no se trató como un selector decorativo: las rutas equivalentes y el contenido publicado forman parte del contrato del sitio.

Documentación relacionada:

- [Estrategia de idiomas](./language-strategy.md)
- [Guía del blog](./blog-guide.md)

### Agosto de 2026 · medir sin convertir el sitio en un dashboard

Se definieron eventos de analytics para entender cómo se usa el portfolio sin alterar la experiencia visual. La medición se trata como una capa de producto y no como decoración.

Documentación relacionada:

- [Eventos de analytics](./analytics-events.md)

### Agosto de 2026 · el portfolio entra a su propio portfolio

El proyecto se incorporó al recorrido de proyectos como un caso vivo. Los libros existentes siguen representando proyectos cerrados; “El estudio de Romi” muestra un producto que todavía evoluciona y cuyo proceso puede inspeccionarse.

El objetivo es que una persona pueda ver el resultado, entender qué responsabilidades asumió Romina y, si quiere profundizar, entrar directamente al repositorio y a esta documentación. El propio sitio pasa así a ser evidencia de proceso: muestra trabajos anteriores y, al mismo tiempo, expone cómo fue pensado, diseñado, gestionado, probado y operado.

### Agosto de 2026 · una auditoría integral fija la línea base

Después de la migración, la expansión multilenguaje y una secuencia intensa de mejoras, se auditó el producto completo contra el HTML original, `main`, la salida compilada, las pruebas, CI, Trello y la documentación. La revisión confirmó la continuidad de la identidad del estudio y la solidez de arquitectura, accesibilidad, SEO y entrega, pero también hizo visibles límites concretos: paridad incompleta de las portadas EN/PT, decisiones editoriales y de contenido pendientes, cobertura cross-browser todavía acotada y sólo 35 bytes de margen en el presupuesto CSS.

La auditoría también encontró deriva en la propia documentación. En lugar de copiar continuamente el estado del tablero a Markdown, se decidió que Trello conserve el estado dinámico y que el repositorio mantenga fotografías fechadas, decisiones y evidencia durable.

Documentación relacionada:

- [Auditoría general del 23 de agosto de 2026](./general-audit-2026-08-23.md)
- [Registro de evidencia](./project-evidence.md)
- [Estrategia de QA](./qa-strategy.md)

### Agosto de 2026 · recuperar margen sin mover el límite

La auditoría encontró que el CSS compilado quedaba a sólo 35 bytes del presupuesto vigente. El riesgo no se resolvió aumentando el máximo: se eliminaron reglas redundantes, se reutilizó el sistema visual y se redujo el CSS de 88.029 a 86.408 bytes. Después, el presupuesto se ajustó de 86 a 85 KiB para conservar una restricción útil y evitar que el margen recuperado se consumiera sin una decisión explícita.

Este cambio convirtió una observación de auditoría en una mejora medible y en un contrato preventivo. También dejó evidencia de que optimizar no significó retirar la estética propia ni las microinteracciones aprobadas.

Evidencia relacionada:

- [Auditoría general del 23 de agosto de 2026](./general-audit-2026-08-23.md)
- [`tests/performance-assets.test.mjs`](../tests/performance-assets.test.mjs)
- [PR #170](https://github.com/romicaubarrere/personal/pull/170)

### Agosto de 2026 · endurecer SEO, localización y recuperación

La revisión transversal produjo una serie de correcciones pequeñas pero sistémicas: se localizaron rutas y enlaces de privacidad de la 404, se completaron relaciones `hreflang`, se corrigieron fechas ISO en notas traducidas, se consolidó el canonical del RSS y se eliminaron anuncios del feed en páginas EN/PT cuando el contenido seguía siendo exclusivamente español.

El valor del trabajo no estuvo en una etiqueta aislada. Cada corrección amplió los contratos automatizados para impedir que idioma visible, URL canónica, fecha estructurada y navegación volvieran a divergir. La 404 también pasó a recuperar el idioma desde las raíces localizadas y los enlaces externos comenzaron a anunciar que abren una pestaña nueva.

Evidencia relacionada:

- [Estrategia de idiomas](./language-strategy.md)
- [SEO y crawling](./seo-crawling.md)
- [PR #163](https://github.com/romicaubarrere/personal/pull/163)
- [PR #165](https://github.com/romicaubarrere/personal/pull/165)
- [PR #166](https://github.com/romicaubarrere/personal/pull/166)
- [PR #167](https://github.com/romicaubarrere/personal/pull/167)
- [PR #169](https://github.com/romicaubarrere/personal/pull/169)

### Agosto de 2026 · verificar producción desde su propia fuente pública

El smoke test dejó de depender de una lista manual de páginas y comenzó a descubrir todas las rutas desde el sitemap publicado. Después de cada despliegue visita las 23 URLs declaradas y comprueba respuesta, idioma, canonical y SHA de build. Así, agregar una ruta al producto sin incorporarla a la verificación dejó de ser una omisión silenciosa.

El README y la documentación de CI/CD se reconciliaron con el comportamiento real del pipeline. La línea base cerró en 144 pruebas Node, además de Playwright en Chromium para escritorio y móvil. Esta etapa reforzó una idea que atravesó todo el proyecto: la documentación, los tests y producción deben describir el mismo sistema.

Evidencia relacionada:

- [CI/CD](./ci-cd.md)
- [Estrategia de QA](./qa-strategy.md)
- [PR #171](https://github.com/romicaubarrere/personal/pull/171)
- [PR #172](https://github.com/romicaubarrere/personal/pull/172)
- [PR #173](https://github.com/romicaubarrere/personal/pull/173)

### Agosto de 2026 · convertir la documentación en un recorrido navegable

La documentación versionada se organizó también en Confluence para ofrecer una lectura integral sin sustituir las fuentes técnicas. El espacio reúne producto, evolución, diseño y accesibilidad, arquitectura, QA, DevOps, contenido y SEO, privacidad, operación y evidencia. El repositorio conserva especificaciones ejecutables e historial; Confluence funciona como mapa y narrativa; Trello mantiene prioridad, responsables y estado dinámico.

Esta separación evita dos extremos: obligar a una persona interesada en el caso a reconstruirlo desde commits, o copiar a páginas estáticas un backlog que cambia continuamente. La gobernanza quedó explícita: una decisión material debe poder rastrearse a ticket, PR, commit o documento versionado.

Documentación relacionada:

- [Portfolio en Confluence](https://personal-romi.atlassian.net/wiki/spaces/PM/pages/1114277/Portfolio)
- [Trazabilidad de entrega](./delivery-traceability.md)

### Diciembre de 2026 · recuperar coherencia antes del cierre

La revisión de uso del sitio dio lugar a una ronda de mejoras que priorizó la experiencia sobre la suma de funcionalidades. Se unificó Comunidad entre idiomas, se corrigieron el selector y los registros de Lecturas, se reutilizó el botón de contacto y se compactaron los resúmenes de proyectos sin eliminar los libros interactivos. El presupuesto CSS detectó una regresión y obligó a simplificar estilos en lugar de ampliar el límite. Se incorporó el retrato aprobado por Romina manteniendo el marco original y se distinguió el historial de lectura confirmado de la información todavía pendiente.

Evidencia: [#199](https://github.com/romicaubarrere/personal/pull/199), [#200](https://github.com/romicaubarrere/personal/pull/200), [#201](https://github.com/romicaubarrere/personal/pull/201), [#202](https://github.com/romicaubarrere/personal/pull/202), [#203](https://github.com/romicaubarrere/personal/pull/203), [#204](https://github.com/romicaubarrere/personal/pull/204), [#205](https://github.com/romicaubarrere/personal/pull/205). La [auditoría de cierre](./release-audit-2026-12-04.md) distingue las verificaciones automatizadas de los recorridos manuales aún pendientes.

## Línea base verificable · 23 de agosto de 2026

Esta fotografía permite leer los hitos anteriores sin confundir métricas históricas con el estado vigente en el commit `67c00d2`:

- 23 rutas HTML publicadas y recorridas por el smoke test;
- 144 pruebas Node;
- Playwright en Chromium para escritorio y móvil;
- español, inglés y portugués publicados, con español como base y `x-default`;
- 86.408 bytes de CSS compilado frente a un presupuesto de 85 KiB;
- CI/CD unificado, artefacto probado, rollback reproducible y SHA verificable en producción;
- documentación integral en el repositorio y en Confluence.

Esta línea base no afirma que el producto esté terminado. Siguen dependiendo de contenido o decisiones aprobadas la profundidad de algunos casos, fotografías, CV, paridad completa EN/PT, proveedor de analítica y dominio propio.

## Decisiones de alcance que también cuentan

Parte del trabajo de producto está en decidir qué no hacer. Durante la evolución se preservaron contenidos y diseños ya aprobados cuando un ticket no justificaba modificarlos, se separaron migraciones técnicas de cambios visuales para reducir riesgo y se evitó presentar como terminadas piezas que todavía estaban en evolución.

También se mantuvo una distinción entre evidencia verificable y afirmaciones decorativas: las métricas se publican cuando pueden sostenerse con el repositorio, CI o documentación. Si una cifra no puede comprobarse, no se usa para hacer que el caso parezca más importante.

## Evidencia navegable

El caso está pensado para que las afirmaciones puedan comprobarse:

- [Repositorio](https://github.com/romicaubarrere/personal): implementación y estructura actual.
- [Historial de commits](https://github.com/romicaubarrere/personal/commits/main): evolución técnica y fixes.
- [Documentación](https://github.com/romicaubarrere/personal/tree/main/docs): arquitectura, producto, diseño, idiomas, analytics y proceso.
- [Documentación integral en Confluence](https://personal-romi.atlassian.net/wiki/spaces/PM/pages/1114277/Portfolio): índice ejecutivo y recorrido por las diez áreas del proyecto.
- [Backlog](./backlog.md): trabajo identificado y alcance.
- [Estrategia de branching](./branching-strategy.md): forma de integración.
- [Sistema visual](./visual-system.md): criterios de identidad.
- [Plan de migración a Astro](./astro-migration-plan.md): cambio de arquitectura.
- [Checkpoints visuales](./checkpoints/): evidencia de revisiones de interfaz.
- [Portfolio publicado](https://romicaubarrere.github.io/personal/): resultado en producción.

## Métricas que vale la pena seguir

Este historial no congela números que cambian continuamente. Cuando sea útil presentar métricas del proyecto, deben obtenerse de evidencia actual y fechada. Las más representativas son:

- tickets terminados y trabajo pendiente;
- pull requests integrados;
- cantidad y alcance de verificaciones automatizadas;
- rutas públicas e idiomas soportados;
- incidentes o defectos encontrados después de una integración y cómo se cerraron;
- presupuestos de JavaScript, CSS y recursos compartidos;
- evolución de accesibilidad, SEO y performance cuando exista una medición comparable.

## Qué aprendí hasta ahora

Este proyecto reforzó varias decisiones de trabajo:

- una interfaz puede funcionar y aun así no pertenecer al producto visualmente;
- probar en el dispositivo y contexto reales descubre problemas que una revisión de escritorio no muestra;
- un test que falla por un cambio legítimo no debe actualizarse automáticamente: primero hay que entender qué decisión estaba protegiendo;
- documentar una decisión permite cambiarla después sin borrar por qué existió;
- performance, accesibilidad y SEO son restricciones de producto, no tareas de limpieza para el final;
- separar tickets y ramas reduce el riesgo de que una mejora arrastre cambios que no pertenecen a su alcance.

## Qué haría distinto si empezara de nuevo

Definiría antes el sistema visual y sus tokens para reducir iteraciones sobre componentes que después hubo que unificar. También establecería desde las primeras versiones los contratos de responsive y accesibilidad que hoy protege CI, especialmente para interacciones complejas como los libros y modales.

La migración de arquitectura también habría sido más barata si la estructura de contenido hubiese nacido modular. Aun así, conservar las decisiones anteriores permite mostrar algo más útil que una historia perfecta: cómo el producto cambió cuando apareció mejor información.

## Próximos capítulos

El caso seguirá creciendo solo cuando haya evidencia nueva que valga la pena contar. Algunos capítulos posibles son nuevas decisiones de arquitectura, cambios relevantes en el proceso de entrega, resultados de medición reales, incidentes que modifiquen la estrategia de QA o una evolución sustancial del producto y su identidad.

No se agregan hitos para inflar el historial. Se agregan cuando cambian la manera de entender, construir, validar u operar el producto.

## Cómo seguir la evolución

- [Ver el repositorio](https://github.com/romicaubarrere/personal)
- [Explorar toda la documentación](https://github.com/romicaubarrere/personal/tree/main/docs)
- [Ver el historial de commits](https://github.com/romicaubarrere/personal/commits/main)
- [Abrir el portfolio publicado](https://romicaubarrere.github.io/personal/)

## Regla para mantener este historial

Agregar un nuevo bloque cuando ocurra un cambio que altere de forma significativa el producto, la arquitectura, la experiencia, la estrategia de calidad, el proceso de trabajo o el despliegue. Cada entrada debería explicar, cuando corresponda, el contexto, la decisión, la evidencia y qué cambió como consecuencia. Los fixes menores quedan en Git; este documento conserva las decisiones y aprendizajes que vale la pena contar como parte del caso de estudio.


## 5 de diciembre de 2026 · Bajamegas

Caso de producto propio en ES/EN/PT, sustentado en README y TESTING.md del repositorio público. Se amplía el estante a diez proyectos, manteniendo su índice compacto. Se ajustan las pruebas de conteo y de acceso directo al caso. No se afirma que el despliegue de Bajamegas esté verificado. El merge y la publicación del portfolio quedan sujetos a CI y verificación de producción.

### Diciembre de 2026 · nuevos casos de productos propios

Se prepara la incorporación de Social Hub como caso de producto en ES/EN/PT, reutilizando el estante existente y su contrato de proyectos públicos. La narrativa diferencia dirección de producto, desarrollo asistido por IA y validación, sin presentar la simulación como publicación real ni divulgar enlaces de entornos privados. La aceptación requiere CI y verificación del sitio desplegado.

### Diciembre de 2026 · Performance Hub

Se incorpora el caso de una herramienta personal de desarrollo profesional en fase inicial, separando la arquitectura propuesta de las funciones de medición implementadas y las validaciones pendientes. Se mantiene el acceso por contacto para futuras demos con datos ficticios y no se publica información laboral.

### Diciembre de 2026 · Bajamegas como colección

El caso único se transforma en cuatro libros contiguos: multimedia (identificador histórico conservado), PDF y documentos, libros digitales y OCR, audio e IA. Se reutiliza el estante y se documentan límites del procesamiento local sin presentar módulos como productos independientes. Validación de CI y producción pendiente.

### Diciembre de 2026 · Juego mobile y regresión de catálogo

Se amplía el libro existente en los tres idiomas con límites de autoridad, persistencia en emuladores, identidad, UX, analítica y gates de calidad. Se corrige el desplazamiento al encabezado en checkpoints y se dimensiona el presupuesto de la prueba de todos los lomos según el catálogo, sin eliminar verificaciones. CI y producción pendientes.

### Diciembre de 2026 · habITar: arquitectura y privacidad

Se amplía el libro existente ES/EN/PT a partir del código de dos etapas del proyecto y una revisión académica de privacidad. Se distingue la migración tecnológica de la infraestructura final no verificada y las medidas declaradas de una certificación. Se conservan las cifras históricas ya publicadas, sin agregar métricas no contrastadas ni divulgar documentos privados. Validación de CI y producción pendiente.

### Diciembre de 2026 · ampliación del caso del portfolio

Se incorpora al libro existente una síntesis de diseño, gestión, arquitectura, QA, SEO, automatización y métricas históricas fechadas. El PR #241 integró el catálogo ampliado con CI verde; la verificación de producción queda separada del merge. No se presentan métricas de tráfico no contrastadas.

### Diciembre de 2026 · diagramas de evidencia

Se agregan seis SVG locales, dos arquitecturas en tres idiomas, con texto alternativo y distinción explícita entre implementación y propuesta. No se publican capturas privadas no revisadas ni se duplican CTA. Se corrige una coincidencia textual del contrato editorial de habITar sin ocultar riesgos abiertos.

### Diciembre de 2026 · formación y evidencia accesible

Se amplía la formación complementaria en ES/EN/PT con dos constancias de participación contrastadas, sin confundir asistencia con certificación profesional. La prueba de diagramas exige carga real de SVG del mismo origen, dimensiones y tipo MIME. Se mantienen los controles pendientes de LinkedIn, capturas sanitizadas y documentación original de habITar.

### Diciembre de 2026 · presencia institucional y prensa

Se incorpora una sección de publicaciones externas en Comunidad, en tres idiomas, con cuatro fuentes públicas atribuidas: UTEC, Montevideo Portal, Women Techmakers Uruguay y Chicas en Tecnología. Las dos coberturas de 2024 describen el mismo hito, no dos titulaciones. No se cuentan como nuevas charlas o premios. Mujeres que inspiran: carpeta fotográfica localizada, publicación y permisos aún sin verificar; no se reproducen fotografías privadas.

### Diciembre de 2026 · reconciliación de experiencia profesional

Se corrige el fin del rol UKG a diciembre de 2025 en los tres idiomas y se registra la mentoría PMI como ciclo completado, no empleo. Se preserva el alcance público aprobado del trabajo actual. Los tres binarios del CV se recuperaron en Base64; ambos PDF comparten hash. La inspección y actualización sincronizada de los binarios continúa abierta.

### Diciembre de 2026 · PF-QA, regresiones de formación y prensa

CI 49617901356 detectó cuatro fallos de contratos de catálogo: dos conteos de formación (6 frente a 8) y dos conteos de eventos (5 frente a 9 por reutilización de clase visual). Se conserva la estética, se distingue semánticamente prensa de eventos y se verifica la paridad de cuatro secciones. Se añade al smoke de producción la comprobación HTTP, MIME, título y descripción de los seis SVG locales. No se relajan presupuestos de performance ni controles de seguridad. Pendiente CI del nuevo commit y producción; pruebas manuales y controles documentales siguen abiertos.

### Diciembre de 2026 · estabilización PF-CRED

CI 49618278853 pasó los contratos compilados pero falló en el selector E2E de credenciales EN/PT: el componente localizado utiliza article.project-sheet y ES utiliza article.extra-note. Se corrige el selector por idioma, conservando comprobación de unicidad, tipo de asistencia, horas y estado. No se elimina cobertura ni se cambian datos. Pendiente nuevo CI y producción.

### Diciembre de 2026 · reconciliación PR #220

Se recupera el componente compartido de cocina y las traducciones del PR original. Se adaptan canonical, alternates, regreso al estudio y pruebas al base dinámico de Astro en las tres variantes. Se conserva el historial actual y se sustituye la comprobación de navegación simplificada por la regresión específica de cocina. Pendiente CI y producción.

### Diciembre de 2026 · paridad de Formación

El PR #222 comparte la carpeta académica y Experience en ES/EN/PT, preservando las cinco fichas recientes por idioma, las fechas UKG y el ciclo PMI completado. CI 49691400584: transition y custom-domain success; legacy falla en el contrato de aria-label por representación literal UTF-8 de la vocal acentuada. Se admite tanto la entidad HTML como su equivalente Unicode, sin cambiar el nombre accesible ni reducir el contrato. Producción del PR #220 confirmada en b936b193a38bcce222b1aab00390a3704150aa1e mediante run 49782632236. Pendiente nuevo CI de #222.

Reconciliación con main b936b19: se conservan los cambios del PR #220, incluyendo sus pruebas y registro histórico; únicamente se superponen los archivos de Formación y su contrato de accesibilidad.

### Diciembre de 2026 · regresión Landing

CI 49791191254 detectó presupuesto CSS, ruta antigua y dos contratos de posición inferior. Se localiza el estilo de la indicación en Hero, se compacta la regla móvil del selector, se conserva el límite de 110 KiB, se actualiza la ruta exacta y se mantienen los controles de visibilidad, tamaño y no superposición en Chromium/WebKit. Se reconcilia con main 45fbf11 (Formación publicada). Pendiente medición CI y producción.

### Diciembre de 2026 · selector compartido y presupuesto CSS

En #240 se elimina el posicionamiento flotante del selector de Formación y Cómo trabajo, asignándole espacio en el flujo antes del encabezado. Se simplifica el CSS compartido de 1728 a 1415 caracteres fuente (no equivale a tamaño compilado) y se usa alcance global para evitar expansión de selectores scoped. Se añade diagnóstico de bytes por bundle en la prueba existente, manteniendo 112640 bytes como límite. Regresión ES/EN/PT a 320/390/1280 px. CI 49830453580: transition y custom-domain verdes; legacy falla por CSS. Pendiente nueva medición compilada y producción.

### Diciembre de 2026 · verificación de presupuesto y disposición del selector

CI 49858480094: CSS compilado 111983/112640 bytes (657 bytes de margen); 13 bundles medidos. Los contratos de compilación pasan. Las tres variantes fallan únicamente en AUDIT-UI-001 por herencia de flex-direction:column de la navegación móvil. Se restaura explícitamente la fila horizontal y alineación del selector compartido, conservando las pruebas, targets táctiles y espacio propio de páginas internas. Pendiente nueva medición y CI antes de merge.

### 16 de diciembre de 2026 · cierre técnico y visual PR #240

Cierre técnico y visual PR #240 (16/12/2026). Main af5d636f768579a4c52f6403aa1e87bda16ffa86; CI PR https://github.com/romicaubarrere/personal/actions/runs/49861125397 verde. Despliegue https://github.com/romicaubarrere/personal/actions/runs/49864969291: seis jobs success, Verify production job 153664435979 confirmó SHA exacto en https://rominacaubarrere.com/ a las 18:01:08 UTC. Legacy 181/181 Node, 291 E2E aprobadas y 12 omitidas; CSS 112048/112640 bytes (592 de margen, 13 bundles; LanguageSwitcher 1453 bytes). AUDIT-UI-001 y regresiones ES/EN/PT de espacio propio aprobadas.

Artefactos descargados y SHA256 cotejado: producción https://github.com/romicaubarrere/personal/actions/runs/49864969291/artifacts/17031162424 (30c912e9d38015d31f9682abe1b3501bd3d17b8e44fce28693ddf786fc8e0393), cuatro imágenes hero y artículos desktop/móvil; custom-domain https://github.com/romicaubarrere/personal/actions/runs/49864969291/artifacts/17030902139 (81f6bac9898dd8282eb853193c25c8797f88f1767291c112dafca4d9cdbfe2e9), inspeccionados 12 checkpoints de Cómo trabajo y Formación ES/EN/PT (desktop/móvil, build del mismo SHA). En producción: nombre Romi Caubarrere, retrato con fondo cálido sin halo azul evidente, selector móvil superior separado del retrato y menú, indicación inferior en crema separada de la nota; grilla artículos 3 columnas/1 móvil. En páginas internas, selector horizontal en fila propia sin superponer encabezado; diseño y contenido localizado conservados. También abiertas e inspeccionadas directamente https://rominacaubarrere.com/como-trabajo.html y https://rominacaubarrere.com/formacion.html en escritorio. Los checkpoints internos móviles son del build, no capturas HTTP de producción. Artefactos expiran 23/12/2026.

Trello: [paridad Cómo trabajo](https://trello.com/c/A7lhmHU3) y [paridad Formación](https://trello.com/c/88FhKisO) en Done; [Landing y tablón](https://trello.com/c/xRqx6zaU) conserva pendiente independiente de aprobación/verificación de carátulas. [Registro final en PR #240](https://github.com/romicaubarrere/personal/pull/240#issuecomment-7783522642). Sin nuevos tickets ni cambios de presupuesto.
