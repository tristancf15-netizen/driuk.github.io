DRIUK GAMING HUB 5.5 — INFINITY EVOLUTION
PUBLICACIÓN EN GITHUB PAGES

1. Haz una copia de tu repositorio V5 antes de actualizar.
2. Descomprime Driuk_Gaming_Hub_5.5_GitHub_Pages.zip.
3. Sube TODO el contenido directamente a la raíz del repositorio de GitHub Pages.
4. Comprueba que index.html está en la raíz y conserva assets/, optimizer/, manifest.webmanifest y service-worker.js.
5. Publica GitHub Pages y abre la web mediante HTTPS.
6. Pulsa “Driuk OS 5.5” para abrir el escritorio. Ctrl+K abre la Command Palette.

NOVEDADES 5.5
- Driuk OS Evolution: ajuste de ventanas a izquierda/derecha y cuadrantes, comando Ctrl+K, Focus y Workspaces guardables.
- Launcher 3.0 / Backlog: lista Por jugar, Jugando, Pausado, Completado y Abandonado, con exportación CSV.
- Shared Play: crea sesiones e invitaciones/códigos compartibles; es un organizador, no una partida sincronizada en tiempo real.
- Infinity City: mapa 2D por distritos con visitas e hitos locales.
- Game Studio 3.0: escenas 12x8, capas sencillas y exportación JSON.
- Replay Studio 2.0: vídeo local, marcas de entrada/salida, captura PNG de fotogramas y exportación EDL JSON; no renderiza todavía un vídeo recortado.
- Arcade Network 2.0: nuevos prototipos jugables de Cuatro en línea, Piedra-papel-tijera, Simon, Click Challenge, Número secreto y Balance.
- 10 prototipos adicionales: Station, Park, Colony, Motorsport, Relics, Academy Game, Rescue, Creatures, Logistics y Dance.
- Driuk Party 2.0: noches de juegos y marcador local.
- Driuk Pet: mascota virtual cosmética con cuidados locales.
- Career Lab: temporadas y generaciones de futbolistas ficticios generadas localmente.
- Music Studio: secuencias de tonos originales con Web Audio.
- Smart Discovery: recomendaciones locales explicables.
- Tools 4.0: cálculos de bitrate/almacenamiento, display y análisis básico de CSV importados.
- Optimizer Companion: importar informes JSON exportados por el Optimizer.
- Time Capsule, Showcase y Security Center.
- Copias Cloud V5.5 compatibles con importación de copias V5 anteriores.

JUEGOS
- Se conservan los juegos integrados en index.html de V5 y los prototipos anteriores.
- Los diez prototipos adicionales se incluyen dentro de index.html, no necesitan HTML externos.
- Los minijuegos de Arcade marcados como prototipo jugable tienen controles funcionales pequeños; las fichas en diseño siguen identificadas como no jugables.
- Driuk Optimizer instalador y portable siguen como descargas Windows separadas.

QUÉ FUNCIONA LOCALMENTE
- OS, ventanas, snap, command palette, Focus y Workspaces.
- Backlog, escenas de mapas, Replay EDL/captura local, mascota, carrera simulada, secuencias de audio y minijuegos.
- Preferencias y progreso V5.5 en localStorage. Exporta una copia desde Driuk Cloud.
- Las partidas V4/V5 conservan sus propios sistemas de guardado.

QUÉ NECESITA BACKEND / INTEGRACIÓN
- Multiplayer real, Shared Play, salas y voz grupales: señalización/backend, TURN/SFU y reglas estrictas. Los códigos de invitación 5.5 solo comparten los detalles locales de sesión.
- Cloud multi-dispositivo: almacenamiento remoto autenticado y gestión de conflictos. Driuk Cloud exporta/importa copias, no es nube remota.
- Social compartido, clubes públicos, Workshop público, Marketplace multiusuario, torneos oficiales y rankings verificables: backend, moderación, auditoría y validación de resultados.
- IA generativa: backend/Cloud Function con clave privada; los generadores locales no llaman a un modelo.
- News automática: feed editorial o API autorizada; Radar es local/manual.
- Admin real: permisos comprobados en backend; Admin/ Security Center son diagnósticos locales.
- Replay: el PNG de fotograma y el EDL funcionan localmente; no hay render MP4 final.
- Game Studio: editor de escenas por casillas; no compila un juego completo.
- Driuk Music Studio genera tonos originales; no es una DAW completa.

SEGURIDAD Y PRIVACIDAD
- No introduzcas claves privadas en index.html.
- No reemplaces las reglas Firebase actuales con reglas abiertas. Fusiona solo reglas revisadas.
- Los datos de V5.5 viven en el navegador y no son visibles para otros usuarios.
- No uses puntuaciones locales como rankings oficiales.
- El administrador local no tiene privilegios remotos.

PWA Y OFFLINE
- El Service Worker V5.5 invalida la caché V5 anterior y cachea el shell same-origin. Firebase, YouTube, llamadas y servicios remotos requieren conexión.
