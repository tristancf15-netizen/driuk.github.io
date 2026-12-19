DRIUK GAMING HUB 6.5 — INFINITY EXPANSION
PUBLICACIÓN EN GITHUB PAGES

1. Haz una copia de tu repositorio actual antes de actualizar.
2. Descomprime Driuk_Gaming_Hub_6.5_GitHub_Pages.zip.
3. Sube TODO el contenido directamente a la raíz del repositorio de GitHub Pages.
4. Comprueba que index.html está en la raíz y conserva assets/, optimizer/, manifest.webmanifest y service-worker.js.
5. Publica GitHub Pages y abre la web mediante HTTPS.
6. Abre Driuk OS 6.5. Las apps nuevas aparecen en el menú de aplicaciones y la búsqueda.

NOVEDADES 6.5 — INFINITY EXPANSION
- Construida directamente sobre Driuk Gaming Hub 6.0.
- Se conservan los módulos, juegos, assets, PWA y archivos del Driuk Optimizer de 6.0.
- Añade 20 aplicaciones locales: Dashboard, Network Hub, Projects, Planner, Gallery, Museum, Bookmarks, Journal, Collections, Board, Flow, Timer, Challenge Maker, Randomizer, Wiki, Archive, Screen Capture, Arcade 6.5, Game Studio 5.0 y Replay Studio 4.0.
- Arcade 6.5 incluye Memory, Mines y Puzzle deslizante jugables.
- Game Studio 5.0 permite mapas 8x8, 12x12, 16x16 y 20x20, con tres capas, deshacer, guardado e importación/exportación JSON.
- Replay Studio 4.0 permite seleccionar vídeo local, previsualizarlo, marcar entradas/salidas, crear segmentos por pista y exportar EDL JSON.
- Se amplía Nuevos juegos con 36 prototipos de escenarios y gestión; son prototipos interactivos, no juegos comerciales completos.
- Incluye capturas de pantalla manuales con permiso explícito del navegador y galería local.
- Timer con estado persistente, Planner, tablero Kanban, Wiki, diario, colecciones y diagramas Mermaid.
- Driuk Network Hub muestra conexiones entre módulos locales; no afirma conectividad real entre usuarios.

JUEGOS Y HERRAMIENTAS
- Los juegos siguen integrados dentro de index.html; no se añaden páginas HTML individuales.
- Los minijuegos de Arcade 6.5 funcionan en el navegador y guardan sus estados localmente.
- Game Studio exporta proyectos JSON; todavía no compila juegos independientes con motor físico completo.
- Replay Studio exporta EDL/proyectos JSON, pero todavía no renderiza ni mezcla el MP4 final.
- Screen Capture requiere HTTPS, un navegador compatible y permiso explícito para compartir la pantalla.

DATOS Y COMPATIBILIDAD
- Se mantiene la clave localStorage driuk_infinity_v5_state para conservar datos previos en el mismo dominio/navegador.
- La copia completa Driuk Cloud y Driuk Archive exportan versión 65.
- Se aceptan copias de seguridad Driuk V5, V5.5, V6.0 y V6.5.
- Todos los nuevos módulos guardan datos en el navegador. Exporta una copia antes de borrar caché, cambiar de navegador o cambiar de dominio.
- La Galería limita cada imagen a 250 KB y un máximo de ocho elementos para cuidar la cuota de almacenamiento.

QUÉ FUNCIONA LOCALMENTE
- Todas las aplicaciones nuevas de productividad, organización y creación listadas arriba.
- Memory, Mines y Puzzle deslizante.
- 36 prototipos originales en Nuevos juegos, con acciones, progreso y puntuaciones locales.
- Proyectos, tareas, enlaces, diario, colecciones, retos, artículos Wiki, diagramas, temporizador y copias exportables.

QUÉ NECESITA BACKEND / SERVICIOS EXTERNOS
- Cuentas, autenticación, perfiles públicos, Social, mensajes y amigos.
- Multiplayer sincronizado, salas públicas/privadas, voz WebRTC y matchmaking.
- Cloud multi-dispositivo, Workshop público, Marketplace compartido, rankings verificados, Arena online y Clubs online.
- IA generativa segura: backend/Cloud Function con clave privada; no insertar claves en index.html.
- News automática, retransmisiones y publicaciones externas: fuentes e integraciones autorizadas.
- Panel Admin real: permisos y validación en servidor.
- La red de módulos 6.5 conecta únicamente datos locales de este navegador.

LIMITACIONES IMPORTANTES
- No se ha habilitado ni simulado un backend. Los estados de módulos online siguen siendo pendientes.
- Replay Studio 4.0 prepara una línea temporal EDL y reproduce el vídeo fuente local, pero no renderiza un MP4 final.
- Game Studio 5.0 edita y exporta mapas multicapa, pero no incluye todavía animaciones completas, física avanzada ni compilador.
- Los récords no son clasificaciones mundiales verificadas.
- Driuk Optimizer sigue siendo una aplicación Windows independiente; la web no modifica Windows.

DRIUK OPTIMIZER
- Se conservan Driuk_Optimizer_3.0.4.exe y optimizer/Driuk_Optimizer_Portable_3.0.4.exe sin modificaciones.
- La web puede importar informes JSON, pero no aplicar optimizaciones de Windows.

SEGURIDAD
- No introduzcas claves privadas en index.html.
- No abras reglas Firebase para permitir lectura/escritura pública de perfiles, chats o datos personales.
- La captura de pantalla solicita permiso al navegador y solo ocurre cuando el usuario pulsa el botón.
- Importa únicamente copias de seguridad que reconozcas.

PWA / CACHÉ
- El Service Worker usa la caché driuk-infinity-v65-shell e invalida cachés anteriores al activarse.
- Servicios externos y funciones online necesitan conexión e infraestructura independiente.
