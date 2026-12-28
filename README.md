![WORKFLOW PLATFORM](https://capsule-render.vercel.app/api?type=waving&height=190&color=0%3A111827%2C100%3A7c3aed&text=WORKFLOW%20PLATFORM&fontColor=ffffff&fontSize=34&fontAlignY=36&desc=A%20clearer%20way%20to%20organise%20work%20and%20progress&descAlignY=58&descSize=15)

<p align="center">
  <img src="https://img.shields.io/badge/Project-Open%2520Source%2520Portfolio-blueviolet?style=for-the-badge" alt="Project" />
  <img src="https://img.shields.io/github/last-commit/WreAckLes/workflow-platform?style=for-the-badge&color=0ea5e9" alt="Last commit" />
  <img src="https://img.shields.io/github/actions/workflow/status/WreAckLes/workflow-platform/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI status" />
</p>

<p align="center"><strong>React · TypeScript · Vite · FastAPI</strong></p>
<p align="center"><img src="https://skillicons.dev/icons?i=react,typescript,vite,python,fastapi,git&theme=dark" alt="Technology stack" /></p>

---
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
- Separate FastAPI service exposes a basic /health endpoint.

**Current limitations:** task changes are held in browser memory and disappear on reload. The client is not connected to the API. There is no persistent storage, authentication, shared workspace, task assignment, or notification system. Starter tasks and workspace identity are illustrative.

## Project structure

- src/App.tsx — React task interface and in-memory state.
- src/styles.css — client presentation.
- api/main.py — standalone FastAPI health endpoint.
- package.json and tsconfig.json — frontend scripts and TypeScript configuration.
- requirements.txt — Python API dependencies.
- .github/workflows/ci.yml — automated build and Python compilation checks.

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

Check the API at http://127.0.0.1:8000/health.

## Build and checks

```sh
npm run build
python -m compileall -q api
```

GitHub Actions runs the client build and Python compilation checks on pushes and pull requests.

## Contributing

Open an issue describing the user problem or defect before proposing a substantial change. Keep pull requests focused, include relevant tests or manual verification steps, and update this README when the implemented scope or setup changes. Do not introduce persistence, authentication, or collaboration claims until the code and tests support them.

## Licence

No licence file is currently present. All rights remain with the respective rights holders; do not assume permission to reuse or redistribute this project until a licence is added.

## Project status

**Frontend prototype / early API foundation.** This is not yet a production-ready or collaborative task-management service.

## Project documentation

- [Mission](MISSION.md) — purpose, audience and success criteria.
- [Roadmap](ROADMAP.md) — staged priorities and acceptance criteria.
- [Architecture](ARCHITECTURE.md) — current technical baseline and proposed direction.
- [Changelog](CHANGELOG.md) — verified project changes.
- [Contributing](CONTRIBUTING.md) — contribution and verification guidance.
