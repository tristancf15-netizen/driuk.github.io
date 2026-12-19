# Publicar Driuk Optimizer desde GitHub Releases

Los ejecutables se han separado del bundle de GitHub Pages para reducir el peso de descarga inicial sin eliminar la función de descarga. Usa el archivo entregado `Driuk_Optimizer_3.0.4_Release_Assets.zip`.

Assets que debe adjuntar el Release (nombres exactos):
- `Driuk_Optimizer_3.0.4.exe` — SHA-256 `6ce27982b2277465237a95bb96eba5381698cc25d9a62543f1ff270de857959e`
- `Driuk_Optimizer_Portable_3.0.4.exe` — SHA-256 `d5b3433f10baa9768119f950568910442905f7ab3d2f02ae495d28cd035f7348`

Para una URL `https://OWNER.github.io/REPO/`, el cargador deriva `OWNER/REPO` automáticamente y apunta a `/releases/latest/download/`. En un dominio personalizado, configura antes del refactor script:

```html
<script>window.DRIUK_GITHUB_REPO = 'OWNER/REPO';</script>
<script src="./driuk-refactor-12.1.js" defer></script>
```

Los botones quedan deshabilitados con explicación hasta que los assets estén disponibles. No se ofrece una descarga falsa ni una ruta local inexistente.
