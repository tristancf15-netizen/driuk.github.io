# Checklist de regresión — Driuk Gaming Hub 12.1

Estado: **pendiente de auditoría manual en despliegue real**, excepto las comprobaciones estructurales/sintácticas indicadas en el informe. Marcar cada casilla durante la prueba.

## Pasada 1 — Arranque + Menú + Chat + Amigos

- [ ] `index.html` abre sin errores de carga en GitHub Pages.
- [ ] La cabecera muestra una única build principal: Driuk Gaming Hub 12.1 — INFINITY REFINED.
- [ ] Las versiones de subsistemas se identifican como subsistemas/archivo sin competir con el número principal del Hub.
- [ ] Los rótulos principales de dashboard y navegación no presentan `Infinity 4.0` o `Gaming Hub 5.0` como build actual; Driuk Infinity se identifica como subsistema.
- [ ] La tarjeta de estado diferencia Firebase Auth, Firebase Realtime Database, datos locales y WebRTC/TURN.
- [ ] En modo invitado se explica que favoritos/progreso/herramientas son locales y que chat/amigos/llamadas requieren autenticación.
- [ ] Al iniciar sesión, Firebase Auth actualiza el estado y `DRIUK_PROFILE` usa `publicProfiles` cuando puede consultarlo.
- [ ] Nombre, handle y avatar coherentes en cabecera, chat, amigos y llamadas.
- [ ] Alias oficial se normalizan a una única forma sin cambiar nombres de otros usuarios.
- [ ] No aparece el literal `Amigo` como identidad aislada: se muestra nombre o `Usuario · UID` y `@UID`.
- [ ] Solicitud de amistad: buscar, enviar, aceptar y rechazar.
- [ ] Chat global: límite 300 caracteres, cooldown 3 s y sin duplicados al doble clic.
- [ ] Mensajes privados 1:1: abrir conversación y enviar/recibir.
- [ ] Llamada de audio 1:1: permisos de micrófono, señalización Firebase, oferta/respuesta y cierre.
- [ ] Si la red necesita TURN, se ha configurado `DRIUK_TURN_SERVERS`; no se confunde TURN con SFU.
- [ ] Badges de origen de datos visibles en las superficies correspondientes.

## Pasada 2 — Driuk OS + Inventario + Feed + Guías

- [ ] Todas las aplicaciones de Driuk OS siguen accesibles.
- [ ] `Game Studio 4.0`, `Replay Studio 3.0`, `Arcade 6.0`, `Game Studio 5.0`, `Replay Studio 4.0` y `Arcade 6.5` aparecen en `Versiones previas`, no se borran.
- [ ] Las aplicaciones de archivo siguen abriéndose desde el subgrupo.
- [ ] Contador `apps.length` del OS concuerda con aplicaciones registradas en el array `apps`.
- [ ] `540` se describe como registros acumulados del catálogo D9–D12, no como apps OS instaladas.
- [ ] Inventario agrupa por `itemId + rareza` y muestra `xN`.
- [ ] Al expandir un grupo aparecen las instancias individuales.
- [ ] Abrir cajas funciona individualmente.
- [ ] Equipar objetos funciona individualmente.
- [ ] Vender una unidad conserva el comportamiento anterior.
- [ ] Vender duplicados en lote conserva una unidad y abona puntos por las unidades vendidas.
- [ ] Un fallo de transacción no deja objetos perdidos; revisar restauración y saldo en Firebase.
- [ ] Feed conserva las publicaciones existentes y los contenidos de Rocket League.
- [ ] Transcripciones y publicaciones largas aparecen plegadas, no desaparecen.
- [ ] Los iframes y medios del feed cargan bajo demanda.
- [ ] Guía Fortnite: usa «Performance (Menor fidelidad gráfica)» y no la etiqueta incorrecta «DirectX 12 Alpha»; los ajustes se presentan como puntos de partida medibles, no como una promesa universal de FPS.
- [ ] Guías de rendimiento no recomiendan indiscriminadamente calidad Alta; comprobar recomendaciones antes de publicar una guía nueva.
- [ ] El teclado magnético figura con actuación de 0,005 mm (dato aportado en la especificación); ratón 800 DPI / 1000 Hz y monitor 240 Hz se mantienen como datos heredados pendientes de reconfirmación.
- [ ] La propuesta muestra +15 PTS solo cuando Firebase confirma la transacción.
- [ ] El doble envío de la misma propuesta no genera operaciones repetidas en la ventana anti-duplicado.

## Pasada 3 — Juegos + Historial + FPS

- [ ] LITORAL 89 abre y conserva sus guardados/funciones.
- [ ] VÉRTICE abre y conserva sus guardados/funciones.
- [ ] Último Minuto abre y conserva sus ligas, temporadas, calendario y clasificación.
- [ ] En Jornada 1, con 0 PJ/0 puntos, la clasificación muestra `—` y no otorga `#1`.
- [ ] El criterio de desempate queda documentado: puntos, diferencia de goles, goles a favor y orden alfabético.
- [ ] Al iniciar un mismo juego dos veces dentro de 2.500 ms, la telemetría no duplica el registro.
- [ ] La ventana anti-duplicado no bloquea partidas posteriores legítimas.
- [ ] LITORAL 89, VÉRTICE, Último Minuto y demás juegos siguen cargándose bajo demanda.
- [ ] Arcade/Play y los 16 juegos/prototipos de la 12.0 se mantienen accesibles.
- [ ] Historial se pagina en bloques de 20 y permite navegar sin perder entradas.
- [ ] Feed se pagina en bloques de 10 y conserva resultados al filtrar.
- [ ] Se puede activar/desactivar el modo ligero.
- [ ] `prefers-reduced-motion` se respeta.
- [ ] Medir FPS en la tablet escolar real: objetivo >=45 FPS durante escenas representativas, no solamente en el menú.
- [ ] Comprobar carga, scroll y apertura de juegos con varios módulos abiertos.

## Pasada de empaquetado y despliegue

- [ ] `index.html` está en la raíz del sitio.
- [ ] `service-worker.js` usa `driuk-hub-refined-v121-shell`.
- [ ] La primera carga después de publicar no reutiliza el caché 12.0.
- [ ] La documentación histórica está bajo `docs/history/` y sigue accesible.
- [ ] Los dos ejecutables del Optimizer están publicados en GitHub Releases con sus nombres exactos.
- [ ] Cada botón de descarga tiene un único listener de fallback y no produce alertas repetidas.
- [ ] Los hashes descargados coinciden con `optimizer/README_RELEASE_ASSETS.txt`.
- [ ] Para dominio personalizado se configura `window.DRIUK_GITHUB_REPO`.
- [ ] Se prueba el sitio publicado en un navegador limpio y en modo incógnito.

## Estado de verificación del paquete entregado

- [x] Sintaxis JavaScript de capa nueva.
- [x] Estructura y JSON de manifiestos/catálogos.
- [x] ZIP principal íntegro.
- [x] Juegos y rutas históricas preservadas en el bundle.
- [x] Ejecutables del Optimizer copiados sin modificar a su paquete de release separado (hashes incluidos).
- [ ] Firebase real / permisos.
- [ ] Llamadas WebRTC reales con TURN según la red.
- [ ] GitHub Release publicado.
- [ ] Prueba física 45+ FPS en tablet objetivo.
