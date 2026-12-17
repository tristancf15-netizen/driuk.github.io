# Driuk Gaming Hub — edición preparada para GitHub Pages

## Qué incluye

- `index.html`: página principal completa. Los tres juegos están incrustados dentro del propio código HTML como datos integrados y se abren en paneles internos:
  - LITORAL 89
  - VÉRTICE: El Pulso de las Dos Mareas
  - Último Minuto: El Nueve Improbable
- `assets/camara.webp`: imagen usada por la página.
- `Driuk_Optimizer_3.0.4.exe`: descarga del instalador de Driuk Optimizer.
- `optimizer/Driuk_Optimizer_Portable_3.0.4.exe`: descarga de la versión portable.
- `FIREBASE_SETUP.md` y `FIREBASE_RULES_FRAGMENT.json`: instrucciones y fragmento de reglas para habilitar amigos, chat privado y llamadas.

## Juegos integrados

Los tres juegos se ejecutan dentro de la web. No hay carpeta `juegos/`, archivos HTML de juego separados ni botones para descargar esos juegos. Cerrar el panel del juego vacía el `iframe` y detiene su ejecución; los guardados locales del juego se mantienen en el navegador cuando el propio juego los utiliza.

**Último Minuto** es el único de los tres juegos al que se le ha añadido la historia aleatoria y la carrera infinita: cada temporada genera un arco narrativo diferente, aparecen acontecimientos aleatorios y la carrera puede continuar con nuevas temporadas conservando la plantilla, estadísticas e historial de carrera.

El minijuego de **Baloncesto Triples** ahora muestra un lanzamiento con trayectoria hasta el aro. Solo suma tres puntos cuando el balón llega a la zona de enceste; los lanzamientos que no entran se registran como fallo.

## Publicación en GitHub Pages

1. Descomprime este ZIP.
2. Sube **el contenido de esta carpeta** a la raíz del repositorio de GitHub Pages. `index.html` debe quedar en la raíz, no dentro de una carpeta adicional.
3. Conserva la carpeta `assets/`, la carpeta `optimizer/` y los dos ejecutables en sus rutas y nombres.
4. En GitHub, abre **Settings → Pages** y selecciona la rama y la carpeta raíz que utilices para publicar.
5. Abre el sitio HTTPS publicado y prueba las tarjetas de los tres juegos.

No subas los juegos como archivos adicionales: ya están dentro de `index.html`. El Optimizer no está incrustado ni modificado; mantiene sus dos descargas independientes.

## Amigos, mensajes y llamadas

La interfaz y el código cliente están incluidos. Para que las funciones funcionen entre cuentas, debes fusionar el fragmento de reglas de Firebase con las reglas actuales y autorizar el dominio de GitHub Pages en Firebase Authentication. Sigue `FIREBASE_SETUP.md` antes de probarlas.

Las llamadas son de audio, con micrófono seleccionable, silencio/desilencio y opción de colgar. El navegador pedirá permiso para usar el micrófono. La web no graba ni guarda el audio. Los mensajes privados se guardan en Firebase; las reglas limitan su lectura a los dos participantes, pero no es cifrado de extremo a extremo y el administrador del proyecto puede acceder a la base de datos. Algunas redes necesitan un servicio TURN para establecer la conexión; la web incluye STUN como primera opción.

## Importante

- No se ha modificado el contenido de los ejecutables del Optimizer.
- No se han incluido archivos de juego externos.
- No se han sustituido tus reglas existentes de Firebase: el fragmento se entrega separado para fusionarlo de forma segura.
- Los datos de mensajes y solicitudes pasan por tu Firebase. Comprueba las reglas y la configuración antes de anunciar la función como disponible para todos.
