# Checklist de regresión — Driuk Gaming Hub 12.1.6

## Base y estructura

- [x] Partir del ZIP real `12.1.5`.
- [x] Conservar todos los archivos/rutas existentes del ZIP base.
- [x] Mantener `index.html` como entrada de publicación.
- [x] No incluir ejecutables del Driuk Optimizer.
- [x] Añadir únicamente los documentos de versión nuevos además de los archivos actualizados.

## Juegos integrados

- [x] Registro de ocho IDs: `litoral`, `vertice`, `ultimo`, `vectorbreach`, `islasombra`, `bruma`, `boxarena`, `duofrontier`.
- [x] Los seis payloads anteriores coinciden byte a byte con 12.1.5.
- [x] `boxarena` decodifica al HTML final de DRIUK BOX ARENA.
- [x] `duofrontier` decodifica al HTML final de DRIUK DUO FRONTIER.
- [x] Los dos juegos se abren mediante el formato de juego integrado `iframe/srcdoc`.
- [x] Ninguno de los dos HTML de juego requiere scripts, hojas de estilo o recursos HTTP externos.

## DRIUK BOX ARENA

- [x] Pantalla inicial y comienzo de clasificatoria.
- [x] Serie 1v1 contra IA al mejor de cinco.
- [x] Movimiento, apuntado, disparo y recarga.
- [x] Construcción y edición de paneles propios.
- [x] Salud/escudo, munición, tiempo y marcador.
- [x] Controles táctiles visibles y cableados.
- [x] Puntos/rangos locales separados del otro modo.
- [x] Acceso protegido a almacenamiento local; si el navegador lo bloquea, la partida puede iniciarse y continuar sin persistencia.

## DRIUK DUO FRONTIER

- [x] Pantalla inicial y comienzo de partida.
- [x] Un compañero IA y cinco dúos rivales simulados.
- [x] Movimiento, apuntado, disparo y recarga.
- [x] Botín de munición, escudo, curación y enlace.
- [x] Zona segura dinámica, bajas y contador de equipos.
- [x] Reanimación y carga limitada de reentrada.
- [x] Controles táctiles visibles y cableados.
- [x] Enfriamiento del jugador revisado para evitar doble decremento.
- [x] Victoria/resultado y puntos/rangos locales.
- [x] Acceso protegido a almacenamiento local.

## Integración en Driuk Hub

- [x] Dos tarjetas nuevas en el catálogo principal.
- [x] Entradas en `gameTitles` y `gameMeta`.
- [x] Entradas en el Launcher y su lista de juegos permitidos.
- [x] Entradas en planificador Driuk Party y selectores competitivos.
- [x] Favoritos e historial local de último juego.
- [x] Service Worker actualizado a caché `driuk-hub-refined-v1216-shell`.
- [x] Manifiesto, título, descripción, changelog y README actualizados a 12.1.6.

## Comprobaciones automáticas

- [x] Sintaxis JavaScript comprobada con `node --check`.
- [x] JSON y `manifest.webmanifest` analizados sin errores.
- [x] Identificadores HTML duplicados: cero.
- [x] Payloads Base64 validados y comparados con las fuentes.
- [x] Pruebas de humo de ambos juegos en Chromium sin errores de ejecución de los juegos.
- [x] Comprobación de ZIP y extracción.

## Límites no probados

- [ ] Despliegue de producción en GitHub Pages: no probado desde este entorno.
- [ ] Reglas o lecturas/escrituras reales de Firebase: no probadas; estos dos juegos no dependen de Firebase.
- [ ] Matchmaking, partidas con jugadores humanos remotos o clasificación global: no implementados.
- [ ] Rendimiento en todos los móviles/tablets y equipos físicos: no certificado.

**Nota:** los dos modos son experiencias locales contra IA con puntos y rangos propios de Driuk. No son colas clasificatorias oficiales de Epic Games/Fortnite. El progreso se guarda en el navegador actual cuando `localStorage` está disponible.
