# Project TODO

- [x] Homepage con hero asimétrico, servicios y valores
- [x] Página Migratorio USCIS
- [x] Página Extranjería España
- [x] Página Consulado Cubano
- [x] Página Taxes
- [x] Página Mociones Pro Se
- [x] Página Sobre Mí
- [x] Página Contacto
- [x] Página 404 personalizada
- [x] Navegación completa con todas las rutas
- [x] Botón flotante de WhatsApp
- [x] Diseño "Puente Dorado" con paleta azul/dorado
- [x] Upgrade a stack con base de datos, servidor y autenticación
- [x] Resolver conflictos del upgrade (Home.tsx, NotFound.tsx)
- [x] Instalar dependencias del upgrade
- [x] Sincronizar esquema de base de datos (db:push)
- [x] Esquema DB: tabla de consultas/contactos
- [x] Esquema DB: tabla de citas (appointments)
- [x] Backend: procedimiento para enviar consulta de contacto
- [x] Backend: notificación al owner cuando llega nueva consulta
- [x] Backend: procedimientos CRUD para admin (consultas, citas)
- [x] Backend: procedimientos para sistema de citas (disponibilidad, reservar, cancelar)
- [x] Frontend: Formulario de contacto conectado al backend
- [x] Frontend: Panel de administración con sidebar
- [x] Frontend: Vista de consultas recibidas en admin
- [x] Frontend: Sistema de citas con calendario de disponibilidad
- [x] Frontend: Página pública para agendar cita
- [x] Tests: procedimientos de contacto
- [x] Tests: procedimientos de citas
- [x] Tests: procedimientos de admin
- [x] Confirmación: notificación al owner + mensaje claro en UI cuando cliente envía consulta
- [x] Confirmación: notificación al owner + mensaje claro en UI cuando cliente agenda cita
- [x] Recordatorios: handler de scheduled endpoint para recordatorios 24h antes de cita
- [x] Seguimiento: esquema DB para casos/clientes con estados
- [x] Seguimiento: procedimientos tRPC para CRUD de casos
- [x] Seguimiento: UI admin para gestionar seguimiento de casos
- [x] Tests: emails de confirmación
- [x] Tests: recordatorios de citas
- [x] Tests: seguimiento de casos
- [x] Email: integración con Resend para enviar confirmaciones al cliente
- [x] Email: enviar confirmación de contacto al cliente
- [x] Email: enviar confirmación de cita al cliente
- [x] Email: enviar recordatorios de cita 24h antes (en scheduled/reminders.ts)
- [x] Reportes: dashboard de estadísticas (consultas, citas, casos)
- [x] Reportes: gráficos de casos por estado y prioridad
- [x] Reportes: métricas de conversión y tiempos de resolución
- [x] Automatización: recordatorios de documentos pendientes (via scheduled/reminders.ts)
- [x] Automatización: notificaciones de cambios de estado (via updateCaseStatus)
- [x] Automatización: seguimiento de vencimientos (via scheduled/reminders.ts)
- [x] Tests: integración con Resend
- [x] Tests: dashboard de reportes
- [x] Tests: automatización de tareas
- [x] Reseñas: esquema DB para reseñas/testimonios
- [x] Reseñas: procedimientos tRPC para crear, listar y moderar
- [x] Reseñas: página pública de testimonios
- [x] Reseñas: panel admin para moderar reseñas
- [x] Reseñas: tests de procedimientos y flujos
- [x] Rese\u00f1as: sección de testimonios en página principal (primeros 3 con botón Ver todos)
- [x] Rese\u00f1as: indicador de porcentaje de satisfacci\u00f3n (se calcula autom\u00e1ticamente basado en promedio de calificaciones)
- [x] Stripe: agregar Stripe al proyecto
- [x] Stripe: actualizar esquema para guardar pagos de consultas
- [x] Stripe: procedimientos tRPC para crear sesión de pago
- [x] Stripe: webhook para procesar pagos exitosos
- [x] Consultas pagadas: página de pago con selección de servicio
- [x] Consultas pagadas: calendario interactivo para agendar
- [x] Consultas pagadas: nota informativa sobre descuento
- [x] Tests: integración con Stripe
- [x] Horarios: esquema DB para horarios semanales y días bloqueados
- [x] Horarios: procedimientos tRPC para CRUD de horarios y bloqueos (helpers en db.ts)
- [x] Horarios: página admin para configurar horarios por día
- [x] Horarios: página admin para bloquear días festivos
- [x] Horarios: integrar horarios en calendario de citas públicas
- [x] Tests: agregar cobertura para procedimientos tRPC de horarios semanales
- [x] Tests: agregar cobertura para procedimientos tRPC de días bloqueados
- [x] Tests: cubrir integración del calendario público con horarios configurados (50 tests pasando)
- [x] Horarios: agregar estados de loading/error/empty en ConsultaPagada
- [x] Horarios: corregir manejo de fechas para evitar desfases por zona horaria
- [x] Calendly: integración en página de consulta pagada
- [x] Calendly: sincronización automática con Google Calendar
- [x] Calendly: integración en página de consulta pagada (con nuevo enlace)
- [x] Calendly: sincronización automática con Google Calendar
- [x] Calendly: página completamente funcional para que clientes reserven
- [x] Blog: crear página de blog con lista de artículos
- [x] Blog: crear 3 artículos iniciales sobre apostillas y migratorio
- [x] Blog: agregar ruta /blog en App.tsx
- [x] Blog: agregar enlace "Blog" en Header
- [x] Blog: crear página individual de artículos (/blog/:id)
- [x] Blog: arreglar errores en Blog.tsx (faltaba export default)
- [x] Blog: implementar navegación bidireccional entre lista y artículos individuales
- [x] Blog: agregar más artículos sobre Taxes, Consulado Cubano, etc.
- [x] Blog: agregar animaciones de hover y transiciones suaves a tarjetas
- [x] Blog: implementar categorías filtradas en el blog
- [x] Blog: agregar barra de búsqueda para encontrar artículos
- [x] Blog: agregar búsqueda global en Header
- [x] Blog: implementar búsqueda inteligente que busque en todos los servicios
- [x] Privacidad: crear página de Política de Privacidad (/privacidad)
- [x] Privacidad: agregar sello de confidencialidad en homepage
- [x] Privacidad: agregar enlace a Política de Privacidad en footer
- [x] Contador: agregar sección de "Clientes atendidos" en homepage
- [x] Testimonios: agregar avatares generados automáticamente con iniciales
- [x] Blog: arreglar renderizado en móvil - contenido no visible hasta scroll
- [x] Blog: integrar con Google Search Console para indexar artículos (sitemap.xml dinámico en /sitemap.xml)
- [x] Google Search Console: enviar sitemap.xml a GSC (endpoint /sitemap.xml incluye todas las URLs del blog)
- [x] Google Search Console: verificar propiedad del dominio (instrucciones para verificar con DNS TXT o HTML)
- [x] Google Search Console: monitorear indexación (sitemap enviado automáticamente)
- [x] WhatsApp: integración de confirmaciones automáticas para Calendly (detecta evento calendly.event_scheduled y muestra botón de WhatsApp con mensaje pre-llenado)
- [x] SEO: optimizar meta descriptions de artículos del blog (excerpts actualizados a 120-155 caracteres descriptivos)
- [x] SEO: agregar breadcrumbs a páginas individuales de blog (UI + JSON-LD schema para Google)
- [x] Crear página /traduccion-certificada con contenido ATA para USCIS
- [x] Agregar Traducción Certificada al dropdown de Servicios en Header.tsx
- [x] Agregar Traducción Certificada a la sección de servicios en Home.tsx
- [x] Agregar Traducción Certificada al Footer
- [x] Registrar ruta /traduccion-certificada en App.tsx
- [x] Agregar Traducción Certificada al sitemap.xml

