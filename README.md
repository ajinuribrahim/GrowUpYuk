# GrowUpYuk! — Fullstack Scaffold (Deliverable)

This repository is a **scaffolded implementation** of the GrowUpYuk! website and API based on the brief and Proposal provided by the user. It contains a working prototype skeleton with frontend (Next.js + Tailwind), backend (Express) API, OpenAPI spec, Postgres migrations, Docker setup, and testing skeletons (Cypress).

> **Included**: proposal and logo files (as provided by the user).

## What is included
- `frontend/` — Next.js scaffold (pages-based) with Tailwind configured and essential pages: Home, Packages, Checkout, Onboarding, Project Workspace (demo).
- `backend/` — Express API scaffold with key endpoints (auth, checkout, webhooks, projects, deliverables), JWT auth placeholder, and an OpenAPI spec `openapi.yaml`.
- `migrations/` — Postgres SQL migration files to create main tables (users, organizations, packages, orders, projects, deliverables, versions, revisions, notifications).
- `docker-compose.yml` — Bring up `postgres`, `api` and `frontend` services (scaffold; adjust before production).
- `cypress/` — E2E test skeleton for checkout → onboarding → project creation flow.
- `scripts/` — helper scripts (run migrations).
- `proposal/` — original `Proposal Bisnis GrowUpYuk! (1).docx` (copied as provided).
- `assets/logo.png` — provided logo copied into assets.

## Quickstart (development)
Requirements: Node.js (18+), Docker & docker-compose (optional if using containers).

### Run with Docker Compose (recommended for full stack)
```bash
docker-compose build
docker-compose up
```

- Frontend: http://localhost:3000
- API: http://localhost:4000
- Postgres: localhost:5432 (user: pguser, pass: pgpass, db: growup)

### Run locally (without Docker)
1. Start Postgres (or use Docker just for Postgres).
2. Run migrations in `migrations/` against your Postgres.
3. Start backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
4. Start frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Notes & next steps
- This is a scaffold and demonstration implementation. It implements core routes and UI flows in simplified form so your team can iterate quickly.
- You should replace the JWT secret, payment provider stubs, file storage stubs with real integrations (Midtrans/Xendit/Stripe, S3, virus scanning, WhatsApp Business API) before production.
- The OpenAPI spec is available at `backend/openapi.yaml` and the backend includes a Swagger UI mount for quick inspection.
- The project contains TODOs and comments to guide implementation of the remaining features listed in the brief (RBAC, production-grade security, background jobs, observability, retries for payments, and more).

---
Proposal file included: `proposal/Proposal Bisnis GrowUpYuk! (1).docx`.
Logo included: `assets/logo.png`.
