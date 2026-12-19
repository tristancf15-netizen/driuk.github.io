# Checklist de regresión 12.1.3

## Propuestas
- [ ] Iniciar sesión y enviar una propuesta nueva: comprobar que aparece una sola entrada y que Firebase confirma +15 puntos.
- [ ] Pulsar repetidamente el botón durante el envío: debe quedar deshabilitado y aparecer una sola entrada nueva.
- [ ] Recargar tras un envío confirmado y volver a intentarlo con esa cuenta en el mismo navegador: debe respetarse el cooldown local de cinco minutos.
- [ ] Cambiar a otra cuenta en el mismo navegador: el cooldown debe ser independiente por UID.
- [ ] Simular un error o pérdida de conexión: el botón debe reactivarse y mostrarse el error; no debe mostrarse recompensa confirmada sin commit.
- [ ] Verificar que los cuatro registros históricos repetidos siguen presentes, sin borrado ni deduplicación.
- [ ] Comprobar que la variante histórica del autor oficial se muestra canónica sin modificar Firebase.
- [ ] Tener presente que el cooldown local no impone límites entre navegadores/dispositivos; para eso se necesita backend/reglas.

## Web Latency Check
- [ ] Antes de medir, el resultado indica «Sin medir todavía».
- [ ] Al pulsar «Medir respuesta», se muestra «Midiendo respuesta HTTP…» y el botón se deshabilita temporalmente.
- [ ] Al completarse, muestra milisegundos; ante fallo o demora superior a ocho segundos, muestra el estado correspondiente.
- [ ] No interpretar la cifra como ping de Fortnite, CS2 ni Rocket League.

## Conservación y publicación
- [ ] Abrir LITORAL 89, VÉRTICE y Último Minuto; revisar navegación principal y módulos existentes.
- [ ] Confirmar que no se han borrado datos persistentes de Firebase ni registros locales.
- [ ] Confirmar versión 12.1.3 en título, manifiesto, footer y Driuk Infinity.
- [ ] Confirmar que Service Worker usa `driuk-hub-refined-v1213-shell` y precarga los documentos 12.1.3.
- [ ] Probar una vez en el sitio GitHub Pages publicado y revisar consola/red: esta validación no puede sustituirse por la comprobación estática del ZIP.
