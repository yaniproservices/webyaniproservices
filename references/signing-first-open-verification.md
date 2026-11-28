# Verificación del vencimiento desde la primera apertura

La prueba de navegador confirmó que un acceso configurado con una ventana de diez minutos muestra el contador en la página privada inmediatamente después de abrir el enlace. El primer valor observado fue `10:00`; después de recargar la página fue `9:57`, sin modificar la fecha de expiración persistida.

Después de forzar el vencimiento del acceso temporal, la página mostró el mensaje genérico **No pudimos validar este acceso** y deshabilitó la acción de validación. La pantalla vencida no mostró ni filtró el destino externo protegido.

El servidor activa la ventana tanto al abrir la página privada como al solicitar una redirección, por lo que una llamada directa al procedimiento de redirección no puede omitir el inicio del contador. El endpoint de redirección vuelve a comprobar el estado y la expiración antes de emitir el `302` al proveedor autorizado.