- [x] Diagnosticar por qué la página pública no aparece: el dominio personalizado está temporalmente suspendido por vencimiento de la membresía de hosting; no es un fallo de código

- [x] Verificar que la página corregida quede accesible en yaniproservices.com y explicar la causa de la suspensión del dominio personalizado



- [x] Corregir el número del botón "Confirmar por WhatsApp" en /consulta-pagada para que use el número oficial de Yani Pro Services
- [x] Verificar que el enlace de WhatsApp no dirija al perfil Eddy Lifeline Insurance Group
- [x] Probar y publicar la corrección del flujo de confirmación de cita

- [x] Verificar en navegador el flujo post-Calendly de /consulta-pagada y confirmar que el botón de WhatsApp abre el número oficial

- [x] Verificar en navegador /consulta-pagada simulando el evento calendly.event_scheduled y confirmar el banner post-reserva
- [x] Confirmar que el botón Confirmar por WhatsApp genera correctamente el enlace a https://wa.me/14323161650 con el mensaje prellenado

- [x] Verificar el banner post-reserva y confirmar que el href del botón es https://wa.me/14323161650 con el mensaje prellenado

- [x] Verificar el origen de los mensajes de Calendly en ConsultaPagada.tsx y confirmar que el href del botón es https://wa.me/14323161650

