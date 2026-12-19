# Backend e integraciones — Driuk Gaming Hub 12.0

La entrega estática sigue siendo compatible con GitHub Pages. Este documento describe los servicios que no se pueden proporcionar únicamente desde archivos estáticos.

## Servicios backend previstos
- Autenticación, Universal ID y sesiones revocables.
- Sincronización de datos y resolución de conflictos.
- Colaboración simultánea y fusión de versiones.
- Distribución privada, canales de pruebas y estadísticas agregadas.
- Eventos, comunidades, torneos y revisión de aportaciones.
- Estado de servicios e incidencias.

## APIs externas
- Catálogos de dependencias y avisos de vulnerabilidades verificados.
- Integraciones Git, calendarios y proveedores de IA mediante autorización explícita.
- Datos externos de juegos y disponibilidad de tiendas solo con fuentes válidas.

## Aplicación nativa opcional
- Diagnóstico avanzado de hardware, procesos y recursos del sistema.
- Acciones del sistema operativo y funciones que el navegador no puede realizar.
- Integración con Driuk Optimizer, que sigue siendo un producto separado.

## Seguridad mínima
- Nunca incluir claves secretas en el HTML o en repositorios públicos.
- Usar autenticación y autorización del lado servidor.
- Validar y limitar archivos subidos.
- Aplicar controles de acceso a recursos y proyectos.
- Mantener registro de acciones administrativas sin recopilar contenido personal innecesario.
- Definir límites de uso, retención y eliminación de datos.
- Verificar integridad y procedencia de paquetes.

## GitHub Pages
La versión incluida en este ZIP no configura ni despliega un backend. Los módulos que dependen de estos servicios deben mostrarse como preparados o no conectados hasta disponer de infraestructura.
