# Checklist de regresión 12.1.2

## Pasada 1 — Identidad, amigos y chat
- [ ] Abrir Amigos con cuentas que tengan y no tengan `displayName`.
- [ ] Confirmar que el contacto sin apodo aparece como «Sin apodo» y conserva `@handle` o UID truncado como referencia secundaria.
- [ ] Abrir Mensaje y Llamar: ambos deben mostrar el fallback «Sin apodo» sin romper las acciones.
- [ ] Abrir un chat con mensajes históricos de `DriukCuentaOficial`; comprobar que se muestra `Driuk Cuenta Oficial 👍` sin reescribir Firebase.
- [ ] Confirmar que los mensajes nuevos siguen usando la identidad canónica.

## Pasada 2 — Inventario y tienda
- [ ] Verificar grupos `xN`, expansión de instancias y venta individual.
- [ ] Verificar venta de duplicados: el último ejemplar no debe venderse en lote.
- [ ] En tablet, comprobar separación visible entre Equipar, Vender unidad y Vender duplicados.
- [ ] Confirmar que los botones no se solapan y que cada toque activa solo una acción.
- [ ] Abrir/cerrar probabilidades y tienda; comprobar que no queda overlay bloqueando el scroll.

## Pasada 3 — Juegos, herramientas y PWA
- [ ] Abrir LITORAL 89, VÉRTICE y Último Minuto.
- [ ] Probar Medir respuesta y Comparador FPS; el segundo no debe fingir mediciones automáticas.
- [ ] Confirmar carga de recursos y ausencia de errores 404 del Service Worker.
- [ ] Comprobar que la versión visible y el manifiesto indican 12.1.2.
- [ ] Medir FPS en la tablet objetivo; no declarar 45+ FPS sin medición real.

## Conservación de datos
- [ ] Confirmar que Firebase conserva perfiles, amigos, mensajes y actividad histórica.
- [ ] Confirmar que la normalización de nombres solo afecta al renderizado.
