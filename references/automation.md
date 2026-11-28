# Automatizaciones activas

## Recordatorios de citas

- **Nombre:** `appointment-reminders-hourly`
- **Task UID:** `CE5CgGePhPXizeTD65YoLh`
- **Frecuencia:** cada hora, al minuto 05 (`0 5 * * * *`, UTC)
- **Endpoint:** `POST /api/scheduled/appointment-reminders`
- **Comportamiento:** busca citas confirmadas entre 24 y 26 horas antes de su inicio, envía recordatorio al cliente y aviso al propietario, y marca `reminderSent = true` para evitar duplicados.
- **Estado al activarse:** habilitado.

## Nuevas consultas

Cuando un visitante envía el formulario de contacto, el servidor ejecuta en paralelo:

1. Guarda la consulta en la base de datos.
2. Envía confirmación al cliente.
3. Envía una copia completa a `office@yaniproservices.com`, con el email del cliente como `replyTo`.
4. Envía la notificación interna al propietario.
