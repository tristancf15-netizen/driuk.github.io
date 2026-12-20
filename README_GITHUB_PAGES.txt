DRIUK GAMING HUB 12.1.4 — INFINITY PLAY EXPANSION

Esta entrega parte de 12.0 INFINITY SINGULARITY y aplica una refactorización no destructiva. Conserva los juegos/prototipos, módulos, chat y amigos Firebase, llamadas WebRTC 1:1, OS, Arcade/Play, Tools, Market, inventario, PWA y descargas del Optimizer.

INSTALACIÓN EN GITHUB PAGES
1. Extrae el ZIP.
2. Sube el contenido a la raíz del repositorio de GitHub Pages.
3. Asegúrate de que index.html esté directamente en la raíz.
4. Espera a que GitHub Pages publique y abre el sitio.
5. Si el navegador conserva la PWA anterior, cierra las pestañas abiertas del sitio y vuelve a cargar; el Service Worker usa un caché versionado nuevo.

DOCUMENTACIÓN
- docs/REFACTOR_REPORT_12.1.md: cambios por archivo y sección.
- docs/REGRESSION_CHECKLIST_12.1.md: las tres pasadas de auditoría.
- docs/SETUP_SPEC_12.1.md: datos conocidos de periféricos.
- docs/RELEASES_UPLOAD_GUIDE_12.1.md: publicación de descargas del Optimizer.
- docs/MICRO_PATCH_REPORT_12.1.4.md y docs/REGRESSION_CHECKLIST_12.1.4.md: juegos añadidos, alcance y pruebas de esta entrega.
- docs/history/: roadmaps, changelogs, Firebase y documentación histórica conservada.

DRIUK OPTIMIZER
El Optimizer sigue siendo una aplicación Windows independiente. Para que los botones descarguen, publica ambos ejecutables incluidos en Driuk_Optimizer_3.0.4_Release_Assets.zip como assets de un GitHub Release con los mismos nombres. En dominio personalizado, configura window.DRIUK_GITHUB_REPO = 'OWNER/REPO' antes de cargar driuk-refactor-12.1.js. Consulta docs/RELEASES_UPLOAD_GUIDE_12.1.md y optimizer/README_RELEASE_ASSETS.txt.

ORIGEN DE DATOS
Las tarjetas distinguen Firebase, local/navegador y servicios que necesitan TURN/backend. La autenticación Firebase no convierte automáticamente favoritos, historial o perfiles OS locales en datos sincronizados. Las llamadas existentes son WebRTC 1:1: TURN puede ser necesario según la red; SFU sería necesario para una arquitectura de llamadas grupales, que no se anuncia como activa.

LIMITACIÓN DE RENDIMIENTO
La refactorización añade carga diferida, paginación, modo ligero y respeto a reduced motion. El objetivo de 45+ FPS debe medirse en la tablet escolar concreta; no puede certificarse desde el paquete sin ese dispositivo.


MICROPARCHE 12.1.3
Propuestas incorpora bloqueo de envío simultáneo y conserva durante cinco minutos el último envío confirmado por cuenta y navegador. La normalización del autor es únicamente visual y no reescribe Firebase. Web Latency Check muestra un estado inicial explícito y corta la medición HTTP tras ocho segundos. El Service Worker utiliza el caché v1213. El límite de propuestas es local y no sustituye reglas de servidor Firebase.


EXPANSIÓN DRIUK PLAY 12.1.4
- Corrección de un cierre de plantilla literal preexistente en la tabla interna de ÚLTIMO MINUTO.
- VECTOR BREACH: shooter táctico 2.5D en primera persona para un jugador contra cinco rivales IA. Controles de teclado/ratón y controles táctiles básicos.
- ISLA EN SOMBRA: deducción social local para 4–10 participantes, con reparto privado de roles, debate cronometrado y votación por turnos en un mismo dispositivo.
- Ambos juegos están codificados dentro de index.html, no necesitan descargar archivos del juego ni requieren cuenta. Son modos locales; no anuncian multijugador online.
- Los juegos usan nombres, escenarios, código y arte vectorial propios, sin personajes, mapas, logotipos, sonidos ni interfaces de terceros. Esto reduce el riesgo de copiar material protegido, pero no constituye una garantía jurídica frente a cualquier reclamación.
