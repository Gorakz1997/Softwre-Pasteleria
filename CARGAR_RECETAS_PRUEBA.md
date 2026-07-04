# 🥐 Guía: Cargar Recetas de Prueba

Instrucciones completas para agregar las recetas de prueba al sistema SweetCost.

---

## 📋 Resumen

Se han creado **10 recetas de prueba** en la carpeta `recetaPrueba/`. Ahora puedes cargarlas al sistema de 3 formas:

1. **Mediante API REST** (Recomendado - Automático)
2. **Importación manual** desde el frontend
3. **Script de seed** para desarrollo

---

## ✅ Opción 1: Cargar mediante API REST (Recomendado)

### Paso 1: Iniciar el servidor backend

```bash
cd server
npm start
```

Deberías ver:
```
✅ Servidor corriendo en http://localhost:3000
✅ Base de datos inicializada
```

### Paso 2: Registrar o iniciar sesión

Usa el frontend o haz una solicitud POST:

```bash
# Registrarse (si es la primera vez)
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@example.com",
    "password": "demo123456"
  }'

# Respuesta esperada:
# { "token": "eyJhbGc...", "user": { "id": 1, "email": "demo@example.com" } }
```

### Paso 3: Cargar las recetas de prueba

```bash
# Usar el nuevo endpoint de seed
curl -X POST http://localhost:3000/api/recipes/seed/load \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{}'
```

**Reemplaza `YOUR_TOKEN`** con el token obtenido en el paso anterior.

### Respuesta esperada:

```json
{
  "success": true,
  "message": "10 recipes loaded successfully",
  "loaded": [
    { "id": 1, "title": "Ciabatta Italiana" },
    { "id": 2, "title": "Brownie de Chocolate" },
    ...
  ],
  "total": 10
}
```

✅ **¡Listo!** Las recetas están en la base de datos.

---

## 📱 Opción 2: Importación Manual desde el Frontend

### Paso 1: Iniciar el frontend

```bash
cd pwa-front
npm run dev
```

### Paso 2: Registrarse/Iniciar sesión

1. Abre http://localhost:5173
2. Click en "Crear cuenta gratis"
3. Usa: `demo@example.com` / `demo123456`

### Paso 3: Ir a "Mis Recetas"

1. Navega a `/mis_recetas`
2. Ve a la sección "Nueva receta"

### Paso 4: Copiar recetas del JSON

Abre `recetaPrueba/recetas.json` en tu editor favorito.

Para cada receta:
1. **Título**: Copia el campo `title`
2. **Ingredientes**: Copia el campo `ingredients`
3. **Instrucciones**: Copia el campo `instructions`
4. **Click**: Botón "Crear receta"

Ejemplo:
```
Título: Ciabatta Italiana
Ingredientes: 500g harina, 325ml agua, 10g sal, 3g levadura fresca, 5ml aceite de oliva
Instrucciones: 1. Mezclar harina, agua y levadura. Dejar reposar 30 min. 2. Añadir sal y aceite...
```

### Paso 5: Verificar

1. Ve a `/mis_recetas`
2. Deberías ver todas las recetas en la lista

✅ **¡Completo!** Todas las recetas cargadas manualmente.

---

## 🔧 Opción 3: Script de Seed (Para Desarrolladores)

### Paso 1: Ejecutar el script

```bash
cd recetaPrueba
node seedRecetas.js demo@example.com
```

### Salida esperada:

```
🥐 SweetCost - Seed de Recetas de Prueba

📋 Recetas a cargar:
   1. Ciabatta Italiana
      └─ Costo: $2.50 → Precio: $6.25 (Margen: 150%)
   2. Brownie de Chocolate
      └─ Costo: $3.75 → Precio: $8.25 (Margen: 120%)
   ...
   
📧 Email: demo@example.com
✅ Total recetas: 10

💾 Exportando recetas...

✨ Para cargar las recetas en la base de datos:
  (instrucciones de las otras opciones)
```

### Paso 2: Usar el SQL generado (opcional)

El script genera un archivo `seed_recetas.sql` que puedes ejecutar:

```bash
sqlite3 /ruta/a/tu/base_datos.db < seed_recetas.sql
```

---

## 📊 Estructura de las Recetas

### 10 Recetas Incluidas

| # | Título | Costo | Margen | Precio |
|---|--------|-------|--------|--------|
| 1 | Ciabatta Italiana | $2.50 | 150% | $6.25 |
| 2 | Brownie de Chocolate | $3.75 | 120% | $8.25 |
| 3 | Croissants Mantequilla | $4.20 | 110% | $8.82 |
| 4 | Tarta de Fresa | $6.50 | 100% | $13.00 |
| 5 | Pan de Masa Madre | $1.80 | 160% | $4.68 |
| 6 | Macarons de Pistache | $5.20 | 140% | $12.48 |
| 7 | Cheesecake New York | $8.00 | 95% | $15.60 |
| 8 | Donuts Glaseados | $2.10 | 180% | $5.88 |
| 9 | Lemon Curd Tart | $4.50 | 115% | $9.68 |
| 10 | Choux Profiteroles | $5.80 | 105% | $11.89 |

