# Driuk Gaming Hub 12.1.5 — WINTER ROGUELIKE EXPANSION

## Base y alcance

- Base directa: **12.1.4** (`Driuk_Gaming_Hub_12.1.4_GitHub_Pages.zip`).
- Parche: **un juego web nuevo**, BRUMA: EL GRAN ESCAPE.
- Integración: código completo autocontenido, empaquetado como Base64 dentro de `index.html` y abierto por el reproductor `openEmbeddedGame()` usando `iframe.srcdoc`.
- No se añaden archivos HTML de juego que haya que publicar por separado, descargas externas ni bibliotecas/recursos remotos para BRUMA.
- Se conservan los cinco juegos integrados que ya existían en 12.1.4: LITORAL 89, VÉRTICE, ÚLTIMO MINUTO, VECTOR BREACH e ISLA EN SOMBRA.

## BRUMA: EL GRAN ESCAPE

Roguelike original, individual y de ambientación invernal. El jugador guía a Nara por una estación aislada y debe recuperar cinco faroles de aurora por sector antes de llegar a la compuerta.

Incluye:

- Cinco sectores por expedición, con disposición variable de obstáculos, botín y enemigos.
- Cinco faroles de aurora coleccionables en cada sector.
- Vigías mecánicos con movimiento de patrulla y persecución.
- Reserva de calor limitada, contacto con enemigos, protección breve al recibir impacto y derrota al agotarse la reserva.
- Impulso evasivo y pulso de aurora para aturdir enemigos cercanos.
- Una elección entre tres mejoras aleatorias al superar sectores.
- Puntuación y récord local opcional; el juego continúa si el navegador bloquea `localStorage`.
- Teclado (WASD/flechas, espacio y F) y controles táctiles (cruceta, impulso y pulso).

El progreso de la expedición es local y no se sincroniza entre dispositivos. No se ofrece multijugador online.

## Identidad y propiedad intelectual

BRUMA toma únicamente ideas generales de los géneros roguelike, escape y extracción en escenarios invernales. El personaje principal, los Vigías, la estación, la historia, los nombres, la interfaz, el arte vectorial y el código son propios. No incluye al personaje Grinch ni elementos de Fortnite: no se incorporan sus personajes, mapas, marcas, logotipos, iconos, sonidos, interfaz ni otros recursos. Esto evita copiar esos elementos concretos, pero no supone una garantía jurídica frente a cualquier reclamación.

## Integraciones en la web

- Catálogo principal y reproductor integrado.
- Registro de juegos de Driuk Infinity.
- Biblioteca de Driuk Launcher y ruta de lanzamiento integrada.
- Selector de juego de Driuk Party.
- Título canónico para favoritos, continuar jugando e historial local de lanzamientos.
- Manifiesto de descarga, metadatos de PWA, build y caché del Service Worker actualizados a 12.1.5 / v1215.

## Correcciones de metadatos de esta entrega

- La descripción SEO de `index.html` ahora describe la expansión roguelike, no el microparche de Propuestas/Latency Check de una versión anterior.
- `DOWNLOAD_MANIFEST.json` declara 12.1.4 como base de esta entrega.
- `README_GITHUB_PAGES.txt` describe esta versión, los seis juegos y el caché v1215 sin atribuir de nuevo a 12.1.5 cambios de versiones previas.

## Pruebas ejecutadas

- Se decodificaron los seis payloads integrados y se comprobó que los cinco payloads previos coinciden byte por byte con los del ZIP 12.1.4.
- Chromium: los seis payloads cargaron en un `iframe` con el mismo mecanismo `srcdoc` de la web; no se registraron excepciones JavaScript en las páginas de juego durante la prueba.
- BRUMA en escritorio: se abrió la pantalla inicial, se inició la expedición, el HUD mostró sector 1/5, cinco objetivos, tres unidades de calor y el overlay se cerró; se enviaron entradas de teclado para movimiento, impulso y pulso.
- BRUMA en viewport móvil 390 × 844: la cruceta y los botones de impulso/pulso quedaron visibles; la expedición arrancó y los controles táctiles aceptaron eventos.
- El juego se probó tanto como documento autónomo de control como dentro de un `iframe.srcdoc` construido con el payload exacto extraído de `index.html`.
- La sintaxis de JavaScript y la estructura/JSON del paquete se vuelven a verificar antes del empaquetado final.

## Límites de las pruebas

Las pruebas se ejecutaron localmente en Chromium; no equivalen a una publicación real en GitHub Pages ni a pruebas en todos los dispositivos físicos. No se modificaron registros Firebase, historial persistente de usuarios ni datos de otros juegos. La comprobación legal no es una opinión jurídica ni una garantía absoluta contra reclamaciones.
