# Configuración de amigos, chat privado y llamadas

El `index.html` ya incluye la interfaz y la lógica cliente para solicitudes de amistad, mensajes privados y llamadas de audio. La página utiliza el proyecto Firebase que ya aparece en su configuración (`driuk-web-fcabd`).

**No se han modificado ni sustituido las reglas actuales de tu base de datos.** Antes de activar estas funciones, integra las ramas del archivo `FIREBASE_RULES_FRAGMENT.json` en las reglas existentes de Realtime Database.

## 1. Reglas de Realtime Database

1. Abre Firebase Console y selecciona el proyecto `driuk-web-fcabd`.
2. Entra en **Realtime Database → Rules**.
3. Haz una copia de las reglas que ya tienes.
4. Abre `FIREBASE_RULES_FRAGMENT.json` y añade sus ramas (`userHandles`, `publicProfiles`, `friendRequests`, `friends`, `friendChats`, `calls` y `callInvites`) dentro del objeto `rules` actual.
5. Conserva las demás ramas que ya use la web, como `users`, publicaciones, chat global, puntos, etc. **No reemplaces todo el documento por el fragmento**, porque podrías dejar de dar acceso a funciones antiguas.
6. Guarda y prueba con dos cuentas de prueba distintas.

El fragmento está pensado para la estructura que genera este `index.html`: cada solicitud apunta a la cuenta receptora, las amistades se guardan en ambos sentidos y la ruta del chat usa los UID ordenados como dos segmentos (`friendChats/UID_A/UID_B`). Las reglas limitan la lectura del chat y la señalización de llamadas a las dos cuentas que forman la amistad.

**Aviso de seguridad:** en Realtime Database, los permisos concedidos en una ruta superior también se aplican a sus descendientes. Si tus reglas actuales contienen un `.read: true` o `.write: true` general en la raíz (o una ruta superior), ese permiso amplio prevalece y el nuevo fragmento no lo puede restringir. Revisa las reglas existentes antes de publicar y elimina los permisos globales abiertos de forma planificada, manteniendo las autorizaciones específicas que necesitan las demás secciones de la web.

## 2. Autenticación y dominio

La web necesita que Firebase Authentication admita el método que ya usa el formulario de la página (correo y contraseña). En **Authentication → Settings → Authorized domains**, añade el dominio exacto en el que publiques GitHub Pages, por ejemplo `TU_USUARIO.github.io`, o tu dominio personalizado.

## 3. Permisos de micrófono

Las llamadas requieren que los dos usuarios acepten la llamada y permitan el acceso al micrófono. GitHub Pages sirve la web mediante HTTPS, requisito de los navegadores para `getUserMedia`.

En la llamada se ofrece:
- Selector del micrófono disponible en ese navegador.
- Silenciar y volver a activar el micrófono.
- Colgar la llamada.

La función es **solo de audio**. La aplicación no solicita cámara y el código de la web no graba ni guarda el audio. El navegador puede mostrar un indicador de micrófono activo mientras la llamada está conectada.

## 4. Redes que necesitan TURN

La negociación usa servidores STUN públicos para intentar conectar directamente. En algunas redes, NAT o cortafuegos estrictos, STUN no basta y la llamada puede quedarse en “Conectando” o fallar. En ese caso necesitas un servicio TURN.

El código admite añadir una configuración TURN en `DRIUK_RTC_CONFIG`, en el bloque de JavaScript de amigos y llamadas, mediante `window.DRIUK_TURN_SERVERS`. Ejemplo de forma (sustituye los valores por credenciales de un proveedor TURN):

```js
window.DRIUK_TURN_SERVERS = [
  {
    urls: "turn:SERVIDOR_TURN:3478",
    username: "USUARIO_TEMPORAL",
    credential: "CREDENCIAL_TEMPORAL"
  }
];
```

No publiques credenciales TURN permanentes en un repositorio público. Es preferible que el proveedor genere credenciales temporales desde un backend.

## 5. Comprobación

- Crea o utiliza dos cuentas de prueba.
- Asegúrate de que ambas tengan un `@handle` único y visible.
- Envía una solicitud desde una cuenta y acéptala desde la otra.
- Comprueba que ambas aparecen en la lista de amigos.
- Abre el chat, intercambia mensajes y cierra/reabre para confirmar que persisten.
- Inicia una llamada, elige el micrófono, comprueba silencio/desilencio y cuelga desde ambos lados.

Si la lista de amigos o el chat muestran `PERMISSION_DENIED`, revisa que hayas fusionado las reglas y no sustituido otras ramas existentes. Si el chat funciona pero la llamada no establece audio, revisa permisos, dominio HTTPS y necesidad de TURN.
