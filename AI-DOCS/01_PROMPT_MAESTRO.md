# 01 - Prompt Maestro y Arquitectura

Este documento consolida la arquitectura y stack tecnológico obligatorio para la implementación de SweetCost.

## Stack Tecnológico Obligatorio

El stack se divide claramente entre Frontend y Backend, garantizando TypeScript estricto de inicio a fin.

### Frontend
* **Core**: React 18+ (con TypeScript)
* **Build Tool**: Vite
* **Styling**: Tailwind CSS + shadcn/ui (para componentes consistentes y estilizados)
* **Form Handling & Validation**: React Hook Form + Zod
* **HTTP Client**: Axios

### Backend
* **Core Runtime**: Node.js + Express (en TypeScript)
* **ORM**: Prisma
* **Base de Datos**: PostgreSQL
* **Autenticación**: JSON Web Tokens (JWT) + Cookies seguras
* **Seguridad**: bcrypt (para hashing de contraseñas)
* **File Upload**: Multer (para almacenamiento local/cloud de imágenes de portada)

---

## Directrices de Arquitectura

El sistema seguirá un patrón desacoplado clásico de arquitectura en capas:

```mermaid
graph TD
    Client[React SPA - Vite] <-->|HTTPS/JSON| API[Express API Router]
    API <--> Controllers[Controllers]
    Controllers <--> Services[Services - Lógica de Negocio]
    Services <--> Repositories[Repositories/Prisma Client]
    Repositories <--> DB[(PostgreSQL)]
```

### Capa de Presentación (Frontend)
* Componentes funcionales pequeños en React, organizados por características.
* Gestión de estado mediante contextos de React o hooks personalizados para persistencia de autenticación y caché local.
* Clientes Axios configurados con interceptores para inyectar tokens JWT en las cabeceras.

### Capa del Servidor (Backend)
1. **Rutas (Routers)**: Define las rutas REST y asocia middlewares de validación y autenticación.
2. **Controladores (Controllers)**: Maneja la petición HTTP, llama a la lógica de negocio y retorna las respuestas en formato JSON consistente.
3. **Servicios (Services)**: Aloja la lógica de negocio pura (e.g., cálculo automático de costos y márgenes).
4. **Prisma ORM**: Actúa como capa de acceso a datos directa, tipada automáticamente gracias al esquema.
