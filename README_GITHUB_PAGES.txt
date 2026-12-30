DRIUK GAMING HUB 12.3.0 — TURBO ARENA

Versión actual basada en 12.2.0. Conserva CS2 INTEL HUB, los módulos y los nueve juegos anteriores, y añade DRIUK TURBO ARENA como décimo juego incrustado en index.html. El modo de entrenamiento funciona sin backend; las salas privadas online requieren fusionar las reglas Firebase incluidas.

DRIUK GAMING HUB 12.2.0 — CS2 INTEL HUB

Esta versión parte directamente de Driuk Gaming Hub 12.1.7. Añade CS2 INTEL HUB con noticias y guías integradas, y conserva los nueve juegos anteriores, módulos, OS web, catálogo, estructura histórica y datos persistentes.

JUEGOS INTEGRADOS
- LITORAL 89
- VÉRTICE
- ÚLTIMO MINUTO
- VECTOR BREACH
- ISLA EN SOMBRA
- BRUMA: EL GRAN ESCAPE
- DRIUK BOX ARENA (nuevo en 12.1.6)
- DRIUK DUO FRONTIER (nuevo en 12.1.6)
- DRIUK RIFT RUMBLE (nuevo en 12.1.7)
- DRIUK TURBO ARENA (nuevo en 12.3.0)

DRIUK BOX ARENA — CLASIFICATORIA
Duelo 1v1 simulado al mejor de cinco rondas contra un rival IA. Incluye movimiento, apuntado, disparo, recarga, paneles construibles, edición de paneles propios, materiales limitados, salud/escudo, temporizador, resultado de serie y puntos/rangos originales de Driuk. Controles de teclado/ratón y botones táctiles. La clasificación se guarda en el navegador; no hay cola online, rivales humanos ni rango oficial de Epic Games.

DRIUK DUO FRONTIER — REENTRADA CLASIFICATORIA
Modo de supervivencia simulado por dúos: controlas a un personaje acompañado por un aliado IA frente a cinco dúos rivales IA. Incluye suministros de munición, salud, escudo y enlace; zona segura dinámica; combate; ayuda/reanimación del compañero; una carga inicial de reentrada por equipo y cargas adicionales mediante módulos de enlace; resultado por puesto y rangos locales propios de Driuk. Controles de teclado/ratón y táctiles. No hay jugadores remotos, matchmaking ni multijugador online.

RANGOS Y PUNTUACIÓN
Ambos juegos comparten una escala de rangos propia de Driuk, pero mantienen puntos y récords separados. Los datos se guardan en localStorage en el navegador actual; no se sincronizan entre dispositivos ni representan un ranking global. Si el almacenamiento está bloqueado, los modos siguen pudiendo jugarse, pero la persistencia puede no estar disponible.

IDENTIDAD Y PROPIEDAD INTELECTUAL
Los dos juegos utilizan nombres, código, diseño, mapas, personajes, arte vectorial, sonidos/interfaz y recursos originales de Driuk. La inspiración se limita a mecánicas generales de boxfight, construcción/edición, supervivencia por equipos y reentrada. No se incluyen logotipos, personajes, mapas, nombres de rangos exclusivos, interfaces, música, sonidos ni otros materiales de Fortnite/Epic Games. Esta separación reduce el riesgo de copiar elementos protegidos, pero no constituye una garantía jurídica frente a cualquier reclamación.

CÓMO SE EJECUTAN
Los diez juegos están integrados dentro de index.html como HTML autónomo codificado en el propio archivo. No necesitas instalar nada, descargar juegos adicionales ni cargar bibliotecas externas para ejecutarlos. Abre el catálogo y pulsa JUGAR EN LA WEB.

INSTALACIÓN EN GITHUB PAGES
1. Extrae el ZIP.
2. Sube el contenido a la raíz del repositorio de GitHub Pages.
3. Asegúrate de que index.html esté directamente en la raíz.
4. Espera a que GitHub Pages publique y abre el sitio.
5. Si el navegador conserva la PWA anterior, cierra las pestañas abiertas del sitio y vuelve a cargar; el Service Worker usa un caché versionado de 12.2.0 (v1220).

