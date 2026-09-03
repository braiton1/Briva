# Estado de Cerca

Última actualización: 2 de septiembre de 2026.

## Dirección del producto

Cerca conecta personas de San Rafael con profesionales que realmente cubren su zona. El cliente elige a quién contactar y continúa directamente por WhatsApp. Cerca no asigna trabajos, no fija precios y no interviene en el pago.

La reputación se construirá con contactos registrados y opiniones de clientes identificados. Las posiciones patrocinadas deberán estar señaladas y no podrán reemplazar la reputación orgánica ni ocultar sanciones.

## Implementado

- Portada, búsqueda por zona o dirección y resultados demostrativos.
- Perfil profesional detallado.
- Contacto directo sin registro previo, con nombre, correo, ubicación y momento solicitado.
- Registro real de consultas en Supabase antes de continuar la coordinación por WhatsApp.
- Opciones de tiempo: hoy, esta semana, sin fecha o fecha específica.
- Función de seguimiento por correo preparada, con respuesta segura y prevención de envíos duplicados.
- Base de datos inicial aplicada en Supabase.
- Políticas RLS para restringir el acceso a los datos.
- Buckets separados para contenido público y documentos privados.
- Cliente de Supabase tipado y configuración local protegida.
- Acceso del cliente por correo sin contraseña.
- La consulta no exige iniciar sesión. La verificación del correo se reserva para publicar opiniones.
- El correo del cliente no se comparte con el profesional.

## Datos y privacidad

- La URL y la clave publicable de Supabase pueden estar en la aplicación cliente; no otorgan acceso administrativo.
- La clave `service_role`, contraseñas SMTP y documentos de identidad nunca deben incorporarse al repositorio.
- El teléfono del cliente no se solicita en Cerca: se comparte directamente al abrir WhatsApp.
- DNI y selfie se reservarán para la validación de profesionales y tendrán acceso administrativo restringido.

## Correo de autenticación

El correo predeterminado de Supabase se usa solamente durante el desarrollo y no es apto para un piloto público.

Decisión para la próxima sesión:

- Usar temporalmente `contacto@briva.com.ar` como remitente de las pruebas.
- Configurar SMTP propio en Supabase sin compartir ni guardar la contraseña en el código.
- Personalizar asunto y plantilla con la identidad de Cerca.
- Preferir un código de seis dígitos antes que exponer un enlace técnico largo.
- Configurar las URLs autorizadas para desarrollo y para el futuro dominio público.
- No compartir enlaces de autenticación: contienen credenciales temporales de un solo uso.

## Próximos pasos

1. Crear y verificar el remitente transaccional para los seguimientos.
2. Cargar los secretos, desplegar la función y programar su ejecución diaria.
3. Probar el correo completo y vincular la opinión verificada con la consulta.
4. Migrar los profesionales demostrativos a Supabase.
5. Reemplazar el estado auxiliar de `localStorage` por lecturas reales.
6. Construir posteriormente el registro profesional y el panel administrativo.

## Panel administrativo pendiente

Se construirá después del flujo principal. Permitirá supervisar clientes, profesionales, verificaciones, reportes, reseñas, contactos, suscripciones y métricas. Los documentos sensibles no se mostrarán de forma indiscriminada y toda revisión deberá quedar auditada.
