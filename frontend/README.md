# Frontend

Next.js frontend for the Quiz Builder application.

It provides the user interface for:

- creating quizzes
- browsing saved quizzes
- viewing quiz details
- deleting quizzes

The frontend communicates with the NestJS backend through RTK Query.

## Stack

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Redux Toolkit` + `RTK Query`
- `TanStack Form`
- `Zod`
- `Tailwind CSS 4`
- `shadcn/ui`

## Responsibilities

- render the application UI
- manage API requests and caching
- validate quiz creation inputs before submit
- keep form state predictable for dynamic quiz questions

## Project structure

```text
src/
  app/                         # App Router pages and layout
  components/                  # UI components and feature components
  constants/                   # route constants
  hooks/                       # reusable hooks
  lib/                         # helpers and utilities
  store/                       # Redux store and RTK Query API slice
  types/                       # shared frontend types
```

Important files:

- `src/app/layout.tsx`: root layout
- `src/app/page.tsx`: homepage
- `src/app/create/page.tsx`: quiz creation page
- `src/app/quizzes/page.tsx`: quiz list page
- `src/app/quizzes/[id]/page.tsx`: quiz details page
- `src/store/api/quizzes-api.ts`: backend API integration

## Requirements

- `Node.js 20+` recommended
- `pnpm`

## Environment variables

Create `frontend/.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Variables

- `NEXT_PUBLIC_API_URL`: base URL for the backend API

Because the variable starts with `NEXT_PUBLIC_`, it is available in the browser and used by RTK Query as the API base URL.

## Installation

```bash
pnpm install
```

## Run locally

### Development

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`.

### Production build

```bash
pnpm build
pnpm start
```

## Available scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## Application routes

- `/` - landing page
- `/create` - create a new quiz
- `/quizzes` - browse all quizzes
- `/quizzes/:id` - view quiz details

Route constants live in:

- [src/constants/routes.ts](./src/constants/routes.ts)

## Data flow

The frontend talks to the backend through `RTK Query`.

Current endpoints in `src/store/api/quizzes-api.ts`:

- `GET /quizzes`
- `GET /quizzes/:id`
- `POST /quizzes`
- `DELETE /quizzes/:id`

Caching behavior:

- quiz list data is cached by RTK Query
- creating or deleting a quiz invalidates the quiz list cache
- quiz detail queries are cached by quiz ID

## Form architecture

The create-quiz flow uses:

- `TanStack Form` for form state
- `Zod` for schema validation
- extracted helpers for payload building and draft value creation

This keeps the dynamic question form manageable even when users:

- add questions
- remove questions
- switch between `BOOLEAN`, `INPUT`, and `CHECKBOX`
- add or remove checkbox options

## Quiz creation rules in the UI

The frontend mirrors the backend validation rules:

- title is required
- at least one question is required
- question text is required
- `INPUT` questions require a text answer
- `CHECKBOX` questions require at least two options
- `CHECKBOX` questions require at least one correct option

The backend still remains the source of truth for validation.

## Styling

The UI is built with:

- Tailwind CSS utility classes
- `shadcn/ui` primitives
- custom layout and feature components

The global theme tokens live in:

- [src/app/globals.css](./src/app/globals.css)

## Troubleshooting

### The frontend loads but API requests fail

Check:

- backend is running
- `NEXT_PUBLIC_API_URL` points to the correct backend URL
- backend CORS allows the frontend origin

### CORS error in the browser

Make sure:

- frontend origin matches `FRONTEND_URL` in `backend/.env`
- for local development this is usually `http://localhost:3000`

### Quiz pages show loading or fetch errors

Verify:

- backend started successfully
- the backend port matches `NEXT_PUBLIC_API_URL`
- the requested quiz still exists

### Form behaves strangely after changing environment variables

Restart the Next.js dev server after editing `.env`, because `NEXT_PUBLIC_*` variables are read at build/dev startup time.

## Related docs

- [Root README](../README.md)
- [Backend README](../backend/README.md)
