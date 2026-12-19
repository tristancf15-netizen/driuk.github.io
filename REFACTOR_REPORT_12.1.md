# Driuk Gaming Hub 12.1 — informe de refactorización

## Objetivo

Refactor no destructivo sobre 12.0. Se conservan juegos, prototipos, módulos, Firebase social/llamadas, PWA, Arcade/Play, Tools, Market, inventario, descargas y pantallas. Los cambios se centran en coherencia de estado, deduplicación visual, normalización, idempotencia, rendimiento y estructura del repositorio.

## Cambios por archivo

| Archivo / ruta | Cambio | Conservación / notas |
|---|---|---|
| `index.html` | Identidad única visible de build 12.1 y etiquetas de subsistemas sin versiones principales antiguas; texto preciso de autenticación; fallback de nombre para amigos, mensajes y llamadas; autores normalizados; confirmación coherente de +15 PTS; guardias de duplicación en lanzamientos y actividad; `Último Minuto` no asigna #1 a equipos sin partidos; enlaza capa de refactor externa. | Mantiene los 16 juegos/prototipos integrados, Firebase, chat, llamadas WebRTC 1:1, marketplace, inventario, Arcade/Play, OS, Tools, feed y pantallas. |
| `driuk-refactor-12.1.js` | Capa de refactor aditiva; la protección de enlaces de Releases instala un único listener por botón: BUILD global, perfil canónico, etiquetas de origen, normalización de alias oficial, archivo de apps previas, inventario apilado, lote de duplicados, paginación, colapso de publicaciones largas, cooldowns, modo ligero y descargas de Releases. | No sustituye Firebase ni elimina los renderizadores originales salvo el renderizador de inventario, que conserva acciones existentes. |
| `service-worker.js` | Cache versionado `driuk-hub-refined-v121-shell`; precache del index, manifest, refactor, catálogos y documentación de auditoría actual. | Evita reutilizar el caché V12.0. |
| `manifest.webmanifest` | Nombre, short name y descripción de 12.1. | PWA continúa disponible. |
| `DOWNLOAD_MANIFEST.json` | Build 12.1, base 12.0, ubicación de documentación, estado de ejecutables y semántica del total 540. | Distingue registros acumulados de catálogo y apps visibles de OS. |
| `docs/history/` | Documentación histórica `CHANGELOG_*`, `ROADMAP_*`, `BACKEND_SETUP_*`, `FIREBASE_SETUP_*`, `ROADMAP_SOURCE_*` y READMEs versionados movidos a archivo histórico. | Los documentos se conservan; no se borran. |
| `docs/firebase/` | Fragmentos históricos de reglas Firebase. | Se conservan para administración/manual de backend. |
| `optimizer/README_RELEASE_ASSETS.txt` | Instrucciones e hashes de los dos ejecutables del Optimizer. | Ejecutables fuera del bundle web; descargas continúan mediante GitHub Releases. |
| `docs/REGRESSION_CHECKLIST_12.1.md` | Protocolo de tres pasadas pedido. | Incluye pruebas manuales para Firebase, TURN, tablet real y despliegue. |
| `docs/SETUP_SPEC_12.1.md` | Anota el teclado magnético con actuación 0.005 mm indicado en la especificación del usuario. | No inventa datos del resto de periféricos. |

## Cambios funcionales destacados

### Single source of truth
- `window.DRIUK_BUILD` expone producto, versión de build, codename y versión base.
- `window.DRIUK_PROFILE` se deriva de la sesión Firebase y `publicProfiles`; en invitado presenta perfil local.
- Los alias del nombre oficial se normalizan al renderizar. No fuerza el nombre de la cuenta oficial sobre usuarios normales.
- Cabecera, dashboard y accesos muestran la build 12.1; Driuk Infinity y Driuk OS se presentan como subsistemas. Las versiones históricas internas se conservan donde identifican módulos/ediciones anteriores.
- El estado diferencia Firebase Auth, Realtime Database, almacenamiento local y WebRTC/TURN.

