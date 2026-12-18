DRIUK GAMING HUB 5.5 — NOTAS DE INTEGRACIÓN FIREBASE

Esta actualización mantiene los SDK y la configuración Firebase que ya existían en V5. No sustituye tu firebaseConfig ni las reglas actuales.

Funciones V5.5 que funcionan sin backend
- OS, Workspaces, Focus, Command Palette.
- Backlog, Infinity City local, Game Studio scenes, Replay EDL local.
- Minijuegos, mascotas, Career Lab, Music Studio.
- Herramientas, importación local de informes, Time Capsule y Showcase.
- Copias JSON locales.

Servicios que requieren backend antes de mostrarlos como online
1. Shared Play / Multiplayer: colección de salas con control de anfitrión, membresía, invitaciones de un solo uso, caducidad, validación de versión de juego y reglas para que cada participante lea/escriba solo su sesión.
2. Voz grupal: señalización WebRTC, TURN y, para grupos grandes, SFU; permisos explícitos de micrófono, bloqueo/denuncia y moderación.
3. Cloud Sync: guardar copias por UID con límites, versiones, control de conflictos y reglas que impidan acceso cruzado.
4. Social/Clubs/Workshop/Marketplace/Arena: reglas por propietario/miembro, moderación, límites antispam, verificación de resultados y auditoría.
5. Driuk AI: Cloud Function o backend intermediario. La clave del proveedor de IA debe permanecer en variables de entorno del servidor, nunca en index.html.
6. Admin: roles verificados por backend (custom claims o roles protegidos), MFA para administradores y registro de acciones. Ocultar la interfaz no es seguridad.

No se han añadido reglas Firebase nuevas ni se han abierto rutas. No pegues este documento en la consola como reglas. Conserva tus reglas actuales; antes de habilitar una función remota, diseña y prueba sus reglas con Emulator Suite y cuentas de prueba.

Dominio
- Autoriza el dominio exacto de GitHub Pages en Firebase Authentication.
- Las llamadas requieren HTTPS y permisos del navegador. Comprueba el coste y la región de TURN/SFU.

Migración de copias
- El importador V5.5 acepta copias con formato driuk-infinity-backup y version 5 o 55.
- Exporta una copia V5 antes de actualizar y guarda otra copia V5.5 después.
