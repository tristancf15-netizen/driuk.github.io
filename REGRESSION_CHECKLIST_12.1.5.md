# Checklist de regresión — Driuk Gaming Hub 12.1.5

## Identidad y empaquetado

- [x] La versión visible, build, manifiesto, README, changelog y nombre de caché corresponden a 12.1.5 / WINTER ROGUELIKE EXPANSION.
- [x] La base declarada es 12.1.4.
- [x] `index.html` sigue siendo el punto de entrada en la raíz.
- [x] El código de BRUMA está incrustado como payload en `index.html`; no requiere HTML de juego aparte.
- [x] El ZIP se construye a partir de las rutas del ZIP 12.1.4 y añade únicamente los dos documentos de esta versión. Los scripts de prueba y archivos temporales de desarrollo se excluyen.
- [x] Los cinco payloads de juegos previos permanecen idénticos byte por byte.

## Catálogo e integración

- [x] BRUMA está en el catálogo principal y abre mediante `openEmbeddedGame('bruma', ...)`.
- [x] `gameTitles` incluye el título canónico de BRUMA.
- [x] `gameMeta` lo registra como juego original y lo expone a la biblioteca Infinity.
- [x] Driuk Launcher incluye BRUMA y `runLaunch()` lo dirige al reproductor integrado.
- [x] Driuk Party permite seleccionarlo en el plan local.
- [x] Los cinco juegos anteriores siguen en el registro integrado y cargan en iframe.

## BRUMA — ejecución

- [x] El documento inicia sin errores JavaScript.
- [x] La pantalla de bienvenida muestra la acción de iniciar expedición y controles.
- [x] Iniciar partida establece el sector 1/5, los cinco faroles y la reserva térmica.
- [x] El overlay se oculta al comenzar.
- [x] El canvas tiene dimensiones y se dibuja en el bucle de animación.
- [x] Las entradas de teclado (flecha, espacio y F) son aceptadas.
- [x] En viewport 390 × 844 se muestran la cruceta, impulso y pulso.
- [x] Los botones táctiles reciben eventos `pointerdown` / `pointerup`.
- [x] El payload exacto de `index.html` se decodifica y ejecuta en `iframe.srcdoc`.
- [x] No hay referencias a recursos externos para cargar el juego.
- [x] Los accesos a `localStorage` para el récord están protegidos por `try/catch`.

## Comprobaciones estáticas del proyecto

- [x] Todos los bloques JSON del proyecto se pueden analizar.
- [x] Los scripts inline y externos seleccionados pasan `node --check`.
- [x] No hay IDs HTML duplicados en `index.html`.
- [x] El Service Worker utiliza un nombre de caché nuevo (v1215) e incluye los documentos de esta versión en su shell.
- [x] Los archivos de la versión base se conservan; no se eliminan historiales ni documentación antigua.
- [x] Los ejecutables de Driuk Optimizer no se incluyen ni se modifican.

## Pendiente fuera de esta prueba local

- [ ] Verificación del despliegue una vez publicado en el repositorio GitHub Pages del usuario.
- [ ] Prueba física en los dispositivos objetivo y medición real de FPS.
- [ ] Verificación de autenticación/conexión Firebase en producción (BRUMA no utiliza Firebase).

## Alcance no implementado

BRUMA es un juego individual local. No incluye salas, matchmaking, cooperativo, PvP, sincronización entre dispositivos ni multijugador online. No es el personaje Grinch ni un mapa/experiencia oficial de Fortnite; usa identidad, contenido y código originales.
