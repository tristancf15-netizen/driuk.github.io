DRIUK GAMING HUB 6.0 — FIREBASE / BACKEND

La versión 6.0 mantiene el modo local-first y no activa por sí sola cuentas, Social, multiplayer real o sincronización Cloud.

Antes de implementar servicios online:
1. Usa Firebase Authentication o un proveedor compatible para cuentas reales.
2. Diseña colecciones por usuario y valida en reglas que cada usuario lea/escriba solo lo permitido.
3. Para chat, clubs, marketplace y workshop aplica moderación, límites de frecuencia, validación de tamaño/tipo y reportes.
4. Para puntuaciones y torneos, valida resultados en servidor; no confíes en valores enviados por el cliente.
5. Para IA, coloca claves privadas en Cloud Functions/servidor, nunca en index.html.
6. Para partidas en tiempo real evalúa WebSocket/WebRTC, señalización, reconexión y protección frente a manipulación.
7. Prueba las reglas con el emulador y conserva copias previas. No sustituyas reglas existentes con permisos públicos.

Los archivos FIREBASE_RULES_FRAGMENT*.json y la documentación histórica V3/V4/V5/V5.5 se conservan como referencia. No se han ampliado permisos ni modificado para abrir acceso público.

FUNCIONES LOCALES YA DISPONIBLES
- Perfil y progreso local, logros, misiones, proyectos Game Studio, EDL Replay, cursos, Creator Hub, eventos y preferencias.
- Importación y exportación local JSON.

FUNCIONES QUE REQUIEREN BACKEND
- Usuarios, amigos, mensajes, Social, salas online, voz, Cloud, Workshop público, Marketplace multiusuario, rankings, torneos verificados, clubs y Admin.
