# Micro-patch report — Driuk Gaming Hub 12.3.0

## Alcance
Entrega no destructiva sobre 12.2.0. Añade DRIUK TURBO ARENA como décimo juego incrustado en `index.html`; no crea un segundo portal ni necesita archivos HTML de juego externos.

## Contenido añadido
- Juego 3D WebGL original de fútbol con coches y estadio decorado.
- Entrenamiento offline 1v1 y 2v2 contra IA.
- Lobby online privado 1v1/2v2, basado en las amistades aceptadas de Driuk y Firebase Realtime Database.
- Carrocerías VECTOR, COMET y BULWARK con dimensiones/hitboxes diferentes; 16 colores, 78 ruedas y siete estelas.
- 100 de turbo máximo; seis pads grandes (+100) y 36 pads pequeños (+12), con regeneración.
- Conducción por suelo y muros laterales, salto aéreo, turbo de vuelo, Airroll manual/automático, HUD de turbo por jugador y efecto PINCH local.
- Integración de la biblioteca de juegos, favoritos, Launcher, selectors sociales/competitivos, manifiesto y caché PWA.

## Archivos
- `index.html`: juego incrustado y puente de mensajes al backend Firebase.
- `service-worker.js`, `manifest.webmanifest`: versión y caché PWA 12.3.0.
- `docs/firebase/CAR_SOCCER_RULES_FRAGMENT.json`: reglas parciales que se deben fusionar con las reglas existentes.
- `CHANGELOG_12.3.0.txt`, `README_GITHUB_PAGES.txt`, `DOWNLOAD_MANIFEST.json`: documentación/metadata de la versión.

## Arquitectura online y límites
GitHub Pages sirve el cliente estático. Las salas usan Firebase Realtime Database y acceso por invitación. El anfitrión ejecuta la física de balón y replica snapshots de estado; no hay un servidor de juego dedicado ni validación anti-trampas. Por eso el modo online se considera casual/privado y el rango guardado desde el navegador no es una clasificación competitiva verificada. Las reglas Firebase del fragmento deben fusionarse manualmente y probarse en el proyecto del propietario.

## Validación realizada
- Sintaxis JavaScript comprobada con `node --check` para el motor y el puente.
- HTML embebido verificado al decodificar la carga Base64; JSON y manifiesto comprobados.
- ZIP comprobado con `unzip -t`.
- No se pudo completar una prueba visual de navegador real en este entorno; el navegador automatizado bloqueó la navegación local. Debe realizarse una prueba manual en GitHub Pages/HTTPS y en dos cuentas Driuk.