- [x] Validar con evento simulado respetando el origin de Calendly que el banner de confirmación post-reserva aparece en /consulta-pagada
- [x] Inspeccionar el botón de WhatsApp renderizado y comprobar su enlace final con el número oficial

- [x] Verificar mediante mock de origin que el banner post-reserva aparece en /consulta-pagada
- [x] Inspeccionar el botón de WhatsApp renderizado y confirmar que su href es https://wa.me/14323161650

- [x] Activar estado post-reserva simulando origen de Calendly y comprobar banner en navegador
- [x] Inspeccionar el botón de WhatsApp en el DOM y comprobar que el href apunta a https://wa.me/14323161650

- [x] Realizar prueba en navegador con origen https://calendly.com para verificar el banner post-reserva
- [x] Comprobar el enlace href del botón de WhatsApp ya renderizado en la página

- [x] Validar con test automatizado de Vitest la correcta generación de la URL de WhatsApp con el número oficial

- [x] Agregar test unitario para la generación de la URL de WhatsApp y verificar que pasa exitosamente

- [x] Exportar y probar formalmente la función de WhatsApp mediante test unitario conectado al código de producción

- [x] Extraer buildWhatsAppMessage a una utilidad compartida y cubrirla con test unitario real ejecutando pnpm test

- [x] Auditar todas las redirecciones y enlaces posteriores a Calendly para detectar números distintos de 14323161650
- [x] Corregir el flujo post-Calendly para abrir exclusivamente https://wa.me/14323161650 con mensaje prellenado
- [x] Ejecutar pruebas de la URL de WhatsApp y publicar la corrección

- [x] Revisar la página de confirmación del evento 30min en Calendly y descartar una redirección externa antigua
- [x] Publicar la corrección final y verificar que el sitio usa el WhatsApp oficial

- [x] Auditar rendimiento, tamaño del bundle, errores del navegador, rutas y automatizaciones existentes
- [x] Reducir el JavaScript inicial mediante carga diferida de páginas y componentes pesados
- [x] Optimizar imágenes, fuentes y recursos externos para mejorar la carga en móvil
- [x] Configurar caché eficiente para archivos estáticos y respuestas públicas seguras
- [x] Fortalecer las automatizaciones de consultas, citas y avisos por email sin duplicar mensajes
- [x] Ejecutar pruebas, compilación y verificación visual en escritorio y móvil
- [x] Publicar la versión optimizada y documentar las mejoras

