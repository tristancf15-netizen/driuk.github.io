# Driuk Gaming Hub 12.1.7 — RIFT RUMBLE ARENA EXPANSION

## Base y alcance

- Base directa: `Driuk_Gaming_Hub_12.1.6_GitHub_Pages.zip`.
- Entrada de GitHub Pages: `index.html`.
- Tipo de cambio: ampliación aditiva; no se sustituyen ni recortan los ocho juegos anteriores.
- No se reescriben registros de Firebase, amigos, mensajes, propuestas ni historiales persistentes.

## Nuevo juego: DRIUK RIFT RUMBLE

Arena brawler original, autónomo y embebido en `index.html` como HTML codificado en Base64. No requiere ficheros HTML adicionales, bibliotecas, imágenes externas, instalación ni descargas.

### Combatientes

- **NOVA:** perfil equilibrado, proyectil rápido y daño medio.
- **BRONT:** alta resistencia y ataque de corto alcance en abanico.
- **LYRA:** movilidad alta, menor resistencia y disparo de largo alcance.

### Modos

- **Prisma Central (3 vs 3):** recoge fragmentos del centro, compite por alcanzar diez y mantener la ventaja durante la cuenta de control.
- **Supervivencia:** ocho combatientes en todos contra todos; la zona se reduce con el paso del tiempo y vence quien sobreviva.
- **Asalto al Núcleo (3 vs 3):** protege el reactor propio y dispara al núcleo rival.

### Controles y progreso

- Escritorio: WASD o flechas para moverse, ratón para apuntar, clic mantenido para atacar y espacio para activar la habilidad suprema cuando esté cargada.
- Móvil: cruceta direccional, botón ATAQUE y botón SUPER.
- Puntos de Rift y rangos locales propios; se guardan en `localStorage` si el navegador lo permite. Si el almacenamiento está bloqueado, las partidas siguen siendo jugables, pero el progreso no persiste.
- Los rivales y aliados son IA. No se simula la presencia de jugadores humanos. No hay matchmaking, PvP online, servidores de juego ni clasificación global.

## Integración

Registrado en el catálogo Arcade principal, favoritos, Driuk Launcher, biblioteca Driuk Infinity, continuar jugando/historial local, Driuk Party y selectores locales de torneo/equipo. La caché PWA cambia a `driuk-hub-refined-v1217-shell`.

## Propiedad intelectual

El juego utiliza nombre, personajes, paleta, gráficos vectoriales, escenario, código, textos e interfaz originales de Driuk. La inspiración se limita al género arena brawler y a mecánicas generales de partidas cortas, héroes con atributos distintos, combate con proyectiles y objetivos de arena. No incorpora personajes, mapas, logotipos, iconos, sonidos, música, textos ni interfaz de Brawl Stars/Supercell. La separación reduce el riesgo de copiar material protegido, pero no es una garantía legal absoluta ni sustituye una revisión jurídica de marca y presentación comercial.

## Conservación y validación

- Los ocho payloads de juego de 12.1.6 se conservan idénticos tras decodificar Base64.
- El nuevo payload coincide byte por byte con el HTML autónomo probado.
- Validación de sintaxis JavaScript, JSON, HTML, identificadores y estructura del ZIP.
- Chromium escritorio: selección de NOVA/BRONT/LYRA, inicio de Prisma Central, movimiento, disparo continuo y habilidad suprema; sin errores JavaScript.
- Chromium móvil (390 × 844): cruceta, ATAQUE y SUPER visibles y operativos; sin errores JavaScript.
- Asalto al Núcleo: probado también desde el lanzador de Driuk Infinity dentro del `iframe`; los indicadores bajaron de 520/520 a 472/448 durante la prueba, confirmando daño a ambos núcleos.
- Prisma Central: probado desde la tarjeta del Arcade; Supervivencia y Asalto al Núcleo, selección de combatiente y controles, probados en la página autónoma.
- `localStorage` bloqueado: el juego inicia y se puede jugar; la persistencia del progreso queda deshabilitada sin romper la partida.
- Lanzamiento integrado comprobado desde la tarjeta Arcade y desde la biblioteca Infinity, utilizando el payload Base64 dentro de `index.html`.
- Los ocho payloads anteriores comparados byte por byte tras decodificar Base64; el nuevo payload coincide byte por byte con el HTML de desarrollo probado.
- Cinco scripts inline de la página y el script del juego pasan `node --check`; los 23 JSON/manifiestos son válidos y no hay IDs HTML duplicados.
- ZIP final comprobado con `unzip -t`; se han excluido capturas, prototipos y scripts de prueba.
- No se ha certificado el despliegue real en GitHub Pages, el rendimiento de todos los dispositivos, Firebase real ni funciones online (no incluidas).

## Driuk Optimizer

Sigue siendo una aplicación Windows independiente. No se incorpora ni modifica su ejecutable en este paquete web.
