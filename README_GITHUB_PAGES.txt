DRIUK GAMING HUB 12.1.5 — WINTER ROGUELIKE EXPANSION

Esta versión parte directamente de Driuk Gaming Hub 12.1.4. Es una ampliación no destructiva: añade BRUMA: EL GRAN ESCAPE y conserva los cinco juegos integrados anteriores, los módulos, el OS web, el catálogo, la estructura histórica y los datos persistentes sin reescribirlos.

JUEGOS INTEGRADOS
- LITORAL 89
- VÉRTICE
- ÚLTIMO MINUTO
- VECTOR BREACH
- ISLA EN SOMBRA
- BRUMA: EL GRAN ESCAPE (nuevo en 12.1.5)

BRUMA: EL GRAN ESCAPE
Roguelike original individual de extracción invernal. Incluye cinco sectores de disposición variable por partida, cinco faroles coleccionables por sector, Vigías mecánicos, calor limitado, impulso, pulso de aurora, mejoras aleatorias entre sectores, derrota permanente al agotarse el calor y récord local opcional. Se ejecuta desde el payload integrado en index.html, sin descargar archivos del juego, sin cuenta y sin conexión a servidores. Dispone de teclado y controles táctiles.

La inspiración se limita a ideas generales del género roguelike de escape/extracción y a una ambientación invernal. No utiliza el personaje Grinch, nombres, mapas, personajes, interfaces, logotipos, iconos, sonidos ni otros recursos de Fortnite o de terceros. Los recursos, el código, el escenario y los nombres del juego son originales. Esto evita copiar esos elementos, pero no constituye una garantía jurídica frente a cualquier reclamación.

INSTALACIÓN EN GITHUB PAGES
1. Extrae el ZIP.
2. Sube el contenido a la raíz del repositorio de GitHub Pages.
3. Asegúrate de que index.html esté directamente en la raíz.
4. Espera a que GitHub Pages publique y abre el sitio.
5. Si el navegador conserva la PWA anterior, cierra las pestañas abiertas del sitio y vuelve a cargar; el Service Worker usa un caché versionado nuevo (v1215).

DOCUMENTACIÓN
- docs/MICRO_PATCH_REPORT_12.1.5.md: resumen de la incorporación de BRUMA y el alcance exacto del parche.
- docs/REGRESSION_CHECKLIST_12.1.5.md: pruebas estáticas, de navegador y de conservación.
- docs/REFACTOR_REPORT_12.1.md y docs/REGRESSION_CHECKLIST_12.1.md: auditoría de la refactorización de base.
- docs/SETUP_SPEC_12.1.md: datos conocidos de periféricos.
- docs/RELEASES_UPLOAD_GUIDE_12.1.md: publicación de descargas del Optimizer.
- docs/history/: roadmaps, changelogs, Firebase y documentación histórica conservada.
- CHANGELOG_12.1.txt: historial de cambios por versión.

DRIUK OPTIMIZER
El Optimizer sigue siendo una aplicación Windows independiente. No se incluye ni modifica su ejecutable en este ZIP. Para que los botones de descarga funcionen, publica los assets del Optimizer como un GitHub Release con los nombres indicados en docs/RELEASES_UPLOAD_GUIDE_12.1.md y optimizer/README_RELEASE_ASSETS.txt.

ORIGEN DE DATOS Y FUNCIONES CONECTADAS
Las tarjetas distinguen Firebase, local/navegador y servicios que necesitan TURN/backend. La autenticación Firebase no convierte automáticamente favoritos, récords o perfiles OS locales en datos sincronizados. Las llamadas existentes son WebRTC 1:1: TURN puede ser necesario según la red; no se presenta una SFU ni multijugador online para BRUMA.

LIMITACIONES DE PRUEBA
La sintaxis, el formato del ZIP y la ejecución del juego integrado se han comprobado localmente en Chromium. No se ha certificado el despliegue en GitHub Pages, una conexión Firebase real ni el rendimiento de todos los dispositivos físicos. El objetivo de 45+ FPS debe medirse en cada dispositivo concreto.
