# Backend e integraciones — Driuk Gaming Hub 11.0

## Funciones que pueden funcionar en GitHub Pages
- Catálogos, buscador, roadmap y estados personales.
- Nexus Graph con relaciones guardadas localmente.
- Data Vault de metadatos y notas en el navegador.
- Session Continuity para ventanas y tareas locales.
- Flujos declarativos simulados y acciones permitidas.
- Validación de manifiestos JSON sin ejecutar código.
- Diagnósticos básicos del documento y capacidades del navegador.
- Notas, proyectos, guías, análisis y exportación/importación JSON.
- Generador procedural determinista, nodos visuales exportables y checklists.
- Driuk AI Game Maker genera localmente un Game Design Brief; la generación real con IA requiere proveedor/API.

## Backend necesario
- Autenticación, Universal ID global, perfiles públicos y sesiones activas.
- Sincronización multi-dispositivo, conflictos y almacenamiento cloud.
- Mensajería, amigos, equipos, co-op, comunidades y moderación.
- Wikis colaborativas, reputación verificable y apelaciones.
- Torneos con inscripciones, resultados validados y arbitraje.
- Marketplace, pagos o apoyo a creadores, licencias y retirada de contenido.
- Presencia online, salas y multijugador en tiempo real.
- Votaciones, feedback público, eventos compartidos y notificaciones push.

## APIs externas
- Tiendas para precios y disponibilidad (según términos y permisos).
- Repositorios Git, incidencias, calendarios y editores.
- Plataformas de retransmisión o contenido público.
- Proveedores de IA configurados por el usuario o por el operador.
- Catálogos externos de videojuegos y noticias de versiones.

## Aplicación nativa opcional
- Detección profunda de hardware, sensores y métricas del sistema.
- Diagnóstico de red avanzado y pruebas no permitidas por el navegador.
- Lanzamiento y gestión de aplicaciones de escritorio con permisos.
- Comunicación explícita y limitada con Driuk Optimizer.

## Reglas de seguridad y privacidad
1. No guardar claves API en HTML ni en localStorage.
2. Usar backend para secretos, validaciones, permisos y protección contra abuso.
3. Verificar entradas en el servidor; nunca confiar en puntos o resultados enviados por el cliente.
4. Tratar extensiones y archivos importados como datos no confiables.
5. No ejecutar código de extensiones dentro del Hub estático.
6. Solicitar consentimiento granular antes de compartir datos.
7. Minimizar datos personales y ofrecer exportación y borrado.
8. Incorporar moderación, apelaciones y controles anti-abuso antes de abrir funciones sociales.
9. No incluir compras aleatorias pagadas, apuestas ni sistemas de recompensa manipulativos.
10. Mantener Driuk Optimizer como producto Windows independiente.

## Nota de despliegue
GitHub Pages sirve los archivos estáticos. No ejecuta endpoints, bases de datos, procesos de IA ni sockets de juego. Para las capacidades online se debe desplegar un backend independiente y configurar sus URLs y reglas.
