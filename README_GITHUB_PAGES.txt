# Driuk Gaming Hub 3.0 — GitHub Pages

## Publicación
1. Descomprime este ZIP.
2. Sube el contenido de esta carpeta a la raíz del repositorio de GitHub Pages; `index.html` debe quedar en la raíz.
3. Mantén `assets/`, `optimizer/`, `manifest.webmanifest` y `service-worker.js`.
4. Activa GitHub Pages y abre la dirección HTTPS.

## Incluido
- `index.html`: portal completo y los tres juegos originales incrustados más cinco minijuegos nuevos (Racing, Aim Challenge, Football, Survival y Tactics) definidos dentro del propio código. No se suben archivos HTML de juegos por separado.
- `assets/camara.webp` e iconos PWA SVG/PNG.
- PWA instalable y caché offline de la interfaz y recursos estáticos.
- Driuk Universe: XP, monedas, niveles, misiones, logros, cosméticos, favoritos, notificaciones y copias de seguridad locales.
- Competitive: creación local de torneos/equipos y estadísticas personales. Los datos no son rankings globales.
- Creator Hub: lista local de clips destacados y acceso al Creator Studio/feed existente.
- Tools Lab: latencia HTTP del propio sitio, Crosshair Lab, PC Setup y accesos al FPS Tracker, conversor de sensibilidad y checklist.
- Driuk Optimizer instalador y portable como descargas independientes de Windows. No están incrustados ni modificados.

## Qué necesita Firebase
- El registro/inicio de sesión, solicitudes, lista de amigos, chat privado y llamadas de audio individuales dependen de la configuración de Firebase ya existente.
- Fusiona `FIREBASE_RULES_FRAGMENT.json` (amigos/chat/llamadas de la versión anterior) y `FIREBASE_RULES_FRAGMENT_V3.json` (presencia de amigos) dentro de las reglas actuales. No reemplaces todas las reglas: conserva las ramas que use el resto de la web.
- Autoriza el dominio exacto de GitHub Pages en Firebase Authentication.
- Para llamadas entre redes restrictivas puede hacer falta TURN; credenciales permanentes no deben publicarse en GitHub.

## Límites deliberados de esta edición
- XP, monedas, logros, favoritos, eventos, encuestas, equipos y torneos se guardan localmente en este navegador. No se anuncian como sincronizados ni globales.
- La presencia usa la rama `presence` solo si fusionas las reglas y la conexión Firebase funciona. El estado Invisible se publica como desconectado para amigos que consulten esa rama, pero no oculta otras actividades de la cuenta.
- Esta edición mantiene llamadas individuales de audio. Las salas de voz grupales, llamadas multiusuario, mensajes grupales, archivos adjuntos, moderación/denuncias centralizadas y rankings/torneos globales requieren una capa backend y reglas específicas adicionales; no se simulan como si ya fueran servicios online.
- El test de latencia de Tools Lab mide la respuesta HTTP del propio dominio. No mide ping ICMP ni ping del servidor de un videojuego.
- El navegador no puede modificar Windows, drivers, FPS reales ni ajustes del sistema. Para ello se mantiene Driuk Optimizer como aplicación independiente.
- La caché offline no permite usar Firebase, llamadas ni contenidos remotos sin conexión.

## Datos y privacidad
Los módulos personales se guardan en `localStorage`. Usa el botón Exportar datos para crear una copia de seguridad antes de borrar los datos del navegador o cambiar de dispositivo. El chat privado existente se almacena en Firebase y no es cifrado de extremo a extremo.
