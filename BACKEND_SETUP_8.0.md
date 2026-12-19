# Driuk Gaming Hub 8.0 — guía de backend e integraciones

La entrega está preparada para GitHub Pages y por eso las funciones locales pueden funcionar sin servidor propio. Las funciones compartidas no se activan simplemente por añadir su interfaz.

## Servicios que requieren backend
- Identidad/cuentas, sesiones, recuperación de cuenta y permisos.
- Perfiles públicos, seguidores, feed, comentarios, chat, grupos, clubes y moderación.
- Multiplayer, salas, matchmaking, reconexión, sincronización de estado, validación de resultados y antiabuso.
- Arena online, inscripciones, resultados validados, árbitros y clasificaciones verificadas.
- Cloud remota, almacenamiento privado, sincronización entre dispositivos, versionado y recuperación.
- Workshop/Marketplace compartidos, subida/descarga, metadatos de licencia, moderación y reportes.
- Eventos colaborativos y notificaciones multiusuario.

## Integraciones externas
YouTube Data API, Twitch, Discord, OBS, almacenamiento externo y proveedores de IA necesitan credenciales y permisos adecuados. Las claves secretas nunca deben insertarse en `index.html` ni en archivos públicos de GitHub Pages. Usa un backend/proxy con secretos protegidos y políticas de acceso.

## Seguridad mínima antes de abrir un servicio público
1. Autenticación segura y gestión de sesiones.
2. Reglas de autorización en servidor, no solo controles visuales.
3. Validación de archivos y límites de subida.
4. Moderación, reportes, bloqueo y herramientas de abuso.
5. Copias de seguridad y procedimientos de restauración.
6. Registro de operaciones administrativas.
7. Minimización de datos y política de privacidad clara.
8. Revisión de licencias y derechos de los recursos compartidos.

## Arquitectura sugerida
- API de aplicación versionada.
- Base de datos para usuarios, perfiles, juegos, proyectos, publicaciones y torneos.
- Almacenamiento de objetos para recursos y copias.
- WebSocket o mecanismo equivalente para presencia y eventos en tiempo real cuando proceda.
- Cola de trabajos para transcodificación/render, escaneo y procesado de medios.
- Servicio de autenticación y roles.
- Panel de observabilidad y alertas.

## Funciones locales ya disponibles
El núcleo local, el catálogo de ideas, editores de prototipo, formularios, borradores, bibliotecas y exportaciones no necesitan backend. Driuk Optimizer sigue siendo una aplicación Windows independiente.
