DRIUK GAMING HUB 6.0 — INFINITY UNIVERSE
PUBLICACIÓN EN GITHUB PAGES

1. Haz una copia de tu repositorio actual antes de actualizar.
2. Descomprime Driuk_Gaming_Hub_6.0_GitHub_Pages.zip.
3. Sube TODO el contenido directamente a la raíz del repositorio de GitHub Pages.
4. Comprueba que index.html está en la raíz y conserva assets/, optimizer/, manifest.webmanifest y service-worker.js.
5. Publica GitHub Pages y abre la web mediante HTTPS.
6. Pulsa “Driuk OS 6.0”. Ctrl+K abre la Command Palette.

NOVEDADES 6.0
- Se conserva el contenido de V5.5 y se mantienen los datos guardados bajo la clave local driuk_infinity_v5_state.
- Perfil 2.0, logros, misiones diarias e Infinity City 2.0.
- Arcade 6.0 con 2048, Penalty Challenge y Reflex Arena jugables.
- Game Studio 4.0: mapa 10x10, paleta, deshacer, guardar y JSON de importación/exportación.
- Replay Studio 3.0: marcadores de vídeo/audio por tiempo y exportación EDL JSON.
- Academy 3.0, Creator Hub 5.0, Tools 5.0, Themes, Events, Music Studio 2.0, Data Lab 2.0 y Developer.
- Online Roadmap para distinguir claramente servicios locales de los que necesitan backend.
- Driuk Cloud exporta versión 60 e importa copias V5, V5.5 y V6.0.

JUEGOS Y CONTENIDO
- Se conservan los juegos y prototipos de V5.5 integrados en index.html.
- Se añaden tres minijuegos completos de navegador en Driuk Arcade 6.0: 2048, Penalty Challenge y Reflex Arena.
- Los juegos antiguos y los prototipos siguen disponibles desde Launcher/Nuevos juegos.
- Los módulos adicionales están integrados en index.html; no dependen de páginas HTML de juegos separadas.

DATOS Y COMPATIBILIDAD
- La clave de localStorage V5.5 se mantiene para no perder la información que ya hubiera en este mismo navegador y dominio.
- Los datos son locales al navegador/dispositivo. Exporta una copia desde Driuk Cloud antes de borrar datos, cambiar de navegador o migrar de dominio.
- Importa una copia V5 o V5.5 desde Driuk Cloud 6.0 para migrar datos a la estructura nueva.
- La copia V6.0 incluye los módulos locales, perfiles, proyectos y preferencias.

QUÉ FUNCIONA LOCALMENTE
- OS, ventanas, accesos rápidos, búsqueda de comandos, Focus y Workspaces anteriores.
- Perfil local, logros calculados, misiones, ciudad, minijuegos, mapas, EDL, cursos, Creator Hub, calculadoras, temas, eventos, secuencias de audio y estadísticas.
- Exportación/importación de copias JSON; proyectos de Game Studio y datos Replay en JSON/EDL.
- Driuk Optimizer sigue como aplicación independiente para Windows. Se conservan el instalador y el portable originales.

QUÉ NECESITA BACKEND / INTEGRACIÓN
- Multiplayer sincronizado, cuentas, autenticación, amigos, mensajes, Social, voz WebRTC, Cloud multi-dispositivo, perfiles públicos, Workshop público, Marketplace compartido, torneos oficiales, rankings verificados, Clubs online y visitas a proyectos de otros usuarios.
- IA generativa: backend/Cloud Function con clave privada; no guardes claves en index.html ni en GitHub Pages.
- News automática y retransmisiones: fuentes autorizadas e integración con el proveedor.
- Admin real: permisos comprobados en servidor y reglas estrictas.
- No se deben presentar puntuaciones locales como clasificaciones oficiales ni un código de invitación como sala sincronizada.

Driuk Optimizer
- Se conserva Driuk_Optimizer_3.0.4.exe y optimizer/Driuk_Optimizer_Portable_3.0.4.exe sin modificaciones.
- El navegador puede importar informes JSON, pero no puede aplicar optimizaciones de Windows.

SEGURIDAD
- No introduzcas claves privadas en index.html.
- No abras reglas Firebase para permitir lectura/escritura pública de perfiles, chats o datos personales.
- El panel local no concede privilegios remotos.
- Revisa las reglas y la configuración del backend antes de activar cualquier servicio compartido.

PWA / CACHÉ
- El Service Worker usa la caché driuk-infinity-v60-shell e invalida cachés anteriores al activarse.
- Firebase, servicios externos y funciones online necesitan conexión.
