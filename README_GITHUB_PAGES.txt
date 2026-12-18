# Driuk Gaming Hub 4.0 — GitHub Pages

## Publicación
1. Descomprime este ZIP.
2. Sube todo el contenido a la raíz del repositorio de GitHub Pages. `index.html` debe quedar en la raíz.
3. Conserva `assets/`, `optimizer/`, `manifest.webmanifest` y `service-worker.js`.
4. Activa GitHub Pages y abre la web mediante HTTPS.

## Qué incluye
- La web previa V3 se conserva, con sus secciones, herramientas, minijuegos y los tres juegos originales integrados en `index.html`.
- Driuk Infinity V4 incorpora pantallas para Launcher, Social 2.0, Voice/Party, Universe, Competitive, Game Studio, Workshop, Creator Hub, AI, Tools, Events/Festival, News/Radar, Marketplace, Clubs, Academy, TV/Replay, Plaza/World Map, Museum, Hall of Fame, Wrapped y diagnóstico Admin.
- Ocho prototipos nuevos jugables están definidos dentro del propio `index.html`: Driuk Galaxy, City, Kingdoms, Mystery, Runner, Basketball, Detective y Party Games. No hay HTML de juegos externo.
- El editor de mapas guarda proyectos JSON localmente y permite exportarlos. Workshop guarda fichas locales de proyectos.
- Herramientas locales: eDPI, relación de aspecto, prueba de reacción, registro manual de latencia, notas de configuración y comparación descriptiva de hardware.
- Tienda cosmética utiliza las monedas del Universe V3 y mantiene las compras en el navegador.
- PWA, iconos, manifest, service worker y recursos del sitio.
- Driuk Optimizer instalador y portable siguen como descargas Windows independientes; no están incrustados en la web.

## Qué funciona localmente
Biblioteca/favoritos de Launcher, perfil extendido local, muro local, salas de organización (sin audio grupal), Party planner, proyectos de mapas, fichas narrativas, Workshop local, clips, plantillas de asistente/creador, herramientas, torneos/equipos locales, eventos, notas de noticias, clubes locales, progreso de Academy, biblioteca de vídeos YouTube, resumen Wrapped y exportación/importación V4.

## Qué necesita backend o integración adicional
- Datos compartidos entre cuentas (perfil extendido, seguidores, muro, grupos, clubs, workshop, cursos y eventos globales).
- Llamadas grupales y salas de voz persistentes: SFU/señalización de grupo, TURN, permisos y reglas específicas. La llamada individual V3 sigue usando Firebase/WebRTC.
- Rankings globales, torneos oficiales, resultados verificables y recompensas compartidas.
- Driuk AI real: backend/Cloud Function que proteja la clave API. El generador V4 actual funciona localmente con plantillas y no llama a un modelo.
- Noticias automáticas: fuente editorial/API o feed controlado; Driuk News actual permite organizar entradas manuales locales.
- Moderación centralizada, bloqueo/denuncia entre usuarios, consola Admin, roles, analítica global y estadísticas compartidas: backend con autorización, por ejemplo Firebase custom claims + Cloud Functions. El panel Admin incluido es solo diagnóstico del navegador y no concede privilegios.
- Marketplace de intercambios/regalos multiusuario: backend transaccional y prevención de duplicaciones. La tienda presente solo desbloquea cosméticos locales.
- Directos y vídeo: se muestran mediante enlaces o reproductores oficiales compatibles; no se aloja ni retransmite vídeo.

## Firebase
La versión conserva la configuración y los flujos existentes V3 para autenticación, amigos, chat privado, llamada individual y presencia, siempre que hayas aplicado las reglas indicadas en `FIREBASE_SETUP.md`. No sustituyas todas tus reglas actuales por fragmentos. Para los módulos nuevos no se añaden permisos amplios a RTDB.

## Datos y limitaciones
- Los datos de Infinity V4 se guardan en `localStorage` del navegador actual. No se sincronizan con otros dispositivos. Usa Exportar V4 para guardar una copia.
- La puntuación y los logros locales no son clasificaciones verificadas.
- Los ocho títulos nuevos son prototipos jugables pequeños, no juegos comerciales completos.
- El editor Studio crea mapas de casillas y fichas narrativas; no exporta todavía juegos completos.
- El test de reacción mide el navegador y puede variar por hardware, pantalla y navegador.
- La latencia manual no es un ping de servidor. El navegador no puede medir FPS de otros juegos ni cambiar drivers o ajustes de Windows.
- El modo offline depende de la caché PWA; Firebase, llamadas, YouTube y contenidos remotos necesitan conexión.
