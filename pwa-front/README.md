# SweetCost PWA (MVP)

Interfaz React + Vite para gestionar recetas de pastelería, cálculo de costos y generación IA.

## Ejecutar localmente

```bash
cd pwa-front
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

## Rutas principales

- `/` — Landing page con hero, beneficios y CTA.
- `/registro` — Registro de usuario.
- `/login` — Inicio de sesión.
- `/mis_recetas` — Creación y listado de recetas propias.
- `/recipes/:id` — Detalle de una receta.
- `/dashboard` — Panel resumido con métricas y recetas recientes.
- `/generador` — Generador IA de recetas.

## Características incluidas

- Diseño inspirado en la paleta SweetCost: fondo crema, azul primario y tarjetas suaves.
- Formularios con inputs modernos y sombreado suave.
- Navegación superior fija con acceso rápido a las secciones principales.
- Componentes de receta con layout en tarjetas y estados claros.
- Integración de sesión JWT para listar y crear recetas propias.
- Generador IA con vista de resultado y guardado directo.

## Configurar backend

Por defecto el frontend usa el backend en `http://localhost:3000`.
Si necesitas cambiarlo, define la variable:

```bash
export VITE_API_URL=http://localhost:3000
```

## Build de producción

```bash
npm run build
```

Los archivos compilados quedan en `dist/`.

## Notas

- Asegurate de correr el backend antes de usar `/mis_recetas`, `/dashboard` o `/generador`.
- El flujo de usuario es:
  1. Registrar o iniciar sesión.
  2. Crear receta en `/mis_recetas`.
  3. Visualizar receta individual en `/recipes/:id`.
  4. Generar ideas en `/generador`.