### Campos de Cada Receta

```json
{
  "title": "Nombre de la receta",
  "ingredients": "ingrediente1, ingrediente2, ...",
  "instructions": "1. Paso 1... 2. Paso 2... 3. ...",
  "cost": 2.50,                    // Costo total USD
  "marginPercentage": 150,          // Margen de ganancia %
  "sellingPrice": 6.25,             // Precio de venta
  "servings": 2,                    // Porciones
  "prepTime": 190,                  // Tiempo en minutos
  "owner": "demo@example.com"       // Propietario
}
```

---

## 🚀 Flujo Completo (Quickstart)

### Terminal 1: Iniciar Backend

```bash
cd server
npm start
# Esperar hasta ver "Servidor corriendo..."
```

### Terminal 2: Iniciar Frontend

```bash
cd pwa-front
npm run dev
# Esperar hasta ver "Local: http://localhost:5173"
```

### Terminal 3: Cargar Recetas (en otro terminal)

```bash
# 1. Obtener token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"demo123456"}' \
  | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# 2. Cargar recetas
curl -X POST http://localhost:3000/api/recipes/seed/load \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{}'

# 3. Ver resultado
echo "✅ Recetas cargadas"
```

### Verificar en Frontend

1. Abre http://localhost:5173
2. Inicia sesión: `demo@example.com` / `demo123456`
3. Ve a "Mis Recetas"
4. ¡Deberías ver todas las 10 recetas!

---

## 🔑 Credenciales de Prueba

```
Email: demo@example.com
Contraseña: demo123456
```

---

## 🧪 Testing

### Verificar Recetas en BD

```bash
# Conectar a la base de datos
sqlite3 server/recetas.db

# Listar recetas del usuario demo
SELECT id, title, ingredients FROM recipes 
WHERE owner_id = (SELECT id FROM users WHERE email = 'demo@example.com');
```

### Verificar por API

```bash
# Obtener todas las recetas del usuario autenticado
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/recipes/mine
```

### Verificar en Frontend

1. Login en http://localhost:5173
2. Ve a "Mis Recetas"
3. Verifica que aparezcan todas las recetas

---

## ❌ Troubleshooting

### Error: "recetas.json not found"

**Problema**: El endpoint no encontró el archivo de recetas.

**Solución**:
- Verifica que exista: `recetaPrueba/recetas.json`
- Comprueba los permisos: `ls -la recetaPrueba/recetas.json`
- Asegúrate de estar en el directorio correcto

### Error: "Unauthorized"

**Problema**: El token JWT es inválido o expiró.

**Solución**:
- Obtén un nuevo token registrándote o haciendo login
- Asegúrate de incluir el header: `Authorization: Bearer TOKEN`
- Verifica que el token no tenga espacios extras

### Error: "DB error"

**Problema**: Error al guardar en la base de datos.

**Solución**:
- Reinicia el servidor backend
- Limpia la BD: `rm server/recetas.db`
- Reinicia con `npm start` (recreará la BD)

### Recetas no aparecen en frontend

**Problema**: Las recetas se cargaron pero no se ven.

**Solución**:
- Recarga la página: `Cmd+R` o `F5`
- Limpia el caché: `Cmd+Shift+Delete`
- Verifica que estés logueado con el mismo usuario

---

## 📝 Archivos Creados

```
recetaPrueba/
├── recetas.json          # 10 recetas en formato JSON
├── seedRecetas.js        # Script para importar recetas
├── seed_recetas.sql      # SQL generado (se crea al correr el script)
├── README.md             # Documentación de la carpeta
└── CIABATTA.pdf          # Documento original

server/src/routes/
└── recipes.js            # Actualizado con endpoint /seed/load
```

---

## ✅ Checklist Final

- [ ] Backend en `npm start`
- [ ] Frontend en `npm run dev`
- [ ] Usuario registrado: `demo@example.com`
- [ ] Endpoint `/seed/load` llamado exitosamente
- [ ] 10 recetas visible en "Mis Recetas"
- [ ] Puedes hacer click en cada receta
- [ ] Datos correctos: títulos, ingredientes, instrucciones

---

## 📞 Soporte

- **Documentación API**: [server/README.md](../server/README.md)
- **Frontend**: [pwa-front/README.md](../pwa-front/README.md)
- **Recetas**: [recetaPrueba/README.md](../recetaPrueba/README.md)

---

**Última actualización**: 4 de julio de 2026  
**Status**: ✅ Listo para usar
