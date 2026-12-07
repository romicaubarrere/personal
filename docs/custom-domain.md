# WEB-072 · rominacaubarrere.com

Migración única en PR #227. El dominio se compró en Porkbun y su configuración
está autorizada. No se agrega hosting ni otro servicio pago.

## Estado comprobado el 7 de diciembre de 2026

- Producción vigente: `https://romicaubarrere.github.io/personal/`, HTTP 200,
  SHA `164a8a6ea68fe52332caa216c60826f2e1a7af61`.
- El apex y `www` todavía llevan a `https://rominacaubarrere-com.l.ink/`.
- El navegador está sin sesión en Porkbun y GitHub. La verificación de propiedad,
  DNS, dominio de Pages, certificado y HTTPS esperan autenticación.
- La configuración predeterminada conserva Project Pages. No se anuncian como
  migrados los perfiles sociales mientras el dominio nuevo no sirva el sitio.

## Código y validación

`src/utils/urls.ts` deriva las rutas y las URLs absolutas de `BASE_URL` y `SITE`.
Incluye canonical, hreflang, JSON-LD, Open Graph, RSS, robots, navegación, privacidad,
CV, imágenes, logo y catálogo de videos de Ahora me dio por.

`PORTFOLIO_CUSTOM_DOMAIN=1` activa el origen `https://rominacaubarrere.com` y base `/`.
La ausencia del flag mantiene el origen anterior y `/personal`.

El valor `transition` conserva el build anterior y duplica sus rutas y recursos
en `/personal/`, para servir el mismo contenido tanto desde Project Pages como
desde el apex durante el cambio de infraestructura.

CI construye las tres variantes. La variante anterior ejecuta los contratos Node
existentes. Las tres ejecutan la auditoría de las 26 páginas y sus referencias
internas, además de los 5 proyectos Playwright (Chromium escritorio y móvil,
Firefox, WebKit escritorio y móvil). Solo se sube a Pages el artefacto probado
elegido por la variable **del repositorio** `PORTFOLIO_CUSTOM_DOMAIN`.

La salida raíz incluye 26 documentos de compatibilidad en `/personal/`, fuera
del sitemap, con `noindex`, canonical al destino actual y navegación que conserva
query string y fragmento. Son redirecciones del navegador; las redirecciones HTTP
de `github.io`, HTTP a HTTPS y `www` corresponden a GitHub Pages.

```sh
npm test
node scripts/check-build.mjs
npm run test:e2e
PORTFOLIO_CUSTOM_DOMAIN=transition npm run build
PORTFOLIO_CUSTOM_DOMAIN=transition node scripts/check-build.mjs
PORTFOLIO_CUSTOM_DOMAIN=transition npm run test:e2e
PORTFOLIO_CUSTOM_DOMAIN=1 npm run build
PORTFOLIO_CUSTOM_DOMAIN=1 node scripts/check-build.mjs
PORTFOLIO_CUSTOM_DOMAIN=1 npm run test:e2e
```

## Activación coordinada

1. Iniciar sesión en GitHub y Porkbun. En la configuración de Pages de la cuenta,
   agregar `rominacaubarrere.com` como dominio verificado. Copiar el nombre TXT y
   valor exactos generados por GitHub, agregarlos en Porkbun y verificar. No
   inventar el token ni quitar ese TXT después de la verificación.
2. Integrar #227 solo con las tres validaciones verdes. Antes de cambiar Pages,
   conservar el artefacto de producción y confirmar las mismas 26 rutas en las tres
   variantes. Publicar primero la variante `transition` (variable de repositorio
   `PORTFOLIO_CUSTOM_DOMAIN=transition`) y verificar que el sitio anterior sigue
   funcionando. Este artefacto contiene rutas y recursos en ambas ubicaciones;
   evita que el cambio de dominio deje sin imágenes, videos o navegación al sitio.
3. En Pages del repositorio, guardar `rominacaubarrere.com` como dominio propio.
   El sitio publica mediante Actions: GitHub no utiliza `public/CNAME` en este modo.
4. En Porkbun, reemplazar exclusivamente los registros de estacionamiento o
   redirección que ocupen apex y `www`. Mantener registros ajenos a esta migración,
   incluidos MX, SPF y TXT de verificación.

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | romicaubarrere.github.io |

5. Establecer la variable del repositorio `PORTFOLIO_CUSTOM_DOMAIN=1` y ejecutar
   el workflow de publicación sobre `main`. Mantener el artefacto de
   transición hasta que el dominio y DNS estén configurados. Luego reemplazarlo
   por la variante raíz, con sus canonical definitivos.
6. Esperar el DNS check y el certificado de GitHub. Activar **Enforce HTTPS**
   cuando esté disponible. Comprobar A/AAAA, CNAME, TXT, HTTPS, `www`, HTTP y
   enlaces anteriores. No dar por completo el cambio mientras haya una advertencia
   del certificado o una página aparcada.
7. Ejecutar `scripts/verify-production.mjs` con `PAGE_URL=https://rominacaubarrere.com/`
   y `EXPECTED_SHA` del despliegue. Recorre sitemap, canonical, idioma y SHA de
   todas las páginas, recursos estáticos, RSS, robots, 404, video y redirecciones.
8. Después de comprobar producción, cambiar los enlaces del proyecto
   `@ahoramediopor` a `https://rominacaubarrere.com/ahora-me-dio-por.html` donde
   cada plataforma permita un enlace web: Instagram, YouTube, TikTok, Facebook,
   Pinterest y Threads. Verificar la cuenta del proyecto antes de editar. Registrar
   plataformas sin campo habilitado y mantener las cuentas personales fuera del cambio.

## Recuperación

Durante la preparación basta con mantener la variable ausente o en `0`.
La variante `transition` permite detener el cambio de infraestructura conservando
las rutas físicas de ambas ubicaciones.
Después del cambio, volver a desplegar un commit que incluya esta migración y
conservar el flag `1` mantiene las rutas correctas del dominio nuevo. No desplegar
un commit anterior a #227 con el dominio propio activo: ese código fija `/personal`.
El rollback rechaza un artefacto raíz sin la auditoría de dominio.

Si fuera necesario volver al host anterior, coordinar la desactivación de la
variable con la eliminación del dominio de Pages y la restauración del DNS
registrado antes de la migración. No retirar la verificación TXT ni dejar DNS
apuntando a Pages sin un dominio asociado.

Fuente operativa: [configuración de dominios en GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
