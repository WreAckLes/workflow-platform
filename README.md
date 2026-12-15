# Workflow Platform

A small task-list frontend paired with a minimal FastAPI service. The repository is a local prototype for exploring task interactions and a separate health endpoint; it is not currently a collaborative or persistent workflow platform.

## Implemented functionality

### Browser client

- React + TypeScript interface with a seeded set of example tasks.
- Search tasks by title or project.
- Add tasks and toggle completion in client-side state.
- Summary counts update from the in-memory task list.

Tasks reset when the page is reloaded. There is no account, team workspace, persistence, or connection from the client to the API. Names and task content shown in the UI are sample presentation data.

### API

- FastAPI application at `api/main.py`.
- `GET /health` returns `{"status":"ok"}`.

No task, workspace, or authentication API is implemented. PostgreSQL is mentioned as a possible future direction, but no database configuration or schema is present.

## Technology

- Frontend: React 19, TypeScript, Vite 6.
- Backend: FastAPI and Uvicorn.
- Python dependencies are declared in `requirements.txt`; JavaScript dependencies are in `package.json`.
- GitHub Actions builds the frontend and compiles the API source. This does not test frontend behavior or API integration.

## Run locally

Requirements: Node.js/npm and Python.

In one terminal, run the client:

```sh
npm install
npm run dev
```

In another terminal, run the API:

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
uvicorn api.main:app --reload
```

The Vite client and FastAPI service run separately. The client does not call the API. The API's interactive documentation is available at `http://127.0.0.1:8000/docs` when the service is running; its implemented route is `GET /health`.

## Configuration

No application environment variables are currently required. Do not add credentials or claim a database connection without implementing and verifying it.

## Checks and limitations

```sh
npm run build
python -m compileall -q api
```

There is no test suite configured in `package.json` or for the API. These commands are build/compile checks, not behavioral tests. No deployment or live demo has been verified.

## Architecture

See [current architecture](docs/architecture/current-state.md). The browser state and API are independent in the current implementation.

## Roadmap

1. Add focused frontend and API behavior tests.
2. Define task/workspace API contracts and connect the client to the service.
3. Choose and implement persistence and authentication only after requirements are agreed.
4. Add deployment configuration and verify an end-to-end environment before calling the product collaborative or production-ready.

## Screenshots

No genuine screenshots are committed. See the [screenshot checklist](docs/screenshots/README.md).

## Contributing, security, and license

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). No license file is present; reuse terms are not stated.
