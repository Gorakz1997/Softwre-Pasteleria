# 03 - Requerimientos Funcionales y Casos de Uso del MVP

Este documento define el alcance funcional acordado para el **MVP de SweetCost v0.1**.

## Alcance del MVP v0.1

### 1. Landing Page
* Presentación del producto, beneficios, pasos de uso.
* Acceso directo a los botones de "Iniciar Sesión" y "Registrarse".
* Implementación pixel perfect de acuerdo con el diseño entregado.

### 2. Autenticación de Usuarios
* **Registro (CU01)**: Creación de cuenta con email, nombre de usuario y contraseña (mínimo 6 caracteres).
* **Login (CU02)**: Acceso seguro con credenciales válidas y obtención de token JWT.
* **Logout**: Invalidación de sesión y borrado seguro del token localmente.

### 3. Dashboard
* Panel principal del pastelero una vez logueado.
* Enlaces rápidos a: "Mis Recetas", "Crear Receta", y un placeholder para "Editar Perfil".

### 4. Gestión de Recetas (ABM)
* **Crear Receta (CU03)**: Nombre, descripción (opcional), pasos, ingredientes asociados y cantidades, unidades, e imagen de portada.
* **Editar Receta (CU05)**: Modificación completa de todos los campos.
* **Eliminar Receta (CU06)**: Borrado en cascada (ingredientes asociados y costos asociados).
* **Visualizar Receta (CU13)**: Detalle completo de la receta.

### 5. Gestión de Ingredientes y Costos (CU12)
* Permite asignar o actualizar el precio unitario de cada ingrediente (harina, huevo, manteca, etc.) por unidad de medida estándar (kg, g, l, unidad, etc.).
* El sistema calcula de manera automática el **Costo Total** sumando: `Cantidad × Precio Unitario` de cada ingrediente.
* Permite definir un **Margen de Ganancia (%)** (e.g. 40%).
* Calcula automáticamente el **Precio de Venta Sugerido**: `Costo Total × (1 + Margen / 100)`.

### 6. Carga de Imágenes de Portada
* Carga de imagen para recetas usando formatos aceptados: `jpg`, `jpeg`, `png`, `webp`.
* Opciones de subir, cambiar o eliminar imagen.

### 7. Mis Recetas y Búsqueda (CU07 / CU09)
* Listado completo de recetas propias del usuario autenticado.
* Barra de búsqueda por nombre de receta.
* Filtros de visibilidad (Públicas/Privadas) y ordenación por fecha de creación.

---

## Funcionalidades Excluidas (Para Versiones Posteriores)
* Extracción automática de recetas mediante OCR/IA desde PDFs o fotos (CU04).
* Listado y exploración de Recetas Comunitarias de otros usuarios (CU08).
* Marcar recetas públicas como Favoritas (CU10 / CU11).
* Soportar modo Offline avanzado con IndexedDB y Service Workers.
* Gestión de usuarios y moderación por rol Administrador (CU14 / CU15).
