# Driuk Gaming Hub 6.5 — Firebase / Backend

## Estado de esta entrega
La 6.5 es local-first. No activa cuentas, Social, chat, multiplayer, Cloud remoto, Workshop público, Marketplace compartido, rankings verificados ni administración remota. Network Hub solo conecta datos del navegador actual.

## Antes de activar servicios online
1. Configura Firebase Authentication con proveedores y controles apropiados.
2. Diseña reglas Firestore/Realtime Database de mínimo privilegio y prueba lecturas/escrituras por UID.
3. Mantén claves privadas de IA y credenciales de servidor en Cloud Functions/servidor, nunca en `index.html`.
4. Añade límites de publicación, moderación, bloqueo, reportes y políticas de retención antes de abrir Social/Workshop.
5. Para partidas en tiempo real, implementa señalización, autenticación, validación de resultados y límites de salas en backend.
6. Para Cloud, crea un esquema versionado, exportación, restauración y resolución de conflictos.

## Seguridad
No sustituyas reglas seguras por permisos públicos para hacer que la interfaz parezca online. Los módulos de interfaz no son un control de acceso. Los archivos Firebase históricos se conservan sin ampliación permisiva.

## Datos locales
Driuk conserva `driuk_infinity_v5_state` para compatibilidad local. Driuk Cloud/Archive genera backups con `format: driuk-infinity-backup` y `version: 65`; se aceptan versiones 5, 55, 60 y 65.
