# Historial de Briva Web

Este directorio conserva una referencia verificable de cada versión comercial importante de la web de Briva.

## Criterio de versión

- `v1.0`: primera versión publicada y tomada como línea base.
- `v1.1`: revisión comercial preparada en local, con alcance, planes, preguntas frecuentes y condiciones más claras.
- Una versión no se considera publicada hasta que pasa QA, se integra a `main` y se verifica en el dominio real.

## Flujo de trabajo

1. Capturar la versión que está en producción.
2. Crear tickets concretos con estado actual, cambio esperado y criterios de aceptación.
3. Trabajar en una rama separada.
4. Validar cada ticket en localhost y registrar el resultado.
5. Publicar solamente después de la aprobación.

Las capturas sirven como referencia visual. El historial de Git sigue siendo la fuente principal para recuperar el código de una versión.
