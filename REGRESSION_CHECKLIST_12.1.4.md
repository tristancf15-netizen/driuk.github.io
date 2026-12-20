# Checklist de regresión — 12.1.4

## Integridad del paquete
- [x] ZIP extraído a una carpeta limpia.
- [x] `index.html` está directamente en la raíz del ZIP extraído.
- [x] Se conservan los 81 archivos del ZIP 12.1.3; solo se añaden los dos informes de 12.1.4.
- [x] No hay ejecutables del Optimizer dentro del ZIP de la web.

## Biblioteca existente
- [ ] LITORAL 89 abre desde la tarjeta y se puede cerrar.
- [ ] VÉRTICE abre desde la tarjeta y se puede cerrar.
- [x] Se corrige el carácter de cierre de plantilla literal preexistente en la tabla de ÚLTIMO MINUTO.
- [ ] ÚLTIMO MINUTO abre desde la tarjeta y se puede cerrar en GitHub Pages.
- [x] La biblioteca contiene cinco tarjetas de juegos principales; los cinco payloads se decodifican y abren mediante el cargador integrado probado en Chromium.
- [ ] Las herramientas anteriores de Driuk Play conservan su prueba manual de regresión.
- [ ] Favoritos, búsqueda, historial, progreso y botón Continuar jugando aceptan los dos nuevos IDs.

## VECTOR BREACH
- [ ] Abre desde la tarjeta sin solicitudes de descarga.
- [ ] La pantalla inicial muestra controles y selector de dificultad.
- [x] Iniciar operación oculta el panel inicial y muestra HUD/Canvas en Chromium móvil simulado (390 × 844).
- [ ] WASD desplaza; el ratón gira; clic dispara; R recarga; Q activa el escáner; Shift corre.
- [ ] Salud, munición, enemigos restantes y cronómetro se actualizan.
- [ ] La dificultad cambia la agresividad/precisión de la IA.
- [x] La pantalla de fin de ronda se abre aunque `localStorage` esté bloqueado; el registro local es opcional.
- [ ] La vista se puede cerrar desde el reproductor de la web.

## ISLA EN SOMBRA
- [ ] Acepta 4–10 nombres distintos y rechaza cantidades/nombres inválidos.
- [ ] Reparte identidades una a una y permite ocultarlas antes de pasar el dispositivo.
- [ ] El equipo recibe la ubicación; el infiltrado no.
- [ ] La pantalla pública del debate no revela la ubicación.
- [ ] El temporizador pausa/reanuda y se puede cambiar la pregunta.
- [ ] Cada participante emite un voto secreto sin poder votarse a sí mismo.
- [ ] El resultado enseña localización, roles y recuento; empate y voto incorrecto favorecen a los infiltrados.
- [x] La secuencia de cuatro jugadores completa reparto, debate, votación y resultado incluso con `localStorage` bloqueado.

## Validación técnica realizada en esta entrega
- [x] `node --check` sobre los scripts de los dos juegos.
- [x] Chromium headless: carga de los cinco payloads con el formato integrado y apertura de los dos juegos nuevos mediante `iframe.srcdoc`.
- [x] Chromium móvil simulado (390 × 844): HUD/Canvas de VECTOR BREACH y pantalla de fin con almacenamiento bloqueado.
- [x] Chromium móvil simulado (390 × 844): flujo completo de ISLA EN SOMBRA con almacenamiento bloqueado y sin desbordamiento horizontal.
- [ ] Prueba manual en Firefox, Edge y Chrome móviles.
- [ ] Prueba visual y de rendimiento en el dispositivo final del usuario.
- [ ] Prueba manual tras publicar en GitHub Pages y actualizar el Service Worker.

## Alcance no implementado
- No hay partidas online, cuentas de juego, servidores, salas, voz, chat ni matchmaking para los dos juegos nuevos.
- No se garantiza rendimiento/FPS idéntico en todos los dispositivos.
- La originalidad de recursos reduce riesgo de copia directa, pero no constituye una garantía legal absoluta frente a reclamaciones de marca, derechos de autor u otras figuras.