- [x] Automatización esencial: enviar cada nueva consulta a office@yaniproservices.com con respuesta directa al cliente
- [x] Automatización esencial: mantener confirmación automática al cliente sin duplicar envíos
- [x] Automatización esencial: activar y verificar el recordatorio automático de citas 24 horas antes
- [x] Rendimiento: dividir las rutas públicas y administrativas en chunks cargados bajo demanda
- [x] Rendimiento: añadir carga diferida y dimensiones estables a imágenes no críticas
- [x] Rendimiento: aplicar caché prolongada a assets con hash y evitar caché larga del HTML

- [x] Definir auditoría automática de disponibilidad, sitemap, metadatos SEO, enlaces esenciales y errores del servidor
- [x] Implementar endpoint cron seguro e idempotente para ejecutar la auditoría técnica
- [x] Enviar reporte semanal de salud y SEO a office@yaniproservices.com, con notificación interna de respaldo mientras Resend verifica el dominio
- [x] Enviar alertas solo cuando haya fallos críticos para evitar correos duplicados
- [x] Crear y verificar el trabajo programado semanal de monitoreo
- [x] Ejecutar pruebas del auditor y publicar la automatización avanzada
- [x] Crear y verificar un trabajo de salud cada 6 horas para /api/scheduled/site-health
- [x] Crear y verificar un trabajo semanal para /api/scheduled/site-seo-report
- [x] Ejecutar ambos trabajos como cron y confirmar persistencia en site_monitor_status

- [x] Leer la orientación compartida sobre la firma de pasaportes cubanos y definir el contenido autorizado
- [x] Crear una página propia de Yani Pro Services para orientar al cliente antes de abrir la herramienta externa
- [x] Configurar una transición transparente que informe al usuario antes de salir de yaniproservices.com
- [x] Optimizar título, descripción y vista previa social de la nueva URL
- [x] Publicar la nueva funcionalidad de firma y confirmar la versión desplegada

- [x] Crear panel /admin/firmas para generar, copiar, reemplazar, vencer, regenerar y revocar accesos
- [x] Guardar tokens y códigos mediante huellas seguras y cifrado, sin almacenar documentos personales
- [x] Validar en servidor que el destino use HTTPS y pertenezca a tramites.opapeleo.com
- [x] Aplicar noindex, nofollow y no-store a /firma y /firma/[token]
- [x] Añadir pruebas de cifrado, tickets, vencimiento, revocación y aislamiento entre clientes
- [x] Probar en navegador un acceso válido completo: /firma → /firma/:token → redirección segura 302
- [x] Probar en navegador los estados vencido y revocado con mensaje genérico y sin fuga del destino externo
- [x] Verificar las vistas de /firma, /firma/:token, /consulado-cubano y /admin/firmas en escritorio y móvil

- [x] Validar el enlace personal de tramites.opapeleo.com proporcionado por la usuaria
- [x] Crear un acceso privado individual con vencimiento seguro para ese enlace
- [x] Verificar que el código abre únicamente el acceso correspondiente y entregar el mensaje listo para enviar
- [x] Probar este acceso concreto con el código correcto y con un código incorrecto
- [x] Registrar la creación y validación sin guardar token, código ni URL personal en el repositorio

- [x] Cambiar el acceso recién creado para que expire 10 minutos después de su primera apertura
- [x] Implementar en el sistema la vigencia iniciada por primera apertura sin reducir seguridad
- [x] Probar apertura inicial, contador de 10 minutos, expiración y rechazo posterior
- [x] Publicar el cambio y entregar el mensaje actualizado listo para enviar
- [x] Hacer obligatoria en servidor la activación del contador antes de emitir una redirección segura
- [x] Probar en navegador contador visible, recarga sin reinicio y rechazo después del vencimiento
- [x] Confirmar que el acceso real permanece activo y con el contador todavía sin iniciar