DOCUMENTACIÓN
- docs/MICRO_PATCH_REPORT_12.1.7.md: cambios, alcance y limitaciones.
- docs/REGRESSION_CHECKLIST_12.1.7.md: validaciones estáticas, de navegador y conservación de payloads.
- docs/MICRO_PATCH_REPORT_12.1.5.md y docs/REGRESSION_CHECKLIST_12.1.5.md: parche anterior.
- docs/REFACTOR_REPORT_12.1.md y docs/REGRESSION_CHECKLIST_12.1.md: auditoría de la refactorización de base.
- docs/SETUP_SPEC_12.1.md: datos conocidos de periféricos.
- docs/RELEASES_UPLOAD_GUIDE_12.1.md: publicación de descargas del Optimizer.
- docs/history/: roadmaps, changelogs, Firebase y documentación histórica conservada.
- CHANGELOG_12.1.txt: historial de cambios por versión.

DRIUK OPTIMIZER
El Optimizer sigue siendo una aplicación Windows independiente. No se incluye ni modifica su ejecutable en este ZIP. Para que los botones de descarga funcionen, publica los assets del Optimizer como un GitHub Release con los nombres indicados en docs/RELEASES_UPLOAD_GUIDE_12.1.md y optimizer/README_RELEASE_ASSETS.txt.

LIMITACIONES DE PRUEBA
Se han comprobado la sintaxis, el formato del ZIP, la apertura de DRIUK RIFT RUMBLE desde la tarjeta del Arcade y desde la biblioteca Infinity, los tres modos, selección de combatiente, controles de escritorio y táctiles, daño a ambos núcleos en Asalto al Núcleo y funcionamiento con localStorage bloqueado. No se ha certificado el despliegue en GitHub Pages, una conexión Firebase real, matchmaking online ni el rendimiento de todos los dispositivos físicos.


DRIUK RIFT RUMBLE — ARENA BRAWLER
Elige entre NOVA (equilibrada), BRONT (resistente y de corto alcance) o LYRA (ágil y de largo alcance). Incluye Prisma Central 3 vs 3 (recoge fragmentos y mantenlos), Supervivencia (todos contra todos con zona que se cierra) y Asalto al Núcleo 3 vs 3. Movimiento WASD/flechas, puntería con ratón, ataque continuo y habilidad suprema; en móvil hay cruceta, ataque y super. La temporada suma puntos y rangos propios locales. En esta versión los rivales y aliados son IA: no hay multijugador online ni matchmaking. No hay instalaciones ni archivos externos: el juego está dentro de index.html.

IDENTIDAD ORIGINAL
DRIUK RIFT RUMBLE utiliza nombres, combatientes, gráficos vectoriales, arenas, código y controles propios. La inspiración se limita al género de arena brawler y sus mecánicas generales; no incorpora personajes, mapas, nombres, logotipos, sonidos, música ni interfaces de Brawl Stars/Supercell. Esto reduce el riesgo de copiar elementos protegidos, pero no supone una garantía jurídica absoluta.


CS2 INTEL HUB — 12.2.0

- Apartado de noticias con estética negra y naranja, filtros por temática y enlaces directos a fuentes.
- Fechas exactas y separación entre anuncios oficiales, resultados, fichajes y registros técnicos no explicados públicamente.
- Apartado de guías con ocho tarjetas visuales y lectura ampliada dentro de la misma web.
- Las noticias son una selección editorial estática con corte de información al 30 de diciembre de 2026; no existe actualización automática.
- Las imágenes están incluidas localmente en assets/ y se almacenan en caché por el Service Worker.
- No se incluyen instrucciones para acceder o probar accesorios virtuales de armas ni recomendaciones de compra de esos artículos.

INSTALACIÓN EN GITHUB PAGES — 12.2.0

