# AgentClinic

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and staff a dashboard for easy access.
- Susan in product has a set of features about agents and their ailments, therapies, and booking appointments.
- Steve in marketing wants an attractive site that works well with a modern browser.

## Running the backend

Prerequisites: Node.js (current LTS) and npm.

```bash
cd backend
npm install
npm run start:dev      # serves on http://localhost:3001 (override with PORT)
curl localhost:3001/health   # {"status":"ok"}
```

Copy `backend/.env.example` to `backend/.env` to document local settings; `PORT` defaults to `3001` and `DATABASE_PATH` defaults to `data/agentclinic.db`.

### Database

The backend stores everything in a single SQLite file, `backend/data/agentclinic.db` (git-ignored). On first start it creates the tables and seeds sample ailments, therapies, the links between them, and a few agents. Seeding only runs when the tables are empty, so restarting never duplicates data. To reset, stop the backend and delete `backend/data/agentclinic.db`.

### API endpoints

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/health` | `{"status":"ok"}` |
| GET | `/agents` | List agents |
| POST | `/agents` | Body: `name` (required), `description`. 400 on invalid input |
| GET | `/agents/:id` | Agent with its `ailments`; 404 if unknown |
| GET | `/ailments` | List ailments |
| GET | `/ailments/:id` | Ailment with the `therapies` that address it; 404 if unknown |
| GET | `/therapies` | List therapies, each with the `ailments` it addresses |
| GET | `/appointments` | Schedule, ordered by time, with agent and therapy |
| POST | `/appointments` | Body: `agentId`, `therapyId`, `scheduledAt` (ISO 8601). 400 on invalid input or unknown agent/therapy |
| GET | `/appointments/:id` | Appointment with agent and therapy; 404 if unknown |

Ailments and therapies are read-only seed data in the MVP.

Tests and checks (from `backend/`):

```bash
npm test              # Jest unit tests
npm run test:e2e      # Jest end-to-end tests
npm run test:vitest   # Vitest unit and API (supertest) tests
npm run lint
npm run build
```

## Running the frontend

Prerequisites: Node.js (current LTS) and npm.

```bash
cd frontend
npm install
npm run dev            # serves on http://localhost:3000
```

Open <http://localhost:3000> to see the dashboard. The frontend reads the backend at `BACKEND_URL` (default `http://localhost:3001`), so start the backend first.

Pages: `/agents`, `/agents/new`, `/agents/[id]`, `/ailments`, `/ailments/[id]`, `/therapies`, `/appointments`, `/appointments/new`, `/appointments/[id]`.

Appointment times are entered in your browser's local time and stored as UTC.

Tests and checks (from `frontend/`):

```bash
npm test            # Vitest component tests
npm run lint
npm run build
```

From the repo root, `npm run frontend:dev`, `frontend:build`, and `frontend:test` do the same.

## Running both apps

In two terminals: `npm run start:dev` in `backend/` and `npm run dev` in `frontend/`, then open <http://localhost:3000>.
