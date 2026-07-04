# 📋 Índice - Recetas de Prueba

## 🎯 Objetivo
Agregar 10 recetas de prueba al sistema SweetCost de forma fácil y rápida.

## 📚 Documentación

### 1. **[CARGAR_RECETAS_PRUEBA.md](../CARGAR_RECETAS_PRUEBA.md)** ⭐ EMPIEZA AQUÍ
   - Guía completa paso a paso
   - 3 opciones para cargar recetas
   - Ejemplos con curl
   - Troubleshooting

### 2. **[recetaPrueba/README.md](./README.md)**
   - Descripción de cada receta
   - Estructura del JSON
   - Campos importanes
   - Ejemplos de márgenes

### 3. **recetaPrueba/recetas.json**
   - Datos de las 10 recetas
   - Formato JSON listo para importar

### 4. **recetaPrueba/seedRecetas.js**
   - Script para generar SQL
   - Útil para desarrollo
   - Genera `seed_recetas.sql`

## 🥐 Las 10 Recetas

| ID | Nombre | Costo | Precio | Margen |
|----|--------|-------|--------|--------|
| 1 | Ciabatta Italiana | $2.50 | $6.25 | 150% |
| 2 | Brownie de Chocolate | $3.75 | $8.25 | 120% |
| 3 | Croissants Mantequilla | $4.20 | $8.82 | 110% |
| 4 | Tarta de Fresa | $6.50 | $13.00 | 100% |
| 5 | Pan de Masa Madre | $1.80 | $4.68 | 160% |
| 6 | Macarons de Pistache | $5.20 | $12.48 | 140% |
| 7 | Cheesecake New York | $8.00 | $15.60 | 95% |
| 8 | Donuts Glaseados | $2.10 | $5.88 | 180% |
| 9 | Lemon Curd Tart | $4.50 | $9.68 | 115% |
| 10 | Choux Profiteroles | $5.80 | $11.89 | 105% |

## 🚀 Quick Start

```bash
# 1. Iniciar backend
cd server && npm start

# 2. Iniciar frontend (otra terminal)
cd pwa-front && npm run dev

# 3. Cargar recetas (otra terminal)
curl -X POST http://localhost:3000/api/recipes/seed/load \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{}'

# 4. Verificar
# Abre http://localhost:5173 → Login → Mis Recetas
```

## 🔑 Credenciales

- **Email**: demo@example.com
- **Contraseña**: demo123456

## 📁 Archivos

```
recetaPrueba/
├── README.md              # Documentación (este archivo)
├── recetas.json          # 10 recetas en JSON
├── seedRecetas.js        # Script de seed
├── CIABATTA.pdf          # Documento original
└── seed_recetas.sql      # SQL generado (se crea al usar seedRecetas.js)

root/
└── CARGAR_RECETAS_PRUEBA.md  # Guía completa (¡EMPIEZA AQUÍ!)
```

## ✅ Pasos para Cargar

1. **Lee**: [CARGAR_RECETAS_PRUEBA.md](../CARGAR_RECETAS_PRUEBA.md)
2. **Elige**: Opción 1 (API), 2 (Manual) o 3 (Script)
3. **Ejecuta**: Sigue las instrucciones
4. **Verifica**: Mira las recetas en `/mis_recetas`

## 💡 Opciones

### Opción 1: API REST (Recomendado)
- ✅ Automático
- ✅ Rápido (5 segundos)
- ✅ Sin duplicados
- ✅ Mejor para producción

### Opción 2: Manual
- ✅ Visual
- ✅ Verificas cada receta
- ⏱️ Lento (10 min)

### Opción 3: Script
- ✅ Genera SQL
- ✅ Útil para testing
- ⚠️ Manual después

## 📊 Estadísticas

- **Total recetas**: 10
- **Costo total**: $45.35
- **Ingresos potenciales**: $105.53
- **Ganancia**: $60.18
- **Margen promedio**: 125%

## 🎓 Aprende

- Cómo cargar datos
- Estructura de recetas
- Cálculo de márgenes
- API REST
- JSON format

## 📞 Soporte

- 📖 [Guía Completa](../CARGAR_RECETAS_PRUEBA.md)
- 📚 [Detalles](./README.md)
- 🔗 [API Docs](../server/README.md)
- 🎨 [Frontend](../pwa-front/README.md)

---

**Estado**: ✅ Listo para usar  
**Última actualización**: 4 de julio de 2026
