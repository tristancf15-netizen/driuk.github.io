# Microparche Driuk Gaming Hub 12.1.1 — Final Polish

## Alcance
Este microparche aplica únicamente los dos ajustes solicitados tras la auditoría de 12.1. No modifica la arquitectura de Firebase, el sistema de amigos, las llamadas, el inventario, los juegos ni las herramientas.

## Cambios por archivo

### `index.html`
- Añadido `#suggestion-feedback`, junto al formulario de Propuestas, con `role=status`, `aria-live=polite` y estados visuales de información, error y éxito.
- Añadidas `mostrarAvisoPropuesta()` y `limpiarAvisoPropuesta()` para mostrar feedback dentro de la propia sección.
- `enviarPropuesta()` ya no utiliza `alert()` para los casos propios de Propuestas: sesión, cooldown, texto vacío, longitud, envío correcto y errores Firebase. La transacción de +15 puntos sigue dependiendo de `result.committed`.
- La tarjeta del dashboard Driuk Nexus cambia de «Aplicaciones» / «Herramientas disponibles en Driuk OS» a «Módulos registrados», e indica que el total corresponde a registros acumulados del catálogo histórico, no a aplicaciones instaladas ni abiertas.
- Etiqueta de build visible actualizada a 12.1.1.

### `driuk-refactor-12.1.js`
- La guardia anti-spam de Propuestas remite los errores de validación al aviso inline y no al popup nativo. El rate-limit y el bloqueo de doble envío se mantienen.

### `service-worker.js`
- Caché actualizado de `v121-shell` a `v1211-shell`. Se precargan el informe y la checklist de este microparche.

### `manifest.webmanifest`, `CHANGELOG_12.1.txt`
- Metadatos de la PWA y changelog actualizados a 12.1.1.

## Conservación
No se han eliminado juegos, prototipos, módulos, datos, pantallas, endpoints Firebase, llamadas WebRTC, inventario, tienda, historial ni herramientas. No se han modificado los binarios del Driuk Optimizer.

## Verificación
Se comprueban sintaxis JavaScript, validez JSON, presencia de recursos del Service Worker, ausencia de `alert()` en la ruta de envío de Propuestas y correspondencia del texto de la tarjeta Driuk Nexus. Las pruebas reales de Firebase y el despliegue de GitHub Pages requieren ejecutarse en el sitio publicado.
