# 🥐 Recetas de Prueba - SweetCost

Carpeta con recetas de ejemplo para probar el sistema SweetCost PWA.

## 📋 Contenido

### `recetas.json`
Archivo JSON con **10 recetas de prueba** variadas:
1. **Ciabatta Italiana** - Pan italiano clásico
2. **Brownie de Chocolate** - Postre chocolate
3. **Croissants Mantequilla** - Pastelería clásica
4. **Tarta de Fresa** - Repostería con fruta
5. **Pan de Masa Madre** - Pan artesanal
6. **Macarons de Pistache** - Galletas francesa
7. **Cheesecake New York** - Tarta clásica
8. **Donuts Glaseados** - Donuts dulces
9. **Lemon Curd Tart** - Tarta limón
10. **Choux Profiteroles** - Postres rellenos

## 🚀 Cómo Usar

### Opción 1: Importar a través de la API

```bash
# Asegúrate que el servidor está corriendo
cd ../server
npm start  # Puerto 3000

# En otra terminal, hacer requests POST para cada receta
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Ciabatta Italiana",
    "ingredients": "500g harina, 325ml agua...",
    "instructions": "1. Mezclar... 2. ..."
  }'
```

### Opción 2: Usar el Script de Seed

```bash
# Ejecutar el script
node seedRecetas.js demo@example.com

# Esto genera un archivo SQL con todas las inserciones
# que puedes ejecutar en la base de datos
```

### Opción 3: Importación Manual desde el Frontend

1. Abre http://localhost:5173/mis_recetas
2. Para cada receta en `recetas.json`:
   - Copia el título
   - Pega ingredientes
   - Pega instrucciones
   - Click en "Crear receta"

## 📊 Estructura de Receta

```json
{
  "id": 1,
  "title": "Nombre de la receta",
  "ingredients": "ingrediente1, ingrediente2, ...",
  "instructions": "1. Paso 1... 2. Paso 2... 3. ...",
  "cost": 2.50,                    // Costo total en USD
  "marginPercentage": 150,          // Margen de ganancia %
  "sellingPrice": 6.25,             // Precio de venta
  "servings": 2,                    // Porciones
  "prepTime": 190,                  // Tiempo en minutos
  "owner": "demo@example.com"       // Email del propietario
}
```

## 🔑 Campos Importantes

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| `title` | Nombre de la receta | "Croissants" |
| `ingredients` | Ingredientes separados por coma | "harina, huevos, azúcar" |
| `instructions` | Pasos numerados | "1. Mezclar... 2. Hornear..." |
| `cost` | Costo total de ingredientes | 2.50 |
| `marginPercentage` | % de ganancia | 150 (150% de margen) |
| `sellingPrice` | Precio final de venta | 6.25 |
| `servings` | Cantidad de porciones | 8 |
| `prepTime` | Tiempo en minutos | 120 |
| `owner` | Email del usuario propietario | "demo@example.com" |

## 💡 Ejemplos de Márgenes

```
Costo: $2.00
Margen: 100% → Precio: $4.00
Margen: 150% → Precio: $5.00
Margen: 200% → Precio: $6.00
```

## 🧪 Verificar Datos Cargados

### En el Frontend
1. Abre http://localhost:5173
2. Inicia sesión con: demo@example.com
3. Ve a "Mis Recetas" para ver todas las recetas cargadas

### En la Base de Datos
```bash
# Conectar a SQLite
sqlite3 /path/to/recetas.db

# Consultar recetas
SELECT title, cost, selling_price FROM recipes WHERE user_id = (SELECT id FROM users WHERE email = 'demo@example.com');
```

## 📁 Archivos

- **`recetas.json`** - Datos de las 10 recetas
- **`seedRecetas.js`** - Script para importar recetas
- **`seed_recetas.sql`** - Sentencias SQL generadas (se crea al ejecutar el script)
- **`CIABATTA.pdf`** - Documento de referencia (original)
- **`README.md`** - Este archivo

## 🎯 Próximos Pasos

1. **Cargar las recetas** usando cualquiera de las opciones
2. **Probrar funcionalidades**:
   - Ver detalles de cada receta
   - Editar ingredientes y precios
   - Generar nuevas recetas con IA
   - Exportar a PDF
3. **Validar cálculos**:
   - Verificar costos
   - Comprobar márgenes
   - Consultar precios de venta

## 📝 Notas

- Las recetas tienen el owner `demo@example.com` - ajusta según necesites
- Los precios están en USD, ajusta según tu moneda local
- Los tiempos están en minutos
- Los márgenes son porcentajes sobre el costo

## 🔗 Relacionado

- [API de Recetas](../server/README.md#recetas)
- [Guía del Frontend](../pwa-front/README.md)
- [Base de Datos](../server/db.js)

---

**Última actualización**: 4 de julio de 2026  
**Total de recetas**: 10  
**Estado**: Listo para usar ✅
