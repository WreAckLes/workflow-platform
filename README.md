# Workflow Platform

A collaborative task and workflow app built to demonstrate full-stack product engineering.

## Stack
- React + TypeScript + Vite client
- FastAPI service
- PostgreSQL planned for persistent workspaces and tasks

## Run the client
```sh
npm install
npm run dev
```

## Run the API
```sh
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
uvicorn api.main:app --reload
```

The first milestone is an interactive client prototype and a health-checked API. Persistence, authentication, and team collaboration are planned next.
