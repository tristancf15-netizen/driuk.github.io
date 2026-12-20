# Driuk Gaming Hub 12.1.6 — COMPETITIVE DUO EXPANSION

## Base y alcance

- Base directa: `Driuk_Gaming_Hub_12.1.5_GitHub_Pages.zip`.
- Entrada de GitHub Pages: `index.html`.
- Objetivo: añadir dos modos competitivos originales, sin sustituir ni recortar los seis juegos anteriores.
- Enfoque: parche aditivo; no modifica registros persistentes de Firebase ni elimina historial de usuario.

## Juegos nuevos

### DRIUK BOX ARENA — Clasificatoria

- Duelo local 1v1 contra un rival controlado por IA.
- Serie al mejor de cinco rondas (primero en ganar tres).
- Movimiento, apuntado, disparo, recarga, salud/escudo, temporizador y resultado de serie.
- Paneles construibles, paneles propios editables y materiales limitados por ronda.
- Controles de teclado/ratón y controles táctiles.
- Puntos, rangos y récord independientes guardados localmente en el navegador.

### DRIUK DUO FRONTIER — Reentrada clasificatoria

- Partida local de supervivencia por dúos: el jugador y un compañero IA frente a cinco dúos simulados controlados por IA.
- Suministros de munición, salud, escudo y módulos de enlace.
- Zona segura dinámica, combate, bajas y posición final.
- Ayuda/reanimación del compañero y una carga inicial de reentrada, ampliable con módulos de enlace.
- Controles de teclado/ratón y controles táctiles.
- Puntos, rangos y récord separados del Box Arena, guardados localmente.

## Integración en la plataforma

Los dos juegos se incorporan como HTML autónomo codificado en `index.html`; no requieren publicar archivos HTML adicionales. Se registran en:

- Catálogo principal Driuk Play.
- Biblioteca Driuk Infinity.
- Driuk Launcher.
- Favoritos, continuar jugando e historial local de último juego.
- Planificador Driuk Party y selectores competitivos disponibles.

Se actualizan build, manifiesto, metadatos de publicación, changelog, documentación y caché PWA a `12.1.6` / `v1216`.

## Clasificación y límites funcionales

Los nombres de rangos y los puntos son una progresión original de Driuk. Los dos perfiles son independientes y locales al navegador actual. No representan rangos oficiales de Epic Games ni se sincronizan entre dispositivos. Los rivales son IA: esta versión no implementa matchmaking, usuarios remotos, servidores de juego ni partidas online de dúos.

## Propiedad intelectual

Los modos utilizan títulos, código, diseño, escenarios, elementos visuales y textos propios de Driuk. La inspiración se limita a mecánicas generales de boxfight, construcción/edición, combate por equipos, reentrada y supervivencia. No se incorporan logotipos, personajes, mapas, nombres de rangos exclusivos, interfaces, música, sonidos ni otros recursos de Fortnite/Epic Games. Esta separación reduce el riesgo de copiar material protegido, pero no equivale a una garantía jurídica frente a cualquier reclamación.

## Conservación

- Los seis payloads de juego de 12.1.5 se conservan sin cambios en su contenido Base64 decodificado.
- Se preservan las rutas y archivos previos del ZIP base.
- No se modifican ni borran registros de Firebase, historial de partidas, propuestas, amigos o mensajes.
- Driuk Optimizer permanece como aplicación Windows independiente y no se incluye en el paquete web.

## Validación realizada

- Decodificación de los ocho payloads integrados y comparación byte a byte de los seis juegos anteriores.
- Comprobación de que los dos payloads nuevos coinciden byte a byte con los prototipos finales probados.
- Compilación sintáctica con Node.js de scripts de la página, scripts de los ocho juegos, `driuk-refactor-12.1.js` y `service-worker.js`.
- Análisis de JSON y manifiesto web, revisión de identificadores HTML duplicados y de referencias a recursos externos en los juegos autónomos.
- Pruebas de humo con Chromium: inicio de partida, acciones de teclado/ratón, controles táctiles, apertura del payload mediante `iframe/srcdoc` y funcionamiento sin almacenamiento local disponible.
- Verificación del contenido del ZIP y prueba de extracción.

## Límites de la validación

Las pruebas se realizaron localmente en Chromium. No se ha certificado el despliegue real en GitHub Pages, una conexión Firebase real, matchmaking online ni el rendimiento de todos los dispositivos físicos. El guardado local depende de que el navegador permita `localStorage`; el juego debe seguir siendo jugable cuando no esté disponible, pero en ese caso el progreso no persistirá.
