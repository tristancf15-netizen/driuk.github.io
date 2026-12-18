# Configuración de Firebase para Driuk Gaming Hub 3.0

La edición 3.0 conserva el sistema existente de Firebase para autenticación, amigos, mensajes privados y llamadas individuales. La presencia se añade como una rama separada.

## Reglas que debes fusionar
1. Haz una copia de seguridad de las reglas actuales de Realtime Database.
2. Añade las ramas de `FIREBASE_RULES_FRAGMENT.json` y `FIREBASE_RULES_FRAGMENT_V3.json` dentro del objeto `rules` existente.
3. No reemplaces el documento completo ni borres las ramas usadas por el feed, chat global, puntos, inventario, propuestas o torneos ya existentes.
4. Revisa permisos `.read` / `.write` amplios en la raíz: los permisos concedidos en una ruta superior no pueden restringirse desde rutas inferiores.
5. Añade tu dominio `TU_USUARIO.github.io` o dominio propio a Authentication → Authorized domains y habilita correo/contraseña si vas a usar ese método.

## Funciones sociales
- La web mantiene solicitudes, amistades aceptadas, chats privados uno a uno y llamadas de audio uno a uno.
- Las llamadas requieren HTTPS, permiso explícito de micrófono, STUN y en algunas redes un proveedor TURN.
- La rama `presence/$uid` registra el estado de conexión y última actividad. El estado «Invisible» se publica como desconectado para los amigos que consulten presencia. No oculta actividad en otros módulos ni sustituye los controles de privacidad de Firebase.
- No se incluyen salas de voz grupales ni llamadas mesh multiusuario.

## Funciones que siguen siendo locales
Progreso XP, monedas, logros, torneos, equipos, eventos, votaciones, clips destacados, setup y favoritos se guardan en el navegador. No publiques estos módulos como globales hasta añadir validación backend, límites antiabuso y reglas de lectura/escritura por usuario.

## Prueba recomendada
Prueba con dos cuentas de test: alta, inicio de sesión, handle, solicitud, aceptación, chat, llamada y estados de conexión. Verifica además que las ramas antiguas siguen funcionando antes de anunciar la actualización.

## Presencia opcional en 3.0
Añade también `FIREBASE_RULES_FRAGMENT_V3.json`. La lectura de `presence/$uid` está limitada al propietario y a usuarios que tengan una amistad registrada con esa cuenta. El estado «Invisible» se publica como offline. La presencia puede tardar unos segundos en reflejar la desconexión del navegador.

Los módulos XP, monedas, torneos, equipos, votaciones, eventos y clips destacados continúan siendo locales en esta versión; no añadas permisos abiertos para ellos.
