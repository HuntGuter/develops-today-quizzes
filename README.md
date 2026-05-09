# Quiz Builder

Full-stack quiz builder with a `Next.js` frontend and a `NestJS` backend.

The app lets you:

- create quizzes with `BOOLEAN`, `INPUT`, and `CHECKBOX` questions
- browse all saved quizzes
- inspect quiz details
- delete quizzes

## Monorepo structure

```text
backend/   # NestJS API + local sql.js database
frontend/  # Next.js app
```

## Tech stack

### Frontend

- `Next.js 16`
- `React 19`
- `Redux Toolkit` + `RTK Query`
- `TanStack Form`
- `Zod`
- `Tailwind CSS 4`
- `shadcn/ui`

### Backend

- `NestJS 11`
- `TypeORM 0.3`
- `sql.js`
- `class-validator`
- `class-transformer`

## Requirements

- `Node.js 20+` recommended
- `pnpm`

## Quick start

### 1. Install dependencies

Install dependencies in both applications:

```bash
cd backend
pnpm install
```

```bash
cd frontend
pnpm install
```

### 2. Configure environment variables

#### Backend

Create `backend/.env`:

```env
PORT=3001
FRONTEND_URL=http://localhost:3000
DB_DATABASE=quiz-builder.sqlite
```

#### Frontend

Create `frontend/.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Start the backend

From `backend/`:

```bash
pnpm start:dev
```

Backend will run on:

```text
http://localhost:3001
```

### 4. Start the frontend

From `frontend/`:

```bash
pnpm dev
```

Frontend will run on:

```text
http://localhost:3000
```

## Development workflow

Open the frontend in your browser:

```text
http://localhost:3000
```

Recommended flow:

1. Start the backend first
2. Start the frontend
3. Open `/create` and create a quiz
4. Open `/quizzes` to verify it was saved
5. Open `/quizzes/:id` to inspect quiz details

## Main features

- quiz creation with dynamic questions
- support for three question types
- frontend and backend validation
- list and detail views
- quiz deletion
- local file-based persistence for easy setup

## Validation model

Validation exists on both sides:

- frontend: immediate UX feedback through `TanStack Form` + `Zod`
- backend: authoritative validation through DTOs and service checks

This means users get quick feedback in the UI, but invalid requests are still rejected safely by the API.

## Persistence

The backend uses `sql.js` with a local database file:

- no separate database server is required
- schema sync is automatic in local development
- data persists between restarts through the configured database file

Default file:

```text
backend/quiz-builder.sqlite
```

## Common commands

### Backend

```bash
pnpm start:dev
pnpm build
pnpm start:prod
pnpm test
pnpm lint
```

### Frontend

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## Troubleshooting

### Frontend cannot reach backend

Check:

- backend is running on `http://localhost:3001`
- `frontend/.env` contains the correct `NEXT_PUBLIC_API_URL`
- `backend/.env` contains the correct `FRONTEND_URL`

### CORS error

For local development the values should usually match:

- frontend origin: `http://localhost:3000`
- backend `FRONTEND_URL=http://localhost:3000`

### Port already in use

If `3000` or `3001` is busy:

1. change the port in the relevant `.env`
2. update the frontend API URL if the backend port changes
3. restart the affected dev server

### SQLite driver problems

This project uses `sql.js` rather than `sqlite3`, so you should not need native SQLite bindings. If the backend still fails:

- delete `node_modules`
- reinstall dependencies with `pnpm install`
- make sure you are on a supported Node version

## Documentation

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
