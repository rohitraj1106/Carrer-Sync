# CareerSync

CareerSync is an AI-assisted career readiness platform that turns a resume and a target job description into a practical skill-gap report. It extracts skills, compares them against role requirements, recommends courses, builds a learning roadmap, and gives students or early-career professionals a career-advisor chat experience grounded in their latest analysis.

## Highlights

- Resume and job-description skill extraction with a curated taxonomy
- Match scoring across overall fit, categories, matched skills, and missing skills
- Prioritized skill-gap report with roadmap phases and course recommendations
- JWT-protected Express API with consistent success and error envelopes
- React dashboard, analysis workspace, report visualization, and advisor UI
- FastAPI NLP microservice with deterministic extraction and gap scoring
- Docker Compose setup for running the full stack locally
- CI workflow for Node.js API tests and Python NLP tests

## Architecture

```text
React + Vite client
        |
        v
Express API gateway (/api/v1)
        |
        v
FastAPI NLP service
```

The current MVP uses in-memory storage so the app can run quickly in local development. The service boundaries are ready for a production persistence layer such as MongoDB.

## Tech Stack

| Area | Technology |
| --- | --- |
| Client | React 18, Vite, Tailwind CSS, React Router, Recharts, Lucide React |
| API | Node.js, Express, Joi, JWT, Multer, Helmet, CORS |
| NLP service | FastAPI, Pydantic, deterministic skill taxonomy |
| Testing | Node test runner, Supertest, Pytest |
| DevOps | Docker, Docker Compose, GitHub Actions |

## Repository Layout

```text
.
+-- client/                 # React + Vite frontend
+-- server/                 # Express REST API
+-- ml/                     # FastAPI NLP service
+-- docs/                   # SRS, architecture, and API documentation
+-- .github/workflows/      # CI workflow
+-- docker-compose.yml      # Full-stack local orchestration
`-- package.json            # Root convenience scripts
```

## Prerequisites

- Node.js 20 or newer
- Python 3.11 or newer
- pip
- Docker Desktop, optional but recommended for full-stack startup

## Quick Start

Install dependencies:

```bash
npm install
npm --prefix server install
npm --prefix client install
pip install -r ml/requirements.txt
```

Create local environment files as needed:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

The example values are suitable for local development:

```env
# server/.env
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
JWT_SECRET=dev-only-change-me
JWT_EXPIRES_IN=15m
ML_SERVICE_URL=http://localhost:8000
OPENAI_API_KEY=
```

```env
# client/.env
VITE_API_URL=http://localhost:5000
```

Start the services in separate terminals:

```bash
npm --prefix server run dev
npm --prefix client run dev
uvicorn app.main:app --reload --app-dir ml
```

Service URLs:

- Client: `http://localhost:3000`
- API: `http://localhost:5000/api/v1`
- API health: `http://localhost:5000/api/v1/health`
- NLP service: `http://localhost:8000`
- NLP health: `http://localhost:8000/health`

## Docker Compose

Run the full stack with Docker:

```bash
docker compose up --build
```

The compose file exposes:

- `client` on port `3000`
- `server` on port `5000`
- `ml` on port `8000`

## API Overview

All main API routes are mounted under `/api/v1`.

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/health` | API health check |
| `POST` | `/auth/register` | Create a user account |
| `POST` | `/auth/login` | Authenticate and receive a JWT |
| `GET` | `/auth/me` | Get the authenticated user profile |
| `PATCH` | `/auth/me` | Update the authenticated user profile |
| `POST` | `/resumes/upload` | Upload a PDF or DOCX resume |
| `GET` | `/resumes` | List uploaded resumes |
| `GET` | `/resumes/:id/skills` | Get extracted resume skills |
| `POST` | `/analysis` | Create a resume-to-job gap analysis |
| `GET` | `/analysis` | List analyses |
| `GET` | `/analysis/:id/roadmap` | Get a learning roadmap |
| `GET` | `/recommendations?skills=Python,SQL&limit=3` | Get course recommendations |
| `POST` | `/advisor/chat` | Ask the career advisor a contextual question |
| `GET` | `/advisor/sessions` | List advisor chat sessions |

The NLP service exposes:

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/v1/extract/skills` | Extract skills from text |
| `POST` | `/api/v1/parse/resume` | Parse resume text into structured data |
| `POST` | `/api/v1/gap/score` | Score user skills against required skills |

## Scripts

Root scripts:

```bash
npm run dev       # Start client and server together
npm test          # Run server tests
npm run lint      # Lint server and client
```

Server scripts:

```bash
npm --prefix server run dev
npm --prefix server start
npm --prefix server test
npm --prefix server run lint
```

Client scripts:

```bash
npm --prefix client run dev
npm --prefix client run build
npm --prefix client run preview
npm --prefix client run lint
```

ML scripts:

```bash
uvicorn app.main:app --reload --app-dir ml
pytest ml
```

## Testing

Run the same core checks used by CI:

```bash
npm --prefix server test
pytest ml
```

Optional frontend production build check:

```bash
npm --prefix client run build
```

## Configuration

| Variable | Service | Default | Purpose |
| --- | --- | --- | --- |
| `PORT` | server | `5000` | Express API port |
| `CLIENT_ORIGIN` | server | `http://localhost:3000` | CORS origin |
| `JWT_SECRET` | server | `dev-only-change-me` | JWT signing secret |
| `JWT_EXPIRES_IN` | server | `15m` | Access-token lifetime |
| `ML_SERVICE_URL` | server | `http://localhost:8000` | FastAPI NLP service URL |
| `OPENAI_API_KEY` | server | empty | Enables OpenAI-backed advisor responses when set |
| `VITE_API_URL` | client | `http://localhost:5000` | Browser-facing API base URL |

## Documentation

- [Software Requirements Specification](docs/SRS.md)
- [Architecture Overview](docs/architecture/overview.md)
- [OpenAPI Contract](docs/api/openapi.yaml)

## Roadmap

- Add MongoDB persistence for users, resumes, analyses, and advisor sessions
- Add robust PDF and DOCX text extraction
- Introduce refresh tokens and stronger session management
- Expand the skill taxonomy and recommendation catalog
- Generate typed clients from the OpenAPI contract
- Add end-to-end tests for the main user workflow

## License

No license has been added yet. Add one before distributing or accepting outside contributions.
