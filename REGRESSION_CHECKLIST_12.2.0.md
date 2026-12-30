# REGRESSION CHECKLIST — DRIUK GAMING HUB 12.2.0

## Validaciones estáticas

- [x] `index.html` conserva el documento completo y añade los dos apartados CS2.
- [x] IDs `cs2-news-section`, `cs2-guides-section` y `cs2-guide-modal` únicos.
- [x] Ocho noticias con fecha, titular, etiquetas, resumen y enlace externo.
- [x] Ocho guías con miniatura local y lectura ampliada.
- [x] Miniaturas WebP/SVG incluidas en `assets/`.
- [x] Filtros enlazados a categorías conocidas.
- [x] Enlaces externos usan `target="_blank"` y `rel="noopener noreferrer"`.
- [x] `manifest.webmanifest` y caché del Service Worker incrementados a 12.2.0 / v1220.
- [x] Entradas de recursos nuevos agregadas al shell del Service Worker.
- [x] Se conservan `Driuk Optimizer` y los datos históricos de la versión anterior.

## Pruebas que requieren navegador real

- [ ] Despliegue de GitHub Pages y comprobación en el repositorio de destino.
- [ ] Prueba visual en Chrome/Edge de escritorio y móvil.
- [ ] Verificación de navegación con teclado, lectores de pantalla y foco del modal.
- [ ] Confirmación de caché offline tras una primera carga correcta.
- [ ] Verificación de que todos los enlaces externos siguen disponibles.

## Limitaciones

No se afirma haber probado Firebase, una publicación real de GitHub Pages ni la navegación con lector de pantalla en dispositivos físicos.
