# MERN Assessment (Backend + React Frontend)

This repo contains a minimal industry-style MERN backend with JWT authentication, role-based access, Task CRUD, Swagger docs, tests using mongodb-memory-server, and a React frontend that integrates the APIs.

Quick start (backend):

1. Open a terminal in `assessment/backend`
2. Copy `.env.example` to `.env` and update values if needed.
3. Install & run:

```bash
cd assessment/backend
npm install
npm run dev
```

API docs: http://localhost:5000/api-docs

Frontend setup (Vite + React):

```bash
cd assessment/frontend
npm install
npm run dev
```

Frontend runs on the Vite dev server (typically `http://localhost:5173`) and calls backend at `http://localhost:5000/api/v1` by default.

Optional: create `assessment/frontend/.env` and override API base:

```bash
VITE_API_BASE=http://localhost:5000/api/v1
```

Frontend folder structure:

```text
frontend/
  src/
    components/
      auth/
        AuthCard.jsx
      tasks/
        TaskForm.jsx
        TaskList.jsx
    hooks/
      useAuth.js
      useTasks.js
    pages/
      AuthPage.jsx
      DashboardPage.jsx
    services/
      api.js
    App.jsx
    main.jsx
    styles.css
```

Run tests:

```bash
cd assessment/backend
npm test
```
