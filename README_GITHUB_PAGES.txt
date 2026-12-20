DRIUK GAMING HUB 12.1.6 — COMPETITIVE DUO EXPANSION

Esta versión parte directamente de Driuk Gaming Hub 12.1.5. Amplía la web con dos modos clasificatorios originales y conserva los seis juegos integrados anteriores, los módulos, el OS web, el catálogo, la estructura histórica y los datos persistentes sin reescribirlos.

JUEGOS INTEGRADOS
- LITORAL 89
- VÉRTICE
- ÚLTIMO MINUTO
- VECTOR BREACH
- ISLA EN SOMBRA
- BRUMA: EL GRAN ESCAPE
- DRIUK BOX ARENA (nuevo en 12.1.6)
- DRIUK DUO FRONTIER (nuevo en 12.1.6)

DRIUK BOX ARENA — CLASIFICATORIA
Duelo 1v1 simulado al mejor de cinco rondas contra un rival IA. Incluye movimiento, apuntado, disparo, recarga, paneles construibles, edición de paneles propios, materiales limitados, salud/escudo, temporizador, resultado de serie y puntos/rangos originales de Driuk. Controles de teclado/ratón y botones táctiles. La clasificación se guarda en el navegador; no hay cola online, rivales humanos ni rango oficial de Epic Games.

DRIUK DUO FRONTIER — REENTRADA CLASIFICATORIA
Modo de supervivencia simulado por dúos: controlas a un personaje acompañado por un aliado IA frente a cinco dúos rivales IA. Incluye suministros de munición, salud, escudo y enlace; zona segura dinámica; combate; ayuda/reanimación del compañero; una carga inicial de reentrada por equipo y cargas adicionales mediante módulos de enlace; resultado por puesto y rangos locales propios de Driuk. Controles de teclado/ratón y táctiles. No hay jugadores remotos, matchmaking ni multijugador online.

RANGOS Y PUNTUACIÓN
Ambos juegos comparten una escala de rangos propia de Driuk, pero mantienen puntos y récords separados. Los datos se guardan en localStorage en el navegador actual; no se sincronizan entre dispositivos ni representan un ranking global. Si el almacenamiento está bloqueado, los modos siguen pudiendo jugarse, pero la persistencia puede no estar disponible.

IDENTIDAD Y PROPIEDAD INTELECTUAL
Los dos juegos utilizan nombres, código, diseño, mapas, personajes, arte vectorial, sonidos/interfaz y recursos originales de Driuk. La inspiración se limita a mecánicas generales de boxfight, construcción/edición, supervivencia por equipos y reentrada. No se incluyen logotipos, personajes, mapas, nombres de rangos exclusivos, interfaces, música, sonidos ni otros materiales de Fortnite/Epic Games. Esta separación reduce el riesgo de copiar elementos protegidos, pero no constituye una garantía jurídica frente a cualquier reclamación.

CÓMO SE EJECUTAN
Los ocho juegos están integrados dentro de index.html como HTML autónomo codificado en el propio archivo. No necesitas instalar nada, descargar juegos adicionales ni cargar bibliotecas externas para ejecutarlos. Abre el catálogo y pulsa JUGAR EN LA WEB.

INSTALACIÓN EN GITHUB PAGES
1. Extrae el ZIP.
2. Sube el contenido a la raíz del repositorio de GitHub Pages.
3. Asegúrate de que index.html esté directamente en la raíz.
4. Espera a que GitHub Pages publique y abre el sitio.
5. Si el navegador conserva la PWA anterior, cierra las pestañas abiertas del sitio y vuelve a cargar; el Service Worker usa un caché versionado nuevo (v1216).

DOCUMENTACIÓN
- docs/MICRO_PATCH_REPORT_12.1.6.md: cambios, alcance y limitaciones.
- docs/REGRESSION_CHECKLIST_12.1.6.md: validaciones estáticas, de navegador y conservación de payloads.
- docs/MICRO_PATCH_REPORT_12.1.5.md y docs/REGRESSION_CHECKLIST_12.1.5.md: parche anterior.
- docs/REFACTOR_REPORT_12.1.md y docs/REGRESSION_CHECKLIST_12.1.md: auditoría de la refactorización de base.
- docs/SETUP_SPEC_12.1.md: datos conocidos de periféricos.
- docs/RELEASES_UPLOAD_GUIDE_12.1.md: publicación de descargas del Optimizer.
- docs/history/: roadmaps, changelogs, Firebase y documentación histórica conservada.
- CHANGELOG_12.1.txt: historial de cambios por versión.

DRIUK OPTIMIZER
El Optimizer sigue siendo una aplicación Windows independiente. No se incluye ni modifica su ejecutable en este ZIP. Para que los botones de descarga funcionen, publica los assets del Optimizer como un GitHub Release con los nombres indicados en docs/RELEASES_UPLOAD_GUIDE_12.1.md y optimizer/README_RELEASE_ASSETS.txt.

LIMITACIONES DE PRUEBA
Se han comprobado la sintaxis, el formato del ZIP, la carga de los dos modos integrados en Chromium, el inicio de partida, acciones de teclado/ratón, controles móviles visibles y ausencia de errores JavaScript durante esas pruebas. No se ha certificado el despliegue en GitHub Pages, una conexión Firebase real, matchmaking online ni el rendimiento de todos los dispositivos físicos.
