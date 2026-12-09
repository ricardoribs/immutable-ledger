# LuisBank

Core banking platform with a React web interface, a FastAPI service, a transaction ledger, and local data and observability services.

## Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Requirements](#requirements)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [API](#api)
- [Data and operations](#data-and-operations)
- [Validation and CI](#validation-and-ci)
- [Documentation](#documentation)
- [Web interface](#web-interface)

## Overview

LuisBank brings account, payment, and financial service workflows together in a web interface and an API organized by domain. The ledger records entries and provides balance, statement, and integrity queries.

The repository also includes an Expo mobile app, Docker and Kubernetes infrastructure, an analytics pipeline with Airflow and dbt, and tools for metrics, logs, and traces.

## Features

| Area | Features |
| --- | --- |
| Accounts and ledger | Accounts, entries, transfers, statements, and integrity checks |
| Access and security | Authentication, TOTP MFA, recovery codes, devices, and auditing |
| Payments | Pix transfers, collections, payments, and scheduled operations |
| Products | Cards, loans, investments, insurance, and business services |
| Operations | Compliance, fraud analysis, notifications, support, and limit management |
| Data and observability | Airflow, dbt, Metabase, Prometheus, Grafana, Jaeger, and ELK |

## Architecture

```mermaid
flowchart LR
    Browser[Browser] --> Web[React + Vite]
    Web --> API[FastAPI]
    API --> DB[(PostgreSQL)]
    API --> Cache[(Redis)]
    API --> Vault[Vault]
    Cache --> Jobs[Celery]
    API --> Metrics[Prometheus / Grafana]
    API --> Traces[Jaeger]
    API --> Logs[ELK]
    Airflow --> DBT[dbt]
    DBT --> Warehouse[(Analytics PostgreSQL)]
    Warehouse --> Metabase[Metabase]
```

## Project structure

| Path | Contents |
| --- | --- |
| `backend/` | API, domains, services, scripts, and Python tests |
| `frontend/` | React and Vite web app |
| `mobile/` | Expo app |
| `infrastructure/` | Compose, Kubernetes, databases, and observability |
| `analytics/` | Airflow DAGs, dbt project, and analytics |
| `e2e/` | Playwright workflow configuration and documentation |
| `docs/` | SLOs, technical decisions, and data documentation |

## Requirements

- Node.js and npm for the web app.
- Python 3.11 to run the API locally.
- Docker and Docker Compose to start the API with PostgreSQL, Redis, and Vault.

## Quick start

### Web app

To start the web app without starting the Docker services:

```bash
cd frontend
npm ci
npm run dev
```

Vite serves the app at `http://localhost:5173`. Screens that fetch data from the API use `http://127.0.0.1:8000`.

### API and local dependencies

Copy the environment file:

```powershell
Copy-Item .env.example .env
```

Set at least the following variables in `.env`:

```env
POSTGRES_USER=ledger
POSTGRES_PASSWORD=ledger_local
POSTGRES_DB=ledger
DATABASE_URL=postgresql+psycopg://ledger:ledger_local@ledger_db:5432/ledger
REDIS_URL=redis://ledger_redis:6379/0
SEED_DEV=true
SEED_EMAIL=dev@luisbank.local
SEED_PASSWORD=dev123
SEED_CPF=00000000000
SEED_NAME=Development user
```

From the repository root, start the API and the services listed as its Compose dependencies:

```bash
docker compose up --build -d ledger_api
```

The API is available at `http://localhost:8000`. Interactive API docs are at `http://localhost:8000/docs`, and the health check is at `http://localhost:8000/health`.

## Configuration

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | API connection to PostgreSQL |
| `REDIS_URL` | Cache and task queues |
| `SECRET_KEY` | Signs access tokens |
| `ENCRYPTION_KEY` | Encrypts sensitive data |
| `STRICT_SECURITY` | Requires explicit security key configuration |
| `SEED_DEV` | Creates a development user and account at startup |
| `SEED_EMAIL`, `SEED_PASSWORD`, `SEED_CPF`, `SEED_NAME` | Development user details |
| `KYC_REQUIRED_THRESHOLD` | Threshold for requiring identity verification; default: `5000` |
| `AML_LARGE_TX_THRESHOLD` | Threshold for flagging transactions; default: `10000` |

Set local values in `.env`. The `.env.example` file lists the variables available to the stack.

## API

Core routes use the `/ledger` prefix. Examples:

| Method | Route | Operation |
| --- | --- | --- |
| `POST` | `/ledger/auth/login` | Authentication |
| `GET` | `/ledger/accounts/me` | Current session account |
| `GET` | `/ledger/accounts/{id}/balance` | Balance lookup |
| `GET` | `/ledger/accounts/{id}/statement` | Account statement |
| `POST` | `/ledger/transactions` | Deposit or withdrawal |
| `POST` | `/ledger/transfers` | Transfer between accounts |
| `POST` | `/ledger/pix/transfer` | Pix transfer |
| `GET` | `/ledger/ledger/integrity` | Ledger integrity check |

The cards, loans, investments, insurance, and payments domains expose their own routes. See `/docs` for the available contracts and parameters.

## Data and operations

- Balances are calculated from ledger entries and may be cached for up to 60 seconds.
- MFA step-up uses the 1,000 monetary-unit threshold defined in the code.
- Development investment products are created by the seed when `SEED_DEV=true`.
- Analytics data is stored separately in the `warehouse_db` database.

## Validation and CI

Run the Python test suite:

```bash
cd backend
pytest -q
```

The workflow in `.github/workflows/ci.yml` runs the Python suite, Bandit, a dependency audit with `pip-audit`, and a Docker image build for the API.

## Documentation

- [Operational SLOs](docs/slo.md)
- [Architecture trade-offs](docs/tradeoffs.md)
- [Data dictionary](docs/data/DATA_DICTIONARY.md)
- [Sample SQL queries](docs/data/EXAMPLES.sql)
- [Metabase dashboard](docs/data/metabase_dashboard.json)
- [Backend](backend/README.md)
- [Analytics](analytics/README.md)
- [E2E tests](e2e/README.md)

## Web interface

![LuisBank institutional portal](docs/images/luisbank-institucional-atual.png)
