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

Copy `backend/.env.example` to `backend/.env` to document local settings; `PORT` defaults to `3001`.

Tests and checks (from `backend/`):

```bash
npm test            # unit tests
npm run test:e2e    # end-to-end tests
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

Open <http://localhost:3000> to see the dashboard shell.

Tests and checks (from `frontend/`):

```bash
npm test            # Vitest component tests
npm run lint
npm run build
```

From the repo root, `npm run frontend:dev`, `frontend:build`, and `frontend:test` do the same.
