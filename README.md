# kenbun-fullstack-directories

A public, immutable external fixture for Kenbun project-detection tests.

## Purpose

Two independent application directories without workspace metadata.

## Expected application projection

- backend — FastAPI application
- frontend — Next.js application

## Run

```sh
cd backend && uv sync && uv run fastapi dev main.py
cd frontend && npm install && npm run dev
```

Generated outputs and dependency directories are intentionally not committed.
