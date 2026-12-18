# Configuración de backend — Driuk Gaming Hub 4.0

## Lo que ya usa Firebase
Driuk mantiene las integraciones previas V3: autenticación, solicitudes/amigos, mensajes privados 1 a 1, llamada de audio 1 a 1 y presencia opcional. Revisa el README original y los fragmentos de reglas de esta entrega anterior.

## Lo que NO se debe activar directamente desde el navegador
No publiques claves privadas de IA, TURN, credenciales de administrador ni secretos. La web estática no es un entorno seguro para ejecutar lógica administrativa o transacciones confiables.

## Integraciones necesarias para convertir las pantallas V4 en servicios multiusuario
1. **Datos compartidos:** definir modelo, propietarios y reglas de lectura/escritura para perfiles extendidos, muro, seguidores, clubes, Workshop, eventos, cursos y listas de contenido.
2. **Mensajería grupal:** reglas por miembros, límites, moderación, retención y notificaciones.
3. **Voz grupal:** proveedor SFU o servidor de medios, señalización, TURN y reglas de acceso por sala. La pantalla Voice actual solo organiza salas locales y conserva llamada individual previa.
4. **Competitive:** validar resultados y participaciones en servidor; nunca confiar en puntuaciones enviadas por el cliente.
5. **Marketplace:** usar transacciones del servidor para saldos y propiedad de objetos; el navegador no puede ser autoridad sobre monedas.
6. **AI:** implementar Cloud Function/API proxy con autenticación, cuotas, validación de entradas y secretos en servidor. La pantalla actual devuelve plantillas locales.
7. **News:** fuente editorial validada o CMS. La entrada manual V4 es local.
8. **Admin/moderación:** Firebase custom claims, comprobación server-side, logs de auditoría y reglas restrictivas. No añadas un `isAdmin` editable por el usuario.
9. **Analítica:** recopilar solo métricas necesarias, agregadas y con aviso/consentimiento apropiado.

## Publicación
- Autoriza el dominio exacto de GitHub Pages en Firebase Authentication.
- Fusiona únicamente fragmentos que correspondan a los paths ya utilizados y conserva las reglas actuales.
- Prueba con dos cuentas de usuario distintas y cuentas no autorizadas.
- Revisa logs y reglas de RTDB/Storage antes de hacer pública una nueva función.

## Límites deliberados de V4
El panel de administración solo consulta información del navegador. La tienda, equipos, clubes, torneos, posts, noticias, Workshop y salas de organización son locales. No se presentan como globales. La integración real requiere backend y pruebas de seguridad.
