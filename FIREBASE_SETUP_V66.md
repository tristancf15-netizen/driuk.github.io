# Firebase y futuras funciones online — Driuk Gaming Hub 6.6

La 6.6 amplía funciones locales y prepara integraciones, pero no activa por sí sola cuentas, Social, partidas multijugador, sincronización entre dispositivos ni administración remota.

## Requisitos para activar servicios online
1. Crear un proyecto Firebase separado para producción.
2. Configurar Authentication con proveedores y controles adecuados.
3. Configurar Firestore con reglas por usuario y rol; denegar lectura/escritura pública por defecto.
4. Usar Cloud Functions o un backend propio para validar resultados, permisos, moderación y operaciones sensibles.
5. Mantener las claves privadas y secretos exclusivamente en el servidor. La configuración pública del SDK no sustituye las reglas de seguridad.
6. Activar App Check cuando corresponda y revisar límites de uso.
7. Implementar exportación y borrado de datos, retención y recuperación de cuenta.
8. Probar reglas con Emulator Suite antes de desplegar.

## Servicios que requieren backend
- Cuentas, perfiles públicos y sesiones.
- Cloud Sync y copias remotas.
- Multiplayer y presencia en tiempo real.
- Social, mensajes, clubes y Workshop público.
- Rankings verificados, Arena y moderación.
- Driuk Admin remoto y servicios de IA.

## Funciones locales de la 6.6
Game Studio, Replay EDL, sprites, mapas, storyboard, guiones, subtítulos, catálogo de assets, backups y Network Core local funcionan en el navegador. No requieren credenciales Firebase.

No se han relajado las reglas Firebase existentes ni se han añadido permisos públicos nuevos en este paquete.
