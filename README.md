# AI Workspace Hub

AI Workspace Hub is a full-stack TypeScript workspace with a NestJS backend and a Next.js frontend.

## Repository structure

```text
ai-workspace-hub/
├── backend/   NestJS API
└── frontend/  Next.js application
```

- **Backend:** NestJS 12, TypeScript, Vitest, and NestJS Observe.
- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, and ESLint.
- The two applications are installed and run independently.

## Prerequisites

- Node.js 20 or newer
- npm

The repository includes npm lockfiles for both applications.

## Local setup

Install dependencies in both directories:

```bash
cd backend
npm ci

cd ../frontend
npm ci
```

## Environment configuration

### Backend

Create `backend/.env` if it does not already exist:

```dotenv
PORT=3001
OBSERVE_APP_KEY=
OBSERVE_APP_SECRET=
```

- `PORT` controls the API port. The backend defaults to port `3000` when this variable is absent.
- `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET` enable NestJS Observe telemetry. They are optional for local development.

The backend's `start` scripts load `backend/.env`.

### Frontend

Create `frontend/.env.local` if it does not already exist:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=AI Workspace Hub
```

The frontend currently uses a static landing page and does not yet read these variables. They are available for future API integration.

## Run locally

Start the backend in one terminal:

```bash
cd backend
npm run start:dev
```

The API listens on `http://localhost:3001` when `PORT=3001`.

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open `http://localhost:3000` in a browser.

## Current application

- The frontend renders an AI Workspace Hub landing page.
- The backend exposes a root `GET /` endpoint and has scaffolded `auth` and `users` modules.
- Authentication, user management, database integration, and API consumption are not yet implemented.

## Backend commands

Run these commands from `backend/`:

| Command | Description |
| --- | --- |
| `npm run start` | Start the API once |
| `npm run start:dev` | Start the API in watch mode |
| `npm run start:debug` | Start the API in debug/watch mode |
| `npm run build` | Compile the backend to `dist/` |
| `npm run start:prod` | Run the compiled backend |
| `npm run lint` | Lint source and test files |
| `npm run format` | Format source and test files |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:cov` | Run unit tests with coverage |
| `npm run test:e2e` | Run end-to-end tests |

## Frontend commands

Run these commands from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format project files |
| `npm run format:check` | Check formatting |

The frontend does not currently define a test script.

## Development notes

- Backend source uses ESM; relative imports include the `.js` extension.
- Backend unit tests use Vitest and live beside their source files.
- Frontend source is in `frontend/app/`; shared components, hooks, services, stores, types, and utilities have dedicated directories.
- Keep application-specific environment values out of source control. Never commit API keys or secrets.
