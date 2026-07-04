# 04 - Modelo de Datos (Prisma Schema)

Para la implementación del MVP con **Prisma ORM**, se adaptará el diagrama de clases original a un esquema relacional optimizado en PostgreSQL.

## Esquema Prisma Sugerido

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum RolUsuario {
  ADMINISTRADOR
  PASTELERO
}

enum EstadoUsuario {
  ACTIVO
  BLOQUEADO
  PENDIENTE_VERIFICACION
}

enum Visibilidad {
  PUBLICA
  PRIVADA
}

enum EstadoReceta {
  ACTIVA
  OCULTA_POR_MODERACION
  ELIMINADA
}

enum UnidadMedida {
  GRAMOS
  KILOGRAMOS
  LITROS
  MILILITROS
  UNIDADES
  CUCHARADAS
  CUCHARADITAS
  TAZAS
  OTRO
}

model User {
  id                   String        @id @default(uuid()) @db.Uuid
  email                String        @unique
  password             String
  username             String
  role                 RolUsuario    @default(PASTELERO)
  status               EstadoUsuario @default(PENDIENTE_VERIFICACION)
  margenGananciaDefecto Float        @default(35.0)
  createdAt            DateTime      @default(now())
  updatedAt            DateTime      @updatedAt

  recipes              Recipe[]

  @@map("users")
}

model Recipe {
  id               String       @id @default(uuid()) @db.Uuid
  name             String
  steps            String       @db.Text
  visibility       Visibilidad  @default(PRIVADA)
  status           EstadoReceta @default(ACTIVA)
  fotoUrl          String?
  createdAt        DateTime     @default(now())
  updatedAt        DateTime     @updatedAt

  userId           String       @db.Uuid
  user             User         @relation(fields: [userId], references: [id], onDelete: Cascade)

  ingredients      Ingredient[]
  recipeCost       RecipeCost?

  @@map("recipes")
}

model Ingredient {
  id        String       @id @default(uuid()) @db.Uuid
  name      String
  quantity  Float
  unit      UnidadMedida
  price     Float        @default(0.0) // Precio unitario privado por ingrediente

  recipeId  String       @db.Uuid
  recipe    Recipe       @relation(fields: [recipeId], references: [id], onDelete: Cascade)

  @@map("ingredients")
}

model RecipeCost {
  id             String   @id @default(uuid()) @db.Uuid
  margenGanancia Float    @default(35.0) // Margen de ganancia de esta receta
  costoTotal     Float    @default(0.0)
  precioSugerido Float    @default(0.0)
  updatedAt      DateTime @updatedAt

  recipeId       String   @unique @db.Uuid
  recipe         Recipe   @relation(fields: [recipeId], references: [id], onDelete: Cascade)

  @@map("recipe_costs")
}
```

## Consideraciones sobre el Esquema

1. **Herencia (Usuario -> Pastelero / Administrador)**: Se ha aplanado en una única tabla `users` usando la columna `role` y campos opcionales (`margenGananciaDefecto`). Esto simplifica las consultas y optimiza la performance del backend.
2. **Borrado en Cascadas (`onDelete: Cascade`)**: Si un usuario elimina una receta, automáticamente Prisma eliminará sus ingredientes asociados (`Ingredient`) y los registros de costos (`RecipeCost`), evitando registros huérfanos en la base de datos PostgreSQL.
3. **Privacidad en Base de Datos**: Aunque los ingredientes se guardan junto a sus precios en la tabla `ingredients`, los middlewares y queries del backend filtrarán el campo `price` al retornar datos de recetas si la visibilidad es pública y el solicitante no es el dueño.
