# Driuk Gaming Hub 12.1.2 — Microparche de cierre

## Base y criterio

Construido sobre `Driuk_Gaming_Hub_12.1.1_GitHub_Pages.zip`. No se eliminan módulos, juegos, pantallas, servicios Firebase, llamadas WebRTC, inventario ni herramientas. No se reescriben registros remotos.

## Cambios

- `index.html`: actualiza la identidad visible a 12.1.2; muestra «Sin apodo» cuando un contacto carece de `displayName` y deja el identificador de respaldo en el subtexto; el título de llamada usa el mismo fallback.
- `index.html`: normaliza visualmente el autor de mensajes privados históricos mediante `canonicalName`, sin cambiar los datos almacenados en Firebase.
- `index.html`: etiqueta `VXE Dragonfly R1 Pro` como ratón principal actual y `Logitech G502 HERO` como respaldo/registro anterior.
- `driuk-refactor-12.1.js`: BUILD 12.1.2 y CSS táctil con separación visible (`gap`), botones de al menos 40 px en móvil/tablet y distribución vertical de acciones de instancia para reducir toques accidentales.
- `manifest.webmanifest`, `DOWNLOAD_MANIFEST.json`, `README_GITHUB_PAGES.txt`: metadatos de versión 12.1.2.
- `service-worker.js`: caché nuevo `driuk-refined-v1212-shell` para evitar servir CSS/JS antiguos.

## Datos que se conservan

Los UIDs y perfiles sin apodo permanecen intactos. Los mensajes antiguos conservan sus autores originales en Firebase; solo se unifica el nombre al mostrarlos. No se eliminan entradas antiguas de actividad ni mensajes repetidos históricos: pertenecen a los registros persistentes y requieren una política de moderación/limpieza independiente.

## Límites de validación

Las comprobaciones de sintaxis, JSON, rutas precacheadas e integridad ZIP son locales. No equivalen a probar Firebase real, TURN/SFU, GitHub Pages desplegado ni FPS físicos en una tablet concreta.
