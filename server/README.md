# SweetCost API (MVP)

Endpoints:
- `POST /auth/register` - register user
- `POST /auth/login` - login, returns JWT
- `GET /auth/me` - current authenticated user
- `GET /recipes` - list recipes
- `GET /recipes/:id` - recipe detail
- `GET /recipes/mine` - recipes for authenticated user
- `POST /recipes` - create recipe (requires Authorization header)
- `POST /ai/generate-recipe` - generate recipe using AI mock / OpenAI if configured

Run locally:

```bash
cd server
npm install
node src/init_db.js   # crea/actualiza la base de datos
npm start
```

Run in development mode:

```bash
cd server
npm run dev
```

Run tests:

```bash
cd server
npm test
```

Docker:

```bash
cd server
docker compose up --build
```

Stop Docker:

```bash
docker compose down
```

Environment:
- `JWT_SECRET` optional (default set in code)
- `PORT` optional, default `3000`
- `DB_FILE` optional, defaults to `db.sqlite`
- `OPENAI_API_KEY` optional; if not set, AI endpoints use mock mode

Manual validation:
- `POST /auth/register` con `{ email, password }` devuelve `token`
- `POST /auth/login` con el mismo usuario devuelve `token`
- `GET /recipes` devuelve lista vacía inicialmente
- `POST /recipes` con header `Authorization: Bearer <token>` crea receta
- `GET /recipes/mine` devuelve las recetas del usuario autenticado
- `POST /ai/generate-recipe` con `{ seedText }` devuelve receta generada en modo mock
