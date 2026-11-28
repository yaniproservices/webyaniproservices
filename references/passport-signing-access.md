# Acceso privado para firma de documentos

Fuente original: https://manus.im/share/file/9984bcae-5573-413b-b613-4fd147de659e

## Requisitos funcionales

La sección de Pasaporte cubano debe mostrar un botón público **Firmar documentos** que apunte únicamente a `/firma`. Cada trámite debe generar un token largo, aleatorio y no secuencial, además de un código privado propio. La página `/firma` valida el código y dirige a `/firma/[token]`; allí se muestra una advertencia clara antes de abrir el portal externo en una pestaña nueva.

El panel `/admin/firmas` debe permitir crear accesos, copiar el mensaje para el cliente, reemplazar el destino sin cambiar el enlace recibido, ajustar el vencimiento, revocar accesos y ver los estados activo, vencido o revocado. Puede registrar la primera apertura, pero nunca afirmar que el documento fue firmado sin confirmación oficial del proveedor.

## Seguridad y privacidad

El destino se resuelve únicamente en el servidor y no se incluye como parámetro visible. Solo se permiten enlaces HTTPS del dominio autorizado `tramites.opapeleo.com`. Los tokens y códigos se almacenan mediante huellas seguras y copias cifradas. Las páginas privadas usan `noindex`, `nofollow`, `no-store` y no se incluyen en el sitemap. No se guardan pasaportes, firmas, identificaciones ni otros documentos personales.

La solución no usa iframes, proxies, capas visuales ni copias de la página del proveedor. Antes de salir de Yani Pro Services se informa al cliente que el portal externo mostrará su propia identidad, contenido y condiciones.

## Pruebas requeridas

Se deben comprobar accesos válidos, incorrectos, vencidos y revocados; aislamiento entre dos pares diferentes de token/código; bloqueo de dominios no autorizados; apertura en pestaña independiente; funcionamiento responsive; y permanencia de la página original para ayuda y seguimiento.
