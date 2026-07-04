# 02 - Reglas de Desarrollo y Parámetros Obligatorios

Este documento detalla las reglas estrictas de desarrollo que deben respetarse sin excepción durante todo el ciclo de vida de SweetCost.

## Seguridad y Privacidad (Crítico)

> [!IMPORTANT]
> **Privacidad de Costos y Márgenes Comerciales**
> Los costos unitarios de los ingredientes, los márgenes de ganancia definidos y el costo total calculado son datos **estrictamente confidenciales y personales** de cada pastelero. 
> 
> * **Regla de Visualización**: Si un usuario publica una receta como **Pública**, cualquier otro usuario puede ver el nombre, la imagen, los ingredientes (solo cantidad y unidad) y los pasos, pero **nunca** el costo unitario de los ingredientes, el costo total o el precio de venta sugerido.
> * **Regla de Backend**: La API de consulta de recetas públicas **no debe incluir** campos de costo o margen en el payload de respuesta de base de datos para usuarios que no sean dueños.
> * **Aislamiento de Rutas**: Todas las rutas de administración de ingredientes y costos de recetas deben estar protegidas bajo middlewares de autenticación JWT que validen la propiedad del recurso.

---

## Estándares y Calidad de Código

### TypeScript Estricto
* Queda terminantemente prohibido el uso del tipo `any`.
* Se debe compilar con `strict: true` activado en el archivo `tsconfig.json`.
* Todas las funciones, parámetros, payloads de API y respuestas de base de datos deben estar adecuadamente tipados mediante interfaces o tipos propios.

### Validación Explicita con Zod
* Todos los datos entrantes a la API (Request Body, Query Params, Path Params) deben ser validados mediante esquemas Zod antes de pasar a la capa de controlador/servicio.
* En el frontend, React Hook Form utilizará validadores de Zod para la verificación en tiempo real de los formularios (registro, login, creación de recetas).

### Cero Código Muerto
* No se permite dejar consolas de depuración (`console.log`) en producción, comentarios tipo `TODO` sin resolver en código activo, o variables/importaciones sin usar.
* Evitar funciones gigantes. Mantener la regla de responsabilidad única (SRP) a nivel de componente y servicio.
