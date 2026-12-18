DRIUK GAMING HUB 5.0 — INFINITY OS
PUBLICACIÓN EN GITHUB PAGES

1. Descomprime Driuk_Gaming_Hub_5.0_GitHub_Pages.zip.
2. Sube TODO el contenido directamente a la raíz del repositorio de GitHub Pages.
3. Comprueba que index.html está en la raíz y conserva assets/, optimizer/, manifest.webmanifest y service-worker.js.
4. Publica GitHub Pages y abre la web mediante HTTPS.
5. Para el escritorio web, pulsa “Driuk OS 5.0” en la barra superior.

CONTENIDO
- Se conserva el contenido de V4, con los juegos originales y los ocho prototipos V4 codificados dentro de index.html.
- Driuk OS 5.0: escritorio web con ventanas, Inicio, barra de tareas, accesos y más de 40 aplicaciones.
- Launcher y Nexus: biblioteca, búsqueda, colecciones, favoritos y progreso consultado desde el puente local V4.
- Arcade Network: 30 títulos catalogados; algunos tienen prototipos jugables pequeños, el resto son fichas en diseño.
- Diez prototipos de juegos nuevos: Ocean, Rail, Flight, Court, Restaurant, Farm, Robots, Summit, Cards y Deep.
- Multiplayer Room Planner, Driuk Replay (organización local de clips), Game Studio 2.0 (mapas 10x8), Workshop, World, NPC y AI mediante plantillas locales.
- Arena, Career Journal, Creator Hub 3.0, Tools 3.0, Optimizer Center, Academy 2.0, News/Radar, Marketplace, Clubs, Music, Live, Quests, Timeline, Smart Match, Data Lab, Cloud backup, Labs, API docs, Status, Privacy, Admin diagnostics, Wrapped, Automations, Calendar, Notes, Search, Festival, Accessibility y Soundboard.
- Driuk Optimizer instalador y portable siguen como descargas Windows separadas.

QUÉ FUNCIONA LOCALMENTE
- Driuk OS, gestión de ventanas, Launcher, colecciones, favoritos, prototipos, Arcade jugable marcado, mapas JSON, fichas Workshop, salas de organización, torneos/equipos locales, clips como marcas de tiempo, agenda, notas, cursos, clubs, misiones, cronología, Smart Match local, generadores, métricas calculadas y exportaciones.
- Datos V5 en localStorage del navegador; exporta desde Driuk Cloud para hacer una copia.
- Los juegos V4 conservan su guardado según el funcionamiento de cada juego.

QUÉ NECESITA BACKEND / INTEGRACIÓN
- Multiplayer real entre navegadores y salas/voz grupales: señalización, servidor de sesiones, TURN/SFU y reglas seguras. Las salas V5 son un organizador local, no una partida en red.
- Cloud multi-dispositivo: almacenamiento remoto autenticado y gestión de conflictos. Driuk Cloud V5 exporta/importa archivos, no es nube remota.
- Social compartido, clubes públicos, Workshop público, Marketplace multiusuario, torneos oficiales y rankings verificables: backend, reglas, moderación, auditoría y validación de resultados.
- Driuk AI real: backend/Cloud Function con clave API privada. El módulo AI 5.0 genera plantillas localmente.
- News automática: feed editorial o API autorizada; Radar V5 es manual/local.
- Administración real: roles comprobados en backend; Admin V5 solo diagnostica el navegador.
- Live: enlaces a plataformas externas, no retransmisión propia.
- Replay: previsualiza vídeo local y guarda marcas temporales, no exporta vídeo recortado.
- Game Studio: editor 2D de mapas por casillas; no compila un videojuego completo todavía.

PRIVACIDAD Y SEGURIDAD
- No introduzcas claves privadas en index.html.
- No reemplaces las reglas Firebase actuales con reglas abiertas. Fusiona solo reglas revisadas y necesarias.
- Los estados locales no son visibles para otros usuarios.
- El panel Admin no otorga permisos ni accede a otros perfiles.
- El audio/video que eliges en Replay y Music se procesa localmente en el navegador; no se sube a Driuk.

PWA Y OFFLINE
- La PWA cachea el shell de la web y los recursos propios same-origin. Firebase, vídeo remoto, YouTube, llamadas y otras integraciones necesitan internet.
- Al actualizar versión, el nuevo Service Worker reemplazará la caché anterior.
