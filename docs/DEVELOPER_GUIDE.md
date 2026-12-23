# Developer Guide

How to configure, run and test FoodBridge AI on your own computer. For a quick start, see the [README](../README.md).

## Repository structure

```
frontend/     React app: src/app (router, guards), components (UI kit, map, QR, charts), layouts, features/* (one per domain)
backend/      Express API: routes, controllers, services, repositories, domain rules, middleware, integrations, jobs, sockets, tests
ai-service/   FastAPI service: app (api, services, schemas, model artifacts), training pipeline, synthetic dataset, tests
database/     docker-compose.yml, migrations (authoritative SQL), seeds (development demo data), schema snapshot
tests/        cross-service integration tests (real stack) and Playwright browser end-to-end tests
deployment/   Dockerfiles, nginx config, operational scripts (setup, AI runner, integration and E2E runners)
docs/         architecture, API, database, AI, security, testing, deployment and user documentation
```

## Demo accounts (development only, synthetic data)

| Role | Email | Password |
|---|---|---|
| Admin | `admin@foodbridge.local` | `Admin-pass-2026` |
| Donor (Pune) | `spice.garden@demo.foodbridge.local` · `hotel.sahyadri@…` · `annapurna.caterers@…` | `foodbridge1` |
| NGO (Pune; the owner is also a representative) | `helping.hands@demo.foodbridge.local` · `roti.bank@…` | `foodbridge1` |
| Other cities | `<city>.donor@demo.foodbridge.local` / `<city>.ngo@demo.foodbridge.local` for delhi, mumbai, bengaluru, hyderabad, chennai, kolkata, ahmedabad, jaipur, lucknow | `foodbridge1` |
| Pending verification | `green.leaf@…` (donor), `seva.sadan@…` (NGO) | `foodbridge1` |

In development, emails are written to the backend log (`EMAIL_PROVIDER=log`).

## Configuration

All settings are environment variables, documented in [.env.example](../.env.example). `npm run setup` generates `.env` with
random secrets; never commit it. Optional integrations, and what they need:

| Integration | Variables | Without it |
|---|---|---|
| Google Maps (routes, geocoding) | `GOOGLE_MAPS_SERVER_API_KEY`, optional `VITE_GOOGLE_MAPS_BROWSER_API_KEY` | OpenStreetMap maps and search; straight-line distances labelled as estimates; no ETA |
| LLM assistant | `LLM_PROVIDER=gemini\|openai` plus the API key | Suggested questions still return real data directly |
| Email | `EMAIL_PROVIDER=smtp`, `SMTP_*`, `EMAIL_FROM` | Development: log provider. Delivery status is still tracked |
| Razorpay | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Invoices stay payable; admins record manual payments |

## Running pieces individually

| What | Command |
|---|---|
| Database only | `npm run db:up` · migrations `npm run db:migrate` · seed `npm run db:seed` |
| Backend | `npm run dev:api` (or `cd backend && npm run dev`) |
| AI service | `npm run dev:ai` |
| Frontend | `npm run dev:web` |
| Full Docker stack | `npm run stack:up` → http://localhost:8080 · `npm run stack:down` |
| Create an admin | `npm run admin:create -- --email you@example.org --name "Your Name"` |

## Testing

| Suite | Command | What runs |
|---|---|---|
| Backend | `npm run test:backend` | Vitest + Supertest against a real PostgreSQL test database (migrations rebuilt every run) |
| AI service | `npm run test:ai` | pytest (models, matching formulas, optimisers, LLM adapters with mocked HTTP) |
| Frontend | `npm run test:frontend` | Vitest + Testing Library |
| Integration | `npm run test:integration` | An isolated backend and the real AI service on the test database: complete workflows, no mocks |
| Browser E2E | `npm run test:e2e` | Playwright with Chrome against an isolated full stack (test database, India-wide demo seed) |
| All unit suites | `npm test` · `npm run lint` · `npm run typecheck` | |

Results with real counts: [docs/TESTING_REPORT.md](TESTING_REPORT.md).

## Known limitations

- The surplus forecaster is trained on **synthetic** data; its accuracy figures do not represent real-world performance.
  Retrain with real records (see AI_MODEL_EVALUATION.md).
- Razorpay, Google Maps and the LLM providers are implemented behind adapters and tested with mocked HTTP. They have
  **not been exercised with live credentials**.
- Browser location sharing works only in the foreground. Background tracking needs a mobile app.
- Rate limiting is in-memory per instance, and Socket.IO assumes one backend instance until a shared adapter is added.
  Uploads use local disk (use object storage in production).
- GST treatment is configurable but must be validated by a professional before production use.

## Future improvements

Native mobile app for representatives (background GPS, camera QR), Web Push notifications, object storage and a CDN,
multi-instance scaling (Redis or a Postgres Socket.IO adapter, shared rate limits), retraining the forecaster on real
data with drift monitoring, learned matching weights from outcomes, multilingual UI (Hindi and regional languages),
and integrations with government food-safety registries.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `Port 5432 already in use` | The project uses **5433** for Docker PostgreSQL; check `POSTGRES_PORT` in `.env` |
| `Port 5001/8001/5173 in use` | Stop the other process, or change `BACKEND_PORT` / `AI_SERVICE_PORT` |
| Signed out on reload | Open the app at `http://localhost:5173` (the origin must be in `CORS_ORIGINS`) |
| "Invalid configuration" at backend start | Read the listed problems; regenerate `.env` from `.env.example` (`npm run setup` keeps an existing `.env`) |
| `ai-service/.venv not found` | Run `npm run setup` (it installs `uv` and Python 3.12) |
| Matching says "ranking unavailable" | The AI service is not running; start it with `npm run dev:ai` |
| Fresh demo data needed | `npm run db:reset` (development only) |
