# Firebase — Driuk Gaming Hub 5.0

## Compatibilidad
La versión 5.0 conserva los flujos Firebase de la versión 4.0 para autenticación, amigos, mensajes privados, presencia y llamada individual, siempre que tu proyecto Firebase ya tenga la configuración y reglas V4 válidas.

## Nuevos módulos
Los módulos añadidos en V5 guardan actualmente los datos en `localStorage`. No requieren reglas nuevas de Firebase y no se sincronizan entre cuentas o dispositivos. Por seguridad, esta versión NO añade reglas RTDB amplias para permitir escrituras públicas.

## Para pasar a funciones compartidas
Antes de habilitar Multiplayer real, Social compartido, clubs públicos, Workshop compartido, torneos oficiales, Marketplace multiusuario o Driuk Cloud: diseña rutas de datos por usuario, reglas de lectura/escritura por membresía, validación de entradas, límites de frecuencia, funciones de servidor para operaciones sensibles y registros de auditoría. No aceptes puntuaciones, monedas, roles ni resultados competitivos directamente del cliente como valores confiables.

## Llamadas grupales
Las llamadas grupales necesitan un servidor de señalización, TURN y normalmente una SFU para escalar. La llamada individual V4 no convierte automáticamente las salas V5 en salas de voz multiusuario.

## IA
No pongas claves de OpenAI u otros proveedores dentro de `index.html`, archivos JavaScript públicos ni repositorios GitHub. Usa una Cloud Function/backend que autentique al usuario, aplique cuotas y guarde la clave como secreto del servidor.

## Administración
El panel Driuk Admin V5 solo muestra diagnósticos del navegador. Para administración real, verifica roles en backend (por ejemplo, custom claims y Cloud Functions) y vuelve a validar cada acción administrativa en servidor. Ocultar botones no constituye autorización.

## Despliegue
1. Autoriza tu dominio GitHub Pages en Firebase Authentication si usas Auth.
2. Conserva las reglas existentes V4.
3. Revisa y fusiona cambios de reglas de forma específica; no sustituyas todas las reglas por una política abierta.
4. Prueba con dos cuentas de test y usuarios sin sesión antes de publicar funciones sociales.
