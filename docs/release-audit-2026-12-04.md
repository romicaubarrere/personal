# Auditoría de cierre del portfolio · 4 de diciembre de 2026

## Alcance y evidencia

Revisión de repositorio, Trello, contratos de testing y ejecuciones de GitHub Actions. Línea base integrada en main al corte: `decf4004b94e78501572a49dff00a9ec38b05dcc`. Esta revisión no equivale a una inspección humana en dispositivo físico ni a una certificación WCAG.

| Área | Resultado al corte | Evidencia |
| --- | --- | --- |
| Navegación e idiomas | Selector de Comunidad publicado y verificado | [PR #199](https://github.com/romicaubarrere/personal/pull/199), [run 47442212558](https://github.com/romicaubarrere/personal/actions/runs/47442212558) |
| Diseño de Comunidad | Plantilla compartida ES/EN/PT, título y cifras responsive; publicado | [PR #201](https://github.com/romicaubarrere/personal/pull/201), [run 47443647021](https://github.com/romicaubarrere/personal/actions/runs/47443647021) |
| Lecturas e i18n | PR integrado; despliegue pendiente de confirmación al corte | [PR #200](https://github.com/romicaubarrere/personal/pull/200), [run 47444795114](https://github.com/romicaubarrere/personal/actions/runs/47444795114) |
| Contacto | Componente compartido; CI anterior aprobado, rama actualizada pendiente de revalidar | [PR #202](https://github.com/romicaubarrere/personal/pull/202) |
| Proyectos | Nueve libros y alternativa desplegable; CI detectó exceso del presupuesto CSS de 85 KiB. Se redujeron estilos sin aumentar el límite; nueva validación pendiente | [PR #203](https://github.com/romicaubarrere/personal/pull/203), [run con fallo 47444414062](https://github.com/romicaubarrere/personal/actions/runs/47444414062) |
| Contenido de lecturas | Registro fechado; avance confirmado sin inventar fecha de finalización, valoración o totales | [reading-now.md](./reading-now.md) |
| Entrega y QA | GitHub Pages, validación pre-merge, artefacto probado y verificación posterior; estrategia de QA vigente | [qa-strategy.md](./qa-strategy.md) |

Trello al corte: 140 de 148 tickets en Done, cuatro en Doing y cuatro en Backlog. Las cifras corresponden a la consulta del 4 de diciembre; no constituyen porcentaje de calidad ni garantizan ausencia de defectos.

## Riesgos y cierre

- Performance: mantener límites de transferencia existentes (CSS 85 KiB, JavaScript 220 KiB, recursos compartidos 500 KiB). El fallo de #203 demuestra que el margen de CSS requiere vigilancia; no se declara resuelto hasta CI.
- Accesibilidad: tests de teclado, foco, semántica y movimiento reducido aportan evidencia automatizada, no certificación WCAG. Falta lector de pantalla real y revisión humana.
- Compatibilidad: Chromium desktop y móvil, smoke Firefox y WebKit; falta Safari real y hardware físico.
- Contenido: no publicar una lectura actual, fechas exactas o estadísticas nuevas sin confirmación. El export de agosto sigue siendo histórico. No publicar nueva fotografía sin aprobación.
- Contacto: se conserva la decisión previa de ocultar el CTA flotante en portada y Formación; se unifica donde se muestra. No se añaden proveedores ni cuentas.
- Publicación: mantener GitHub Pages gratuito y su URL canónica. WEB-072 depende de WEB-063; no es necesario comprar dominio.
- Buzón: WEB-083 requiere endpoint configurado por la titular, sin credenciales en código ni envío real hasta disponer de ese endpoint.

## Recorrido manual para WEB-063

1. Abrir la portada y las rutas de Comunidad, Cómo trabajo, Formación y Lecturas en Safari real de escritorio y móvil; comprobar tamaños, cortes, superposiciones y navegación ES/EN/PT.
2. Recorrer sin mouse desde el enlace de salto hasta proyectos, índice, diálogo, cierre y contacto; confirmar foco visible y retorno al control original.
3. Usar VoiceOver u otro lector real: títulos, selector, estados de tarjetas, lista alternativa y diálogo, comprobando orden y nombres.
4. Revisar textos, CV, capturas, evidencias de proyectos y enlaces desde el criterio editorial/confidencial de la titular.
5. Confirmar enlaces de contacto y que no haya acciones flotantes que tapen contenido. Registrar dispositivo, navegador, ruta, resultado y capturas si corresponde.
6. Verificar los PR pendientes y el run de producción; recién después cerrar WEB-063 y WEB-072 si la titular confirma los puntos manuales.

No se realizó este recorrido humano durante la presente auditoría. No se simulan resultados.

## Seguimiento de la auditoría

- PR #200, #202, #203, #204 y #205: integrados y con verificación de producción aprobada. La fotografía profesional aprobada se publica en las tres portadas. El registro de lecturas se presenta como histórico hasta recibir datos nuevos.
- PR #206: integrado; CI y despliegue en [run 47448567925](https://github.com/romicaubarrere/personal/actions/runs/47448567925) completados correctamente. El buzón sigue oculto sin un endpoint real.
- Trello: 144/148 tickets cerrados al último corte. Cuatro pendientes: actualización de lecturas, activación del buzón, revisión manual WEB-063 y cierre WEB-072.
- El navegador local del agente rechazó la navegación por política del entorno. Se agrega evidencia visual reproducible desde GitHub Actions (capturas Chromium desktop y móvil emulado de portadas, biblioteca, Comunidad, Cómo trabajo, Formación y Lecturas en ES/EN/PT). Los archivos se guardan como artefacto de CI durante siete días, no se publican en Pages. No se considera sustituto de Safari real, hardware físico, lector de pantalla ni aprobación editorial.

### Revisión visual del artefacto del PR #207

Se inspeccionaron las 42 capturas Chromium desktop/móvil emulado, ES/EN/PT (artefacto 15902555171, run 47449240717). El retrato, las portadas, el índice compacto y las cabeceras de Comunidad y Lecturas conservan el diseño esperado en las vistas revisadas. Se detectó un menú de Formación ES móvil que ocupa parte del contenido, debido a estilos generales de navegación de la portada, y solapamiento selector/volver en Formación y Cómo trabajo EN/PT. Algunas capturas de biblioteca se tomaron durante la animación de entrada del título. Se corrigen estos defectos y se añade regresión; no se declara cerrada la auditoría manual.

### Contacto en pantallas pequeñas

La segunda revisión visual del PR #209 (run 47450999228, artefacto 15902593157) confirma que se corrigieron el menú de Formación, los solapamientos con el selector y el título de biblioteca. Se identificó otra superposición: el contacto fijo cubría parcialmente el botón de capacidades en Cómo trabajo ES móvil. Se conserva la etiqueta flotante en escritorio, pero en móvil pasa al flujo de página después de main, antes del footer, para evitar cubrir controles. Se conserva la misma etiqueta, destino, tamaño táctil y foco. Esta decisión de QA cambia deliberadamente la persistencia móvil, no el acceso a contacto. El PR añade una regresión de interacción real con el botón de capacidades. Pendiente CI y confirmación de producción.
