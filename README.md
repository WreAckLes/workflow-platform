# Workflow Platform

A career follow-up workspace built to turn opportunity listings into scheduled next actions.

## Stack
- React + TypeScript + Vite client
- FastAPI service
- PostgreSQL planned for persistent workspaces and tasks
- Shared opportunity feed from `service-health-dashboard`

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
uvicorn api.main:app --reload --port 8001
```

The FastAPI health service uses port `8001`. During local development, the client proxies `/api` requests to the opportunity service on port `8000`; run `service-health-dashboard` to show imported listings. Tasks persist in this browser only. The first milestone does not claim cloud persistence, authentication, or multi-user collaboration.
