DRIUK GAMING HUB 7.0 — NOTAS DE FIREBASE Y BACKEND

La 7.0 mantiene GitHub Pages como alojamiento estático. El Network Core añadido en esta versión es un bus de eventos local: no proporciona comunicación entre navegadores ni usuarios.

Servicios que necesitarían backend: autenticación, perfiles remotos, Social, mensajes, presencia, Multiplayer en tiempo real, Cloud sync, Workshop público, Marketplace compartido, rankings verificados y Admin.

Recomendaciones de seguridad:
- No incluir service-account keys, API keys privadas ni secretos en index.html o en el repositorio público.
- Aplicar reglas Firestore/Realtime Database de mínimo privilegio y validar permisos del lado del servidor.
- Separar roles de usuario, moderador y administrador.
- Validar puntuaciones en servidor: no confiar en resultados enviados por el cliente.
- Añadir límites contra spam, moderación, bloqueo, denuncias y registro de acciones administrativas.
- Establecer reglas de retención, exportación y eliminación de datos.
- Mantener perfiles privados por defecto y permitir controles de contacto.
- Probar reglas con emuladores antes de habilitar servicios públicos.

No se han abierto reglas existentes ni se ha habilitado un backend remoto en este ZIP. Las interfaces online muestran explícitamente que requieren infraestructura.
