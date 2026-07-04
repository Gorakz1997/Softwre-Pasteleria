# 07 - Roadmap de Desarrollo MVP v0.1

Este documento establece los hitos y fases sugeridas para la construcción incremental de SweetCost MVP v0.1.

## Fases de Desarrollo

```mermaid
gantt
    title Roadmap MVP SweetCost v0.1
    dateFormat  YYYY-MM-DD
    section Fase A: Estructuración
    Init Repo & Database        :active, a1, 2026-07-04, 2d
    section Fase B: Autenticación
    Auth Backend & UI Form      : b1, after a1, 3d
    Landing Page implementation : b2, after a1, 2d
    section Fase C: Recetario Base
    Recipes ABM (Backend)       : c1, after b1, 3d
    Dashboard & My Recipes UI   : c2, after b2, 3d
    section Fase D: Costos
    Costs Calculation Engine    : d1, after c1, 3d
    Recipe Detail & Costs UI    : d2, after c2, 3d
    section Fase E: Imágenes & Polish
    Multer Image uploads        : e1, after d1, 2d
    Responsive validation & QA  : e2, after d2, 3d
```

### Fase A: Inicialización y Configuración
* Configuración de la estructura monorepo o carpetas separadas (`/backend` y `/frontend`).
* Configuración de TypeScript, ESLint y formateadores de código.
* Inicialización de Prisma y conexión con la base de datos PostgreSQL. Creación del esquema inicial.

### Fase B: Landing Page y Autenticación
* Maquetado pixel-perfect de la Landing Page.
* Creación de endpoints de autenticación: `/api/auth/register` y `/api/auth/login` con JWT y bcrypt.
* Implementación de formularios de Registro y Login en React con React Hook Form y Zod.

### Fase C: Dashboard y Listado de Recetas
* Implementación de vistas protegidas: Dashboard y "Mis Recetas".
* CRUD básico de recetas en backend (sin costos aún).
* Formulario frontal de creación y edición básica de recetas.

### Fase D: Motor de Costos e Ingredientes
* Backend: Implementación de la lógica para calcular costo total de recetas en base a las cantidades y precios unitarios.
* Backend: Transacciones seguras para actualizar costos de recetas al editar precios de ingredientes.
* Frontend: Pestaña interactiva de "Costos" en el detalle de receta que permite definir márgenes e insumos.

### Fase E: Gestión de Imágenes, Pulido y QA
* Implementación de subida de imágenes de portada con Multer (almacenamiento local en disco o cloud).
* Pruebas de usabilidad responsive (móvil y escritorio) y micro-animaciones finales.
* Auditoría de seguridad: confirmación de que ningún costo comercial es visible para otros usuarios.
