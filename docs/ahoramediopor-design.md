# Ahora me dio por

Subpágina del portfolio, solicitada por Romi el 4 de diciembre de 2026. Reemplaza la primera propuesta visual genérica por una extensión del estudio personal.

## Dirección visual

La referencia principal es el propio portfolio: verde profundo #22432c, papel #faf3e4, tinta #241f18, corcho #c8a678, madera #5d3b22 y acento ladrillo #8f4230. Se reutilizan Fraunces para los títulos, DM Sans para lectura y Caveat para las anotaciones. El logo de Ahora me dio por se conserva.

La pieza central es un cuaderno abierto. Sus páginas cambian con pestañas y botones; el reloj modular y los divisores reaccionan a los controles del visitante. El catálogo aparece como papeles sobre el tablón de corcho del estudio. No se agregan mascota ni personajes de marca.

La propuesta inicial usaba un titular promocional grande, acento en cursiva, botones redondos y una grilla uniforme. Se reemplazó por objetos y acciones que corresponden a este proyecto: hojear, probar una cuenta, consultar un video y guardarlo para después. El cambio de dirección fue pedido expresamente por Romi.

## Referentes revisados

- [Jackie Zhang](https://jackiezhang.co.za/): composición de collage, materiales de papel e interacciones que responden al visitante. Se tomó como referencia de composición, sin copiar sus imágenes ni código.
- [Marijana Pavlinić](https://marijanapav.com/): archivo personal explorable y pequeñas herramientas de interacción. No se copian sus diseños.
- [Frontend Design de Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md): decisiones específicas al tema y crítica de patrones visuales genéricos.
- [Impeccable de Paul Bakaus](https://github.com/pbakaus/impeccable): vocabulario de revisión visual, accesibilidad e interacción. Se consultó la documentación; no se instaló software ni hooks del repositorio.

Las referencias de portfolios identifican a sus autores. No se afirma que hayan sido realizadas sin herramientas de IA.

## Video y datos locales

Los seis videos son publicaciones ya verificadas. «Ver acá» abre un diálogo con iframe de youtube-nocookie.com, sin autoplay. La carga externa ocurre después de la acción del visitante; al cerrar se retira el iframe para detener audio y reproducción. Fuentes y enlace original siguen disponibles. El alojamiento, restricciones territoriales y disponibilidad del video dependen de YouTube.

«Para después» guarda únicamente IDs de esos videos en localStorage del navegador y puede vaciarse. No se envían estas selecciones ni los campos interactivos a analítica. Se conserva el tracker agregado existente del portfolio.

## Implementación y verificación

Ruta Astro `/personal/ahora-me-dio-por.html`, BaseLayout compartido, enlace desde portada y footer, sitemap generado desde las páginas. JavaScript del cuaderno compilado solo para esa ruta, sin nueva isla React. Portadas convertidas a WebP de 540 px para reducir transferencia; originales de Drive conservados. Accesibilidad: pestañas con teclado y aria-selected, controles con etiquetas, foco visible, diálogo nativo, cierre por Escape y movimiento reducido.

El presupuesto global de CSS pasa de 85 a 110 KiB por la nueva página independiente y la invitación de portada. Se conserva el límite global de JavaScript de 220 KiB y de recursos de 500 KiB. Pruebas de la nueva ruta acotan sus propios recursos a 20 KiB de JavaScript y 30 KiB de CSS para evitar cargar el motor React de la portada.

Pruebas manuales en navegador: reloj, cambio de páginas, ejemplo 8/15 y 8/12, reproductor N5 cargado y reproducido, guardar/quitar, filtro vacío y ancho móvil de 390 px sin desbordamiento. Estas comprobaciones no garantizan compatibilidad con todos los proveedores de video ni sustituyen el CI del portfolio.
