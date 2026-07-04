# 05 - Especificación de la API REST

Este documento define la estructura de endpoints que el backend en Express expondrá para que la PWA interactúe con los datos de SweetCost.

## Rutas de Autenticación (`/api/auth`)

### 1. Registro de Usuario
* **Endpoint**: `POST /api/auth/register`
* **Acceso**: Público
* **Payload**:
```json
{
  "email": "pastelero@sweetcost.com",
  "username": "pasteleria_artesanal",
  "password": "contraseniaSegura123"
}
```
* **Respuesta (201 Created)**:
```json
{
  "message": "Usuario registrado exitosamente.",
  "user": {
    "id": "uuid-v4-generado",
    "email": "pastelero@sweetcost.com",
    "username": "pasteleria_artesanal"
  }
}
```

### 2. Inicio de Sesión
* **Endpoint**: `POST /api/auth/login`
* **Acceso**: Público
* **Payload**:
```json
{
  "email": "pastelero@sweetcost.com",
  "password": "contraseniaSegura123"
}
```
* **Respuesta (200 OK)**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-v4",
    "email": "pastelero@sweetcost.com",
    "username": "pasteleria_artesanal",
    "role": "PASTELERO"
  }
}
```

### 3. Cierre de Sesión
* **Endpoint**: `POST /api/auth/logout`
* **Acceso**: Autenticado

---

## Rutas de Recetas (`/api/recipes`)

### 1. Listar Recetas del Usuario
* **Endpoint**: `GET /api/recipes`
* **Acceso**: Autenticado
* **Query Params**:
  * `page`: número de página (por defecto 1).
  * `limit`: elementos por página (por defecto 20).
  * `search`: búsqueda por nombre de receta (opcional).
  * `visibility`: `PUBLICA` o `PRIVADA` (opcional).
  * `sortBy`: ordenar por `createdAt` desc/asc (por defecto desc).

### 2. Crear Receta
* **Endpoint**: `POST /api/recipes`
* **Acceso**: Autenticado
* **Payload**:
```json
{
  "name": "Lemon Pie",
  "steps": "1. Mezclar harina y manteca... 2. Agregar limón y azúcar...",
  "visibility": "PRIVADA",
  "ingredients": [
    { "name": "Harina", "quantity": 250, "unit": "GRAMOS" },
    { "name": "Huevos", "quantity": 4, "unit": "UNIDADES" }
  ]
}
```

### 3. Obtener Detalle de Receta
* **Endpoint**: `GET /api/recipes/:id`
* **Acceso**: Autenticado/Público (Depende de la visibilidad de la receta)
* **Regla de Privacidad**:
  * Si el solicitante **es el dueño** de la receta, se retorna el objeto completo incluyendo costos (`recipeCost`) e ingredientes con sus precios individuales.
  * Si el solicitante **no es el dueño** y la receta es `PUBLICA`, se retornan ingredientes **sin** el campo `price` y se omite el objeto `recipeCost`.
  * Si el solicitante **no es el dueño** y la receta es `PRIVADA`, retorna `403 Forbidden`.

### 4. Actualizar Receta
* **Endpoint**: `PUT /api/recipes/:id`
* **Acceso**: Autenticado (Solo dueño)

### 5. Eliminar Receta
* **Endpoint**: `DELETE /api/recipes/:id`
* **Acceso**: Autenticado (Solo dueño)

### 6. Cargar Imagen de Portada
* **Endpoint**: `POST /api/recipes/:id/image`
* **Acceso**: Autenticado (Solo dueño)
* **Payload**: `multipart/form-data` con campo `foto` (Multer).

---

## Rutas de Costos e Ingredientes (`/api/recipes/:id/costs`)

### 1. Actualizar Precios y Margen de Receta
* **Endpoint**: `PUT /api/recipes/:id/costs`
* **Acceso**: Autenticado (Solo dueño)
* **Payload**:
```json
{
  "margenGanancia": 40.0,
  "ingredients": [
    { "id": "uuid-ingrediente-1", "price": 1.50 },
    { "id": "uuid-ingrediente-2", "price": 0.20 }
  ]
}
```
* **Respuesta (200 OK)**:
```json
{
  "message": "Costos actualizados correctamente.",
  "recipeCost": {
    "costoTotal": 3.55,
    "margenGanancia": 40.0,
    "precioSugerido": 4.97
  }
}
```
> [!NOTE]
> Al recibir este payload, el backend realiza en la capa de servicios la suma de `cantidad × precio` para cada ingrediente guardado y actualiza `RecipeCost` en una transacción de base de datos.
