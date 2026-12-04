# WEB-083 · Buzón de sugerencias

Estado: integración preparada; falta configurar un endpoint real y validar un envío.

El formulario se habilita únicamente al definir `PUBLIC_FEEDBACK_FORM_ENDPOINT` con un endpoint HTTPS de Formspree. Sin configuración válida, no se renderiza el formulario ni se ejecuta su script; Email, LinkedIn y CV siguen disponibles. La política de privacidad incorpora una sección específica solo cuando se habilita.

## Activación

1. Crear un formulario en https://formspree.io/ con el plan gratuito y verificar el correo receptor.
2. Copiar el endpoint de la forma `https://formspree.io/f/ID`. No compartir contraseñas, tokens ni claves privadas.
3. Limitar el dominio autorizado a `romicaubarrere.github.io`, revisar protección básica de spam y notificaciones. El plan gratuito indica 50 envíos mensuales y archivo de 30 días: https://formspree.io/plans.
4. Definir la variable de Actions `PUBLIC_FEEDBACK_FORM_ENDPOINT` en Settings > Secrets and variables > Actions > Variables. Es un identificador público, no una credencial.
5. Ejecutar el workflow y validar el formulario en las tres portadas. Enviar un único mensaje de prueba autorizado, verificar recepción, estado de éxito, error y bloqueo durante envío. Revisar la política de privacidad y registrar la evidencia antes de cerrar WEB-083.

## Diseño y datos

Sin dependencias nuevas. Campo de mensaje obligatorio de 5–2000 caracteres y un idioma de contexto; no se solicita nombre ni email. Se conserva el envío HTML como alternativa sin JavaScript, se usa AJAX con Accept application/json para estados en línea y se incluye el honeypot estándar _gotcha. No se añaden eventos con contenido del formulario, ni archivos adjuntos, ni almacenamiento local. La protección real y el límite mensual dependen de la configuración del proveedor.

Referencias: https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax y https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering.

No se ha creado cuenta, conectado correo, hecho un envío real ni comprado un plan. No cerrar el ticket solo por tener el código preparado.
