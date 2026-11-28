# Monitoreo automático del sitio

## Alcance

El monitoreo será determinista y no utilizará modelos de IA. Revisará el dominio público de Yani Pro Services, las páginas esenciales, el sitemap y los metadatos SEO principales.

| Control | Regla |
|---|---|
| Disponibilidad | `/`, `/servicios`, `/contacto`, `/consulta-pagada`, `/blog`, `/sitemap.xml` y `/robots.txt` deben responder con HTTP 2xx/3xx |
| Contenido mínimo | La página principal debe contener el nombre de la marca y contenido HTML suficiente |
| Título SEO | Entre 30 y 60 caracteres |
| Meta description | Entre 50 y 160 caracteres |
| Meta keywords | Entre 3 y 8 términos |
| Canonical | Debe existir y apuntar a `yaniproservices.com` |
| Open Graph | Deben existir `og:title`, `og:description` y `og:image` |
| Sitemap | Debe ser XML válido y contener las rutas esenciales |
| Robots | Debe permitir rastreo y declarar la URL del sitemap |
| Rendimiento sintético | Se registra el tiempo de respuesta de cada URL y se advierte si supera 3 segundos |

## Frecuencia y reportes

El chequeo de salud se ejecutará cada seis horas y enviará un email únicamente cuando aparezca un fallo crítico nuevo o cuando el sitio se recupere. El reporte SEO se enviará cada lunes a `office@yaniproservices.com` con el puntaje, resultados y acciones recomendadas.

| Trabajo activo | Identificador | Programación UTC | Próxima ejecución verificada |
|---|---|---|---|
| Salud del sitio | `8Q8Y4hjpsEnbTnNRNniRh3` | `0 15 */6 * * *` | Cada 6 horas, al minuto 15 |
| Reporte SEO semanal | `jSGYjtYndpfDU5jFVBv4XF` | `0 0 15 * * 1` | Cada lunes a las 15:00 UTC |

La ejecución real del 13 de septiembre de 2026 devolvió estado `healthy`, puntaje `100/100`, siete rutas HTTP 200 y metadatos SEO dentro de los límites. El resultado se guardó en `site_monitor_status`.

El dominio `yaniproservices.com` todavía no está verificado en Resend. Mientras esa verificación permanezca pendiente, el reporte se entrega como notificación interna al propietario para no perder información. Cuando Resend valide el dominio, el mismo trabajo enviará automáticamente a `office@yaniproservices.com` sin cambios adicionales de código.

## Prevención de duplicados

La base de datos conservará el último estado y la huella de los problemas. Si el mismo fallo continúa, no se repetirá la alerta. Se enviará otra alerta solamente cuando cambie el conjunto de problemas críticos o cuando el sitio vuelva a estar saludable.
