# CareerSync Software Requirements Specification

## Purpose

CareerSync helps students and early-career professionals compare their current resume skills against a target job description and convert the gap into a practical learning plan.

## Functional Requirements

- Users can register, log in, and retrieve their profile.
- Users can upload a PDF or DOCX resume and provide extracted resume text.
- The system extracts known skills from resume text and job descriptions using a curated taxonomy.
- The system calculates overall match, category scores, matched skills, and prioritized missing skills.
- The system generates a three-phase learning roadmap and curated course recommendations.
- Users can ask an AI career advisor questions grounded in the latest gap report.

## Non-Functional Requirements

- API responses follow a consistent success/error envelope.
- Resume uploads are capped at 5 MB and restricted to PDF/DOCX extensions.
- Protected routes require JWT authentication.
- The MVP uses in-memory storage for local development; production should replace this with MongoDB models.
- The NLP service exposes deterministic endpoints that can be horizontally scaled.

## MVP Scope

This scaffold prioritizes a working end-to-end foundation over production persistence. The next milestone should add MongoDB, real PDF/DOCX extraction, persistent refresh tokens, and OpenAPI-generated API clients.
