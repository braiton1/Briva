# Seguimientos automáticos de Cerca

Esta función busca consultas cuyo seguimiento ya venció, envía un correo y marca la fecha de envío para no repetirlo. El enlace recibido permite confirmar el estado del trabajo sin iniciar sesión; publicar una opinión seguirá exigiendo verificar el correo.

## Secretos requeridos

- `RESEND_API_KEY`: clave privada del proveedor de correo.
- `FOLLOW_UP_CRON_SECRET`: texto aleatorio usado únicamente por la tarea programada.
- `FOLLOW_UP_FROM`: por ejemplo, `Cerca <contacto@briva.com.ar>`.

`SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` son provistos automáticamente por Supabase. Ninguna clave privada debe agregarse al repositorio.

## Activación pendiente

1. Verificar un dominio o subdominio de envío en Resend.
2. Cargar los tres secretos en Supabase.
3. Publicar la función `send-contact-follow-ups` sin exigir JWT, porque el acceso de la tarea se protege con `FOLLOW_UP_CRON_SECRET` y los enlaces usan tokens únicos.
4. Programar una llamada diaria con Supabase Cron y enviar el encabezado `x-cron-secret`.
5. Crear una consulta de prueba con vencimiento inmediato y comprobar correo, respuesta y ausencia de duplicados.
