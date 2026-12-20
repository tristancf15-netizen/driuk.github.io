# Checklist de regresión — Driuk Gaming Hub 12.1.7

## Conservación de la 12.1.6

- [x] Confirmar que las 87 rutas de archivo del ZIP base siguen presentes.
- [x] Comparar los ocho juegos anteriores tras decodificar sus cadenas Base64: los ocho son idénticos.
- [x] Confirmar que esta ampliación no reescribe registros de Firebase, amigos, mensajes, propuestas ni historiales persistentes.

## DRIUK RIFT RUMBLE

- [x] Abrir desde la tarjeta del Arcade principal.
- [x] Abrir desde la biblioteca Infinity.
- [x] Confirmar que `index.html` contiene el payload completo y no usa un fichero HTML externo.
- [x] Seleccionar NOVA, BRONT y LYRA.
- [x] Iniciar Prisma Central 3 vs 3 y comprobar movimiento, disparo y HUD.
- [x] Iniciar Supervivencia y comprobar inicio de partida, bots y HUD.
- [x] Iniciar Asalto al Núcleo y comprobar daño a los dos núcleos; durante la prueba el HUD pasó de 520/520 a 472/448.
- [x] Probar WASD/flechas, ratón, ataque mantenido y habilidad suprema.
- [x] Probar cruceta táctil, ATAQUE y SUPER a 390 × 844 px.
- [x] Probar con `localStorage` bloqueado; el juego inicia sin errores, aunque el progreso no persiste.
- [x] Revisar que la puntuación y los rangos se describen como locales y no como oficiales.

## Catálogo y publicación

- [x] Revisar tarjeta, favorito, continuar jugando, metadatos de biblioteca, Party, torneos y equipos en el código integrado.
- [x] Verificar título, descripción SEO, manifiesto y caché PWA `v1217`.
- [x] Verificar sintaxis de los cinco scripts inline de la página y del script del juego.
- [x] Analizar los 23 archivos JSON y el manifiesto web.
- [x] Comprobar ausencia de IDs HTML duplicados.
- [x] Ejecutar `unzip -t` sobre el ZIP final.
- [x] Confirmar que el ZIP no contiene prototipos, capturas, scripts de pruebas ni ejecutables del Optimizer.

## Límites

- [ ] Despliegue real en GitHub Pages (pendiente de publicación por el usuario).
- [ ] Verificación de Firebase real y de todos los dispositivos físicos.
- [x] Confirmado: los tres modos son locales contra IA; no hay PvP online ni matchmaking.