### Superficies y datos
- Versiones antiguas de Game Studio, Replay Studio y Arcade se agrupan bajo `Versiones previas`, sin borrar acciones ni aplicaciones.
- Inventario agrupado por `itemId` + rareza, fallback a tipo/clase/nombre cuando el objeto no contiene un ID de catálogo. Cada instancia se puede expandir y vender/equipar/abrir individualmente; se ofrece venta de duplicados en lote conservando una unidad.
- Amigos sin nombre muestran `Usuario · UID` y `@UID` truncado; chat y llamadas ya no muestran `Amigo` sin identidad.
- Feed: descripciones de transcripción o muy largas quedan plegadas en `<details>`.
- Chat: límite de 300 caracteres y cooldown de 3 segundos; propuestas: longitud validada, lock de envío y cooldown duplicado. La recompensa +15 PTS solo se anuncia cuando la transacción Firebase confirma el envío.

### Idempotencia y rendimiento
- Lanzamientos y logs de actividad tienen ventanas anti-duplicado de 2.2–2.5 s según módulo.
- Historial local paginado a 20 y feed paginado a 10.
- Inventario paginado por grupos de 25.
- Imágenes, iframes y vídeo usan carga diferida / metadatos cuando es posible.
- Modo ligero opcional y respeto de `prefers-reduced-motion`.
- Cache PWA con nombre nuevo.


### Guía Fortnite y setup
- Se sustituyó la etiqueta confusa «Modo Rendimiento (DirectX 12 Alpha)» por el nombre actual «Performance (Menor fidelidad gráfica)» y se añadió una pauta de comparación por mediciones, en vez de prometer un FPS universal.
- Se corrigió el dato de teclado magnético a 0,005 mm en la guía que antes mencionaba 0,1 mm. Los 800 DPI / 1000 Hz y 240 Hz ya constaban en la ficha Fortnite 12.0 y se conservaron; el documento SETUP_SPEC los marca como valores existentes pendientes de confirmar, no como nueva verificación.
- La referencia literal «ULTRA con MUCHOS más FPS» no aparece en la 12.0 examinada; no se ha inventado ni eliminado una publicación con ese título.
- Fuentes técnicas consultadas el 19-12-2026: Epic Games Store, «Fortnite on PC: Best settings for competitive play in 2026» (30-04-2026), https://store.epicgames.com/news/fortnite-on-pc-best-settings-for-competitive-play-in-2026?lang=en-US ; Epic Games Support, «How do I enable performance mode in Fortnite?», https://www.epicgames.com/help/c-34254770/c-38015632/a20197720 ; Epic Games Support, «Has the DirectX 11 option been permanently removed from Rendering Mode in Fortnite?», https://www.epicgames.com/help/c-34254770/c-33726977/fortnite-directx-11-a25166658 .

### Recuento 540
El campo `total_registered_modules=540` se mantiene como total acumulado de registros históricos de módulos D9–D12. No significa 540 aplicaciones instaladas en Driuk OS. El dashboard del OS muestra su propio `apps.length`.

### Elementos del roast no presentes como texto literal
En la 12.0 examinada no aparece la cadena exacta de la guía `ULTRA con MUCHOS más FPS` ni el pegote de doblaje citado. El feed ahora pliega descripciones largas/de transcripción; esta refactorización no inventa ni elimina publicaciones inexistentes en la fuente. La telemetría se protege preventivamente con idempotencia.

## Descargas de Driuk Optimizer

Los ejecutables se conservan sin cambios en un paquete de assets separado: `Driuk_Optimizer_3.0.4_Release_Assets.zip`. Publica los dos `.exe` como assets de un GitHub Release usando sus nombres exactos. Si la página está en `owner.github.io/repo`, el enlace se deduce. Para dominio personalizado define `window.DRIUK_GITHUB_REPO = 'owner/repo'` antes de cargar `driuk-refactor-12.1.js`.

## Verificación y límites

Las comprobaciones automáticas que acompañan esta entrega incluyen sintaxis JavaScript, validación JSON, estructura ZIP, conservación de juegos/rutas y hashes de ejecutables. Firebase Authentication, permisos de Realtime Database, señalización WebRTC, configuración TURN real, publicación de GitHub Releases y rendimiento físico en tablets concretas requieren probarse en el entorno de despliegue. El objetivo 45+ FPS se aborda con guardias; no se puede certificar sin medir en la tablet objetivo.
