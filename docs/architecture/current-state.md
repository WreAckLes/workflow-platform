# Current architecture

```mermaid
flowchart LR
  BROWSER[Browser] --> VITE[Vite dev server]
  VITE --> REACT[React and TypeScript client]
  REACT --> STATE[In-memory React state]
  SEED[Example task array in src/App.tsx] --> STATE
  CLIENTX[No client API call in current source]
  APIUSER[Direct API client] --> FASTAPI[FastAPI service]
  FASTAPI --> HEALTH[GET /health]
  HEALTH --> RESPONSE[Static status JSON]
```

## Boundaries

- The browser task list and API service are separate; the React client makes no API request.
- Task state is held in React memory and resets on page reload.
- FastAPI exposes only a static health route. It has no task endpoints, authentication, or database connection.
- PostgreSQL is not configured in the repository.
