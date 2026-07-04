# SweetCost MVP

Plataforma para gestión inteligente de recetas y cálculo de costos para pastelería. Incluye frontend rediseñado con UI moderna, backend API con autenticación JWT y generador de recetas con IA.

## Estructura del proyecto

```
├── server/           # Backend Express + SQLite
├── pwa-front/        # Frontend React + Vite (rediseñado)
├── AI-DOCS/          # Documentación del proyecto
├── Img/              # Recursos de diseño y paleta
└── README.md         # Este archivo
```

## Inicio rápido

### Backend

```bash
cd server
npm install
node src/init_db.js   # Crear base de datos SQLite
npm start
```

El servidor corre en `http://localhost:3000`.

**Tests:**
```bash
cd server
npm test
```

**Docker:**
```bash
cd server
docker compose up --build
```

### Frontend

```bash
cd pwa-front
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

**Build de producción:**
```bash
cd pwa-front
npm run build
```

Los archivos compilados quedan en `dist/`.

## Características

### Frontend (Rediseñado)
- **Paleta de colores SweetCost**: Fondo crema, azul primario, tarjetas suaves con sombras modernas.
- **Navegación superior fija**: Acceso rápido a todas las secciones.
- **Landing atractiva**: Hero con CTA, beneficios y redireccionamiento.
- **Autenticación**: Registro e inicio de sesión seguros con JWT.
- **Gestión de recetas**: Crear, listar, ver detalle y organizar recetas propias.
- **Dashboard**: Métricas simples de recetas e ingredientes.
- **Generador IA**: Crear recetas nuevas con texto semilla, modo mock por defecto.

### Backend
- **Autenticación JWT**: Protección de rutas sensibles.
- **API RESTful**: Endpoints para auth, recetas e IA.
- **SQLite**: Base de datos ligera y portátil.
- **IA mock/OpenAI opcional**: Generación de recetas.
- **Pruebas unitarias**: Jest + Supertest.

## Flujo de usuario

1. **Landing page** (`/`) — Presentación de SweetCost y beneficios.
2. **Registro** (`/registro`) — Crear cuenta nueva.
3. **Login** (`/login`) — Iniciar sesión.
4. **Mis recetas** (`/mis_recetas`) — Crear y listar recetas propias.
5. **Detalle** (`/recipes/:id`) — Ver receta completa.
6. **Dashboard** (`/dashboard`) — Resumen de métricas.
7. **Generador** (`/generador`) — Crear recetas con IA.

## Variables de entorno

### Backend (`server/.env`)
```
JWT_SECRET=change_me_in_production
PORT=3000
DB_FILE=db.sqlite
OPENAI_API_KEY=  # Opcional: si falta, usa modo mock
```

### Frontend (`pwa-front`)
```bash
export VITE_API_URL=http://localhost:3000
```

## Despliegue

### Backend
- **Docker Compose**: `cd server && docker compose up --build`
- **Local**: `npm install && npm start`

### Frontend
- **Build**: `npm run build`
- **Servir**: Subir contenido de `dist/` a cualquier servidor estático (Netlify, Vercel, GitHub Pages, etc.)

## Endpoints API

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | `/auth/register` | Registrar usuario | — |
| POST | `/auth/login` | Iniciar sesión | — |
| GET | `/auth/me` | Usuario actual | ✓ |
| GET | `/recipes` | Listar todas | — |
| GET | `/recipes/:id` | Detalle de receta | — |
| GET | `/recipes/mine` | Mis recetas | ✓ |
| POST | `/recipes` | Crear receta | ✓ |
| POST | `/ai/generate-recipe` | Generar con IA | ✓ |
| POST | `/ai/analyze-recipe` | Analizar receta | ✓ |

## Pruebas manual

1. Registra usuario en `/registro`.
2. Inicia sesión en `/login`.
3. Crea una receta en `/mis_recetas`.
4. Visualiza el detalle en `/recipes/:id`.
5. Prueba el generador IA en `/generador`.

## Estructura de archivos (Frontend)

```
pwa-front/
├── src/
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Registro.jsx
│   │   ├── Login.jsx
│   │   ├── MisRecetas.jsx
│   │   ├── DetalleReceta.jsx
│   │   ├── Dashboard.jsx
│   │   └── Generador.jsx
│   ├── services/
│   │   └── api_v2.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── styles.css
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Notas

- El backend debe estar corriendo antes de acceder a rutas autenticadas.
- La IA funciona en modo **mock por defecto**. Para usar OpenAI, configura `OPENAI_API_KEY` en `.env`.
- El frontend se rediseñó basándose en la paleta y componentes de `Img/pwa-front/`.

## Más información

- [Backend README](server/README.md)
- [Frontend README](pwa-front/README.md)
- [AI Docs](AI-DOCS/01_PROMPT_MAESTRO.md)
# Softwre-Pasteleria
