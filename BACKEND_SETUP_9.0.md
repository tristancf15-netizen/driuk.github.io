# INFINITY NEXUS 9.0 — arquitectura de servicios y backend

La entrega sigue funcionando como sitio estático en GitHub Pages para las funciones locales. Este documento describe lo que aún necesita infraestructura; no se ha conectado una base de datos ni se han habilitado cuentas reales.

## Servicios que requieren backend
- Autenticación, perfiles online, sesiones y permisos.
- Social, mensajes, equipos, clubes y moderación multiusuario.
- Multiplayer, salas, matchmaking, sincronización y validación de resultados.
- Driuk Cloud, carpetas compartidas, versionado remoto y cuotas.
- Marketplace, Creator Exchange, publicación y almacenamiento de paquetes.
- Esports, torneos, inscripción, árbitros y resultados verificables.
- Notificaciones online, estados de servicios, feeds y actividad compartida.

## Arquitectura recomendada
1. API gateway y autenticación con sesiones seguras.
2. Base de datos con aislamiento por usuario, equipo y proyecto.
3. Almacenamiento de objetos con validación de formato, tamaño y hash.
4. Colas de tareas para procesamiento asíncrono.
5. Servicio de eventos con permisos y retención limitada.
6. Auditoría y registros sin credenciales ni datos sensibles.
7. Moderación, reportes, bloqueo y procedimientos de apelación.
8. Reglas de seguridad revisadas antes de publicar.

## Integraciones externas
- La IA requiere conectar un proveedor/modelo real a través de un servidor seguro.
- YouTube/Twitch requieren autorización oficial y respetar los permisos concedidos.
- OBS requiere configurar y autorizar su interfaz local; una página estática no controla automáticamente el PC.
- El acceso a hardware y Windows requiere un programa local autorizado.
- Driuk Optimizer permanece como aplicación Windows independiente. La web no modifica Windows ni reemplaza ese programa.

## Seguridad y privacidad
- No incluir claves privadas en JavaScript del navegador.
- Validar todo archivo importado en el servidor y en el cliente.
- Utilizar control de acceso por recurso, no solo por pantalla.
- Aplicar límites de tamaño, frecuencia y uso.
- Mantener copias restaurables y migraciones reversibles.
- Separar datos personales, datos públicos y datos de equipo.
- No publicar contenido sin autorización explícita.

## Estado de esta entrega
El ZIP no contiene credenciales, reglas abiertas ni un backend configurado. Las funciones online aparecen como requisitos y pantallas de preparación, no como servicios operativos.
