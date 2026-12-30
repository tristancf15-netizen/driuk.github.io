# MICRO PATCH REPORT — DRIUK GAMING HUB 12.2.0

## Alcance

Actualización incremental sobre 12.1.7. Se conserva la aplicación de página única y se añaden los módulos CS2 INTEL HUB sin reemplazar los juegos, herramientas, módulos Infinity ni la integración existente.

## Cambios

- Añadidos accesos `CS2 Noticias` y `CS2 Guías` a la navegación principal.
- Nuevo apartado de noticias CS2 con estética negra/naranja, tarjetas en una columna, miniatura cuadrada a la izquierda, fecha exacta, titular en mayúsculas, tres etiquetas y botón `Leer más` con enlace a la fuente editorial u oficial.
- Filtros funcionales: todas, competitivo, parches y Valve, archivos.
- Contenido editorial fechado hasta el 30/12/2026: actualización oficial del 16/12, final del PGL Major Singapore, movimientos de Spirit, Legacy y Astralis, declaración pública de Valve sobre 2027, scripting de mapas y registro técnico de SteamDB.
- Se diferencia explícitamente un registro técnico de una nota oficial y se marcan como no confirmadas las interpretaciones que no tienen explicación pública.
- Nuevo apartado visual de guías CS2 con ocho tarjetas ilustradas, rótulo `GUÍAS CS2` y título blanco en mayúsculas. Cada tarjeta abre una lectura ampliada accesible dentro de la misma página.
- Guías sobre notas de parche, cambios de mapas, resultados competitivos, fichajes y rumores, análisis de demos, estabilidad gráfica, archivos y seguridad digital.
- Miniaturas locales WebP/SVG; no requieren servicios de imágenes externos.
- PWA/Service Worker versionados a `v1220`; recursos locales y documentación incluidos en el shell offline.
- Metadatos de página y manifiesto actualizados a 12.2.0.

## Límites deliberados

- El contenido de noticias es una selección editorial estática fechada a 30/12/2026; no se presenta como feed automático ni se actualiza en segundo plano.
- Se omiten instrucciones para acceder, probar u obtener accesorios virtuales de armas, así como recomendaciones de compra de ese tipo de artículos.
- No se añaden datos de transferencias basados únicamente en rumores como si fueran oficiales.
- Los cambios técnicos de SteamDB se describen solo en el alcance que su registro permite confirmar.

## Conservación

No se han modificado los payloads de juegos ni las funciones Firebase, amistades, llamadas, chat, inventario, descargas o herramientas existentes. Driuk Optimizer sigue distribuyéndose por separado.
