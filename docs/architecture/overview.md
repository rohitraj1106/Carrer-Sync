# Architecture Overview

CareerSync is organized as a three-service monorepo.

```text
React client -> Express API gateway -> FastAPI NLP service
                          |
                    MongoDB in production
```

## Client

The React client owns the user workflow: authentication, resume text input, job description input, gap report visualization, roadmap review, and advisor chat.

## Server

The Express API exposes `/api/v1` endpoints, validates input with Joi, uses JWT route protection, and returns a standard response envelope. The current scaffold uses in-memory repositories so the project can run immediately.

## NLP Service

The FastAPI service provides skill extraction and gap scoring using a deterministic taxonomy. It is designed to be upgraded later with PDF/DOCX extraction, spaCy phrase matching, and transformer-based entity extraction.
