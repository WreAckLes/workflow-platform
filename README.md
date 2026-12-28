# Workflow Platform

**Mission:** help individuals and small teams turn scattered work into organised, trackable progress.

**Purpose:** provide a simple workspace for capturing tasks, grouping work by project, and seeing what is complete and what still needs attention. The long-term goal is a dependable workflow tool that reduces coordination overhead without becoming unnecessarily complicated.

## Who it is for

- Individuals managing personal or study-related work.
- Small teams that need a shared view of tasks and progress.
- Learners exploring how a modern web client communicates with an API.

## Problem it addresses

Tasks are often spread across messages, notes, and disconnected tools. This project explores a single, understandable workflow for recording work and tracking its state.

## Current implementation

- React 19, TypeScript, and Vite client.
- Add tasks to a local in-memory list.
- Mark tasks complete or incomplete.
- Search tasks by title or project.
- Separate FastAPI service exposes a basic `/health` endpoint.

**Current limitations:** task changes are held in browser memory and disappear on reload. The client is not connected to the API. There is no persistent storage, authentication, shared workspace, task assignment, or notification system. Starter tasks and workspace identity are illustrative.

## Delivery roadmap

| Stage | Intended outcome | Completion evidence |
| --- | --- | --- |
| 1. Reliable prototype | Make the current task experience predictable and accessible. | Empty states, validation, responsive checks, and frontend tests. |
| 2. API integration | Connect the client to FastAPI for task operations. | Create, read, update, and delete requests work through documented endpoints. |
| 3. Persistent workspaces | Store projects and tasks reliably. | Database schema, migrations, and tests prove data survives restarts. |
| 4. Identity and collaboration | Support private user workspaces and controlled sharing. | Authentication, ownership checks, and authorization tests. |
| 5. Release readiness | Prepare a usable, documented deployment. | CI checks, configuration guide, error handling, and deployment verification. |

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
``

GitHub Actions runs the client build and Python compilation checks on pushes and pull requests.

## Project status

**Frontend prototype / early API foundation.** This is not yet a production-ready or collaborative task-management service.
