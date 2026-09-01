# Cerca

Prototipo de una plataforma local de Briva para conectar personas que necesitan un servicio con trabajadores que realmente atienden su zona en San Rafael, Mendoza.

> **Nombre provisional:** “Cerca” se usa para construir y validar el producto. La marca definitiva se definirá antes del lanzamiento.

## Estado actual

Primer hito funcional de la versión 1:

- Búsqueda por servicio, zona y disponibilidad.
- Resultados ficticios ordenados por reputación y cantidad de opiniones.
- Información visible sobre identidad verificada, distancia, respuesta y contactos concretados.
- Estado sin resultados cuando no existe una combinación compatible.
- Explicación pública del funcionamiento y de los criterios de confianza.
- Diseño adaptable a computadora, tablet y celular.

Los datos todavía viven dentro de la aplicación y no representan trabajadores reales. No hay cuentas, pagos, geolocalización precisa ni base de datos conectada.

## Ejecutar localmente

```bash
npm install
npm run dev
```

La dirección local aparecerá en la terminal, normalmente `http://localhost:5173`.

## Comprobaciones

```bash
npm run lint
npm run build
```

## Documentación

- [Alcance de la versión 1](docs/V1_SCOPE.md)
- [Modelo inicial y reglas del producto](docs/PRODUCT_RULES.md)

## Tecnología

React, TypeScript, Vite y CSS. Esta primera etapa evita agregar infraestructura antes de validar el flujo principal.
