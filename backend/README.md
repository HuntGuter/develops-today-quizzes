# Backend

NestJS backend for the Quiz Builder application.

It provides a small REST API for creating, listing, viewing, and deleting quizzes. Data is stored locally in a SQLite-compatible `sql.js` database file, so the backend can run without installing a separate database server.

## Stack

- `NestJS 11`
- `TypeORM 0.3`
- `sql.js`
- `class-validator` + `class-transformer`
- `pnpm`

## Responsibilities

- validate incoming quiz payloads
- persist quizzes, questions, and options
- expose REST endpoints for the frontend
- enable CORS for the configured frontend origin

## Project structure

```text
src/
  app.module.ts                 # root module and TypeORM config
  main.ts                       # app bootstrap, CORS, global validation pipe
  quizzes/
    quizzes.controller.ts       # HTTP endpoints
    quizzes.service.ts          # business logic and persistence
    dto/                        # request DTOs
    entities/                   # TypeORM entities
    enums/                      # shared backend enums
```

## Requirements

- `Node.js 20+` recommended
- `pnpm`

`sql.js` is used intentionally to avoid native SQLite driver issues on newer Node versions.

## Environment variables

Create `backend/.env`:

```env
PORT=3001
FRONTEND_URL=http://localhost:3000
DB_DATABASE=quiz-builder.sqlite
```

### Variables

- `PORT`: port for the Nest app
- `FRONTEND_URL`: allowed CORS origin for the frontend
- `DB_DATABASE`: path/name of the local database file used by `sql.js`

## Installation

```bash
pnpm install
```

## Run locally

### Development

```bash
pnpm start:dev
```

The API will be available at `http://localhost:3001` by default.

### Production build

```bash
pnpm build
pnpm start:prod
```

## API overview

Base URL:

```text
http://localhost:3001
```

### `GET /quizzes`

Returns quiz summaries:

```json
[
  {
    "id": 1,
    "title": "Test quiz",
    "questionsCount": 3,
    "createdAt": "2026-05-09T12:00:00.000Z"
  }
]
```

### `GET /quizzes/:id`

Returns a single quiz with ordered questions and options.

### `POST /quizzes`

Creates a quiz.

Example payload:

```json
{
  "title": "Test quiz",
  "questions": [
    {
      "text": "Is it working",
      "type": "BOOLEAN",
      "correctBooleanAnswer": true
    },
    {
      "text": "Input also working?",
      "type": "INPUT",
      "correctTextAnswer": "Yes"
    },
    {
      "text": "How many wars Trump has ended?",
      "type": "CHECKBOX",
      "options": [
        { "text": "none", "isCorrect": true },
        { "text": "0", "isCorrect": true },
        { "text": "all wars around the globe", "isCorrect": false }
      ]
    }
  ]
}
```

### `DELETE /quizzes/:id`

Deletes a quiz and returns:

```json
{ "success": true }
```

## Validation rules

Validation happens in two layers:

- DTO validation via `class-validator`
- domain checks inside `QuizzesService`

Current quiz rules:

- quiz title is required
- at least one question is required
- every question must have non-empty text
- `BOOLEAN` questions must provide `correctBooleanAnswer`
- `INPUT` questions must provide `correctTextAnswer`
- `CHECKBOX` questions must have at least two options
- `CHECKBOX` options cannot be empty
- `CHECKBOX` questions must have at least one correct option

Unknown payload fields are rejected because the app uses:

```ts
new ValidationPipe({
  whitelist: true,
  transform: true,
  forbidNonWhitelisted: true,
});
```

## Persistence notes

- TypeORM is configured with `autoLoadEntities: true`
- schema synchronization is enabled with `synchronize: true`
- the database is automatically saved to the file defined in `DB_DATABASE`

This is convenient for local development and test assignments. For production, migrations and a dedicated database setup would be a better choice.

## Related docs

- [Root README](../README.md)
- [Frontend README](../frontend/README.md)
