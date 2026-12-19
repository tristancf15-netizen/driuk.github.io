# Checklist de regresión — Driuk Gaming Hub 12.1.1

## Pasada A — Propuestas
- [ ] Abrir Propuestas sin iniciar sesión: debe aparecer un aviso inline, no `alert()`.
- [ ] Enviar vacío: «Escribe tu propuesta» aparece bajo el formulario.
- [ ] Superar el límite de 300 caracteres: aviso inline, sin popup.
- [ ] Enviar una propuesta válida: muestra estado de envío y después confirmación.
- [ ] El mensaje de +15 puntos solo aparece tras confirmación de la transacción Firebase.
- [ ] Durante el cooldown de cinco minutos, aparece el tiempo de espera en la propia sección.
- [ ] Un doble clic no crea dos propuestas ni dos recompensas.
- [ ] Un error de Firebase se muestra inline.

## Pasada B — Driuk Nexus
- [ ] La tarjeta se titula «Módulos registrados».
- [ ] El total se describe como registros acumulados del catálogo histórico.
- [ ] La tarjeta aclara que no representa aplicaciones instaladas ni abiertas en Driuk OS.
- [ ] El resto de tarjetas y accesos rápidos siguen disponibles.

## Pasada C — No regresión de producto
- [ ] Driuk OS y versiones previas conservan accesos.
- [ ] Los 16 juegos/prototipos siguen presentes.
- [ ] LITORAL 89, VÉRTICE y Último Minuto siguen abriendo.
- [ ] Firebase Auth, Chat Global, Amigos y llamadas 1:1 mantienen sus rutas.
- [ ] Tienda, inventario, equipar, venta individual y venta por lote siguen disponibles.
- [ ] Tools, Medir respuesta y Comparador FPS siguen disponibles.
- [ ] Feed, PWA, Service Worker y enlaces a Releases siguen presentes.
- [ ] La build usa el nuevo caché `driuk-hub-refined-v1211-shell`.

## Límites de la auditoría
La lista requiere una pasada manual en GitHub Pages con Firebase configurado. No se declara verificado TURN/SFU ni el objetivo físico de 45+ FPS en tablets sin probarlo en los dispositivos reales.
