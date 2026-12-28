# Workflow Platform

A frontend-first task and workflow management prototype built with React and TypeScript. It demonstrates task creation, completion toggling, search, and a lightweight workspace layout.

## Current implementation

- React 19, TypeScript and Vite client.
- Add tasks to a local in-memory list.
- Mark tasks complete or incomplete.
- Search tasks by title or project.
- FastAPI service exposes a basic `/health` endpoint.

The client currently uses illustrative starter tasks and a fictional workspace identity. Task changes are held in browser memory and are lost when the page reloads. The API is not yet connected to the client and does not provide task persistence, authentication, or collaboration.

## Run locally

Client:

```sh
npm install
npm run dev
```

API (Python 3.12 recommended):

```sh
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
uvicorn api.main:app --reload
```

Check the API at `http://127.0.0.1:8000/health`.

## Build and checks

```sh
npm run build
python -m compileall -q api
```

GitHub Actions runs the client build and Python compilation checks on pushes and pull requests.

## Roadmap

1. Connect the client to the FastAPI service.
2. Add validated task and project endpoints.
3. Introduce persistent storage and migrations.
4. Add authentication, ownership rules, and team workspaces.
5. Add automated API and component tests.

## Project status

**Prototype / active development.** This repository is not presented as a production-ready collaborative platform.
