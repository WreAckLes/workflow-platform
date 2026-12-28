# Workflow Platform — Architecture

## Current verified shape
The repository contains two application areas:
- **Frontend:** React 19, TypeScript and Vite. The task interface currently manages task state in memory.
- **Backend:** FastAPI exposes a health endpoint.

The existence of these components does not by itself establish a fully integrated application.

## Current request and data flow
The frontend currently operates with in-memory task state. The backend health endpoint is a separate service check. No persistent task database or production authentication layer is established in the documented baseline.

## Proposed target architecture
1. React UI presents task views and captures user actions.
2. A typed API client communicates with FastAPI.
3. FastAPI validates requests and applies business rules.
4. A persistent database stores task records.
5. Automated tests verify UI, API and data behaviour.

## Design decisions to confirm
- Task schema and lifecycle.
- Database engine and migration strategy.
- Authentication and authorisation requirements.
- API versioning and error format.
- Deployment topology and secrets management.

## Quality requirements
Keep configuration outside source code, validate all inputs, handle API failures clearly, and test critical task workflows.

## Status
The target architecture is a proposal. Do not infer that the proposed API integration, database or authentication already exists.
