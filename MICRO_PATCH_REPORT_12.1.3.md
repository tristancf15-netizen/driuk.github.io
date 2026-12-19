# Driuk Gaming Hub 12.1.3 — Microparche de pulido

## Base y criterio

Construido directamente sobre el paquete 12.1.2. Cambio no destructivo: se conservan los juegos, módulos, pantallas y registros históricos. No se eliminan ni reescriben propuestas, mensajes, perfiles ni actividad de Firebase.

## Cambios

- **Propuestas:** se añade un bloqueo interno adicional contra llamadas simultáneas; el botón queda deshabilitado durante el envío y vuelve a habilitarse tanto si Firebase confirma como si devuelve un error.
- **Propuestas:** el último envío confirmado se guarda localmente durante cinco minutos, asociado al UID de la cuenta en ese navegador. Esto evita que una recarga inmediata reinicie el cooldown en ese mismo navegador. El guardado local puede no estar disponible en navegadores con almacenamiento bloqueado.
- **Propuestas:** clics repetidos reciben feedback inline; se normaliza visualmente el autor canónico, sin alterar los campos históricos de Firebase.
- **Web Latency Check:** el estado inicial pasa de «— ms» a «Sin medir todavía»; se anuncia el progreso y se detiene una medición HTTP que tarde más de ocho segundos. Sigue midiendo la respuesta HTTP del sitio, no el ping del juego.
- **Publicación:** versión, manifiesto, README, changelog y caché PWA actualizados a 12.1.3 / v1213.

## Datos y límites

Los cuatro registros antiguos de «Pasar Cosas De Videjuegos Convertidas A La WEB» se conservan: son datos históricos y no se deduplican ni borran desde el cliente. La normalización del nombre es de presentación.

El cooldown de cinco minutos es una protección de interfaz local por cuenta y navegador; no impide que la misma cuenta envíe desde otro dispositivo o navegador. Para enforcement global hacen falta reglas/función backend de Firebase. No se ha ejecutado una transacción real en el proyecto Firebase, por lo que la confirmación del nuevo flujo requiere una prueba autenticada en el sitio desplegado.

## Validación

Las comprobaciones de esta entrega son estáticas/locales: sintaxis JavaScript, JSON, HTML, rutas de caché e integridad del ZIP. No equivalen a una prueba en GitHub Pages ni a una verificación de Firebase real.
