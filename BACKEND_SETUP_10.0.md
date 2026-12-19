# Driuk Gaming Hub 10.0 — backend e integraciones pendientes

La entrega está preparada para GitHub Pages y conserva el funcionamiento local. No incluye credenciales, despliegue de servidor ni un servicio online activado.

## Requieren backend
- Cuentas, autenticación, sesiones, perfiles sincronizados y permisos.
- Mensajería, amigos en línea, feed social, grupos, moderación, bloqueos y denuncias.
- Multiplayer, salas, matchmaking, reconexión, espectadores y validación de resultados.
- Clasificaciones globales y resultados verificados.
- Cloud, sincronización, conflictos remotos y almacenamiento compartido.
- Marketplace, vendedores, descargas controladas, reclamaciones y licencias comerciales.
- Torneos multiusuario, notificaciones online y eventos comunitarios.

## Requieren APIs externas
- Proveedores de IA: usar servidor intermediario; nunca poner claves privadas en el JavaScript.
- YouTube/Twitch/OBS y otros servicios: OAuth/autorización y APIs oficiales.
- GitHub: tokens limitados y servicio intermediario cuando se necesite acceso privado.

## Requieren aplicación nativa
- Detección completa de hardware, lectura de sensores y datos de GPU/CPU.
- Parámetros de lanzamiento, acceso a archivos del juego y operaciones de Windows.
- Diagnósticos de red que el navegador no puede realizar con libertad.
- Integración con Driuk Optimizer: se mantiene como producto independiente para Windows.

## Arquitectura recomendada
1. API gateway y autenticación con sesiones seguras.
2. Base de datos con aislamiento por usuario, equipo, juego y proyecto.
3. Almacenamiento de objetos con verificación de formato, tamaño y hash.
4. Colas de tareas y servicio de eventos.
5. Moderación, reportes, bloqueo y apelaciones.
6. Límites de frecuencia, protección contra spam y validación de entradas.
7. Copias de seguridad y migraciones reversibles.
8. Auditoría que no almacene contraseñas, tokens ni datos privados innecesarios.

## Estado de esta entrega
El ZIP incorpora pantallas preparatorias y prototipos locales. No hay cuentas reales, chat real, multiplayer online, ranking global, compras, nube, integración con IA ni control remoto de Windows configurados.