1. Extrae el ZIP.
2. Sube el contenido del ZIP a la raíz del repositorio de GitHub Pages.
3. Confirma que index.html está directamente en la raíz.
4. Publica el repositorio y abre la web mediante HTTPS.
5. Si ves la versión anterior, cierra las pestañas abiertas del sitio y vuelve a cargar para que el navegador instale el caché PWA v1220.

DOCUMENTACIÓN 12.2.0

- docs/MICRO_PATCH_REPORT_12.2.0.md: alcance y cambios realizados.
- docs/REGRESSION_CHECKLIST_12.2.0.md: validaciones estáticas y pruebas pendientes de navegador real.


DRIUK TURBO ARENA — 12.3.0

- Juego integrado en index.html: fútbol con coches 3D, entrenamiento IA y salas privadas 1v1/2v2 con amigos aceptados de Driuk.
- Personalización: 3 carrocerías/hitboxes, 16 colores, 78 ruedas y 7 estelas de turbo.
- Turbo máximo 100; 6 pads grandes (+100) y 36 pequeños (+12), que reaparecen de forma automática. Puedes conducir sin turbo; al impulsarte en el aire puedes ganar altura y volar.
- Conducción por el suelo y paredes laterales, sin adhesión al techo; salto de pared, salto aéreo adicional de 3 segundos y salto por contacto inferior con el balón. Airroll manual o automático.
- PINCH: golpe aéreo especial junto a una pared. El efecto de rotura/cinemática es local para quien lo activa y el balón conserva su trayectoria física.
- Controles: WASD/flechas; Shift turbo; espacio salto; Q/E Airroll manual. Mandos estándar: RT acelerar, LT frenar, A/✕ salto, X/□ turbo, B/○ y Y/△ Airroll. La compatibilidad depende de Gamepad API del navegador/controlador.

ACTIVAR LAS SALAS ONLINE

1. Publica el ZIP por HTTPS en GitHub Pages y asegúrate de que Firebase Authentication y Realtime Database ya están configurados en tu web.
2. Abre Firebase Console → Realtime Database → Rules.
3. Fusiona los tres nodos de docs/firebase/CAR_SOCCER_RULES_FRAGMENT.json (carSoccerProfiles, carSoccerInvites y carSoccerRooms) con las reglas actuales. No reemplaces el documento completo ni borres las reglas de cuentas, amistades, chat o llamadas.
4. Publica las reglas. Las salas solo permiten entrar a los usuarios invitados y aceptados por el sistema de amigos.
5. En Driuk, inicia sesión. Para 1v1 invita a un amigo; para 2v2 invita a tres amigos. Cada invitado abre el apartado Turbo Arena, pulsa Actualizar invitaciones y se une. El anfitrión inicia cuando la sala esté completa.
6. Si aparecen errores de permisos, revisa la fusión de reglas y no abras permisos globales de lectura/escritura como solución.

LIMITACIÓN ONLINE

La web estática se aloja en GitHub Pages y Firebase sincroniza salas/estado. El anfitrión actúa como autoridad de cliente para el balón; no existe un servidor dedicado anti-trampas. El progreso de rango sincronizado puede modificarse desde el navegador y no es una clasificación oficial/verificada. Entrenamiento con IA funciona sin esta configuración.

INSTALACIÓN 12.3.0

1. Extrae el ZIP y sube su contenido a la raíz del repositorio GitHub Pages.
2. Conserva todos los archivos y carpetas, y confirma que index.html queda en la raíz.
3. Publica por HTTPS. El Service Worker usa el caché v1230; si se queda una versión antigua, cierra las pestañas de Driuk y vuelve a cargar.
4. La prueba automática de navegador real no pudo completarse durante la preparación del paquete; realiza las comprobaciones manuales de docs/REGRESSION_CHECKLIST_12.3.0.md.

DOCUMENTACIÓN 12.3.0

- CHANGELOG_12.3.0.txt
- docs/MICRO_PATCH_REPORT_12.3.0.md
- docs/REGRESSION_CHECKLIST_12.3.0.md
- docs/firebase/CAR_SOCCER_RULES_FRAGMENT.json
