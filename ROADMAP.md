# Workflow Platform — Roadmap

This roadmap separates the verified baseline from proposed work. Priorities may change after validation.

## Stage 1 — Baseline and reliability
- [x] Document the current frontend and backend baseline.
- [ ] Verify local setup and existing behaviour from a clean checkout.
- [ ] Add or confirm automated tests for current functionality.

**Exit criteria:** another developer can run the current application and understand its boundaries.

## Stage 2 — Product and API definition
- [ ] Define task entities, statuses and validation rules.
- [ ] Specify frontend/backend API contracts.
- [ ] Decide whether authentication and multi-user support are in scope.

**Exit criteria:** agreed requirements and API specification.

## Stage 3 — Persistence and integration
- [ ] Select and configure persistent storage.
- [ ] Implement task endpoints.
- [ ] Connect the frontend to the API with loading and error states.

**Exit criteria:** task changes persist and are verified through the integrated application.

## Stage 4 — Workflow quality
- [ ] Add filtering, sorting and useful task views based on requirements.
- [ ] Add validation, accessibility and responsive checks.
- [ ] Expand automated tests.

## Stage 5 — Release readiness
- [ ] Document deployment and environment configuration.
- [ ] Add CI checks and release notes.
- [ ] Publish a version only after release criteria are met.

## Not yet delivered
Authentication, collaboration, notifications and production deployment must not be described as implemented until verified.
