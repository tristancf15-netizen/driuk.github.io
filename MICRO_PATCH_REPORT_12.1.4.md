# Driuk Gaming Hub 12.1.4 — INFINITY PLAY EXPANSION

## Base y alcance
Entrega incremental creada sobre el ZIP real de 12.1.3. Se mantiene la arquitectura anterior y el reproductor `driuk-game-stage`/`embedded-game-frame`. No se reconstruyeron los módulos antiguos ni se eliminaron archivos.

## Juegos incorporados

### VECTOR BREACH — Operación Umbral
- Shooter táctico original en primera persona simulada mediante raycasting 2.5D Canvas.
- Una persona contra cinco rivales IA, con mapa y coberturas originales, salud, munición, recarga, disparos, escáner con enfriamiento, temporizador, tres dificultades y registro local de victorias.
- Controles: WASD, ratón, clic izquierdo, R, Q y Shift; incluye controles táctiles básicos.
- No es un juego 5v5 online ni un cliente de un servicio externo.

### ISLA EN SOMBRA — Protocolo de infiltración
- Juego de deducción social local para 4–10 participantes en un mismo dispositivo.
- Asigna roles secretos, una localización de entre más de treinta escenarios originales, puestos de equipo, preguntas aleatorias, debate cronometrado, votación privada por turnos y resultado.
- La ubicación no se vuelve a mostrar en la pantalla pública de debate para no revelar el dato al infiltrado.
- Las estadísticas opcionales se guardan en localStorage; nombres, identidades y votos no se envían a Firebase. Si el navegador bloquea el almacenamiento, la partida sigue funcionando y solo se pierden las estadísticas.
- No incluye salas online, sincronización entre dispositivos ni matchmaking.

## Corrección adicional de compatibilidad
- Corregido un carácter de cierre de plantilla literal en el render de la tabla de clasificación de ÚLTIMO MINUTO. El error estaba ya presente en 12.1.3 y hacía fallar la compilación del script del juego; ahora la plantilla vuelve a ser sintácticamente válida. No se han alterado datos de partidas ni el resto de su lógica.

## Refuerzo tras la auditoría final
- La lectura y escritura del récord de VECTOR BREACH están protegidas con `try/catch` y validación de los valores guardados; el resultado de la ronda no depende de que `localStorage` esté disponible.
- Se verificó que los cinco recursos del catálogo (`litoral`, `vertice`, `ultimo`, `vectorbreach` e `islasombra`) están serializados como cadenas Base64, el tipo esperado por `decodeEmbeddedGame`.
- Se probó el formato integrado con Chromium usando el mismo mecanismo de decodificación y `iframe.srcdoc` del reproductor. Los cinco juegos abrieron desde el cargador; los dos nuevos iniciaron desde ese marco.
- A 390 px de anchura, los dos juegos nuevos se probaron con el acceso a `localStorage` bloqueado: VECTOR BREACH abrió la ronda y mostró su pantalla de fin; ISLA EN SOMBRA completó una partida de cuatro participantes hasta el resultado. Sin errores JavaScript ni desbordamiento horizontal.

## Integración técnica
- Se añadieron `vectorbreach` e `islasombra` al objeto `DRIUK_GAMES_INLINE_B64` de `index.html`.
- Se añadieron dos tarjetas a la biblioteca principal y nombres al registro de progreso/favoritos.
- Ambos juegos se abren con el reproductor existente `openEmbeddedGame` en un `iframe` `srcdoc`; el código completo se mantiene dentro del archivo `index.html`.
- No se añaden dependencias externas, recursos remotos ni descargas de los juegos.
- Se actualizan `manifest.webmanifest`, `service-worker.js`, `DOWNLOAD_MANIFEST.json`, `README_GITHUB_PAGES.txt`, `CHANGELOG_12.1.txt` y `driuk-refactor-12.1.js`.
- Driuk Optimizer permanece independiente y sus ejecutables no se introducen en el paquete web.

## Originalidad y marcas
Los juegos utilizan títulos, mecánicas concretas, código, distribución de pantalla, escenarios y gráficos vectoriales originales. No se incluyen logotipos, personajes, mapas, nombres de agentes, armas con nombres comerciales, sonidos, iconos, textos o interfaces de otros videojuegos. Se utilizan únicamente ideas genéricas de los géneros shooter táctico y deducción social. Esto evita incorporar directamente esos activos, pero no puede garantizar que nunca exista una reclamación legal; para publicar comercialmente conviene revisión jurídica de nombres y presentación.

## Conservación
- Se conservan los tres juegos principales anteriores y los demás mini-juegos del catálogo.
- No se modifican ni borran registros Firebase, propuestas, chat, historial de partidas, inventario, amigos ni llamadas.
- Los datos de estadísticas de estos dos juegos son locales al navegador.
- No se incluyen los HTML temporales de desarrollo como ficheros separados en el ZIP: los juegos están incrustados en `index.html`.

## Verificación realizada
- Sintaxis JavaScript de ambos juegos comprobada con Node.js.
- Chromium headless: los cinco juegos decodifican y abren con el cargador integrado basado en `iframe.srcdoc`; los dos nuevos inician desde ese marco.
- Chromium móvil simulado (390 × 844): VECTOR BREACH inicia, renderiza HUD/Canvas y tolera `localStorage` bloqueado hasta la pantalla de fin; ISLA EN SOMBRA completa el ciclo de cuatro jugadores (reparto, debate, votación y resultado) con `localStorage` bloqueado. Sin errores JavaScript ni scroll horizontal.
- Validación del paquete: cinco payloads embebidos y sus scripts internos, cinco scripts inline principales, `driuk-refactor-12.1.js`, `service-worker.js`, 23 JSON, 349 IDs HTML sin duplicados, versión y caché PWA. ZIP probado sin errores y extraído a una carpeta limpia.
- Se preservan los 81 archivos que ya existían en el ZIP 12.1.3 y se añaden únicamente los dos informes de esta versión. No hay `.exe` ni `.msi` dentro del paquete web.
- No se ha probado en el despliegue real del usuario en GitHub Pages, ni en dispositivos físicos, ni con partidas online. Los dos juegos se diseñaron expresamente offline/locales.
