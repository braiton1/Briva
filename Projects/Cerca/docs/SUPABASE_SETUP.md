# Configuración de Supabase para Cerca

## Decisión

Cerca usa Supabase como plataforma de datos para la V1: PostgreSQL, autenticación, almacenamiento privado, reglas RLS y tareas programadas. Cloudflare Pages continúa alojando la interfaz web.

## Crear el proyecto remoto

1. Ingresar a <https://supabase.com/dashboard>.
2. Crear un proyecto llamado `cerca-development` en la región más cercana disponible.
3. Guardar la contraseña de la base de datos en el gestor de contraseñas de Briva.
4. Abrir **Connect** y copiar únicamente:
   - Project URL.
   - Publishable key.
5. Copiar `.env.example` como `.env.local` y completar ambos valores.

Nunca guardar ni compartir en el frontend la `service_role key` ni la contraseña de la base.

## Aplicar el esquema

El esquema vive en `supabase/migrations`. Es la fuente de verdad y debe versionarse.

Cuando el proyecto remoto exista:

1. Autenticar Supabase CLI.
2. Vincular este repositorio con el `project ref` remoto.
3. Revisar la migración con un dry run.
4. Aplicarla al proyecto development.
5. Generar los tipos TypeScript desde la base remota.

## Datos sensibles

- Las fotos públicas y los documentos de identidad deben vivir en buckets separados.
- El bucket de identidad será privado y solo accesible por administración.
- La aplicación pública nunca devuelve rutas de DNI o selfie.
- La revisión valida coincidencia de identidad, no capacidad profesional.
- Se deberá definir y ejecutar un plazo de eliminación de documentos.

## Entornos

- Local: desarrollo en la computadora.
- Development: proyecto gratuito remoto para integración.
- Production: proyecto independiente cuando comience el piloto público.

No se deben cargar DNI reales en development.
