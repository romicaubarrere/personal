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

Los seis videos son publicaciones ya verificadas. «Ver acá» abre un diálogo con un reproductor HTML de video y controles nativos, sin autoplay. Los seis MP4 originales de las publicaciones existentes se sirven desde GitHub Pages, bajo la misma URL de la página. Se crea únicamente el reproductor elegido, con preload="none" y playsinline. Al cerrar se pausa, se libera la fuente y se cancela la carga. Fuentes y enlace original en YouTube siguen disponibles. «Abrir video» ofrece acceso directo al MP4, y los errores o demoras de carga muestran un aviso y la opción de reintentar. No se incorporan piezas pendientes de aprobación.

«Para después» guarda únicamente IDs de esos videos en localStorage del navegador y puede vaciarse. No se envían estas selecciones ni los campos interactivos a analítica. Se conserva el tracker agregado existente del portfolio.

## Implementación y verificación

Ruta Astro `/personal/ahora-me-dio-por.html`, BaseLayout compartido, enlace desde portada y footer, sitemap generado desde las páginas. JavaScript del cuaderno compilado solo para esa ruta, sin nueva isla React. Portadas convertidas a WebP de 540 px para reducir transferencia; originales de Drive conservados. Accesibilidad: pestañas con teclado y aria-selected, controles con etiquetas, foco visible, diálogo nativo, cierre por Escape y movimiento reducido.

El presupuesto global de CSS pasa de 85 a 110 KiB por la nueva página independiente y la invitación de portada. Se conserva el límite global de JavaScript de 220 KiB y de recursos de 500 KiB. Pruebas de la nueva ruta acotan sus propios recursos a 20 KiB de JavaScript y 30 KiB de CSS para evitar cargar el motor React de la portada.

Pruebas manuales en navegador: reloj, cambio de páginas, ejemplo 8/15 y 8/12, reproductor N5 cargado y reproducido, guardar/quitar, filtro vacío y ancho móvil de 390 px sin desbordamiento. Estas comprobaciones no garantizan compatibilidad con todos los proveedores de video ni sustituyen el CI del portfolio.

## Corrección de reproducción, 5 de diciembre de 2026

La página pública abre; las pruebas del reproductor anterior reprodujeron una espera indefinida con pantalla negra, tanto incrustado como en YouTube. Esto no demuestra una causa única en todos los dispositivos. Se elimina esa dependencia para los seis videos existentes: N5 v1, N4 v1, N3 v2, N2 v1, N1 v2 y R1 v4, copiados del Drive de producción sin reeditar el contenido. Los MP4 suman menos de 20 MiB; ese presupuesto es independiente del límite de 500 KiB para los recursos de la página, ya que no se solicitan al entrar.

Ruta pública vigente: https://romicaubarrere.github.io/personal/ahora-me-dio-por.html. El antiguo enlace de ChatGPT Sites requiere la cuenta propietaria y no es la ruta de este cuaderno.

Procedencia de los MP4:
- `n5-pedido-de-pausa-v1.mp4`: https://drive.google.com/file/d/1YPB3bfX5rnUzBWbb922uOwUBhc4g-g4u/view
- `n4-chrome-certificados-v1.mp4`: https://drive.google.com/file/d/1yiiE58pviQpsVEcm6wG4YUrORY4INrEX/view
- `n3-candados-v2.mp4`: https://drive.google.com/file/d/1FGmb9kVyvLhAdTIIwONhCh_hP7lnSXpQ/view
- `n2-whatsapp-v1.mp4`: https://drive.google.com/file/d/1YKZNWAgJzXSQephiI0nL6cN_8JdK4Mrb/view
- `n1-nist-candados-v2.mp4`: https://drive.google.com/file/d/1NaJMFghD63_NAS4oXKuc9-0zih-ja_Zl/view
- `r1-ocho-empresas-v4.mp4`: https://drive.google.com/file/d/1tnpwYyk17bvhTskS6HMZjKMeTeiRUrKG/view
