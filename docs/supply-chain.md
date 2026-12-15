# Entorno y cadena de suministro

- Ticket: WEB-130
- Estado: vigente

## Entorno reproducible

El proyecto fija Node.js `22.24.0` y npm `11.9.0` en `package.json`, `.nvmrc` y
los workflows de entrega. CI activa explícitamente esa versión de npm antes de
instalar dependencias.

Para reproducir el entorno local:

```bash
nvm use
npm install --global --ignore-scripts npm@11.9.0
npm ci --ignore-scripts
npm test
```

CI comprueba explícitamente las versiones raíz. `engine-strict` queda
desactivado porque dos dependencias transitivas publican rangos de Node
incompatibles entre sí, aunque funcionan sobre el runtime fijado. El lockfile
v3 es obligatorio y `npm ci` falla si `package.json` y `package-lock.json` no
coinciden.

## Controles de suministro

- Las dependencias se instalan desde el lockfile y conservan sus hashes de integridad.
- Los scripts de instalación de terceros quedan deshabilitados durante CI.
- Las GitHub Actions se referencian por SHA completo; el comentario de versión mantiene legible el origen de cada pin.
- Los permisos del workflow permanecen vacíos por defecto y se habilitan por job solamente cuando son necesarios.
- Los cambios de versiones pasan por pull request, build, suite Node y E2E.

## Actualización

No se cambia un SHA o una versión solamente porque exista una release nueva.
Primero se revisa la fuente oficial, se actualiza el pin y se deja que el
pipeline completo valide el cambio. WEB-131 automatiza la propuesta de esas
actualizaciones; no automatiza su integración. La frecuencia, agrupación y
política de revisión están en
[`dependency-updates.md`](dependency-updates.md).

## Remediación de seguridad

Node 22.24.0 LTS se fija en la rama de revisión. Los candidatos de actualización deben superar `npm ci --ignore-scripts --engine-strict` y auditorías antes y después; no se utiliza `--force`. La compatibilidad del árbol existente se mantiene separada hasta aceptar el nuevo lockfile.
