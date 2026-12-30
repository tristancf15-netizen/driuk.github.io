# Regression checklist — 12.3.0

## Checks estáticos realizados
- [x] `car_soccer.js` pasa `node --check`.
- [x] `car_soccer_bridge.js` pasa `node --check`.
- [x] JavaScript extraído del HTML incrustado pasa `node --check`.
- [x] `index.html` contiene el payload `turboarena` y no depende de un archivo HTML externo para ese juego.
- [x] `manifest.webmanifest`, `DOWNLOAD_MANIFEST.json` y `CAR_SOCCER_RULES_FRAGMENT.json` son JSON válidos.
- [x] ZIP íntegro (ver `unzip -t`).

## Pruebas manuales recomendadas tras publicar
- [ ] Abrir la web mediante HTTPS y confirmar carga WebGL.
- [ ] Entrar en entrenamiento 1v1 y 2v2; comprobar marcador, cronómetro y gol.
- [ ] Conducir por suelo y paredes laterales; comprobar que no se adhiere al techo.
- [ ] Probar los tres coches y verificar el cambio de hitbox, los 16 colores, 78 ruedas y siete turbos.
- [ ] Recoger un pad pequeño (+12) y uno grande (+100); esperar a que reaparezcan.
- [ ] Probar doble salto de pared, ventana de 3 s, salto por contacto inferior y Airroll manual/derecho/izquierdo.
- [ ] Probar Gamepad API con DualShock 4 y mando Xbox 360/One/Series (si el navegador expone `navigator.getGamepads()`).
- [ ] Activar un PINCH desde host y desde invitado: verificar la réplica, el efecto local de pared y que el balón continúa hacia una portería.
- [ ] En online, comprobar la réplica del turbo recogido, el salto doble de pared y el salto extra por contacto inferior del balón.
- [ ] Fusionar las reglas Firebase con las reglas actuales, sin borrar los nodos de otros módulos.
- [ ] Usar dos cuentas Driuk que sean amigas aceptadas: crear/unirse a sala 1v1 y volver a probar con cuatro cuentas en 2v2.
- [ ] Verificar el cierre de sala al salir el anfitrión y la salida de un invitado.
- [ ] Repetir tras cerrar/recargar el iframe para confirmar que no quedan listeners/salas activas.

## Limitaciones
El estado sincronizado usa Firebase Realtime Database con anfitrión como autoridad de cliente. No proporciona servidor dedicado ni protección anti-trampas. Las clasificaciones guardadas desde cliente no deben usarse como ranking oficial con premios o integridad competitiva garantizada.
